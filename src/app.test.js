import { describe, it, expect, beforeAll, afterAll } from "vitest";
import app from "./app.js";

let server;
let baseUrl;

beforeAll(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://localhost:${port}`;
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise((resolve) => {
    server.close(resolve);
  });
});

describe("GET /", () => {
  it("returns hello message", async () => {
    const res = await fetch(`${baseUrl}/`);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.message).toBe("Hello from cursorTest!");
    expect(data.status).toBe("ok");
  });
});

describe("GET /health", () => {
  it("returns healthy status", async () => {
    const res = await fetch(`${baseUrl}/health`);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.status).toBe("healthy");
    expect(data.uptime).toBeGreaterThan(0);
  });
});
