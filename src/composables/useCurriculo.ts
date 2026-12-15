import { ref } from 'vue';

// Estado do modal do currículo, compartilhado entre o botão que abre e o modal.
const aberto = ref(false);

export function useCurriculo() {
  return { aberto, abrir: () => { aberto.value = true; }, fechar: () => { aberto.value = false; } };
}
