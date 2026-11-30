import type { Server } from "node:http";

export function listenHost(env?: NodeJS.ProcessEnv): string;

export function startServer(options: {
  root: string;
  port?: number;
  host?: string;
}): Promise<{ server: Server; port: number; host: string }>;
