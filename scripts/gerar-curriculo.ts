// Gera os PDFs do currículo (português e inglês) em public/curriculo, a partir de src/content/curriculo.ts.
// Roda antes do dev e do build: npm run curriculo
// Texto de verdade (selecionável e legível por sistemas de recrutamento), fonte Helvetica, A4.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { jsPDF } from 'jspdf';
import { montarCurriculo, type Curriculo, type Idioma } from '../src/content/curriculo';

// Cores da identidade, em tons que funcionam impressos
const TINTA: [number, number, number] = [29, 20, 36];
const SUAVE: [number, number, number] = [92, 74, 104];
const DESTAQUE: [number, number, number] = [138, 33, 99]; // magenta-escuro
const VIOLETA: [number, number, number] = [67, 32, 122]; // violeta-escuro

const MARGEM = 40;
const LARGURA = 595.28;
const ALTURA = 841.89;
const UTIL = LARGURA - MARGEM * 2;

function gerar(cv: Curriculo): ArrayBuffer {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  doc.setProperties({ title: `${cv.nome} · ${cv.cargo}`, author: cv.nome, subject: cv.cargo, keywords: 'Java, Spring, Vue.js, full stack' });
  let y = MARGEM;

  const cabe = (altura: number) => {
    if (y + altura > ALTURA - MARGEM) { doc.addPage(); y = MARGEM; }
  };
  const fonte = (estilo: 'normal' | 'bold' | 'italic', tam: number, cor = TINTA) => {
    doc.setFont('helvetica', estilo);
    doc.setFontSize(tam);
    doc.setTextColor(...cor);
  };
  const paragrafo = (texto: string, tam: number, recuo = 0, cor = TINTA, estilo: 'normal' | 'italic' = 'normal') => {
    fonte(estilo, tam, cor);
    const linhas: string[] = doc.splitTextToSize(texto, UTIL - recuo);
    const alt = tam * 1.3;
    linhas.forEach(l => { cabe(alt); doc.text(l, MARGEM + recuo, y + tam); y += alt; });
  };
  const titulo = (texto: string) => {
    cabe(60); // título nunca fica sozinho no pé da página
    y += 10;
    fonte('bold', 11, DESTAQUE);
    doc.text(texto.toUpperCase(), MARGEM, y + 11, { charSpace: 1 });
    y += 17;
    doc.setDrawColor(...DESTAQUE);
    doc.setLineWidth(0.8);
    doc.line(MARGEM, y, MARGEM + UTIL, y);
    y += 9;
  };

  // Cabeçalho
  fonte('bold', 26, VIOLETA);
  doc.text(cv.nome.toUpperCase(), MARGEM, y + 24, { charSpace: 1 });
  y += 34;
  fonte('bold', 12, DESTAQUE);
  doc.text(cv.cargo.toUpperCase(), MARGEM, y + 12, { charSpace: 0.6 });
  fonte('normal', 10, SUAVE);
  doc.text(cv.local, MARGEM + UTIL, y + 12, { align: 'right' });
  y += 24;

  // Links em duas linhas, clicáveis
  fonte('normal', 9.5, TINTA);
  let x = MARGEM;
  cv.links.forEach(l => {
    const rot = `${l.rotulo}: `;
    const larg = doc.getTextWidth(rot) + doc.getTextWidth(l.texto);
    if (x + larg > MARGEM + UTIL) { x = MARGEM; y += 14; }
    fonte('bold', 9.5, SUAVE);
    doc.text(rot, x, y + 9.5);
    const xt = x + doc.getTextWidth(rot);
    fonte('normal', 9.5, VIOLETA);
    doc.textWithLink(l.texto, xt, y + 9.5, { url: l.url });
    x = xt + doc.getTextWidth(l.texto) + 16;
  });
  y += 18;

  titulo(cv.titulos.resumo);
  paragrafo(cv.resumo, 10);

  titulo(cv.titulos.experiencia);
  cv.experiencias.forEach((e, i) => {
    cabe(60);
    if (i) y += 6;
    fonte('bold', 10.5, TINTA);
    doc.text(e.cargo, MARGEM, y + 10.5);
    fonte('normal', 9.5, SUAVE);
    doc.text(e.periodo, MARGEM + UTIL, y + 10.5, { align: 'right' });
    y += 14;
    paragrafo(e.onde, 9.5, 0, DESTAQUE);
    y += 1;
    e.feitos.forEach(f => {
      fonte('normal', 9.5, TINTA);
      cabe(13);
      doc.text('·', MARGEM + 2, y + 9.5);
      paragrafo(f, 9.5, 10);
    });
    if (e.tecnologias) paragrafo(e.tecnologias, 9, 10, SUAVE, 'italic');
  });

  titulo(cv.titulos.formacao);
  cv.formacao.forEach((c, i) => {
    cabe(30);
    if (i) y += 6;
    fonte('bold', 10.5, TINTA);
    doc.text(c.curso, MARGEM, y + 10.5);
    fonte('normal', 9.5, SUAVE);
    doc.text(c.periodo, MARGEM + UTIL, y + 10.5, { align: 'right' });
    y += 14;
    paragrafo(c.instituicao, 9.5, 0, DESTAQUE);
  });

  titulo(cv.titulos.habilidades);
  cv.habilidades.forEach(h => {
    cabe(14);
    fonte('bold', 9.5, TINTA);
    const rot = `${h.grupo}: `;
    doc.text(rot, MARGEM, y + 9.5);
    const larg = doc.getTextWidth(rot);
    fonte('normal', 9.5, TINTA);
    const linhas: string[] = doc.splitTextToSize(h.itens, UTIL - larg);
    linhas.forEach((l, j) => { if (j) cabe(13); doc.text(l, MARGEM + larg, y + 9.5); y += 13; });
  });

  return doc.output('arraybuffer');
}

const pasta = fileURLToPath(new URL('../public/curriculo/', import.meta.url));
mkdirSync(pasta, { recursive: true });
for (const idioma of ['pt', 'en'] as Idioma[]) {
  const cv = montarCurriculo(idioma);
  writeFileSync(pasta + cv.arquivo, Buffer.from(gerar(cv)));
  console.log(`public/curriculo/${cv.arquivo}`);
}
