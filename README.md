# Central Macatuba - API LSP — extensão VS Code

Extensão do VS Code para o servidor de linguagem da API pública da
**Central Macatuba** ([`@centralmacatuba/api-lsp`](https://github.com/centralmacatuba/api-lsp)),
a ser publicada no **VS Code Marketplace** e no **Open VSX** a partir do
mesmo `.vsix`.

> A Central Macatuba é um projeto independente, desenvolvido pelo
> Desenvolvedor EE (DevEE), sem vínculo com a Prefeitura Municipal de
> Macatuba. Não é um canal oficial municipal.

## Estado

- **Branch `principal`**: este planejamento.
- **Branch `feat/vscode-extension`**: implementação inicial (wrapper fino
  sobre o servidor embutido), aguardando revisão e merge.
- Publicação nas lojas: pendente das contas de publisher (abaixo).

## Desenho

- Wrapper fino em TypeScript com `vscode-languageclient`; nenhuma lógica de
  linguagem na extensão — tudo fica no servidor
  [`@centralmacatuba/api-lsp`](https://www.npmjs.com/package/@centralmacatuba/api-lsp),
  fixado como dependência e **embutido no `.vsix`** (sem download na ativação).
- Ativação em `.http`/`.rest` e em TypeScript/JavaScript
  (`typescript`, `typescriptreact`, `javascript`, `javascriptreact`).
- Configurações espelhando as do servidor:
  `centralMacatuba.apiLsp.openapiPath`, `centralMacatuba.apiLsp.debug` e
  `centralMacatuba.apiLsp.trace.server`, enviadas em `initializationOptions`
  e sincronizadas por `didChangeConfiguration`.
- Comando **Central Macatuba - API LSP: Reiniciar servidor**.
- Identidade: publisher `centralmacatuba`, nome `centralmacatuba-api-lsp`,
  exibição “Central Macatuba - API LSP”, cores vermelho/preto/branco (`#FF0000`).
- Versão inicial da extensão: **0.1.0**, com servidor 0.1.3 embutido.
  Atualizações do servidor chegam por bump da dependência (Dependabot semanal).

## Publicação (passos manuais do mantenedor)

1. **VS Code Marketplace**: criar a conta de publisher `centralmacatuba`
   (Azure DevOps) e um PAT com escopo de publicação; publicar com
   `npm run publish:marketplace` (`vsce publish`).
2. **Open VSX**: criar a conta/namespace `centralmacatuba` (Eclipse) e um
   token de acesso; publicar o mesmo `.vsix` com
   `npm run publish:openvsx` (`ovsx publish`).
3. Conferir a listagem nas duas lojas e registrar os links aqui e no
   README do servidor.

## Fora do escopo

- Lógica de linguagem na extensão (fica no servidor).
- Gramática/syntax highlighting própria de `.http`/`.rest` além do registro
  das extensões (avaliar depois, se houver demanda).
- Telemetria.
