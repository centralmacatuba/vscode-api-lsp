import * as path from "node:path";
import { workspace, commands, type ExtensionContext } from "vscode";
import {
  LanguageClient,
  TransportKind,
  type LanguageClientOptions,
  type ServerOptions,
} from "vscode-languageclient/node";

let client: LanguageClient | undefined;

function serverSettings(): { openapiPath?: string; debug: boolean } {
  const config = workspace.getConfiguration("centralMacatuba.apiLsp");
  const openapiPath = config.get<string>("openapiPath")?.trim();
  return {
    ...(openapiPath ? { openapiPath } : {}),
    debug: config.get<boolean>("debug") === true,
  };
}

function createClient(context: ExtensionContext): LanguageClient {
  const serverModule = context.asAbsolutePath(
    path.join("node_modules", "@centralmacatuba", "api-lsp", "dist", "server.js"),
  );
  const serverOptions: ServerOptions = {
    run: { module: serverModule, transport: TransportKind.stdio },
    debug: {
      module: serverModule,
      transport: TransportKind.stdio,
      options: { execArgv: ["--nolazy", "--inspect=6010"] },
    },
  };
  const clientOptions: LanguageClientOptions = {
    documentSelector: [
      { scheme: "file", language: "http" },
      { scheme: "untitled", language: "http" },
      { scheme: "file", language: "rest" },
      { scheme: "untitled", language: "rest" },
      { scheme: "file", language: "typescript" },
      { scheme: "file", language: "typescriptreact" },
      { scheme: "file", language: "javascript" },
      { scheme: "file", language: "javascriptreact" },
    ],
    initializationOptions: serverSettings(),
    synchronize: {
      configurationSection: "centralMacatuba.apiLsp",
    },
  };
  return new LanguageClient(
    "centralMacatuba.apiLsp",
    "Central Macatuba API Language Server",
    serverOptions,
    clientOptions,
  );
}

export async function activate(context: ExtensionContext): Promise<void> {
  client = createClient(context);
  context.subscriptions.push(
    commands.registerCommand("centralMacatuba.apiLsp.restart", async () => {
      if (!client) {
        client = createClient(context);
        await client.start();
        return;
      }
      await client.restart();
    }),
  );
  await client.start();
}

export async function deactivate(): Promise<void> {
  await client?.stop();
  client = undefined;
}
