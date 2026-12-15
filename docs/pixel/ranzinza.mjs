// Gata ranzinza e fofa (só a cabeça, com orelhas ou antenas), desenho próprio inspirado num gato pixel de olhar emburrado.
// Gerada por regras (forma, contorno, luz e sombra) e depois recebe os detalhes do rosto à mão.
// Papéis: k contorno · s sombra · b base · c claro · h brilho · o olho · g brilho do olho · n nariz · w bochecha

const W = 30, H = 32;

function mascara(forma, suave = false) {
  const m = Array.from({ length: H }, () => Array(W).fill(false));
  const set = (x, y) => { if (x >= 0 && x < W && y >= 0 && y < H) m[y][x] = true; };
  // cabeça: elipse larga
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = (x + 0.5 - 15) / 11.5, dy = (y + 0.5 - 14.5) / 8.5;
    if (dx * dx + dy * dy <= 1) set(x, y);
  }
  // orelhas pontudas, um pouco abertas para fora
  const orelha = (topo, base0, base1, y0, y1) => {
    for (let y = y0; y <= y1; y++) {
      const t = (y - y0) / (y1 - y0);
      const a = Math.round(topo + (base0 - topo) * t), b = Math.round(topo + (base1 - topo) * t);
      for (let x = Math.min(a, b); x <= Math.max(a, b); x++) set(x, y);
    }
  };
  if (forma === 'antenas') {
    // anteninhas de 3px, abrindo um pouco para fora, como na referência
    const haste = [[0, 4], [1, 4], [2, 4], [3, 5], [4, 5], [5, 6], [6, 7], [7, 7], [8, 8]];
    haste.forEach(([y, x0]) => { for (let x = x0; x < x0 + 3; x++) { set(x, y); set(29 - x, y); } });
  } else {
    if (suave) {
      // base das orelhas sem o degrau para fora: a lateral desce reta da orelha para a cabeça
      orelha(6, 4, 12, 1, 9);
      orelha(23, 17, 25, 1, 9);
      [[4, 10], [25, 10]].forEach(([x, y]) => set(x, y));
    } else {
      orelha(6, 3, 12, 1, 9);
      orelha(23, 17, 26, 1, 9);
    }
    [[6, 1], [7, 1], [22, 1], [23, 1]].forEach(([x, y]) => set(x, y));
  }
  // tufos das bochechas (pelo arrepiado dos lados)
  [[3, 13], [3, 15], [26, 13], [26, 15], [4, 18], [25, 18]].forEach(([x, y]) => set(x, y));
  // tufinhos no alto da cabeça
  [[13, 5], [15, 4], [17, 5]].forEach(([x, y]) => set(x, y));
  // só a cabeça: sem busto
  if (false) for (let y = 21; y < H; y++) {
    const meia = 9 + Math.floor((y - 21) / 4);
    for (let x = 15 - meia; x < 15 + meia; x++) set(x, y);
  }
  return m;
}

