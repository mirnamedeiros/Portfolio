// Todo o conteúdo do portfólio num lugar só. Na versão em Vue, isto vira src/data/*.ts.
// Fonte: site antigo (index.html da raiz). Telefone e idade ficaram de fora de propósito.

export const PERFIL = {
  nome: 'Mirna Medeiros',
  cargo: 'Desenvolvedora full stack',
  local: 'Natal-RN',
  inicioCarreira: '2023-06',
  foco: ['Java', 'Spring', 'Vue.js'],
  resumo: 'Construo sistemas web de ponta a ponta: APIs em Java e Spring com PostgreSQL no back-end, e telas em Vue.js, JavaScript e JSP no front. Hoje trabalho no sistema de gestão contábil e educacional de escolas públicas da Contedu e no módulo de riscos do InnoRisk.',
  email: 'mirna@mirnamedeiros.dev',
  github: 'https://github.com/mirnamedeiros',
  githubUsuario: 'mirnamedeiros',
};

// tecnologias: sempre com o nome canônico de HABILIDADES, para o "onde usei" funcionar
export const EXPERIENCIAS = [
  {
    id: 'contedu', cargo: 'Programadora júnior', org: 'Contedu', tipo: 'Emprego',
    inicio: '2025-01', fim: null,
    resumo: 'Sistema de contabilidade e gestão para escolas públicas.',
    feitos: [
      'Implemento novas funcionalidades e corrijo bugs no sistema principal.',
      'Integro módulos auxiliares ao sistema principal.',
      'Back-end em Java, Spring e PostgreSQL; front-end em JSP e JavaScript, com Vue.js em serviços específicos.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JSP', 'JavaScript', 'Vue.js'],
  },
  {
    id: 'innorisk', cargo: 'Desenvolvedora júnior', org: 'InnoRisk', tipo: 'Bolsa de pesquisa · UFRN × Innomotics',
    inicio: '2025-05', fim: null,
    resumo: 'Módulo de gestão de riscos e oportunidades dentro do InnoTracker.',
    feitos: [
      'Identificar, monitorar e mitigar riscos por etapa do processo produtivo.',
      'Foco em rastreabilidade e previsibilidade financeira.',
      'Atuação full stack, do banco à interface.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'Thymeleaf'],
  },
  {
    id: 'innotracker', cargo: 'Desenvolvedora júnior', org: 'InnoTracker', tipo: 'Bolsa de pesquisa · UFRN × Innomotics',
    inicio: '2024-05', fim: '2024-12',
    resumo: 'Rastreamento de marcos do processo produtivo da Innomotics.',
    feitos: [
      'Desenvolvimento full stack da solução de rastreamento.',
      'Back-end em Java, Spring Boot e PostgreSQL; front-end em JavaScript, HTML, CSS e Thymeleaf.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'Thymeleaf'],
  },
  {
    id: 'imd', cargo: 'Desenvolvedora de software', org: 'DTI · IMD', tipo: 'Bolsa de apoio técnico',
    inicio: '2023-06', fim: '2024-05',
    resumo: 'Manutenção dos sistemas da Diretoria de TI do Instituto Metrópole Digital.',
    feitos: [
      'Manutenção full stack dos sistemas da DTI.',
      'Back-end em Java, Spring Boot e PostgreSQL; front-end em JavaScript, HTML, CSS, Thymeleaf e Vue.js.',
    ],
    tecnologias: ['Java', 'Spring', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS', 'Thymeleaf', 'Vue.js'],
  },
];

// area: front | back | design (um projeto pode ter várias)
export const PROJETOS = [
  {
    id: 'swaptales', nome: 'SwapTales', destaque: true, area: ['front', 'back'],
    resumo: 'Sistema de trocas, vendas e empréstimos de livros.',
    detalhe: 'Front-end em Vue.js com Bootstrap e Vuetify; back-end em Java, Spring e MySQL.',
    imagem: '../src/assets/projetos/swaptales.png',
    tecnologias: ['Vue.js', 'JavaScript', 'Vuetify', 'Bootstrap', 'Java', 'Spring', 'MySQL'],
    links: [{ tipo: 'Código', url: 'https://github.com/mirnamedeiros/swaptales-frontend' }],
  },
  {
    id: 'expoculture', nome: 'ExpoCulture', destaque: true, area: ['front', 'design'],
    resumo: 'Site para encontrar atividades culturais em Natal-RN, do protótipo no Figma ao código.',
    detalhe: 'Feito na disciplina de Desenvolvimento de Sistemas Web I. Protótipo no Figma convertido em HTML, CSS e JavaScript.',
    imagem: '../src/assets/projetos/expoculture-site.png',
    tecnologias: ['Figma', 'HTML', 'CSS', 'JavaScript'],
    links: [
      { tipo: 'Site', url: 'https://mirnamedeiros.github.io/ExpoCulture/' },
      { tipo: 'Protótipo', url: 'https://www.figma.com/proto/BkJ9f8IyF69z9LT311uXPs/ExpoCulture?type=design&node-id=1-2&scaling=scale-down-width&page-id=0%3A1' },
    ],
  },
  {
    id: 'tarefas', nome: 'Lista de tarefas', destaque: true, area: ['front'],
    resumo: 'Lista para adicionar, editar e remover tarefas, salva no navegador.',
    detalhe: 'Projeto para praticar Angular, com TypeScript, HTML e CSS. Os dados ficam no Local Storage.',
    imagem: '../src/assets/projetos/projeto-angular-imagem.png',
    tecnologias: ['Angular', 'TypeScript', 'HTML', 'CSS'],
    links: [{ tipo: 'Site', url: 'https://mirnamedeiros.github.io/todo-list-angular/' }],
  },
  {
    id: 'petcare', nome: 'PetCare', destaque: false, area: ['design'],
    resumo: 'Protótipo de carteira de saúde digital para pets.',
    detalhe: 'Feito na disciplina de Projetos de Interface de Usuário.',
    imagem: '../src/assets/projetos/petcare-mockup.png',
    tecnologias: ['Figma'],
    links: [{ tipo: 'Protótipo', url: 'https://mirnamedeiros.github.io/PetCare/' }],
  },
  {
    id: 'petlove', nome: 'PetLove', destaque: false, area: ['design'],
    resumo: 'Protótipo de agendamento de consultas para clínica veterinária ou petshop.',
    detalhe: '',
    imagem: '../src/assets/projetos/petlove-mockup.png',
    tecnologias: ['Figma'],
    links: [{ tipo: 'Protótipo', url: 'https://mirnamedeiros.github.io/PetLove/' }],
  },
  {
    id: 'flixmania', nome: 'FlixMania', destaque: false, area: ['front'],
    resumo: 'Página de streaming de filmes e séries.',
    detalhe: 'Feita com HTML, CSS e Bootstrap.',
    imagem: '../src/assets/projetos/flixmania-home.png',
    tecnologias: ['HTML', 'CSS', 'Bootstrap'],
    links: [{ tipo: 'Site', url: 'http://flixmania.site/' }],
  },
];

// Sem barra de nível: o que importa é onde a tecnologia foi usada de verdade.
export const HABILIDADES = [
  { grupo: 'Back-end', itens: ['Java', 'Spring', 'PostgreSQL', 'MySQL'] },
  { grupo: 'Front-end', itens: ['Vue.js', 'JavaScript', 'TypeScript', 'Angular', 'JSP', 'Thymeleaf', 'HTML', 'CSS'] },
  { grupo: 'Bibliotecas de UI', itens: ['Vuetify', 'Bootstrap', 'Tailwind CSS'] },
  { grupo: 'Design', itens: ['Figma'] },
];

// Contexto extra de cada tecnologia (do texto do site antigo)
export const NOTAS = {
  'Java': 'A linguagem que mais uso, com APIs RESTful.',
  'Spring': 'Spring e Spring Boot para APIs RESTful.',
  'Angular': 'Conhecimento básico.',
  'Tailwind CSS': 'Usado junto com Vue.js.',
  'Figma': 'Prototipação de projetos web e mobile.',
};

export const FORMACAO = [
  { curso: 'Bacharelado em Engenharia de Software', status: 'Em curso', quando: 'Previsão: 2026',
    resumo: 'Práticas de desenvolvimento de software, arquitetura e gestão de projetos.' },
  { curso: 'Bacharelado em Tecnologia da Informação', status: 'Concluído', quando: '2024',
    resumo: 'Formação em TI com ênfase em desenvolvimento de software.' },
];

// Falas das gatas no painel de abertura. Informação primeiro, piada depois.
export const FALAS = [
  { gata: 'aurora', texto: 'Ela é full stack: Java e Spring no back-end, Vue.js no front.' },
  { gata: 'luna', texto: 'Desde 2023 em sistemas de verdade: escolas públicas, indústria e universidade.' },
  { gata: 'aurora', texto: 'Os projetos estão logo abaixo. Os de faculdade ficam no arquivo.' },
  { gata: 'luna', texto: 'Quer falar com ela? O e-mail está no fim da página.' },
  { gata: 'aurora', texto: 'Ah: o forró lofi é obrigatório durante o deploy.' },
];
