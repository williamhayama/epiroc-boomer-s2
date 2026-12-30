# Epiroc Boomer S2 — Simulador 3D WebGL

Simulador 3D em HTML5 / Three.js de um **Epiroc Boomer S2** (modelo sem cabine / *No-Cabin FOPS*) com física rígida de articulação central (`±38°`), tráfego urbano vivo em mão dupla, prédios modulares PBR realistas, *Subdivision Surface*, pintura *Clearcoat*, reflexos planares no asfalto molhado, *NeonBloom* calibrado e controles multi-toque para celular.

- **Produção (Vercel):** https://epiroc-boomer-s2.vercel.app

## Recursos Principais
- **Epiroc Boomer S2 procedural detalhado + suporte `.GLB`/`.GLTF`:** capô inclinado amarelo com emblema `Epiroc`, traseira `S2`, teto aberto FOPS com barra de LEDs e faróis de trabalho, reservatório vertical amarelo, rodas planetárias, patolas frontais com mangueiras, dois braços BUT com cilindros hidráulicos duplos, linhas rígidas de aço inox, vigas duplas de alumínio escovado com perfuratriz COP, acumuladores, centralizadores, festões em "U" de mangueiras hidráulicas e fios finos.
- **Circuito urbano contínuo:** voltas no quarteirão com checkpoints, cronômetro, melhor volta, pontuação XP e 12 veículos de tráfego vivo nos dois sentidos.
- **Efeitos e interruptores interativos:** clique direto em qualquer placa neon ou janela no 3D ou use os atalhos `[N]` (placas), `[L]` (janelas), `[P]` (espelho planar), `[G]` (NeonBloom), `[B]` (pose foto/compacto) e `[C]` (5 câmeras, incluindo **`PERFIL LATERAL (FOTO)`**).
- **Mobile-first:** controles multi-toque (`ESQ`, `DIR`, `FREIO`, `RÉ`, `ACEL`), HUD compacto, gaveta retrátil de opções, FOV adaptativo para modo retrato e otimização automática de GPU mobile.
- **Segurança (zero APIs):** 100% estático e autocontido (`dist/index.html`), 0 chamadas externas, 0 rotas `/api`, validação de arquivos `.GLB` (máx. 50 MB) e 10 cabeçalhos HTTP de segurança em [`vercel.json`](vercel.json).

## Desenvolvimento e Build

```bash
npm install
npm run build
```

O comando `npm run build` empacota o Three.js + addons inline em `dist/index.html` e executa a verificação automática de sintaxe e ausência de URLs externas.
