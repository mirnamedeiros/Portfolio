import type { Experiencia, Projeto } from '@/content/types';

export interface Usos {
  experiencias: Experiencia[];
  projetos: Projeto[];
  total: number;
}

/** Onde uma tecnologia aparece no trabalho e nos projetos */
export function ondeUsei(tec: string, experiencias: Experiencia[], projetos: Projeto[]): Usos {
  const e = experiencias.filter(x => x.tecnologias.includes(tec));
  const p = projetos.filter(x => x.tecnologias.includes(tec));
  return { experiencias: e, projetos: p, total: e.length + p.length };
}

/** Tecnologias citadas em experiências ou projetos que não estão na lista de habilidades */
export function tecnologiasSemHabilidade(todas: string[], experiencias: Experiencia[], projetos: Projeto[]): string[] {
  const usadas = new Set([...experiencias, ...projetos].flatMap(x => x.tecnologias));
  return [...usadas].filter(t => !todas.includes(t)).sort();
}
