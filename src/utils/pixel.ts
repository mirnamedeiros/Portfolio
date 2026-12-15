/** Grade de pixel art -> SVG com um <rect> por trecho de mesma cor (nítido em qualquer tamanho) */
export function svgDaGrade(grade: (string | null)[][] | string[], cor: (c: string) => string | null = c => c): string {
  const linhas = grade.map(l => (typeof l === 'string' ? [...l] : l));
  const h = linhas.length;
  const w = Math.max(...linhas.map(l => l.length));
  let r = '';
  linhas.forEach((l, y) => {
    let x = 0;
    while (x < w) {
      const c = l[x] ?? null;
      let n = 1;
      while (x + n < w && (l[x + n] ?? null) === c) n++;
      const f = c && c !== '.' ? cor(c) : null;
      if (f) r += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${f}"/>`;
      x += n;
    }
  });
  return `<svg class="px" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${r}</svg>`;
}
