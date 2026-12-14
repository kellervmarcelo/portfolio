# Portfólio — Marcelo Keller Vieira

Portfólio de desenvolvedor front-end sênior (Vue/Nuxt/TypeScript, performance e Core Web Vitals), em **Next.js**. O design está fechado e foi feito num canvas de design; este projeto é a implementação fiel dele.

## Pedido original do Marcelo (guia de tom)

- Parecer o menos possível "feito por IA": nada de eyebrows em todos os títulos, pílulas, cards com borda lateral, gradientes decorativos, emojis.
- Editorial e sério, não "moderno demais". Recrutadores precisam escanear as informações rapidamente.
- Se algo for ambíguo, pergunte antes de decidir.

## Fonte da verdade do conteúdo

- O currículo em português (`public/Marcelo-Keller-Vieira-CV-PT.pdf`) é a fonte da verdade. `content/content.json` já está alinhado a ele (PT e EN).
- Nunca inventar números, tecnologias ou cargos. Toda stack por empresa vem do que o CV cita ou do que o Marcelo confirmou.
- `public/Marcelo-Keller-Vieira-CV-EN.OUTDATED.pdf` está **desatualizado** (e-mail, experiência Drift Web e tópicos divergem do PT). Marcelo vai enviar o novo. Quando chegar, trocar por `public/Marcelo-Keller-Vieira-CV-EN.pdf` e atualizar a referência.
- Telefone: aparece **só dentro dos PDFs**. Nunca no site.
- Contatos públicos: e-mail marcelokeller.dev@gmail.com, LinkedIn https://www.linkedin.com/in/kellervmarcelo/, GitHub https://github.com/kellervmarcelo.
- "5+ anos" é o que o CV diz: manter essa formulação ("Mais de 5 anos" / "Over 5 years"), sem trocar por "cinco anos" nem por um ano de início.

## O que está em cada pasta

| Caminho | O que é |
|---|---|
| `design/Main.desktop.dc.html` | Fonte do design desktop (1280). É a referência visual e de CSS: classes `.E ...`, animações, breakpoints. |
| `design/Mobile.dc.html` | Mesmo markup, para ver a página a 390px. O layout responde por media queries (`max-width:860px` e `640px`). |
| `design/canvas.json` | Só o índice das telas do canvas. |
| `screenshots/` | Renders aproximados (desktop e mobile). As fontes reais não carregaram nessa renderização, então as quebras de linha mudam um pouco. |
| `content/content.json` | Todo o conteúdo, `pt` e `en`, na estrutura que o design consome. |
| `reference/image-particles-logic.js` | Lógica testada do efeito de partículas da foto (ver abaixo). |
| `public/` | Foto, currículos em PDF. |

Nos `.dc.html`, as imagens e PDFs aparecem como `/_blob/...` (endereços do canvas): no Next use `/marcelo.jpg` e os PDFs de `public/`.

Os `.dc.html` usam um formato próprio de componente (`<x-dc>`, `{{furos}}`, `<sc-for>`, `<sc-if>`, um `<script type="text/x-dc">` com `renderVals()`). **Não é preciso executá-los.** Leia como HTML + CSS + lógica: o CSS está no `<helmet><style>`, o markup logo abaixo, e a lógica (idioma, accordion, formulário, resultados) no `<script>` no fim. Traduza para componentes React.

## Stack sugerida

- Next.js (App Router) + TypeScript, CSS Modules ou Tailwind (o Marcelo usa Tailwind; o design usa CSS puro com tokens, qualquer um serve se o resultado for idêntico).
- Fontes via `next/font/google`: **Newsreader** (títulos, pesos 300/400, itálico), **Hanken Grotesk** (corpo, 400/500), **JetBrains Mono** (rótulos pequenos, 400).
- Sem biblioteca de animação: as animações do design são CSS puro (ver abaixo).
- Envio de e-mail: Resend.
- Deploy: Vercel.

## Tokens

