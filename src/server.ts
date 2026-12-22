import { createServer, type Server } from "node:http";

export function createApiServer(): Server {
  return createServer((request, response) => {
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");

    const pathname = request.url?.split("?")[0] ?? "/";

    if (pathname === "/health" && request.method === "GET") {
      response.statusCode = 200;
      response.end(JSON.stringify({ status: "ok" }));
      return;
    }

    if (pathname === "/health") {
      response.setHeader("Allow", "GET");
      response.statusCode = 405;
      response.end(JSON.stringify({ error: "Method not allowed" }));
      return;
    }

    response.statusCode = 404;
    response.end(JSON.stringify({ error: "Not found" }));
  });
}
