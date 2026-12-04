// Smoke-test an already running packaged app without starting a meeting.
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";

const deadline = Date.now() + 60_000;
let lastError;
while (Date.now() < deadline) {
  try {
    const health = await new Promise((resolve, reject) => {
      const socket = new WebSocket("ws://127.0.0.1:9099/health");
      const timer = setTimeout(() => {
        socket.close();
        reject(new Error("Health response timed out"));
      }, 2_000);
      const finish = (callback, value) => {
        clearTimeout(timer);
        socket.close();
        callback(value);
      };
      socket.onmessage = ({ data }) => {
        try { finish(resolve, JSON.parse(data)); }
        catch (error) { finish(reject, error); }
      };
      socket.onerror = () => finish(reject, new Error("Desktop health socket unavailable"));
    });
    assert.equal(health.service, "kuali");
    assert.equal(health.type, "health");
    assert.equal(health.status, "ready");
    console.log("Installed Kuali is running and browser capture is ready.");
    process.exit(0);
  } catch (error) {
    lastError = error;
    await delay(1_000);
  }
}
throw new Error("Installed desktop app did not become ready", { cause: lastError });
