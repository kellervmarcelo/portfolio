@AGENTS.md

# Portfólio — Marcelo Keller Vieira

Implementação fiel, em Next.js, de um design fechado. O briefing completo do design (tokens, estrutura, comportamentos, acessibilidade, entregáveis) está em [`docs/handoff/HANDOFF.md`](docs/handoff/HANDOFF.md). Leia antes de mexer em qualquer coisa visual.

## Regras que não mudam

- **O design deve ser aplicado exatamente como está**, sem alterações. A referência de CSS é o `<style>` de `docs/handoff/design/Main.desktop.dc.html` (o `Mobile.dc.html` é o mesmo markup visto a 390px). Copie valores literalmente; não arredonde para a escala do Tailwind.
- Tom: editorial e sério. Nada de eyebrows, pílulas, cards com borda lateral, gradientes decorativos ou emojis.
- Conteúdo vem só de `src/content/content.json` (alinhado ao CV em PT). Nunca inventar números, tecnologias ou cargos. Nenhum texto de interface hardcoded fora do JSON.
- Telefone nunca aparece no site.
- Se algo for ambíguo ou mudar design/conteúdo, perguntar ao Marcelo antes.

## Decisões de implementação

- Next.js 16 (App Router) + TypeScript strict + Tailwind v4 + pnpm. Node 24 (`.nvmrc`).
- **Tailwind híbrido:** tokens em `@theme` e utilities para layout/tipografia simples; `@property`, `@keyframes`, `@supports`, pseudo-elementos, halftone e `prefers-reduced-motion` ficam em `src/app/globals.css`, organizados por seção.
- Fontes via `next/font/google` (`src/lib/fonts.ts`): Newsreader (eixo `opsz`, normal + itálico), Hanken Grotesk 400/500, JetBrains Mono 400. Subset latino, `display: swap`.
- **i18n sem biblioteca:** dois root layouts por route group — `src/app/(pt)/` serve `/` com `lang="pt-BR"` e `src/app/(en)/en/` serve `/en` com `lang="en"`. O seletor PT/EN são links (troca faz full reload, aceitável). 404 global via `global-not-found.tsx`.
- **CV:** centralizado em `src/content/cv.ts`. Enquanto o CV em inglês atualizado não chega, a versão EN baixa o PDF em PT. O PDF EN desatualizado não vai para `public/`; quando o novo chegar, salvar como `public/Marcelo-Keller-Vieira-CV-EN.pdf` e trocar a entrada `en` em `cv.ts`.
- Contato: Route Handler `POST /api/contact`, zod, Resend, Upstash Ratelimit, honeypot. Chaves só em variáveis de ambiente (ver `.env.example`).
- Qualidade: Vitest (unitário), Playwright (E2E + regressão visual a 390/768/1280), Lighthouse CI (≥ 95 nas 4 categorias), Vercel Speed Insights.

## Pastas

| Caminho | O que é |
|---|---|
| `docs/handoff/` | Handoff original do design (não é servido). `HANDOFF.md`, `design/*.dc.html`, `reference/image-particles-logic.js`, `screenshots/` (fontes de fallback, quebras de linha aproximadas). |
| `src/content/` | `content.json` (PT/EN), tipos, `getContent(lang)`, `cv.ts`. |
| `src/components/` | `Portfolio.tsx` (server, recebe `lang`), `hero/`, `sections/`. Client components só onde há interação (accordion, formulário, partículas). |
| `public/` | `marcelo.jpg`, CV em PT. |

## Comandos

- `pnpm dev` / `pnpm build` / `pnpm lint` / `pnpm typecheck`
