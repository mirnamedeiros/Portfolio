// Currículo em português e em inglês, montado a partir do mesmo conteúdo do site.
// Datas, tecnologias e organizações vêm de experiencias.ts e habilidades.ts; aqui ficam só os textos
// próprios do currículo e a tradução. Mudou uma experiência no site? Atualize o texto dela aqui também
// (o teste curriculo.spec.ts avisa se faltar alguma).
import type { AnoMes } from './types';
import { perfil } from './perfil';
import { experiencias } from './experiencias';
import { habilidades } from './habilidades';

export type Idioma = 'pt' | 'en';

interface TextoExperiencia {
  cargo: string;
  /** Linha da organização, ex.: "Ogov · Contedu" */
  onde: string;
  feitos: string[];
}

interface TextoCurso {
  curso: string;
  instituicao: string;
  inicio: number;
  fim: number;
  /** true = ainda em curso, fim é a previsão */
  previsao?: boolean;
}

interface TextosCurriculo {
  cargo: string;
  local: string;
  resumo: string;
  titulos: { resumo: string; experiencia: string; formacao: string; habilidades: string; links: string };
  atual: string;
  previsao: string;
  tecnologias: string;
  meses: string[];
  grupos: Record<string, string>;
  experiencias: Record<string, TextoExperiencia>;
  formacao: TextoCurso[];
  arquivo: string;
}

const UFRN = 'Universidade Federal do Rio Grande do Norte (UFRN)';

export const TEXTOS: Record<Idioma, TextosCurriculo> = {
  pt: {
    cargo: 'Desenvolvedora Full Stack',
    local: 'Natal, RN · Brasil',
    resumo:
      'Desenvolvedora full stack desde 2023, com foco em Java e Spring no back-end e Vue.js no front-end. Hoje sou programador pleno na Ogov, no Contedu, sistema de contabilidade e gestão para escolas públicas. Antes, desenvolvi sistemas para a Innomotics em parceria com o IMD/UFRN, do banco de dados à interface.',
    titulos: { resumo: 'Resumo', experiencia: 'Experiência', formacao: 'Formação', habilidades: 'Habilidades', links: 'Links' },
    atual: 'atual',
    previsao: 'previsão',
    tecnologias: 'Tecnologias',
    meses: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    grupos: { 'Back-end': 'Back-end', 'Front-end': 'Front-end', 'Bibliotecas de UI': 'Bibliotecas de UI', Design: 'Design' },
    experiencias: {
      ogov: {
        cargo: 'Programador Pleno',
        onde: 'Ogov · Contedu',
        feitos: [
          'Contedu é o sistema de contabilidade e gestão para escolas públicas da Ogov.',
          'Implemento novas funcionalidades, corrijo bugs e integro módulos auxiliares ao sistema principal.',
          'Entrei como programador júnior e fui promovido a pleno.',
        ],
      },
      'innomotics-2026': {
        cargo: 'Desenvolvedora',
        onde: 'Innomotics · parceria IMD/UFRN',
        feitos: [
          'Dois sistemas desenvolvidos em paralelo: InnoFactoryQuote, para precificação de ofertas de fábrica de drives, e InnoTraining, para gestão de competências e treinamentos.',
          'No InnoTraining, implementei a autenticação em dois fatores por e-mail, a tela de dados do usuário e os cadastros administrativos.',
          'Escrevi e revisei histórias de usuário, regras de negócio e casos de teste.',
        ],
      },
      innorisk: {
        cargo: 'Desenvolvedora Júnior',
        onde: 'InnoRisk · pesquisa Innomotics · IMD/UFRN',
        feitos: [
          'Módulo de gestão de riscos e oportunidades por etapa do processo produtivo, com foco em rastreabilidade e previsibilidade financeira.',
          'Atuação full stack, do banco de dados à interface.',
        ],
      },
      innotracker: {
        cargo: 'Desenvolvedora Júnior',
        onde: 'InnoTracker · pesquisa Innomotics · IMD/UFRN',
        feitos: ['Solução para rastrear os marcos do processo de produção, com desenvolvimento full stack.'],
      },
      imd: {
        cargo: 'Desenvolvedora de Software',
        onde: 'DTI · Instituto Metrópole Digital (IMD/UFRN)',
        feitos: ['Manutenção e evolução full stack dos sistemas da Diretoria de TI.'],
      },
    },
    formacao: [
      { curso: 'Bacharelado em Engenharia de Software', instituicao: UFRN, inicio: 2025, fim: 2027, previsao: true },
      { curso: 'Bacharelado em Tecnologia da Informação', instituicao: UFRN, inicio: 2020, fim: 2024 },
    ],
    arquivo: 'Mirna-Medeiros-Curriculo.pdf',
  },
  en: {
    cargo: 'Full Stack Developer',
    local: 'Natal, RN · Brazil',
    resumo:
      'Full stack developer since 2023, focused on Java and Spring on the back end and Vue.js on the front end. I currently work as a mid-level developer at Ogov on Contedu, an accounting and management system for public schools. Before that, I built systems for Innomotics in partnership with IMD/UFRN, from the database to the user interface.',
    titulos: { resumo: 'Summary', experiencia: 'Experience', formacao: 'Education', habilidades: 'Skills', links: 'Links' },
    atual: 'present',
    previsao: 'expected',
    tecnologias: 'Technologies',
    meses: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    grupos: { 'Back-end': 'Back end', 'Front-end': 'Front end', 'Bibliotecas de UI': 'UI libraries', Design: 'Design' },
    experiencias: {
      ogov: {
        cargo: 'Mid-level Developer',
        onde: 'Ogov · Contedu',
        feitos: [
          'Contedu is Ogov\'s accounting and management system for public schools.',
          'I build new features, fix bugs and integrate auxiliary modules into the main system.',
          'Joined as a junior developer and was promoted to mid-level.',
        ],
      },
      'innomotics-2026': {
        cargo: 'Developer',
        onde: 'Innomotics · in partnership with IMD/UFRN',
        feitos: [
          'Two systems developed in parallel: InnoFactoryQuote, for pricing drive factory offers, and InnoTraining, for managing employee skills and training.',
          'On InnoTraining, I implemented email two-factor authentication, the user profile page and the administrative registries.',
          'Wrote and reviewed user stories, business rules and test cases.',
        ],
      },
      innorisk: {
        cargo: 'Junior Developer',
        onde: 'InnoRisk · Innomotics research · IMD/UFRN',
        feitos: [
          'Risk and opportunity management module for each stage of the production process, focused on traceability and financial predictability.',
          'Full stack work, from the database to the user interface.',
        ],
      },
      innotracker: {
        cargo: 'Junior Developer',
        onde: 'InnoTracker · Innomotics research · IMD/UFRN',
        feitos: ['Solution for tracking milestones in the production process, developed full stack.'],
      },
      imd: {
        cargo: 'Software Developer',
        onde: 'IT Department · Metrópole Digital Institute (IMD/UFRN)',
        feitos: ['Full stack maintenance and improvement of the IT Department systems.'],
      },
    },
    formacao: [
      { curso: 'Bachelor\'s in Software Engineering', instituicao: 'Federal University of Rio Grande do Norte (UFRN)', inicio: 2025, fim: 2027, previsao: true },
      { curso: 'Bachelor\'s in Information Technology', instituicao: 'Federal University of Rio Grande do Norte (UFRN)', inicio: 2020, fim: 2024 },
    ],
    arquivo: 'Mirna-Medeiros-Resume.pdf',
  },
};