export function gataRanzinza(forma = 'orelhas', olhos = 'fechados', suave = false) {
  const m = mascara(forma, suave);
  const g = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => (m[y][x] ? 'b' : '.')));
  const dentro = (x, y) => m[y]?.[x];
  // contorno: pixel da forma que encosta no vazio
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!m[y][x]) continue;
    const borda = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !dentro(x + a, y + b) && !(y + b >= H));
    if (borda) g[y][x] = 'k';
  }
  const pinta = (pts, c) => pts.forEach(([x, y]) => { if (g[y]?.[x] && g[y][x] !== '.' && g[y][x] !== 'k') g[y][x] = c; });
  const cada = (cond, c) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (cond(x, y)) pinta([[x, y]], c); };

  // luz vem de cima à direita: claro no alto da cabeça, sombra embaixo à esquerda
  const nx = x => (x + 0.5 - 15) / 11.5, ny = y => (y + 0.5 - 14.5) / 8.5;
  cada((x, y) => y <= 20 && nx(x) * 0.55 - ny(y) * 0.85 > 0.5, 'c');          // borda de luz da cabeça
  cada((x, y) => y <= 20 && -nx(x) * 0.55 + ny(y) * 0.85 > 0.62, 's');        // borda de sombra da cabeça
  cada((x, y) => y >= 24 && x >= 19 + Math.floor((31 - y) / 3), 'c');        // luz no ombro direito
  cada((x, y) => y >= 17 && y <= 20 && (x <= 6 || x >= 24), 's');      // sombra sob as bochechas
  cada((x, y) => y >= 21 && x <= 14 - (y - 21) / 2, 's');             // corpo: lado esquerdo na sombra
  cada((x, y) => y === 21 && x >= 9 && x <= 21, 's');                 // sombra do queixo
  cada((x, y) => y >= 22 && y <= 23 && x >= 12 && x <= 18, 's');
  // miolo das orelhas e pontinhas brilhando
  pinta([[6, 4], [6, 5], [7, 6], [7, 7], [23, 4], [23, 5], [22, 6], [22, 7]], 's');
  if (forma === 'antenas') pinta([[5, 1], [24, 1]], 'h'); else pinta([[6, 2], [23, 2]], 'h');
  pinta([[7, 9], [5, 11]], 'h');
  pinta([[16, 6], [19, 8], [24, 11]], 'h');

  // Olho de gata 7x4 (anel escuro, pupila larga encostada no topo, íris com o canto de cima e a base mais claros).
  // O direito é o espelho do esquerdo.
  const olhoDeGata = (OLHO) => [[5, false], [18, true]].forEach(([x0, espelho]) => OLHO.forEach((l, dy) =>
    [...(espelho ? [...l].reverse().join('') : l)].forEach((c, dx) => { if (c !== '.') pinta([[x0 + dx, 12 + dy]], c); })));
  if (olhos === 'bravos') {
    // Aurora: o mesmo olho, com a pálpebra caindo no canto de dentro (cara de raiva) e sobrancelha franzida descendo para o meio
    pinta([[5, 11], [6, 11], [7, 11], [24, 11], [23, 11], [22, 11]], 's');
    olhoDeGata(['kkkkk..', 'kLLkkkk', 'kookkok', '.kLLLk.']);
  } else if (olhos === 'redondos') {
    // Luna (como a siamesa da referência): olho redondo 7x4 com anel escuro, pupila larga encostada no topo,
    // íris azul com o canto de cima e a parte de baixo mais claros (L); sem sobrancelha. O direito é o espelho do esquerdo.
    const OLHO = ['.kkkkk.', 'kLLkkok', 'kookkLk', '.kLLLk.'];
    olhoDeGata(OLHO);
  } else {
    // sobrancelhas emburradas (descem para o meio)
    pinta([[7, 11], [8, 11], [9, 12], [10, 12]], 's');
    pinta([[22, 11], [21, 11], [20, 12], [19, 12]], 's');
    // olhos meio fechados: pálpebra reta em cima, íris escura, brilho
    const olho = x0 => {
      pinta([[x0, 13], [x0 + 1, 13], [x0 + 2, 13], [x0 + 3, 13], [x0 + 4, 13]], 'k');
      pinta([[x0, 14], [x0 + 1, 14], [x0 + 2, 14], [x0 + 3, 14], [x0 + 4, 14]], 'o');
      pinta([[x0 + 1, 15], [x0 + 2, 15], [x0 + 3, 15]], 'k');
    };
    olho(6); olho(19);
    pinta([[7, 14], [20, 14]], 'g');
  }

  // nariz e boca em "w"
  pinta([[14, 16], [15, 16]], 'n');
  pinta([[14, 17], [15, 17]], 's');
  pinta([[12, 18], [13, 18], [16, 18], [17, 18]], 's');
  pinta([[11, 17], [18, 17]], 's');
  // bochechas e pontinhos do bigode
  pinta([[8, 17], [9, 17], [20, 17], [21, 17]], 'w');
  pinta([[7, 18], [9, 18], [20, 18], [22, 18]], 's');
  const linhas = g.map(l => l.join(''));
  while (linhas.length && /^\.+$/.test(linhas.at(-1))) linhas.pop();
  return linhas;
}

