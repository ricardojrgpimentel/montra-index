# Estado da construção

Actualizado em 2026-12-06 22:48:20Z. 1 app(s) falharam e ficaram com a versão já publicada (ou de fora, quando não havia nenhuma).

## voice

- falha desde 2026-12-06 13:26:45Z; última tentativa em 2026-12-06 22:48:20Z
- mantém a versão 26.11.1 (resolvida em 2026-12-05 22:44:28Z)
- entrada: provider github, repo PaulWoitaschek/Voice, assetPattern app-free-release.apk
- motivo:

  ```
  nenhum release de PaulWoitaschek/Voice tem assets que caiam em assetPattern="app-free-release.apk". Assets vistos: voice-foss-release.apk, voice-release.apk
  ```

## O que verificar

- **O release mudou de nome** — ajustar `assetPattern`/`abiAssets`; se o repositório publica várias app, `tagPattern`.
- **O package mudou** — corrigir `packageName` em `apps/<id>.json` e explicar nas `notes` que quem tem a versão anterior não recebe esta actualização.
- **A chave de assinatura mudou** — só com `--update-pins`, e só depois de confirmar com o upstream que a rotação é legítima.
- **A app acabou** — `status: archived` ou `deprecated`, ou remover a entrada.

Este ficheiro é escrito por `tools/build-index.mjs` a cada build; o estado em bruto está em `build-health.json`.
