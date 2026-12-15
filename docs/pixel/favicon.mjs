// Gera public/favicon.svg com a logo colorida (a mesma da barra, docs/logo-mirna-exe.svg), centralizada num quadrado.
// Uso: node docs/pixel/favicon.mjs
// Escolha de Mirna (2026-12-15): a logo inteira no favicon, em vez da silhueta.
import { writeFileSync } from 'node:fs';
import { gataRanzinza, PALETAS, comContorno, COR_CONTORNO, LOGO_OFICIAL } from './ranzinza.mjs';

const cores = PALETAS[LOGO_OFICIAL.paleta].cores;
const grade = comContorno(gataRanzinza(LOGO_OFICIAL.forma));
const w = grade[0].length;
const h = grade.length;
const lado = Math.max(w, h);
const dx = Math.floor((lado - w) / 2), dy = Math.floor((lado - h) / 2);
let r = '';
grade.forEach((l, y) => {
  let x = 0;
  while (x < w) {
    const c = l[x];
    let n = 1;
    while (x + n < w && l[x + n] === c) n++;
    if (c !== '.') r += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${c === 'D' ? COR_CONTORNO : cores[c]}"/>`;
    x += n;
  }
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" shape-rendering="crispEdges"><g transform="translate(${dx} ${dy})">${r}</g></svg>\n`;
writeFileSync(new URL('../../public/favicon.svg', import.meta.url), svg);
console.log(`favicon.svg ${w}x${h} em ${lado}x${lado}`);
