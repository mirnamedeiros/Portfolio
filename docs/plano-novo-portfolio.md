# Plano do novo portfólio: MirnaOS

Este plano propõe trocar o template atual (Colorlib, jQuery, Bootstrap 3) por um site próprio em **Vue 3**. O visual é um sistema operacional retrô em pixel art noturna (roxo e rosa), a partir da pasta "resume ideas" do Pinterest.

O protótipo navegável da tela nova está em `prototipo/index.html`. Basta abrir no navegador: não precisa de build e as imagens vêm de `images/`.

---

## 1. O que tem hoje (diagnóstico)

| Ponto | Situação | Impacto |
|---|---|---|
| Base | Template Colorlib "Jackson" com Bootstrap 3, jQuery, Flexslider, Owl Carousel, Waypoints, countTo e Modernizr | São 10 bibliotecas para uma página estática. É pesado e não mostra o que você sabe fazer hoje |
| Lixo versionado | `.sass-cache/` (cerca de 250 arquivos), `.DS_Store`, `prepros-6.config` e `css/*.map` estão no git | Repositório poluído |
| Referências quebradas | `fonts/flaticon/font/flaticon.css` não existe; `favicon.ico` não existe; `js/google_map.js` não é usado | Erro 404 no console |
| HTML | Dois `id="accordion"` na mesma página; quase todas as imagens de skill têm `alt="logo java"`; `aria-labelledby` aponta para o painel errado | Acessibilidade e validação |
| Conteúdo | Texto fixo no HTML, misturado com o layout; idade "24 anos" fixa; formação com "Previsão de término: 2026" | Desatualiza sozinho e é difícil de manter |
| SEO e compartilhamento | Sem `description`, sem Open Graph e sem `lang="pt-BR"` | Link no LinkedIn ou WhatsApp sai sem prévia |
| Privacidade | Telefone pessoal exposto em texto puro | Spam e robôs coletores |
| Projetos | Os cards só mostram a descrição no hover | No celular não há hover, então a descrição não aparece |

## 2. Direção visual

> **Fonte da verdade a partir da v3: `docs/identidade-visual.html`** (paleta CRT de 9 cores em `docs/mirnaos-crt.gpl`, fontes Jersey 10 / Pixelify Sans / VT323, janelas no formato do pin do oráculo, ícones, efeito de tela). O texto abaixo é da v2 e fica só como histórico. A paleta, as fontes e a arte da v2 foram substituídas.

### Histórico: v2 (pixel art noturna)

**Conceito:** o portfólio é um computador à noite, desenhado em pixel art. Cada seção é um arquivo ou programa na área de trabalho e abre numa janela que dá para arrastar. O tom vem de três referências:

- **Pin "Untitled.Paint / KISS.gif / CHERRY.mp3"** (1023865296559868748): janelas pequenas de programas em pixel (paint, player de música, gif). Daí saíram o `forro-lofi.mp3` e os ícones de 16x16.
- **Pin "a pixie dyed here"** (249457266846198044): janela simples com céu estrelado e lua em 1 bit. Daí saíram a cena principal, a lua e as estrelas do fundo.
- **Pin "Force of Will"** (664069907605785006): duotom roxo e rosa, caixa de diálogo de RPG com ▼, corações de HP, linhas de CRT e pontilhado. Daí saíram a paleta, o `player.sav`, o diálogo do gato e o "diário de missões".

Mudou em relação à v1: a ilustração antiga (`HOME.png`) e a estrela "full stack" saíram. Entraram arte nova em pixel e a ficha de personagem `player.sav`.

### Paleta "MirnaOS Noite" (10 cores + 1 acento)

| Token | Cor | Uso |
|---|---|---|
| `--c0` | `#0d0614` | Fundo, contornos, sombra dura |
| `--c1` | `#1d0b2b` | Corpo das janelas |
| `--c2` | `#33134d` | Painéis, trilhos de barra |
| `--c3` | `#561f7a` | Destaque de texto, luz de borda do gato |
| `--c4` | `#8a2fc2` | Janela inativa |
| `--c5` | `#c13bd6` | Botões secundários |
| `--c6` | `#ff2e9a` | Janela ativa, botão principal, corações |
| `--c7` | `#ff7cc8` | Rótulos, links |
| `--c8` | `#ffc2e6` | Texto corrido |
| `--c9` | `#f6e7ff` | Títulos, lua, brilho |
| `--cyan` | `#5ee6d0` | Acento mínimo: prompt, XP, foco do teclado |