export const PALETAS = {
  R1: { nome: 'Roxa', nota: 'Pelo violeta, luz lilás, sombra violeta-escuro; olhos e brilhos em rosa.',
    cores: { k: '#0a0710', s: '#43207a', b: '#6a3bb0', c: '#a47ad6', h: '#e3629f', o: '#2b1235', g: '#e3629f', n: '#d5408a', w: '#8a2163' } },
  R2: { nome: 'Roxa escura', nota: 'Um tom abaixo: pelo violeta-escuro, luz violeta. Mais discreta, combina com o fundo do tubo.',
    cores: { k: '#0a0710', s: '#2b1235', b: '#43207a', c: '#6a3bb0', h: '#a47ad6', o: '#0a0710', g: '#e3629f', n: '#d5408a', w: '#8a2163' } },
  R3: { nome: 'Lilás', nota: 'Pelo lilás, sombra violeta, brilhos em rosa. A mais clara.',
    cores: { k: '#0a0710', s: '#6a3bb0', b: '#a47ad6', c: '#a47ad6', h: '#e3629f', o: '#2b1235', g: '#e3629f', n: '#8a2163', w: '#d5408a' } },
};

/** Soma 1px de contorno externo ('D') em volta da forma: o contorno interno é quase preto e sumiria no fundo escuro. */
export function comContorno(base) {
  const v = (x, y) => { const c = (base[y] || '')[x]; return c && c !== '.' ? c : null; };
  return Array.from({ length: base.length + 2 }, (_, y) => Array.from({ length: base[0].length + 2 }, (_, x) => {
    const c = v(x - 1, y - 1);
    if (c) return c;
    return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => v(x - 1 + a, y - 1 + b)) ? 'D' : '.';
  }).join(''));
}

/** Cor do contorno externo. */
export const COR_CONTORNO = '#43207a';

/** Versão oficial (escolhida em 2026-12-15): só a cabeça, com orelhas, tons roxo-escuros. */
export const LOGO_OFICIAL = { forma: 'orelhas', paleta: 'R2' };

/** Silhueta da versão oficial, uma cor só (para o favicon): 'x' preenchido, '.' vazio. */
export function silhuetaOficial() {
  return gataRanzinza(LOGO_OFICIAL.forma).map(l => l.replace(/[^.]/g, 'x'));
}

