import assert from "node:assert/strict";
import test from "node:test";
import { readHealth } from "./check-desktop-health.mjs";

function socketClass(event) {
  return class {
    static closes = 0;
    constructor() { queueMicrotask(() => event?.(this)); }
    close() {
      this.constructor.closes++;
      // Model Node's reentrant error when closing a connecting socket.
      this.onerror?.(new Error("Connection closed while connecting"));
      this.onclose?.();
    }
  };
}

test("failed startup connection rejects once instead of recursively closing", async () => {
  const Socket = socketClass((socket) => socket.onerror(new Error("Not listening yet")));
  await assert.rejects(readHealth("ws://unused", { Socket }), /unavailable/);
  assert.equal(Socket.closes, 1);
});

test("successful health response is parsed and the socket is closed", async () => {
  const health = { service: "kuali", type: "health", status: "ready" };
  const Socket = socketClass((socket) => socket.onmessage({ data: JSON.stringify(health) }));
  assert.deepEqual(await readHealth("ws://unused", { Socket }), health);
  assert.equal(Socket.closes, 1);
});

test("malformed responses fail and release the socket", async () => {
  const Socket = socketClass((socket) => socket.onmessage({ data: "invalid JSON" }));
  await assert.rejects(readHealth("ws://unused", { Socket }), SyntaxError);
  assert.equal(Socket.closes, 1);
});

test("a silent connection times out without recursive close errors", async () => {
  const Socket = socketClass();
  await assert.rejects(readHealth("ws://unused", { Socket, timeoutMs: 10 }), /timed out/);
  assert.equal(Socket.closes, 1);
});