A mesma paleta está em `prototipo/pixel/sprites.mjs` e no CSS do protótipo. Na migração, vira um arquivo `.gpl`/`.hex` para importar no Aseprite e os tokens em `src/styles/tokens.css`.

### Tipografia (todas gratuitas, Google Fonts / Fontsource)

- **Pixelify Sans**: títulos (nome, cabeçalhos).
- **Tiny5**: chrome do sistema (barras de título, rótulos, barra de tarefas). Cobre Latin Plus, então tem acento.
- **VT323**: texto corrido. É pixel e monoespaçada, mas lê bem a partir de 20px.

Antes de fechar, conferir no specimen do Google Fonts se ç, ã e õ aparecem em todos os tamanhos usados.

### Componentes novos

- **Janela pixel**: borda de 3px "serrilhada", feita com quatro `box-shadow` sem as quinas (a técnica do NES.css), mais sombra dura. Barra de título rosa quando ativa e roxa quando inativa, com marca `//` como no pin "Force of Will". Arrasta de 3 em 3px, como sprite.
- **`player.sav`**: substitui a estrela. Ficha de personagem com avatar pixel, classe, guilda, mapa, corações de HP e barra de XP.
- **Diálogo de RPG**: o gato pergunta "Você gosta de gatos?" com efeito de máquina de escrever e opções com cursor ▶. A segunda pergunta leva para contato ou projetos.
- **`forro-lofi.mp3`**: player com equalizador animado em `steps()`. No protótipo não tem áudio; na versão final, áudio só se ela clicar em tocar.
- **`missoes.log`**: trajetória como diário de missões (ATIVA / CONCLUÍDA).
- **`inventario.exe`**: habilidades como slots de inventário com nível em blocos.
- **Fundo**: estrelas alinhadas à grade de 3px piscando, pontilhado roxo subindo do chão e linhas de CRT por cima de tudo.

### Pixel art desenhada (em `prototipo/pixel/`)

| Arquivo | Tamanho | O que é |
|---|---|---|
| `hero` | 72x60 | Gato preto em cima de um monitor CRT escrito "OLÁ!", lua, estrelas, café e planta, com céu pontilhado |
| `avatar` | 16x19 | Mirna chibi de cabelo preto com presilha rosa |
| `gato` / `gato-sheet` | 12x15 / 24x15 | Gato sentado e a folha de animação com 2 quadros (piscando) |
| `coracao`, `coracao-vazio` | 7x6 | HP |
| `xicara` | 8x8 | Café |
| `icone-*` | 16x16 | txt, log, exe, pasta, capelo (formação), carta, música, lixeira, lua |

Os desenhos são grades de caracteres em `sprites.mjs`, e cada caractere é uma cor da paleta. `node prototipo/pixel/gerar.mjs` gera os SVGs em `prototipo/pixel/out/`, e `prototipo/pixel/preview.html` mostra todos ampliados. O SVG sai com `shape-rendering="crispEdges"` e os pixels vizinhos de mesma cor viram um retângulo só, então fica nítido em qualquer escala e pesa pouco.

### Celular e acessibilidade (obrigatório)

- Abaixo de 900px não tem arrastar: as janelas viram cartões empilhados, com a arte primeiro, e a barra de tarefas vira navegação.
- Todo ícone e botão é `<button>` ou `<a>`, com foco visível em ciano e Esc para fechar.
- O diálogo usa `aria-live`. Os níveis do inventário e o XP têm `aria-label`. A arte decorativa tem `alt=""`.
- `prefers-reduced-motion` desliga estrelas, piscar, equalizador e máquina de escrever, e o texto aparece inteiro.
- Rosa `#ffc2e6` sobre `#1d0b2b` passa com folga de AA. Conferir `#ff7cc8` em texto pequeno.

## 2.1 Ferramentas e bibliotecas de apoio (pesquisa)

### Para desenhar a pixel art

| Ferramenta | Preço | Para quê | Recomendação |
|---|---|---|---|
| **Aseprite** | pago (código aberto para compilar) | Padrão do mercado: camadas, animação, paleta, exporta folha de sprites + JSON pela linha de comando (`--batch --sheet --data --split-tags`) | **Principal**, se topar pagar. Os desenhos de `sprites.mjs` viram `.aseprite` |
| **Pixelorama** | grátis, código aberto | Alternativa completa ao Aseprite, roda até no navegador | Se não quiser pagar |
| **Piskel** | grátis, web | Rápido para sprites pequenos e animação de poucos quadros | Bom para ícones |
| **LibreSprite** | grátis | Fork antigo do Aseprite | Só se os outros não servirem |
| **Lospec** | grátis | Biblioteca de paletas e tutoriais de pixel art. Paletas parecidas: `lavendertown`, `grotesquelycute` | Referência e para exportar a paleta |