- Fundo `#0E1013` · fundo da foto/superfícies `#15181D`
- Texto `#ECEAE4` · texto secundário `#C9C8C2` / `#D2D0C8` · muted `#A9ADAE` · muted forte `#8B8F90`
- **Destaque: rosa cerejeira `#F7A8BE`** (links, CTA, ponto da timeline, barras "depois", ícones do accordion)
- Barras "antes" `#5B5E5E` · erro de formulário `#E9C46A`
- Bordas/linhas: `rgba(236,234,228,.22)` · linhas do hero `rgba(236,234,228,.18)`
- Container: `max-width:1240px`, padding lateral 40px (20px abaixo de 640px)
- Fonte base 17px, line-height 1.6. Títulos de seção: Newsreader 300, `clamp(34px,4vw,54px)`.

## Estrutura da página (ordem)

1. **Header/nav** (dentro do hero): links âncora à esquerda (Resultados, Experiência, Projeto, Stack, Contato); à direita o botão **Baixar CV** (borda rosa, quadrado, preenche de rosa no hover) e o seletor **PT / EN**.
2. **Hero** em duas colunas (`1fr` + `340px`), conteúdo alinhado ao topo com a foto:
   - Esquerda: nome gigante (Newsreader 300, `clamp(54px,8.4vw,124px)`, entrada letra a letra com blur) → cargo → linha "Interfaces com foco em <palavra rotativa em itálico rosa>" (4 palavras, ciclo de 12s) → texto "sobre" (18px, entrelinha 1.45, `margin-top:40px`, palavras surgindo com blur) → links "Ver experiência" e "Entrar em contato".
   - Direita: foto 4:5 em halftone rosa + lista de fatos (Hoje, Base, Foco, Experiência, Formação).
   - Fundo: pontos sutis com máscara radial + dois feixes de luz girando devagar. Pode sobrar espaço vazio sob o texto à esquerda no desktop: **é intencional, não preencher**.
3. **Resultados mensuráveis**: linhas em grid (`260px | 1fr | 170px`) com rótulo + descrição, barras antes/depois (2 primeiras linhas) e variação grande à direita com contagem animada (`−38%`, `−91%`, `+30%`, `+7`). Abaixo de 860px empilha: rótulo e variação na mesma linha, barras embaixo.
4. **Experiência** com linha vertical ("tracing beam") e **accordion** (ver abaixo).
5. **Projeto pessoal** (YAFA): nome + stack à esquerda, texto, nota de uso de IA e links à direita.
6. **Stack**: grade "bento" de 3 colunas (Front-end ocupa 2, UI ocupa 3), hover com linha rosa no topo; 1 coluna abaixo de 860px.
7. **Formação e idiomas**: linhas rótulo/valor.
8. **Contato**: título que aparece palavra a palavra, **formulário em passos**, e-mail em texto, links GitHub / LinkedIn / currículo.
9. **Rodapé**: nome + cargo e local.

## Comportamentos que precisam ser reproduzidos

**Idioma PT/EN.** Alternância no header. Recomendação para o Next: rotas `/` (PT) e `/en` (EN) com `hreflang`, para SEO; o seletor navega entre elas. O botão de CV troca o PDF conforme o idioma. Nome do arquivo baixado: `Marcelo-Keller-Vieira-CV-PT.pdf` / `-EN.pdf`.

**Accordion de experiências.**
- Cada experiência é um `<button aria-expanded>` com: empresa (Newsreader 30px), cargo mais recente + período · local, e `+` / `−` rosa à direita.
- Abre com transição de `grid-template-rows` (0fr → 1fr, 0,45s). Conteúdo fechado fica `visibility:hidden` (não focável).
- Abrem de forma independente; **a Atlas Technologies começa aberta**, as outras fechadas.
- Dentro: cargos (título e período só aparecem quando a empresa tem mais de um cargo), tópicos com marcador em traço, e no fim a linha **Stack** (tracejada em cima, rótulo mono, itens separados por " · "). Empresa sem `stack` no JSON não mostra a linha.
- Ponto da timeline (círculo rosa de 11px) ao lado de cada cabeçalho; um brilho rosa percorre a linha vertical (animação de 9s).

**Contagem dos resultados.** CSS puro: `@property --v` inteiro + `counter(v)`, animada via `animation-timeline: view()` dentro de `@supports`. Sem suporte, anima ao carregar. Barras crescem com `scaleX`.

