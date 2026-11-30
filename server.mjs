import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const MIME = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".mp3": "audio/mpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
};

export function listenHost(env = process.env) {
  return env.RAILWAY_ENVIRONMENT ? "0.0.0.0" : "127.0.0.1";
}

export function startServer({ root, port = 0, host = "127.0.0.1" }) {
  const resolvedRoot = resolve(root);
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    let pathname = "/";
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      response.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Bad request");
      return;
    }

    const relative = normalize(pathname).replace(/^[/\\]+/, "");
    let filePath = resolve(resolvedRoot, relative);
    if (filePath !== resolvedRoot && !filePath.startsWith(resolvedRoot + sep)) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    }

    if (existsSync(filePath) && statSync(filePath).isFile()) {
      sendFile(response, filePath);
      return;
    }

    if (extname(pathname)) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }

    const indexPath = join(resolvedRoot, "index.html");
    if (!existsSync(indexPath)) {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    sendFile(response, indexPath);
  });

  return new Promise((resolveListen) => {
    server.listen(port, host, () => {
      const address = server.address();
      resolveListen({
        server,
        port: typeof address === "object" && address ? address.port : port,
        host,
      });
    });
  });
}

function sendFile(response, filePath) {
  const type = MIME[extname(filePath)] ?? "application/octet-stream";
  response.writeHead(200, { "Content-Type": type });
  createReadStream(filePath).pipe(response);
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const host = listenHost();
  const port = process.env.PORT ? Number(process.env.PORT) : 4173;
  const root = resolve(fileURLToPath(new URL(".", import.meta.url)), "dist");
  startServer({ root, port, host }).then(({ port: listening, host: bound }) => {
    console.log(`listening on http://${bound}:${listening}`);
  });
}