export interface LinkCurriculo { rotulo: string; texto: string; url: string }

export interface ItemExperiencia { cargo: string; onde: string; periodo: string; feitos: string[]; tecnologias: string }
export interface ItemFormacao { curso: string; instituicao: string; periodo: string }

export interface Curriculo {
  idioma: Idioma;
  nome: string;
  cargo: string;
  local: string;
  links: LinkCurriculo[];
  resumo: string;
  titulos: TextosCurriculo['titulos'];
  experiencias: ItemExperiencia[];
  formacao: ItemFormacao[];
  habilidades: { grupo: string; itens: string }[];
  arquivo: string;
}

const semProtocolo = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/** Monta o currículo pronto para exibir (no site) ou desenhar (no PDF). */
export function montarCurriculo(idioma: Idioma): Curriculo {
  const t = TEXTOS[idioma];
  const mes = (am: AnoMes) => { const [a, m] = am.split('-').map(Number); return `${t.meses[m - 1]} ${a}`; };
  const links: LinkCurriculo[] = [
    { rotulo: 'E-mail', texto: perfil.email, url: `mailto:${perfil.email}` },
    { rotulo: 'Portfólio', texto: semProtocolo(perfil.site), url: perfil.site },
    { rotulo: 'GitHub', texto: semProtocolo(perfil.github), url: perfil.github },
    { rotulo: 'LinkedIn', texto: semProtocolo(perfil.linkedin), url: perfil.linkedin },
    { rotulo: 'Lattes', texto: semProtocolo(perfil.lattes), url: perfil.lattes },
  ];
  if (idioma === 'en') links[1].rotulo = 'Portfolio';
  return {
    idioma,
    nome: perfil.nome,
    cargo: t.cargo,
    local: t.local,
    links,
    resumo: t.resumo,
    titulos: t.titulos,
    experiencias: experiencias.map(e => {
      const x = t.experiencias[e.id];
      return {
        cargo: x.cargo,
        onde: x.onde,
        periodo: `${mes(e.inicio)} - ${e.fim ? mes(e.fim) : t.atual}`,
        feitos: x.feitos,
        tecnologias: e.tecnologias.length ? `${t.tecnologias}: ${e.tecnologias.join(', ')}` : '',
      };
    }),
    formacao: t.formacao.map(c => ({
      curso: c.curso,
      instituicao: c.instituicao,
      periodo: `${c.inicio} - ${c.fim}${c.previsao ? ` (${t.previsao})` : ''}`,
    })),
    habilidades: habilidades.map(g => ({ grupo: t.grupos[g.grupo] ?? g.grupo, itens: g.itens.join(', ') })),
    arquivo: t.arquivo,
  };
}

/** Caminho público do PDF (gerado por scripts/gerar-curriculo.ts antes do build). */
// BASE_URL vem do base do vite.config (/Portfolio/)
export const caminhoPdf = (idioma: Idioma) => `${import.meta.env.BASE_URL}curriculo/${TEXTOS[idioma].arquivo}`;
