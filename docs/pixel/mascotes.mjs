// Mascotes do MirnaOS: Aurora (frajola) e Luna (ragdoll), cabeça chibi 21x17.
// As grades usam PAPÉIS (não cores); cada variante só troca o mapa papel -> cor.
// Rodar: node docs/pixel/mascotes.mjs  -> imprime as grades da variante oficial.
//
// Papéis: k contorno · a pelo · b miolo da orelha · w pelo claro · e anel do olho · p pupila
//         g brilho do olho · n nariz · c bochecha · x marca escura (listras/máscara) · . transparente

const MOLDE = [
  '...kk...........kk...',
  '...kbk.........kbk...',
  '...kbbk.......kbbk...',
  '...kbbakkkkkkkabbk...',
  '..kaaaaaaawaaaaaaak..',
  '.kaaaaaaawwwaaaaaaak.',
  '.kaaaaaaaawaaaaaaaak.',
  'kaaeeeeaaaaaaaeeeeaak',
  'kaaeppeaaaaaaaeppeaak',
  'kaaeppeaaaaaaaeppeaak',
  'kaaaeeaaaanaaaaeeaaak',
  'kcawwwwwwwkwwwwwwwack',
  'kwwwwwwwwkwkwwwwwwwwk',
  '.kwwwwwwwwwwwwwwwwwk.',
  '..kwwwwwwwwwwwwwwwk..',
  '...kkwwwwwwwwwwwkk...',
  '.....kkkkkkkkkkk.....',
];

const grade = () => MOLDE.map(l => [...l]);
const linhas = g => g.map(l => l.join(''));
const PELO = new Set(['a', 'w', 'c', 'x', 'X']);
// pinta só células de pelo (não mexe em contorno, olhos, nariz e boca)
const pinta = (g, pts, papel) => pts.forEach(([x, y]) => { if (g[y] && PELO.has(g[y][x])) g[y][x] = papel; });
const faixa = (y, x0, x1) => Array.from({ length: x1 - x0 + 1 }, (_, i) => [x0 + i, y]);
const onde = (g, cond) => { const r = []; g.forEach((l, y) => l.forEach((_, x) => { if (cond(x, y)) r.push([x, y]); })); return r; };

// ---------------- Aurora (frajola): começa toda preta e ganha o branco
function auroraBase() {
  const g = grade().map(l => l.map(c => (c === 'w' || c === 'c' ? 'a' : c)));
  pinta(g, [[4, 8], [15, 8]], 'a');
  g[8][4] = 'g'; g[8][15] = 'g';
  return g;
}
const MANCHAS_AURORA = {
  M1: { nome: 'Fiel à foto', nota: 'Risca fina na testa puxando para a esquerda, focinho branco só do lado direito do nariz, queixo e peito brancos, tufinho branco na orelha.',
    fazer(g) {
      pinta(g, [[9, 4], [9, 5], [10, 5], [9, 6]], 'w');
      g[3][4] = 'w'; g[3][16] = 'w';
      pinta(g, faixa(10, 11, 12), 'w');
      pinta(g, faixa(11, 11, 17), 'w');
      pinta(g, faixa(12, 12, 19), 'w');
      pinta(g, faixa(13, 4, 18), 'w'); pinta(g, faixa(14, 3, 17), 'w'); pinta(g, faixa(15, 5, 15), 'w');
      pinta(g, [[18, 11]], 'c');
    } },
  M2: { nome: 'Assimétrica forte', nota: 'O branco do lado direito sobe até embaixo do olho; risca um pouco mais larga.',
    fazer(g) {
      pinta(g, [[9, 4], [10, 4], [9, 5], [10, 5], [8, 6], [9, 6]], 'w');
      g[3][4] = 'w'; g[3][16] = 'w';
      pinta(g, faixa(9, 12, 13), 'w');
      pinta(g, faixa(10, 11, 14), 'w');
      pinta(g, faixa(11, 11, 19), 'w');
      pinta(g, faixa(12, 11, 19), 'w');
      pinta(g, faixa(13, 2, 18), 'w'); pinta(g, faixa(14, 3, 17), 'w'); pinta(g, faixa(15, 5, 15), 'w');
      pinta(g, faixa(12, 4, 7), 'w');
      pinta(g, [[18, 11]], 'c');
    } },
  M3: { nome: 'Mais branco', nota: 'Focinho todo branco dos dois lados, com o lado direito maior; risca desce até perto dos olhos.',
    fazer(g) {
      pinta(g, [[10, 4], [9, 5], [10, 5], [10, 6], [10, 7]], 'w');
      g[3][4] = 'w'; g[3][16] = 'w';
      pinta(g, faixa(10, 11, 13), 'w');
      pinta(g, faixa(11, 5, 18), 'w');
      pinta(g, faixa(12, 2, 19), 'w');
      pinta(g, faixa(13, 1, 19), 'w'); pinta(g, faixa(14, 3, 17), 'w'); pinta(g, faixa(15, 5, 15), 'w');
      pinta(g, [[2, 11], [18, 11]], 'c');
    } },
};

