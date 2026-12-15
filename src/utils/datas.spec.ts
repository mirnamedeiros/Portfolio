import { describe, expect, it } from 'vitest';
import { anosDesde, duracao, rotuloMes } from './datas';

const hoje = new Date(2026, 11, 15); // dez 2026

describe('datas', () => {
  it('formata o mês', () => {
    expect(rotuloMes('2025-01')).toBe('jan 2025');
    expect(rotuloMes('2026-11')).toBe('nov 2026');
  });

  it('conta os dois meses das pontas', () => {
    expect(duracao('2024-05', '2024-12')).toBe('8 meses');
    expect(duracao('2025-01', '2025-12')).toBe('1 ano');
    expect(duracao('2026-03', '2026-11')).toBe('9 meses');
    expect(duracao('2023-06', '2024-05')).toBe('1 ano');
  });

  it('usa hoje quando ainda está em andamento', () => {
    expect(duracao('2025-01', null, hoje)).toBe('2 anos');
    expect(duracao('2025-05', null, hoje)).toBe('1 ano e 8 meses');
  });

  it('singular e plural', () => {
    expect(duracao('2025-01', '2025-01')).toBe('1 mês');
    expect(duracao('2024-01', '2025-02')).toBe('1 ano e 2 meses');
  });

  it('anos completos de carreira', () => {
    expect(anosDesde('2023-06', hoje)).toBe(3);
  });
});
