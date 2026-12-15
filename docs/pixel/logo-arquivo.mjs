// Gera docs/logo-mirna-exe.svg: a logo da barra (ao lado do MIRNA.EXE) num arquivo para abrir em qualquer editor.
// Uso: node docs/pixel/logo-arquivo.mjs
import { writeFileSync } from 'node:fs';
import { gataRanzinza, PALETAS, comContorno, COR_CONTORNO, LOGO_OFICIAL } from './ranzinza.mjs';

const ESCALA = 12;
const cores = PALETAS[LOGO_OFICIAL.paleta].cores;
const g = comContorno(gataRanzinza(LOGO_OFICIAL.forma));
const w = g[0].length, h = g.length;
let r = '';
g.forEach((l, y) => {
  let x = 0;
  while (x < w) {
    const c = l[x];
    let n = 1;
    while (x + n < w && l[x + n] === c) n++;
    if (c !== '.') r += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${c === 'D' ? COR_CONTORNO : cores[c]}"/>`;
    x += n;
  }
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * ESCALA}" height="${h * ESCALA}" shape-rendering="crispEdges">${r}</svg>\n`;
writeFileSync(new URL('../logo-mirna-exe.svg', import.meta.url), svg);
console.log(`docs/logo-mirna-exe.svg ${w}x${h} pixels, ${w * ESCALA}x${h * ESCALA} na tela`);
