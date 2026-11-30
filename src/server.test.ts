import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { get } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { listenHost, startServer } from "../server.mjs";

describe("production server", () => {
  const root = mkdtempSync(join(tmpdir(), "no-mud-server-"));
  let port = 0;
  let close: () => Promise<void> = async () => {};

  beforeAll(async () => {
    writeFileSync(join(root, "index.html"), "<title>No Mud, No Lotus</title>");
    mkdirSync(join(root, "assets"));
    writeFileSync(join(root, "assets", "ok.txt"), "present");
    const started = await startServer({ root, port: 0, host: "127.0.0.1" });
    port = started.port;
    close = () =>
      new Promise((resolve, reject) => {
        started.server.close((error?: Error) => (error ? reject(error) : resolve()));
      });
  });

  afterAll(async () => {
    await close();
    rmSync(root, { recursive: true, force: true });
  });

  it("serves a file that exists", async () => {
    const response = await request(port, "/assets/ok.txt");
    expect(response.status).toBe(200);
    expect(response.body).toBe("present");
  });

  it("returns the app page for a route that is not a file", async () => {
    const response = await request(port, "/lesson/starter-01");
    expect(response.status).toBe(200);
    expect(response.body).toContain("No Mud, No Lotus");
  });

  it("returns 404 for a missing asset", async () => {
    const response = await request(port, "/assets/missing.mp3");
    expect(response.status).toBe(404);
  });

  it("listens on localhost until Railway sets its environment", () => {
    expect(listenHost({})).toBe("127.0.0.1");
    expect(listenHost({ RAILWAY_ENVIRONMENT: "production" })).toBe("0.0.0.0");
  });
});

function request(port: number, path: string) {
  return new Promise<{ status: number; body: string }>((resolve, reject) => {
    get({ hostname: "127.0.0.1", port, path }, (response) => {
      const chunks: Buffer[] = [];
      response.on("data", (chunk) => chunks.push(chunk));
      response.on("end", () => {
        resolve({ status: response.statusCode ?? 0, body: Buffer.concat(chunks).toString("utf8") });
      });
    }).on("error", reject);
  });
}
