import { describe, expect, it } from 'vitest';
import { ondeUsei, tecnologiasSemHabilidade } from './ondeUsei';
import { experiencias } from '@/content/experiencias';
import { projetos } from '@/content/projetos';
import { habilidades } from '@/content/habilidades';

describe('ondeUsei', () => {
  it('acha Java no trabalho e no SwapTales', () => {
    const u = ondeUsei('Java', experiencias, projetos);
    expect(u.experiencias.map(e => e.id)).toContain('ogov');
    expect(u.projetos.map(p => p.id)).toEqual(['swaptales']);
    expect(u.total).toBe(u.experiencias.length + u.projetos.length);
  });

  it('toda tecnologia citada existe na lista de habilidades (senão o "onde usei" quebra)', () => {
    const todas = habilidades.flatMap(g => g.itens);
    expect(tecnologiasSemHabilidade(todas, experiencias, projetos)).toEqual([]);
  });
});