### Para o site (Vue)

| Biblioteca | Para quê | Decisão |
|---|---|---|
| **pixelarticons** (MIT) | Ícones de interface em pixel 24x24 (setas, play, fechar, menu), `fill="currentColor"`. Não tem pacote Vue oficial | **Usar**, importando os SVGs com `vite-svg-loader` dentro de um `PixelIcon.vue` |
| `@hackernoon/pixel-icon-library` | Outro conjunto de ícones pixel | Reserva, se faltar algum ícone |
| `vite-svg-loader` | Importar SVG como componente Vue | Usar |
| `@vueuse/core` | `useDraggable`, `useMediaQuery`, `usePreferredReducedMotion`, `useStorage` (lembrar posição das janelas) | Usar |
| `@fontsource/pixelify-sans`, `@fontsource/tiny5`, `@fontsource/vt323` | Fontes servidas pelo próprio site | Usar |
| `howler` | Áudio do player e som de clique 8-bit, só depois que a pessoa clica | Fase 2 |
| jsfxr / sfxr | Gerar os efeitos sonoros 8-bit (arquivo pronto, sem dependência no site) | Fase 2, ferramenta |
| NES.css, 98.css, XP.css, PSone.css | Kits prontos de UI retrô | **Não usar** como dependência: o visual fica genérico e briga com a paleta. Serviram de referência da técnica de borda |
| Animação | `steps()` do CSS para sprites e piscar; sem biblioteca | Sem dependência |

### Pipeline da arte na versão final

1. Desenhar no Aseprite com a paleta "MirnaOS Noite" travada. Os arquivos `.aseprite` ficam em `art/` (fonte, versionados).
2. Exportar pela linha de comando, com um script `npm run art`: `aseprite -b art/gato.aseprite --sheet src/assets/sprites/gato.png --data src/assets/sprites/gato.json --split-tags`.
3. `PixelSprite.vue` lê o JSON e anima com `steps()`. As imagens estáticas usam `image-rendering: pixelated`.
4. Enquanto não houver Aseprite, o gerador `gerar.mjs` (grade → SVG) continua valendo e entra em `scripts/`.

