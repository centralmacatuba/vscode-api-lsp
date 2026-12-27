import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const serverModule = path.join(
  root,
  "node_modules",
  "@centralmacatuba",
  "api-lsp",
  "dist",
  "server.js",
);

function frame(message) {
  const body = JSON.stringify(message);
  return `Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`;
}

test("servidor embutido responde ao initialize com as capacidades", async () => {
  const child = spawn(process.execPath, [serverModule, "--stdio"], {
    stdio: ["pipe", "pipe", "pipe"],
  });
  try {
    const response = await new Promise((resolve, reject) => {
      let buffer = Buffer.alloc(0);
      const timer = setTimeout(
        () => reject(new Error("timeout aguardando initialize")),
        15000,
      );
      child.stdout.on("data", (chunk) => {
        buffer = Buffer.concat([buffer, chunk]);
        const headerEnd = buffer.indexOf("\r\n\r\n");
        if (headerEnd === -1) return;
        const header = buffer.subarray(0, headerEnd).toString("utf8");
        const length = Number(/Content-Length: (\d+)/.exec(header)?.[1]);
        const body = buffer.subarray(headerEnd + 4, headerEnd + 4 + length);
        if (body.length < length) return;
        clearTimeout(timer);
        resolve(JSON.parse(body.toString("utf8")));
      });
      child.on("error", reject);
      child.stdin.write(
        frame({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: {
            processId: null,
            rootUri: null,
            capabilities: {},
            initializationOptions: { debug: false },
          },
        }),
      );
    });
    assert.equal(response.id, 1);
    const caps = response.result.capabilities;
    assert.ok(caps.completionProvider);
    assert.equal(caps.hoverProvider, true);
    assert.equal(caps.definitionProvider, true);
    assert.equal(caps.referencesProvider, true);
    assert.equal(caps.documentSymbolProvider, true);
    assert.equal(
      response.result.serverInfo.name,
      "Central Macatuba API Language Server",
    );
  } finally {
    child.kill();
  }
});