// ---- Aurora e Luna com a cabeça da logo ----
// Cada pixel da cabeça vira uma região (pelo, mancha) e mantém o papel de luz e sombra.
// Regiões: 'f' pelo principal · 'm' mancha (branco de Aurora em magenta, marrom de Luna) · 'i' miolo da orelha
const MIOLO_ORELHA = [[6, 4], [6, 5], [7, 6], [7, 7], [23, 4], [23, 5], [22, 6], [22, 7]];
// As manchas seguem as das mascotes atuais (docs/pixel/mascotes.mjs, Aurora M3 e Luna M2), passadas da grade de 21
// colunas para esta de 30 (cada coluna antiga vale ~1,4 nova; testa, olhos e focinho alinhados linha a linha).
const tem = (lista, x, y) => lista.some(([a, b]) => a === x && b === y);
const AURORA_FAIXA = [[13, 7], [13, 8], [14, 8], [13, 9], [14, 9], [14, 10], [15, 10], [14, 11], [15, 11], [15, 12]];
const AURORA_ORELHA = [[4, 8], [5, 8], [24, 8], [25, 8]];
const LUNA_PINTAS = [[10, 7], [19, 7], [6, 8], [10, 8], [13, 8], [16, 8], [19, 8], [23, 8], [4, 9], [5, 9], [6, 9]];
const REGIAO = {
  // Aurora (frajola, M3): pelo escuro; faixinha torta na testa (o "1"), pontinha da orelha, e branco do focinho para baixo,
  // começando um pouco mais alto à direita do nariz
  aurora: (x, y) => {
    if (tem(AURORA_FAIXA, x, y) || tem(AURORA_ORELHA, x, y)) return 'm';
    if (y >= 16) return 'm';
    if (y === 15 && x >= 15 && x <= 18) return 'm';
    return 'f';
  },
  // Luna (ragdoll, M2): testa e orelhas marrons com pintinhas escuras e um risco claro no meio; entre os olhos uma cunha clara;
  // embaixo do olho direito (lado de quem olha) o marrom desce mais, com marrom escuro na ponta
  luna: (x, y) => {
    if (y <= 11) {
      if (y >= 6 && (x === 14 || x === 15)) return 'f';
      return tem(LUNA_PINTAS, x, y) ? 'x' : 'm';
    }
    if (y <= 14) return x >= 12 && x <= 17 ? 'f' : (x <= 2 || x >= 27) ? 'f' : 'm';
    if (y === 15) return (x >= 9 && x <= 18) || x <= 2 || x >= 27 ? 'f' : 'm';
    if (y === 16 || y === 17) return x >= 23 && x <= 24 ? 'x' : x >= 20 && x <= 26 ? 'm' : 'f';
    if (y === 18) return x >= 25 && x <= 26 ? 'x' : 'f';
    return 'f';
  },
};
const TONS = {
  // claro = c/h, base = b, sombra = s
  aurora: { f: { c: '#2b1235', b: '#150b18', s: '#0a0710' }, m: { c: '#e3629f', b: '#d5408a', s: '#8a2163' },
    olho: '#9cc98a', olhoClaro: '#c6e4b6', brilho: '#0a0710', nariz: '#0a0710', bochecha: '#e3629f', orelha: '#8a2163' },
  luna: { f: { c: '#e3629f', b: '#e3629f', s: '#d5408a' }, m: { c: '#8d5b52', b: '#8d5b52', s: '#5a3532' }, x: { c: '#5a3532', b: '#5a3532', s: '#5a3532' },
    olho: '#5fb4e3', olhoClaro: '#a8dcf4', brilho: '#0a0710', nariz: '#8a2163', bochecha: '#d5408a', orelha: '#8a2163' },
};

/** A cabeça da logo pintada como Aurora ou Luna: grade de cores ('#...' ou null), já com contorno externo magenta-escuro, como as mascotes atuais. */
export function mascoteRanzinza(nome) {
  // olho de gata: redondo em Luna, bravo em Aurora
  const base = gataRanzinza('orelhas', nome === 'luna' ? 'redondos' : 'bravos', true);
  const t = TONS[nome];
  const g = base.map((l, y) => [...l].map((c, x) => {
    if (c === '.') return null;
    if (c === 'k') return '#0a0710';
    if (c === 'o') return t.olho;
    if (c === 'L') return t.olhoClaro ?? t.olho;
    if (c === 'g') return t.brilho;
    if (c === 'n') return t.nariz;
    if (c === 'w') return t.bochecha;
    if (MIOLO_ORELHA.some(([a, b]) => a === x && b === y)) return t.orelha;
    const tom = t[REGIAO[nome](x, y)];
    return c === 's' ? tom.s : c === 'c' || c === 'h' ? tom.c : tom.b;
  }));
  // contorno externo
  const tem = (x, y) => !!(g[y] && g[y][x]);
  return Array.from({ length: g.length + 2 }, (_, y) => Array.from({ length: g[0].length + 2 }, (_, x) => {
    if (tem(x - 1, y - 1)) return g[y - 1][x - 1];
    return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => tem(x - 1 + a, y - 1 + b)) ? '#8a2163' : null;
  }));
}

if (globalThis.process?.argv[1]?.endsWith('ranzinza.mjs')) console.log(gataRanzinza().join('\n'));
