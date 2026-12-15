import type { Projeto } from './types';
import swaptales from '@/assets/projetos/swaptales.png';
import expoculture from '@/assets/projetos/expoculture-site.png';
import tarefas from '@/assets/projetos/projeto-angular-imagem.png';
import petcare from '@/assets/projetos/petcare-mockup.png';
import petlove from '@/assets/projetos/petlove-mockup.png';
import flixmania from '@/assets/projetos/flixmania-home.png';

// destaque: true aparece na grade; false vai para a pasta arquivo/
export const projetos: Projeto[] = [
  {
    id: 'swaptales', nome: 'SwapTales', destaque: true, area: ['front', 'back'],
    resumo: 'Sistema de trocas, vendas e empréstimos de livros.',
    detalhe: 'Front-end em Vue.js com Bootstrap e Vuetify; back-end em Java, Spring e MySQL.',
    imagem: swaptales,
    tecnologias: ['Vue.js', 'JavaScript', 'Vuetify', 'Bootstrap', 'Java', 'Spring', 'MySQL'],
    links: [{ tipo: 'Código', url: 'https://github.com/mirnamedeiros/swaptales-frontend' }],
  },
  {
    id: 'expoculture', nome: 'ExpoCulture', destaque: true, area: ['front', 'design'],
    resumo: 'Site para encontrar atividades culturais em Natal-RN, do protótipo no Figma ao código.',
    detalhe: 'Feito na disciplina de Desenvolvimento de Sistemas Web I. Protótipo no Figma convertido em HTML, CSS e JavaScript.',
    imagem: expoculture,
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
    imagem: tarefas,
    tecnologias: ['Angular', 'TypeScript', 'HTML', 'CSS'],
    links: [{ tipo: 'Site', url: 'https://mirnamedeiros.github.io/todo-list-angular/' }],
  },
  {
    id: 'petcare', nome: 'PetCare', destaque: false, area: ['design'],
    resumo: 'Protótipo de carteira de saúde digital para pets.',
    detalhe: 'Feito na disciplina de Projetos de Interface de Usuário.',
    imagem: petcare,
    tecnologias: ['Figma'],
    links: [{ tipo: 'Protótipo', url: 'https://mirnamedeiros.github.io/PetCare/' }],
  },
  {
    id: 'petlove', nome: 'PetLove', destaque: false, area: ['design'],
    resumo: 'Protótipo de agendamento de consultas para clínica veterinária ou petshop.',
    imagem: petlove,
    tecnologias: ['Figma'],
    links: [{ tipo: 'Protótipo', url: 'https://mirnamedeiros.github.io/PetLove/' }],
  },
  {
    id: 'flixmania', nome: 'FlixMania', destaque: false, area: ['front'],
    resumo: 'Página de streaming de filmes e séries.',
    detalhe: 'Feita com HTML, CSS e Bootstrap.',
    imagem: flixmania,
    tecnologias: ['HTML', 'CSS', 'Bootstrap'],
    links: [{ tipo: 'Site', url: 'http://flixmania.site/' }],
  },
];
