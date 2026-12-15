import type { GrupoHabilidades } from './types';

// Sem barra de nível: o site mostra onde cada tecnologia foi usada de verdade.
export const habilidades: GrupoHabilidades[] = [
  { grupo: 'Back-end', itens: ['Java', 'Spring', 'PostgreSQL', 'MySQL'] },
  { grupo: 'Front-end', itens: ['Vue.js', 'JavaScript', 'TypeScript', 'Angular', 'JSP', 'Thymeleaf', 'HTML', 'CSS'] },
  { grupo: 'Bibliotecas de UI', itens: ['Vuetify', 'Bootstrap', 'Tailwind CSS'] },
  { grupo: 'Design', itens: ['Figma'] },
];

export const notas: Record<string, string> = {
  Java: 'A linguagem que mais uso, com APIs RESTful.',
  Spring: 'Spring e Spring Boot para APIs RESTful.',
  Angular: 'Conhecimento básico.',
  'Tailwind CSS': 'Usado junto com Vue.js.',
  Figma: 'Prototipação de projetos web e mobile.',
};
