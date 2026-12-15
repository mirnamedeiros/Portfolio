// A pixel art fica em docs/pixel (compartilhada com o guia de identidade), em JS puro.
declare module '*/docs/pixel/icones.mjs' {
  export const CORES: Record<string, string>;
  export const ICONES: Record<string, string[]>;
}
declare module '*/docs/pixel/mascotes.mjs' {
  export interface Variante { id: string; contorno: string | null; cores: Record<string, string> }
  export const CORES_OFICIAIS: { aurora: Variante; luna: Variante };
  export function colorir(nome: 'aurora' | 'luna', variante: Variante, formaPronta?: string[]): (string | null)[][];
}
declare module '*/docs/pixel/mascotes.mjs' {
  export const FORMAS: { aurora: string[]; luna: string[] };
}
declare module '*/docs/pixel/ranzinza.mjs' {
  export function gataRanzinza(forma?: 'orelhas' | 'antenas', olhos?: 'fechados' | 'bravos' | 'redondos', suave?: boolean): string[];
  export const PALETAS: Record<string, { nome: string; nota: string; cores: Record<string, string> }>;
  export function comContorno(base: string[]): string[];
  export const COR_CONTORNO: string;
  export const LOGO_OFICIAL: { forma: 'orelhas' | 'antenas'; paleta: string };
  export function silhuetaOficial(): string[];
  export function mascoteRanzinza(nome: 'aurora' | 'luna'): (string | null)[][];
}
