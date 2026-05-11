import { describe, it, expect, beforeAll, afterAll } from "vitest";
import app from "./app.js";

let server;
const PORT = 4567;

beforeAll(() => {
  server = app.listen(PORT);
});

afterAll(() => {
  server.close();
});

describe("GET /", () => {
  it("returns hello message", async () => {
    const res = await fetch(`http://localhost:${PORT}/`);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.message).toBe("Hello from cursorTest!");
    expect(data.status).toBe("ok");
  });
});

describe("GET /health", () => {
  it("returns healthy status", async () => {
    const res = await fetch(`http://localhost:${PORT}/health`);
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.status).toBe("healthy");
    expect(data.uptime).toBeGreaterThan(0);
  });
});
