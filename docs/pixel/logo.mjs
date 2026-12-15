// Logo de MIRNA.EXE: gata em silhueta, uma cor só (x), com olhos vazados (.).
// 'o' = olho aceso (só na variante com olhos coloridos). Inspirado num gato "pão" em pixel, redesenhado.

export const LOGOS = {
  L3: {
    nome: 'Espiando de gravata',
    nota: 'Cabeça e patinhas por cima da barra, com gravata-borboleta arredondada vazada. Uma cor só.',
    grade: [
      '..x........x..',
      '..xx......xx..',
      '..xxxxxxxxxx..',
      '.xxxxxxxxxxxx.',
      '.xx.xxxxxx.xx.',
      '.xx.xxxxxx.xx.',
      '.xxxxxxxxxxxx.',
      '..xx..xx..xx..',
      '..xx......xx..',
      '..xx..xx..xx..',
      '..xxxxxxxxxx..',
      '.xxx......xxx.',
      'xxxxxxxxxxxxxx',
    ],
  },
  L3B: {
    nome: 'Espiando de gravata escura',
    nota: 'A mesma, com a gravata-borboleta escura em vez de vazada.',
    detalhe: '#0a0710',
    grade: [
      '..x........x..',
      '..xx......xx..',
      '..xxxxxxxxxx..',
      '.xxxxxxxxxxxx.',
      '.xx.xxxxxx.xx.',
      '.xx.xxxxxx.xx.',
      '.xxxxxxxxxxxx.',
      '..xxbbxxbbxx..',
      '..xxbbbbbbxx..',
      '..xxbbxxbbxx..',
      '..xxxxxxxxxx..',
      '.xxx......xxx.',
      'xxxxxxxxxxxxxx',
    ],
  },
  L12: {
    nome: 'Sentada, tudo vazado',
    nota: 'Gata sentada de frente, orelhas grandes, olhos em anel e rabo no chão. Olhos e gravata recortados. Uma cor só.',
    grade: [
      '.........x........',
      '.x......xx........',
      '.xx....xxx........',
      '.xxx..xxxx........',
      'xxxxxxxxxxx.......',
      'xx..xxx..xx.......',
      'x.xx.x.xx.x.......',
      'x.xx.x.xx.x.......',
      'xx..xxx..xx.......',
      'xxxxxxxxxxx.......',
      'xxxxxxxxxxx.......',
      'xx..xxx..xx.......',
      'xx.......xx.......',
      'xx..xxx..xxx......',
      'xxxxxxxxxxxx......',
      'xxxxxxxxxxxx......',
      'xxxxxxxxxxxxxxxxxx',
      '.xxxxxxxxxx.......',
    ],
  },
  L12B: {
    nome: 'Sentada, olhos lilás e gravata escura',
    nota: 'A mesma, com olhos em anel lilás e gravata-borboleta escura.',
    olho: '#a47ad6',
    detalhe: '#0a0710',
    grade: [
      '.........x........',
      '.x......xx........',
      '.xx....xxx........',
      '.xxx..xxxx........',
      'xxxxxxxxxxx.......',
      'xxooxxxooxx.......',
      'xoxxoxoxxox.......',
      'xoxxoxoxxox.......',
      'xxooxxxooxx.......',
      'xxxxxxxxxxx.......',
      'xxxxxxxxxxx.......',
      'xxbbxxxbbxx.......',
      'xxbbbbbbbxx.......',
      'xxbbxxxbbxxx......',
      'xxxxxxxxxxxx......',
      'xxxxxxxxxxxx......',
      'xxxxxxxxxxxxxxxxxx',
      '.xxxxxxxxxx.......',
    ],
  },
};

/** Grade com cores: x -> cor, o -> cor do olho, . -> vazio */
export function colorirLogo(grade, cor, corOlho = null, corDetalhe = null) {
  return grade.map(l => [...l].map(c => (c === 'x' ? cor : c === 'o' ? corOlho : c === 'b' ? corDetalhe : null)));
}

if (globalThis.process?.argv[1]?.endsWith('logo.mjs')) {
  for (const [id, l] of Object.entries(LOGOS)) {
    const w = new Set(l.grade.map(r => r.length));
    console.log(id, l.nome, 'larguras:', [...w].join(','), 'altura:', l.grade.length);
  }
}
