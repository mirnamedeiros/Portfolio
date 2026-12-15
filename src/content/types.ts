// Formato de todo o conteúdo do site. Mudar um texto = mexer só em src/content.

/** Ano-mês, ex.: '2025-01' */
export type AnoMes = `${number}-${number}`;

export interface Organizacao {
  nome: string;
  url?: string;
}

export interface SubProjeto {
  nome: string;
  resumo: string;
}

export interface Experiencia {
  id: string;
  cargo: string;
  /** Cargo anterior na mesma empresa, quando houve promoção */
  cargoAnterior?: string;
  org: Organizacao;
  /** Produto em que trabalho dentro da empresa */
  produto?: string;
  /** Parceiro do projeto (ex.: a universidade) */
  parceria?: Organizacao;
  tipo: string;
  inicio: AnoMes;
  /** null = em andamento */
  fim: AnoMes | null;
  resumo: string;
  projetos?: SubProjeto[];
  feitos: string[];
  /** Nomes canônicos de habilidades.ts, para o "onde usei" funcionar */
  tecnologias: string[];
}

export type Area = 'front' | 'back' | 'design';
export type TipoLink = 'Código' | 'Site' | 'Protótipo';

export interface Projeto {
  id: string;
  nome: string;
  destaque: boolean;
  area: Area[];
  resumo: string;
  detalhe?: string;
  imagem: string;
  tecnologias: string[];
  links: [{ tipo: TipoLink; url: string }, ...{ tipo: TipoLink; url: string }[]];
}

export interface GrupoHabilidades {
  grupo: string;
  itens: string[];
}

export interface Curso {
  curso: string;
  status: 'Em curso' | 'Concluído';
  quando: string;
  resumo: string;
}

export interface Fala {
  gata: 'aurora' | 'luna';
  texto: string;
}

export interface Perfil {
  nome: string;
  /** Nome do "sistema" na barra de tarefas */
  marca: string;
  cargo: string;
  local: string;
  inicioCarreira: AnoMes;
  foco: string[];
  resumo: string;
  email: string;
  github: string;
  linkedin: string;
  /** Currículo Lattes (CNPq) */
  lattes: string;
  /** Endereço do portfólio */
  site: string;
}
