import type { AnoMes } from '@/content/types';

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** Mês absoluto (ano*12 + mês) para fazer conta */
export const mesAbsoluto = (s: AnoMes): number => {
  const [a, m] = s.split('-').map(Number);
  return a * 12 + (m - 1);
};
export const mesDeData = (d: Date): number => d.getFullYear() * 12 + d.getMonth();

/** '2025-01' -> 'jan 2025' */
export const rotuloMes = (s: AnoMes): string => {
  const [a, m] = s.split('-').map(Number);
  return `${MESES[m - 1]} ${a}`;
};

/** Duração com os dois meses incluídos: jan–dez = 1 ano */
export function duracao(inicio: AnoMes, fim: AnoMes | null, hoje = new Date()): string {
  const total = (fim ? mesAbsoluto(fim) : mesDeData(hoje)) - mesAbsoluto(inicio) + 1;
  const anos = Math.floor(total / 12);
  const meses = total % 12;
  const partes = [];
  if (anos) partes.push(`${anos} ${anos > 1 ? 'anos' : 'ano'}`);
  if (meses) partes.push(`${meses} ${meses > 1 ? 'meses' : 'mês'}`);
  return partes.join(' e ') || 'menos de 1 mês';
}

/** Anos completos desde o início da carreira */
export const anosDesde = (inicio: AnoMes, hoje = new Date()): number =>
  Math.floor((mesDeData(hoje) - mesAbsoluto(inicio)) / 12);