**Foto com partículas (canvas).** Detalhes em `reference/image-particles-logic.js`, já testado no navegador:
- A foto vira uma grade de pontos rosa (`#F7A8BE`) de 8px sobre `#15181D`; o raio de cada ponto vem do brilho da imagem (`(lum − 0.38) / 0.42`, raiz quadrada). Recorte `cover` com `object-position: 50% 22%`.
- O mouse afasta os pontos (raio 72px), eles voltam com mola (K=55, amortecimento 7,5). Clique ou toque dispara uma onda de choque (560px/s, largura 40px).
- Só anima enquanto há movimento; depois do repouso o `requestAnimationFrame` para.
- `prefers-reduced-motion`: desenha parado, sem interação.
- `touch-action: pan-y` para a página rolar no celular. `ResizeObserver` refaz a grade.
- Fallback: por baixo do canvas fica o halftone em CSS (imagem com `filter` e `mix-blend-mode`, ver `.pf`/`.pic` no design). O canvas entra com fade quando termina de desenhar.
- No Next: componente `"use client"` (`ImageParticles`), ref no canvas, limpar listeners/RAF no unmount. A imagem é `/marcelo.jpg` (mesma origem, então `getImageData` funciona).

**Formulário de contato em passos** (1 de 3): (1) nome → (2) assunto, escolhendo entre 3 opções em lista ("Uma vaga de front-end", "Um projeto freelance", "Só trocar uma ideia") → (3) e-mail + mensagem opcional → agradecimento com "Enviar outra mensagem". Botões Continuar/Voltar/Enviar, contador mono "1 de 3", mensagens de erro em `#E9C46A`, campos só com linha inferior. Textos em `content.json > form`.
- **No design isto é só um protótipo: o "Enviar" não envia nada.** Implementar de verdade:
  - Route Handler (`POST /api/contact`) ou Server Action, validação com zod no servidor (nome, e-mail, assunto dentre as 3 opções, mensagem até ~2000 caracteres).
  - Envio via Resend para marcelokeller.dev@gmail.com, com `reply-to` do visitante.
  - Honeypot (campo oculto) e limite de requisições por IP (ex.: Upstash Ratelimit ou equivalente).
  - Só mostrar a tela de agradecimento depois de a API responder sucesso; em erro, mostrar mensagem e manter os dados.
  - Chaves em variáveis de ambiente (`RESEND_API_KEY`, `CONTACT_TO`), nunca no código.
  - A regex de e-mail do protótipo: `/^[^@\s]+@[^@\s]+\.[^@\s]+$/`.

## Acessibilidade

- Contraste: texto ≥ 4,5:1 (o muted `#A9ADAE` sobre `#0E1013` passa). Alvos de toque ≥ 44px.
- Botões e links reais (`<button>`, `<a>`), `aria-expanded` no accordion, `label` nos campos, `role="alert"` nas mensagens de erro, foco visível (contorno rosa de 2px).
- Nome do h1 com `aria-label` e letras decorativas `aria-hidden`. Os números animados têm `aria-label` com o valor final.
- Respeitar `prefers-reduced-motion` em todas as animações (o design já desliga tudo no media query).

## Para entregar além da página

- Metadados: `title`, `description`, Open Graph/Twitter, `lang` e `alternates.languages` (hreflang). Imagem OG 1200×630 no estilo do site (fundo grafite, nome em Newsreader, rosa de destaque).
- Favicon, `robots.txt`, `sitemap.xml`, página 404 no mesmo estilo.
- JSON-LD `Person` (nome, cargo, `sameAs` com LinkedIn e GitHub).
- Lighthouse ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO. Como o perfil é de performance web, a própria página precisa ser exemplar: LCP rápido (a foto em canvas não pode bloquear o texto), CLS zero, fontes com `display: swap` e subset latino.

## Ordem sugerida de trabalho

1. Criar o projeto, configurar fontes, tokens e layout base (hero estático, sem animações).
2. Componentes de seção a partir de `content.json` (resultados, experiência com accordion, projeto, stack, formação).
3. Animações CSS e `ImageParticles`.
4. Versão mobile (conferir a 390px e 768px).
5. Rotas `/` e `/en`, seletor de idioma, botão de CV por idioma.
6. Formulário com backend real.
7. SEO, acessibilidade e Lighthouse; deploy na Vercel.

Combine com o Marcelo antes de qualquer decisão que mude o design ou o conteúdo.