// ---------------- Luna (ragdoll lynx point): começa toda clara e ganha o marrom
function lunaBase() {
  const g = grade().map(l => l.map(c => (c === 'a' ? 'w' : c)));
  g[8][4] = 'g'; g[8][15] = 'g';
  // orelhas marrons por fora, miolo rosado
  g[3][6] = 'x'; g[3][14] = 'x';
  return g;
}
const MANCHAS_LUNA = {
  M1: { nome: 'Fiel à foto', nota: 'Topo da cabeça marrom com listras escuras, risca clara no meio da testa, sombra marrom no canto dos olhos e mancha mais escura acima do olho esquerdo.',
    fazer(g) {
      pinta(g, onde(g, (x, y) => y >= 4 && y <= 5 && Math.abs(x - 10) >= 2), 'x');
      pinta(g, onde(g, (x, y) => y === 6 && Math.abs(x - 10) >= 4), 'x');
      pinta(g, [[7, 4], [7, 5], [13, 4], [13, 5], [5, 5], [15, 5]], 'X');
      pinta(g, [[3, 6], [4, 6], [2, 7], [2, 8]], 'X');
      pinta(g, [[18, 7], [18, 8]], 'x');
      pinta(g, [[2, 10], [18, 10]], 'x');
    } },
  M2: { nome: 'Cabeça bem marrom', nota: 'O marrom desce até a altura dos olhos e contorna os dois; a risca clara fica estreita.',
    fazer(g) {
      pinta(g, onde(g, (x, y) => y >= 4 && y <= 6 && x !== 10), 'x');
      pinta(g, onde(g, (x, y) => y >= 7 && y <= 9 && (x <= 2 || x >= 18 || x === 7 || x === 13)), 'x');
      pinta(g, [[7, 4], [7, 5], [9, 5], [11, 5], [13, 4], [13, 5], [4, 5], [16, 5]], 'X');
      pinta(g, [[3, 6], [4, 6], [5, 6]], 'X');
      pinta(g, [[2, 10], [3, 10], [17, 10], [18, 10]], 'x');
      // mais marrom embaixo do olho direito (pedido de Mirna, 2026-12-15)
      pinta(g, [[13, 10], [14, 10], [13, 9], [18, 9]], 'x');
      pinta(g, faixa(11, 14, 18), 'x');
      pinta(g, [[16, 11], [17, 11], [18, 12], [19, 12]], 'X');
    } },
  M3: { nome: 'Suave', nota: 'Só orelhas, listras finas na testa e o cantinho dos olhos em marrom; rosto quase todo claro.',
    fazer(g) {
      pinta(g, [[6, 4], [7, 4], [13, 4], [14, 4], [3, 4], [17, 4]], 'x');
      pinta(g, [[8, 4], [8, 5], [12, 4], [12, 5]], 'X');
      pinta(g, [[2, 7], [18, 7]], 'x');
    } },
};

function forma(base, mancha) { const g = base(); mancha.fazer(g); return linhas(g); }
export const MANCHAS = { aurora: MANCHAS_AURORA, luna: MANCHAS_LUNA };
export const FORMAS = {
  aurora: forma(auroraBase, MANCHAS_AURORA.M3),   // escolhida: M3
  luna: forma(lunaBase, MANCHAS_LUNA.M2),         // escolhida: M2
};
export function formaCom(nome, id) {
  return nome === 'aurora' ? forma(auroraBase, MANCHAS_AURORA[id]) : forma(lunaBase, MANCHAS_LUNA[id]);
}

// Cores por papel. Letras = paleta MirnaOS CRT; '#...' = fora da paleta (só para comparar).
export const PALETA = {
  k: '#0a0710', p: '#150b18', s: '#2b1235', V: '#43207a', v: '#6a3bb0',
  l: '#a47ad6', d: '#8a2163', m: '#d5408a', r: '#e3629f',
  // acentos só dos mascotes (fora da paleta da interface)
  G: '#9cc98a', M: '#8d5b52', N: '#5a3532',
};

// Cores escolhidas por Mirna em 2026-12-15: Aurora A4 + Luna L4, olhos verdes / azuis (lilás).
export const CORES_OFICIAIS = {
  aurora: { id: 'A4', contorno: 'd', cores: { k: 'k', a: 'p', b: 'd', w: 'm', e: 'G', p: 'k', g: 'r', n: 'k', c: 'd', x: 'd', X: 'd' } },
  luna: { id: 'L4', contorno: 'd', cores: { k: 'k', a: 'r', b: 'd', w: 'r', e: 'l', p: 'k', g: 'r', n: 'd', c: 'm', x: 'M', X: 'N' } },
};

