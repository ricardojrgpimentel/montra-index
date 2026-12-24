# Estado da construção

Actualizado em 2026-12-24 21:18:40Z. 2 app(s) falharam e ficaram com a versão já publicada (ou de fora, quando não havia nenhuma).

## vela

- falha desde 2026-12-21 23:01:51Z; última tentativa em 2026-12-24 21:18:40Z
- mantém a versão 0.5.2621 (resolvida em 2026-12-21 11:47:55Z)
- entrada: provider github, repo PimpinPumpkin/Vela, assetPattern vela-maps-v*.apk
- motivo:

  ```
  nenhum release de PimpinPumpkin/Vela tem assets que caiam em assetPattern="vela-maps-v*.apk". Assets vistos: vela-maps-all.apk, vela-maps-arm64.apk, vela-maps-armv7.apk, vela-maps-x86.apk, vela-maps-x86_64.apk
  ```

## voice

- falha desde 2026-12-06 13:26:45Z; última tentativa em 2026-12-24 21:18:40Z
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
