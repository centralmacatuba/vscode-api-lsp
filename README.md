<p align="center"><img src="https://raw.githubusercontent.com/centralmacatuba/vscode-api-lsp/feat/vscode-extension/assets/logo.png" alt="Central Macatuba - API LSP" width="640"></p>

[![Servidor embutido](https://img.shields.io/badge/servidor-%40centralmacatuba%2Fapi--lsp%200.1.3-red)](https://www.npmjs.com/package/@centralmacatuba/api-lsp)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-black)](LICENSE)

# Central Macatuba - API LSP

Extensão do VS Code para o servidor de linguagem da API pública da
**Central Macatuba** ([`@centralmacatuba/api-lsp`](https://github.com/centralmacatuba/api-lsp)),
embutido na extensão — sem download na ativação.

> A Central Macatuba é um projeto independente, desenvolvido pelo
> Desenvolvedor EE (DevEE), sem vínculo com a Prefeitura Municipal de
> Macatuba. Não é um canal oficial municipal.

## Recursos

Em arquivos `.http` e `.rest`, a partir do contrato OpenAPI da SDK
`@centralmacatuba/api` instalada no workspace (ou de um contrato local):

- autocomplete de métodos, rotas, parâmetros e valores de enum (ex.: `retorno=blob|url`);
- hover com a documentação da operação;
- diagnósticos de rota, método e parâmetros inválidos, com correções rápidas (code actions);
- símbolos do documento (requisições do arquivo).

Em workspaces TypeScript/JavaScript, sobre as declarações públicas da SDK,
sem executar código dela:

- autocomplete de membros, hover, ir para definição e encontrar referências.

## Configuração

| Configuração | Tipo | Padrão | Descrição |
| --- | --- | --- | --- |
| `centralMacatuba.apiLsp.openapiPath` | string | — | Caminho, relativo à raiz do workspace, de um contrato OpenAPI local que substitui o da SDK instalada. |
| `centralMacatuba.apiLsp.debug` | boolean | `false` | Liga logs de diagnóstico sanitizados do servidor, sem conteúdo de documentos nem credenciais. |
| `centralMacatuba.apiLsp.trace.server` | `off`/`messages`/`verbose` | `off` | Rastreia a comunicação JSON-RPC com o servidor. |

Comando: **Central Macatuba - API LSP: Reiniciar servidor**.

## Requisitos

- VS Code 1.90 ou mais novo.
- Para o contrato padrão, a SDK `@centralmacatuba/api` instalada no workspace;
  sem ela, configure `centralMacatuba.apiLsp.openapiPath`. A extensão não
  acessa repositórios remotos nem baixa especificações.

## Desenvolvimento

```sh
npm install
npm run compile
npm run package   # gera o .vsix
```

O mesmo `.vsix` é publicado no VS Code Marketplace e no Open VSX.
O servidor é o pacote [`@centralmacatuba/api-lsp`](https://www.npmjs.com/package/@centralmacatuba/api-lsp),
fixado como dependência; atualizações chegam por bump dessa dependência.

## Licença

MIT.

## Suporte

Veja [SUPPORT.md](SUPPORT.md).
