import { ref } from 'vue';
import type { Area } from '@/content/types';

// Estado compartilhado: a seção de habilidades pode abrir o arquivo/ de projetos.
const area = ref<Area | 'todos'>('todos');
const arquivoAberto = ref(false);

export function useProjetosFiltro() {
  return {
    area,
    arquivoAberto,
    mostrarArquivo() { area.value = 'todos'; arquivoAberto.value = true; },
  };
}
