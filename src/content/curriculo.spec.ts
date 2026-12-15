import { describe, expect, it } from 'vitest';
import { TEXTOS, montarCurriculo, caminhoPdf } from './curriculo';
import { experiencias } from './experiencias';
import { habilidades } from './habilidades';

describe('currículo', () => {
  it('tem texto em português e em inglês para toda experiência do site', () => {
    for (const idioma of ['pt', 'en'] as const) {
      for (const e of experiencias) {
        expect(TEXTOS[idioma].experiencias[e.id], `${idioma}: falta ${e.id}`).toBeDefined();
        expect(TEXTOS[idioma].experiencias[e.id].feitos.length).toBeGreaterThan(0);
      }
      for (const g of habilidades) expect(TEXTOS[idioma].grupos[g.grupo], `${idioma}: falta grupo ${g.grupo}`).toBeDefined();
    }
  });

  it('monta as datas no idioma certo', () => {
    const pt = montarCurriculo('pt');
    const en = montarCurriculo('en');
    expect(pt.experiencias[0].periodo).toBe('jan 2025 - atual');
    expect(en.experiencias[0].periodo).toBe('Jan 2025 - present');
    expect(en.formacao[0].periodo).toBe('2025 - 2027 (expected)');
  });

  it('traz os links de contato, inclusive Lattes e LinkedIn', () => {
    const rotulos = montarCurriculo('pt').links.map(l => l.rotulo);
    expect(rotulos).toEqual(['E-mail', 'Portfólio', 'GitHub', 'LinkedIn', 'Lattes']);
    expect(montarCurriculo('en').links[1].rotulo).toBe('Portfolio');
  });

  it('aponta para um PDF por idioma', () => {
    expect(caminhoPdf('pt')).toBe('/Portfolio/curriculo/Mirna-Medeiros-Curriculo.pdf');
    expect(caminhoPdf('en')).toBe('/Portfolio/curriculo/Mirna-Medeiros-Resume.pdf');
  });
});
