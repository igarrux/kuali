// Smoke-test an already running packaged app without starting a meeting.
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { pathToFileURL } from "node:url";

export function readHealth(url, { Socket = WebSocket, timeoutMs = 2_000 } = {}) {
  return new Promise((resolve, reject) => {
    const socket = new Socket(url);
    let settled = false;
    const finish = (callback, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      // Closing a connecting Node WebSocket can dispatch another error
      // synchronously. Detach handlers before closing to avoid recursion.
      socket.onerror = socket.onmessage = socket.onclose = null;
      try { socket.close(); } catch { /* Already closed or failed. */ }
      callback(value);
    };
    const timer = setTimeout(() => finish(reject, new Error("Health response timed out")), timeoutMs);
    socket.onmessage = ({ data }) => {
      try { finish(resolve, JSON.parse(data)); }
      catch (error) { finish(reject, error); }
    };
    socket.onerror = () => finish(reject, new Error("Desktop health socket unavailable"));
    socket.onclose = () => finish(reject, new Error("Desktop health socket closed before responding"));
  });
}

export async function waitForDesktop(url = "ws://127.0.0.1:9099/health") {
  const deadline = Date.now() + 60_000;
  let lastError;
  while (Date.now() < deadline) {
    try {
      const health = await readHealth(url);
      assert.equal(health.service, "kuali");
      assert.equal(health.type, "health");
      assert.equal(health.status, "ready");
      return;
    } catch (error) {
      lastError = error;
      await delay(1_000);
    }
  }
  throw new Error("Installed desktop app did not become ready", { cause: lastError });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await waitForDesktop();
  console.log("Installed Kuali is running and browser capture is ready.");
}
