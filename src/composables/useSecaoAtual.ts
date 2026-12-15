import { onBeforeUnmount, onMounted, ref } from 'vue';

/** Id da seção que está no meio da tela, para marcar na barra de tarefas */
export function useSecaoAtual(seletor = 'main > section[id]') {
  const atual = ref('inicio');
  let obs: IntersectionObserver | undefined;

  onMounted(() => {
    obs = new IntersectionObserver(
      entradas => entradas.forEach(e => { if (e.isIntersecting) atual.value = e.target.id; }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll(seletor).forEach(s => obs!.observe(s));
  });
  onBeforeUnmount(() => obs?.disconnect());

  return atual;
}
