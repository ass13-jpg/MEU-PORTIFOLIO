# Portfólio v2.0.0 — Albert Santos

Portfólio profissional construído com React + Vite + Tailwind CSS v3 + Framer Motion, com identidade visual de "constelação" (canvas interativo) inspirada em referências como diogotc.com.

## Rodando localmente

```bash
npm install
npm run dev        # http://localhost:5173
```

## Gerando o build de produção

```bash
npm run build
```

Isso cria a pasta `dist/` com todos os arquivos estáticos, prontos para os dois destinos de deploy (Vercel + servidor do CIn), graças ao `base: "./"` no `vite.config.js`.

Antes do primeiro build "de verdade", troque `public/resume-albert-santos.pdf` pelo seu currículo real.

## Deploy no Vercel

1. Suba o repositório pro GitHub.
2. vercel.com → **Add New Project** → importe o repo.
3. Build command: `npm run build` · Output directory: `dist`.
4. Deploy automático a cada push em `main`.

## Deploy no servidor do CIn-UFPE (via VPN + servidor de arquivos)

1. Rode `npm run build` — isso gera a pasta `dist/`.
2. Conecte na VPN do CIn normalmente.
3. Acesse o compartilhamento de arquivos de sempre.
4. Apague o conteúdo antigo e cole todo o conteúdo de dentro de `dist/` (não a pasta em si) direto na raiz esperada pelo servidor.
5. Navegação é só por âncoras (`#sobre`, `#projetos`...) — nenhuma configuração de rewrite é necessária.

## Identidade visual: canvas de constelação

O elemento de assinatura do site é o `ParticleField` (`src/components/canvas/ParticleField.jsx`) — um canvas com partículas conectadas por linhas, reagindo ao mouse. Ele é usado no Hero, no Footer e nos `SectionDivider` (as faixas escuras entre as seções claras). Cuidados de performance já embutidos:

- pausa quando o elemento sai da tela (`IntersectionObserver`)
- pausa quando a aba perde o foco (`visibilitychange`)
- menos partículas em telas pequenas
- desenha só 1 frame estático se o usuário tiver `prefers-reduced-motion` ativado

Não depende de nenhuma biblioteca externa (sem `tsparticles`, sem `particles.js`) — é Canvas API nativa, então não adiciona peso ao bundle.