Fontes da pesquisa: [pixelarticons no npm](https://npmjs.com/package/pixelarticons), [pixel-icon-library](https://www.github.com/hackernoon/pixel-icon-library), [Aseprite: folhas de sprite pela CLI](https://mintlify.wiki/aseprite/aseprite/cli/sprite-sheet-generation), [aseprite-cli no npm](https://www.npmjs.com/package/aseprite-cli), [Tiny5 no Fontsource](https://fontsource.org/fonts/tiny5/about), [Pixelify Sans no Fontsource](https://fontsource.org/fonts/pixelify-sans/about), [paletas roxas no Lospec](https://lospec.com/palette-list/tag/purple), [NES.css](https://best-of-web.builder.io/library/nostalgic-css/NES.css), [frameworks CSS retrô](https://dev.to/khangnd/10-retro-css-frameworks-to-relive-your-childhood-nph).

## 3. Stack recomendada

**Vue 3 + Vite + TypeScript, pré-renderizado com vite-ssg, publicado no GitHub Pages.**

Por que Vue e não React: Vue é o que você usa no trabalho (Contedu, IMD, SwapTales) e está nas suas skills. O portfólio passa a ser uma demonstração direta disso. React não traz nada que este site precise e ainda viraria uma stack que você não mantém no dia a dia.

Por que não Astro ou Nuxt: a página é quase toda interativa (janelas, arrastar, foco), então "ilhas" não economizam nada. Nuxt é um servidor completo para um site de uma página. Vite + vite-ssg gera HTML estático com SEO, no mesmo modelo de deploy que você já usa (Pages + `CNAME`).

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | Vue 3 (`<script setup>`, Composition API) | Sua stack principal |
| Build | Vite | Rápido e leve na máquina |
| Linguagem | TypeScript | Conteúdo tipado: um projeto sem `links` não compila |
| Pré-render | `vite-ssg` | HTML pronto para SEO e prévia de link |
| Estilo | CSS puro com custom properties + `<style scoped>` | O visual é todo autoral, e Tailwind ou Vuetify brigariam com ele. Fica claro que você sabe CSS |
| Utilitários | `@vueuse/core` (`useDraggable`, `useMediaQuery`, `useStorage`) | Arrastar e responsivo sem reinventar |
| Estado das janelas | Composable `useWindowManager` | Pinia é demais para um estado só |
| Fontes | `@fontsource/pixelify-sans`, `tiny5`, `vt323` | Sem depender do Google Fonts e sem flash de fonte |
| Ícones | Pixel art própria + `pixelarticons` via `vite-svg-loader` | Tira Font Awesome Kit e icomoon |
| Imagens | `vite-imagetools` (gera WebP/AVIF) | Os PNGs de projeto hoje são grandes |
| Testes | Vitest + `@vue/test-utils` | Gerenciador de janelas e componentes. Rodo um arquivo por vez, por causa da memória da máquina |
| Qualidade | ESLint (flat config) + Prettier + `vue-tsc` | |
| Deploy | GitHub Actions → GitHub Pages, com `CNAME` em `public/` | Domínio `mirnamedeiros.dev` continua igual |
| Fase 2 | `vue-i18n` (PT/EN) | Vagas fora do Brasil |

## 4. Estrutura de arquivos

```
Portfolio/
├─ public/
│  ├─ CNAME                      # mirnamedeiros.dev (movido da raiz)
│  ├─ favicon.svg                # gato preto pixel
│  └─ og-image.png               # prévia para LinkedIn/WhatsApp
├─ src/
│  ├─ main.ts                    # createApp via vite-ssg
│  ├─ App.vue                    # Desktop + Taskbar, ou layout mobile
│  ├─ content/                   # TODO o texto do site, separado do layout
│  │  ├─ types.ts                # Experience, Project, Skill, Education
│  │  ├─ about.ts
│  │  ├─ experience.ts
│  │  ├─ skills.ts
│  │  ├─ education.ts
│  │  ├─ projects.ts
│  │  └─ contact.ts
│  ├─ os/                        # o "sistema operacional"
│  │  ├─ useWindowManager.ts     # abrir, fechar, focar, minimizar, z-index, posição
│  │  ├─ useWindowManager.spec.ts
│  │  ├─ apps.ts                 # registro: id -> título, ícone, componente, tamanho
│  │  ├─ Desktop.vue
│  │  ├─ DesktopIcon.vue
│  │  ├─ Window.vue
│  │  ├─ Taskbar.vue
│  │  ├─ StartMenu.vue
│  │  └─ Dialog.vue
│  ├─ apps/                      # o conteúdo de cada janela
│  │  ├─ AboutApp.vue            # sobre_mim.txt
│  │  ├─ ExperienceApp.vue       # trajetoria.log
│  │  ├─ SkillsApp.vue           # skills.exe
│  │  ├─ ProjectsApp.vue         # projetos/
│  │  ├─ ProjectDetail.vue
│  │  ├─ EducationApp.vue        # formacao.pdf
│  │  ├─ ContactApp.vue          # contato.mail
│  │  └─ CatsDialog.vue          # easter egg
│  ├─ components/                # peças visuais reutilizáveis
│  │  ├─ PixelSprite.vue         # lê PNG+JSON do Aseprite e anima com steps()
│  │  ├─ PixelIcon.vue           # pixelarticons + ícones próprios
│  │  ├─ PlayerCard.vue          # player.sav
│  │  ├─ RpgDialog.vue           # diálogo do gato
│  │  ├─ MusicPlayer.vue         # forro-lofi.mp3
│  │  ├─ Tag.vue
│  │  └─ RetroButton.vue
│  ├─ layouts/
│  │  └─ MobileStack.vue         # < 900px: janelas viram seções empilhadas
│  ├─ styles/
│  │  ├─ tokens.css              # paleta, fontes, espaçamentos, sombras
│  │  ├─ reset.css
│  │  └─ global.css
│  └─ assets/
│     ├─ projects/               # prints dos projetos (WebP gerado no build)
│     ├─ icons/                  # SVGs pixel
│     └─ illustrations/          # HOME.png e afins
├─ art/                         # fontes .aseprite + paleta mirnaos-noite.gpl
├─ scripts/
│  └─ art.mjs                    # exporta sprites (Aseprite CLI) ou grade -> SVG
├─ docs/
│  └─ plano-novo-portfolio.md    # este arquivo
├─ prototipo/
│  └─ index.html                 # protótipo estático da tela (sai depois da migração)
├─ .github/workflows/deploy.yml
├─ index.html                    # entrada do Vite
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ eslint.config.js
└─ .gitignore                    # node_modules, dist, .DS_Store, .idea, .sass-cache
```

Exemplo do conteúdo tipado (`src/content/projects.ts`):

```ts
export const projects: Project[] = [
  {
    slug: 'swaptales',
    title: 'SwapTales',
    summary: 'Sistema de trocas, vendas e empréstimos de livros.',
    stack: ['Vue.js', 'Vuetify', 'Java', 'Spring', 'MySQL'],
    image: 'swaptales.png',
    links: { code: 'https://github.com/mirnamedeiros/swaptales-frontend' },
    featured: true,
  },
  // ...
];
```

## 5. Fases da migração

1. **Limpeza (branch `chore/limpeza`)**: remover `.sass-cache/`, `.DS_Store`, `prepros-6.config` e `css/*.map` do git, e criar o `.gitignore`. Feito à parte, para o diff da migração ficar legível.
2. **Esqueleto**: `npm create vite@latest` (vue-ts) na raiz, tokens CSS, `Window` e `useWindowManager` com testes.
3. **Conteúdo**: passar textos de `index.html` para `src/content/*.ts`, revisados (ver seção 6).
4. **Apps**: uma janela por vez, começando por Sobre e Projetos, que são as que o recrutador mais abre.
5. **Mobile e acessibilidade**: `MobileStack`, teclado, reduced motion, conferência de contraste.
6. **SEO e deploy**: vite-ssg, meta e Open Graph, `og-image`, workflow do Pages. O site antigo continua no ar até a primeira publicação nova estar ok.
7. **Fase 2**: versão em inglês, gato que segue o cursor, "lixeira" com bugs corrigidos como easter egg.

## 6. Decisões que são suas

- **Telefone**: tirar do site? Minha sugestão é deixar e-mail + GitHub + LinkedIn.
- **LinkedIn**: o site atual não tem. Qual é a URL?
- **Idade**: sugiro remover o "24 anos" fixo.
- **Engenharia de Software**: previsão atualizada para 2027 (confirmado por Mirna em 2026-12-15).
- **Projetos**: quais ficam em destaque? Os de faculdade mais antigos (FlixMania, PetLove, PetCare) podem ir para uma subpasta "arquivo/" dentro de `projetos/`.
- **Versão em inglês**: entra já ou fica para a fase 2?

## 7. Protótipo v3 (2026-12-15)

O protótipo antigo (janelas soltas tipo desktop, arte v2) foi descartado. O novo, em `prototipo/`, segue `docs/identidade-visual.html` e prioriza a leitura de quem recruta:

- Página única com rolagem, na ordem: quem é, experiência, projetos, habilidades, formação, contato. Nada de conteúdo escondido atrás de janela para abrir.
- Barra de tarefas fixa no topo (no celular, embaixo, ao alcance do polegar), marcando a seção atual.
- Experiência em linha do tempo, com duração calculada e detalhes em `<details>`.
- Projetos com filtro por área (front, back, design); os de faculdade ficam no `arquivo/`.
- Habilidades sem barra de nível: cada tecnologia mostra onde foi usada no trabalho e nos projetos.
- Contato com botão de copiar e-mail. Telefone e idade saíram.
- Acessibilidade: link para pular ao conteúdo, foco visível, alvos de 44px, efeito tubo desligável (fica salvo) e animações desligadas com `prefers-reduced-motion`.
- Arquivos: `prototipo/dados.js` (todo o conteúdo; vira `src/data` no Vue), `app.js`, `estilo.css`, `index.html`. Pixel art compartilhada em `docs/pixel/` (`icones.mjs`, `mascotes.mjs`).

## 8. Implementação (2026-12-15)

O protótipo v3 virou o site em Vue 3 + Vite + TypeScript, pré-renderizado com `vite-ssg` (modo página única).

- `src/content/`: todo o texto, tipado (`types.ts`). Mudar conteúdo = mexer só aqui.
- `src/secoes/`: uma seção por componente. `src/components/`: janela, ícone e gata em pixel, tags, cabeçalho, barra de tarefas.
- `src/utils/`: datas e "onde usei", com testes (`npm test`).
- Pixel art continua em `docs/pixel/` (o guia e o site leem do mesmo lugar).
- Site antigo (Bootstrap/jQuery) saiu do repositório; fica no histórico do git. `CNAME` foi para `public/`.
- Deploy: `.github/workflows/deploy.yml`. Antes do primeiro push, trocar em Settings → Pages a origem para "GitHub Actions".
- Comandos: `npm run dev`, `npm test`, `npm run build`, `npm run preview`.
