import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

test("identidade oficial da extensão", () => {
  assert.equal(pkg.name, "centralmacatuba-api-lsp");
  assert.equal(pkg.displayName, "Central Macatuba - API LSP");
  assert.equal(pkg.publisher, "centralmacatuba");
  assert.equal(pkg.license, "MIT");
});

test("servidor embutido fixado em versão exata", () => {
  const server = pkg.dependencies["@centralmacatuba/api-lsp"];
  assert.match(server, /^\d+\.\d+\.\d+$/);
  assert.ok(
    existsSync(
      path.join(root, "node_modules", "@centralmacatuba", "api-lsp", "dist", "server.js"),
    ),
  );
});

test("contribuições apontam para arquivos existentes", () => {
  const files = [
    pkg.icon,
    ...pkg.contributes.languages.map((l) => l.configuration),
    ...pkg.contributes.grammars.map((g) => g.path),
    ...pkg.contributes.snippets.map((s) => s.path),
    "assets/logo.svg",
    "assets/logo_pequeno.svg",
  ];
  for (const file of files) {
    assert.ok(existsSync(path.join(root, file)), `arquivo ausente: ${file}`);
  }
});

test("linguagens, gramática e snippets cobrem .http e .rest", () => {
  const extensions = pkg.contributes.languages.flatMap((l) => l.extensions);
  assert.deepEqual(extensions.sort(), [".http", ".rest"]);
  assert.deepEqual(
    pkg.contributes.grammars.map((g) => g.language).sort(),
    ["http", "rest"],
  );
  assert.deepEqual(
    pkg.contributes.snippets.map((s) => s.language).sort(),
    ["http", "rest"],
  );
});

test("configurações espelham as do servidor", () => {
  const props = pkg.contributes.configuration.properties;
  assert.ok(props["centralMacatuba.apiLsp.openapiPath"]);
  assert.equal(props["centralMacatuba.apiLsp.debug"].default, false);
  assert.deepEqual(props["centralMacatuba.apiLsp.trace.server"].enum, [
    "off",
    "messages",
    "verbose",
  ]);
});

test("gramática, snippets e logos são válidos", () => {
  const grammar = JSON.parse(
    readFileSync(path.join(root, "syntaxes/http.tmLanguage.json"), "utf8"),
  );
  assert.equal(grammar.scopeName, "source.http");
  const snippets = JSON.parse(
    readFileSync(path.join(root, "snippets/http.json"), "utf8"),
  );
  assert.ok(Object.keys(snippets).length >= 3);
  for (const logo of ["assets/logo.svg", "assets/logo_pequeno.svg"]) {
    const svg = readFileSync(path.join(root, logo), "utf8");
    assert.match(svg, /<svg[^>]+viewBox=/);
    assert.match(svg, /#FF0000/);
    assert.match(svg, /Central Macatuba - API LSP/);
  }
});
