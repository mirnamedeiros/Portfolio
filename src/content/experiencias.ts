import type { Experiencia, Organizacao } from './types';

const OGOV: Organizacao = { nome: 'Ogov', url: 'https://ogov.com.br/' };
const INNOMOTICS: Organizacao = { nome: 'Innomotics', url: 'https://www.innomotics.com/hub/en/br/pt' };
const IMD_UFRN: Organizacao = { nome: 'IMD/UFRN' };

// Ordem: em andamento primeiro, depois do mais recente para o mais antigo.
export const experiencias: Experiencia[] = [
  {
    id: 'ogov',
    cargo: 'Programador pleno',
    cargoAnterior: 'Programador júnior',
    org: OGOV,
    produto: 'Contedu',
    tipo: 'Emprego',
    inicio: '2025-01',
    fim: null,
    resumo: 'Contedu, o sistema de contabilidade e gestão para escolas públicas da Ogov.',
    feitos: [
      'Implemento novas funcionalidades e corrijo bugs no sistema principal.',
      'Integro módulos auxiliares ao sistema principal.',
      'Back-end em Java, Spring e PostgreSQL; front-end em JSP e JavaScript, com Vue.js em serviços específicos.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JSP', 'JavaScript', 'Vue.js'],
  },
  {
    id: 'innomotics-2026',
    cargo: 'Desenvolvedora',
    org: INNOMOTICS,
    parceria: IMD_UFRN,
    tipo: 'Bolsa · dois projetos em paralelo',
    inicio: '2026-03',
    fim: '2026-11',
    resumo: 'Dois sistemas da Innomotics desenvolvidos ao mesmo tempo, em parceria com o IMD/UFRN.',
    projetos: [
      {
        nome: 'InnoFactoryQuote',
        resumo: 'Precificação das ofertas de fábrica de drives, do projeto identificado à oferta finalizada: fluxo entre Vendas, Engenharia e Controladoria, liberações técnicas, fórum de discussão, histórico, Kanban e exportação para Excel.',
      },
      {
        nome: 'InnoTraining',
        resumo: 'Gestão de competências e treinamentos dos colaboradores: cada cargo define os conhecimentos e treinamentos exigidos, com agendamentos, certificados, alertas de vencimento e dashboard.',
      },
    ],
    feitos: [
      'No InnoTraining, trabalhei na autenticação em dois fatores por e-mail, na tela de dados do usuário e nos cadastros administrativos (áreas, job families, cargos, conhecimentos, job profiles, treinamentos e empresas).',
      'Escrevi e revisei histórias de usuário, regras de negócio e casos de teste nos documentos de visão.',
    ],
    tecnologias: [],
  },
  {
    id: 'innorisk',
    cargo: 'Desenvolvedora júnior',
    org: { nome: 'InnoRisk' },
    parceria: IMD_UFRN,
    tipo: 'Bolsa de pesquisa · Innomotics',
    inicio: '2025-05',
    fim: '2025-12',
    resumo: 'Módulo de gestão de riscos e oportunidades dentro do InnoTracker.',
    feitos: [
      'Identificar, monitorar e mitigar riscos por etapa do processo produtivo.',
      'Foco em rastreabilidade e previsibilidade financeira.',
      'Atuação full stack, do banco à interface.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'Thymeleaf'],
  },
  {
    id: 'innotracker',
    cargo: 'Desenvolvedora júnior',
    org: { nome: 'InnoTracker' },
    parceria: IMD_UFRN,
    tipo: 'Bolsa de pesquisa · Innomotics',
    inicio: '2024-05',
    fim: '2024-12',
    resumo: 'Rastreamento de marcos do processo produtivo da Innomotics.',
    feitos: [
      'Desenvolvimento full stack da solução de rastreamento.',
      'Back-end em Java, Spring Boot e PostgreSQL; front-end em JavaScript, HTML, CSS e Thymeleaf.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'Thymeleaf'],
  },
  {
    id: 'imd',
    cargo: 'Desenvolvedora de software',
    org: { nome: 'DTI · IMD' },
    tipo: 'Bolsa de apoio técnico',
    inicio: '2023-06',
    fim: '2024-05',
    resumo: 'Manutenção dos sistemas da Diretoria de TI do Instituto Metrópole Digital.',
    feitos: [
      'Manutenção full stack dos sistemas da DTI.',
      'Back-end em Java, Spring Boot e PostgreSQL; front-end em JavaScript, HTML, CSS, Thymeleaf e Vue.js.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'Thymeleaf', 'Vue.js'],
  },
];