export const VARIANTES = {
  aurora: [
    { id: 'A1', nome: 'Sombra (atual)', nota: 'Pelo roxo-escuro, branco vira rosa, olhos lilás.', contorno: 'm',
      cores: { k: 'k', a: 's', b: 'd', w: 'r', e: 'l', p: 'k', g: 'r', n: 'k', c: 'd', x: 'V' } },
    { id: 'A2', nome: 'Preto de tubo', nota: 'Pelo no preto puro do fundo, desenho interno em violeta-escuro, olhos magenta acesos.', contorno: 'm',
      cores: { k: 'V', a: 'k', b: 'd', w: 'r', e: 'm', p: 'k', g: 'r', n: 'V', c: 'd', x: 'V' } },
    { id: 'A3', nome: 'Violeta noturno', nota: 'Pelo violeta-escuro, mais visível no fundo; olhos rosa.', contorno: null,
      cores: { k: 'k', a: 'V', b: 'm', w: 'r', e: 'r', p: 'k', g: 'l', n: 'k', c: 'm', x: 'V' } },
    { id: 'A4', nome: 'Duotom do oráculo', nota: 'Só preto e magenta, como o pin do oráculo: branco vira magenta, olhos lilás.', contorno: 'd',
      cores: { k: 'k', a: 'p', b: 'd', w: 'm', e: 'l', p: 'k', g: 'r', n: 'k', c: 'd', x: 'd' } },
    { id: 'A5', nome: 'Natural (fora da paleta)', nota: 'Cores reais de Aurora, só como referência.', contorno: null, fundoClaro: true,
      cores: { k: '#111111', a: '#262626', b: '#6b6b6b', w: '#f2f2f2', e: '#c8d27a', p: '#111111', g: '#ffffff', n: '#111111', c: '#f3b6c4', x: '#262626' } },
  ],
  luna: [
    { id: 'L1', nome: 'Lilás (atual)', nota: 'Pelo lilás, listras violeta-escuro, focinho rosa, anel rosa.', contorno: 'd',
      cores: { k: 'k', a: 'l', b: 'V', w: 'r', e: 'r', p: 'k', g: 'l', n: 'd', c: 'm', x: 'V' } },
    { id: 'L2', nome: 'Rosa claro', nota: 'Pelo todo no rosa (o "branco"), pontas lilás, anel violeta (o mais perto do azul).', contorno: 'd',
      cores: { k: 'k', a: 'r', b: 'l', w: 'r', e: 'v', p: 'k', g: 'l', n: 'd', c: 'm', x: 'l' } },
    { id: 'L3', nome: 'Pontas marcadas', nota: 'Rosto rosa, orelhas e máscara violeta: o desenho de lynx point fica mais forte.', contorno: 'd',
      cores: { k: 'k', a: 'r', b: 'V', w: 'r', e: 'l', p: 'k', g: 'r', n: 'd', c: 'm', x: 'v' } },
    { id: 'L4', nome: 'Duotom do oráculo', nota: 'Só preto, magenta e rosa, par de Aurora A4.', contorno: 'd',
      cores: { k: 'k', a: 'r', b: 'd', w: 'r', e: 'm', p: 'k', g: 'r', n: 'd', c: 'm', x: 'd' } },
    { id: 'L5', nome: 'Natural (fora da paleta)', nota: 'Cores reais de Luna, só como referência.', contorno: null, fundoClaro: true,
      cores: { k: '#2a2a2e', a: '#e9e4e6', b: '#8d8890', w: '#f7f5f5', e: '#69c6e6', p: '#1c1c22', g: '#ffffff', n: '#d9868f', c: '#f3b6c4', x: '#8d8890' } },
  ],
};

// Converte a forma numa grade de cores hex (com contorno externo opcional de 1px).
export function colorir(nome, variante, formaPronta) {
  const forma = formaPronta || FORMAS[nome];
  const hex = c => (c.startsWith('#') ? c : PALETA[c]);
  let g = forma.map(l => [...l].map(c => (c === '.' ? null : hex(variante.cores[c]))));
  if (variante.contorno) {
    const w = g[0].length + 2, h = g.length + 2;
    const base = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => (g[y - 1] || [])[x - 1] ?? null));
    g = base.map((l, y) => l.map((c, x) => c ?? ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => (base[y + b] || [])[x + a]) ? hex(variante.contorno) : null)));
  }
  return g;
}

// Linhas com letras da paleta (variante oficial), para colar no guia.
export function letras(nome, variante) {
  return FORMAS[nome].map(l => [...l].map(c => (c === '.' ? '.' : variante.cores[c])).join(''));
}

if (globalThis.process?.argv[1]?.endsWith('mascotes.mjs')) {   // só no Node; no navegador não roda
  for (const n of ['aurora', 'luna']) for (const id of ['M1', 'M2', 'M3']) console.log(n + ' ' + id + ':\n' + formaCom(n, id).join('\n'));
}
