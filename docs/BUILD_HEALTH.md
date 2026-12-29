# Estado da construção

Actualizado em 2026-12-29 00:39:48Z. 1 app(s) falharam e ficaram com a versão já publicada (ou de fora, quando não havia nenhuma).

## droiddeck

- falha desde 2026-12-29 00:39:48Z; última tentativa em 2026-12-29 00:39:48Z
- mantém a versão 0.9.0 (resolvida em 2026-12-28 13:09:30Z)
- entrada: provider github, repo Droid-Deck/DroidDeck, assetPattern DroidDeck-*.apk
- motivo:

  ```
  falha a listar releases de Droid-Deck/DroidDeck: GitHub API 404 Not Found em https://api.github.com/repos/Droid-Deck/DroidDeck/releases?per_page=50&page=1
  ```

## O que verificar

- **O release mudou de nome** — ajustar `assetPattern`/`abiAssets`; se o repositório publica várias app, `tagPattern`.
- **O package mudou** — corrigir `packageName` em `apps/<id>.json` e explicar nas `notes` que quem tem a versão anterior não recebe esta actualização.
- **A chave de assinatura mudou** — só com `--update-pins`, e só depois de confirmar com o upstream que a rotação é legítima.
- **A app acabou** — `status: archived` ou `deprecated`, ou remover a entrada.

Este ficheiro é escrito por `tools/build-index.mjs` a cada build; o estado em bruto está em `build-health.json`.
