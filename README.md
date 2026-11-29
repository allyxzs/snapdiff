<div align="center">
  <img src="public/logo.svg" width="76" alt="SnapDiff logo" />
  <h1>SnapDiff</h1>
  <p><strong>Visual regression, sem mistério.</strong></p>
  <p>Compare duas versões de uma interface e encontre cada pixel que mudou.</p>
  <p>
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=111" alt="React" />
    <img src="https://img.shields.io/badge/Playwright-captura-2ead7f?style=flat-square&logo=playwright&logoColor=white" alt="Playwright" />
    <img src="https://img.shields.io/badge/status-v1.0.0-7be0c2?style=flat-square" alt="v1.0.0" />
  </p>
</div>

---

## Uma mudança pequena. Um impacto visível.

O SnapDiff ajuda a revisar alterações de interface antes que elas cheguem às pessoas que usam seu produto. Capture páginas em desktop ou mobile, compare versões e veja as diferenças destacadas em uma leitura rápida.

<div align="center">
  <img src="docs/snapdiff-preview.svg" alt="Prévia da interface do SnapDiff" width="100%" />
  <br /><em>Painel de comparação, pronto para revisar um visual.</em>
</div>

### Veja a comparação em movimento

<div align="center">
  <img src="docs/visual-diff.gif" alt="Demonstração animada de comparação visual" width="80%" />
  <br /><em>Captura A, captura B e o mapa que evidencia as alterações.</em>
</div>

## O que ele faz

- **Captura páginas automaticamente** com Playwright em viewports desktop ou mobile.
- **Compara imagens** enviadas pelo usuário ou capturadas de uma URL.
- **Destaca pixels modificados** com uma camada de sobreposição e mapa de diferenças.
- **Calcula a diferença percentual** e a quantidade de pixels alterados.
- **Inspeciona lado a lado** com um controle deslizante para comparar as duas versões.
- **Exporta relatórios visuais** em HTML, fáceis de compartilhar ou arquivar.
- **Mantém histórico local** das comparações recentes neste navegador.

## Uma interface feita para revisão visual

![Exemplo de página antes da alteração](public/demo-before.svg)

A demonstração embutida mostra uma página de produto e pequenas mudanças em destaque. Abra **Ver demonstração** no painel para carregar o exemplo e explorar os modos de comparação.

## Começar a usar

Requer Node.js 20 ou mais recente. Para desenvolver localmente:

```bash
npm install
npx playwright install chromium
npm run dev
```

Abra `http://localhost:5173`. A captura automatizada usa a API local na porta `8787`; o comando `npm run dev` inicia a interface e a API. Para criar e servir a versão otimizada, use `npm run build` e depois `npm start` (porta `8787`).

## Tecnologias

| Parte | Tecnologia |
| --- | --- |
| Interface | React, TypeScript, Vite |
| Captura automatizada | Playwright |
| Comparação de pixels | Canvas API |
| API local | Node.js, Express |
| Histórico | localStorage |

## Privacidade por padrão

A comparação de imagens acontece no navegador. As capturas enviadas pelo usuário não saem do browser; uma página online só é solicitada ao serviço local de captura quando essa ação é escolhida. O histórico fica no armazenamento local do navegador.

## Estrutura do projeto

```text
snapdiff/
├── public/          # logo e páginas de demonstração
├── server/          # API local e captura Playwright
├── src/ui/          # interface e estilos
├── docs/            # prévias para a documentação
├── index.html
└── package.json
```

## Licença

MIT — consulte [LICENSE](LICENSE).
