import { onMounted, ref } from 'vue';

const CHAVE = 'mirnaos-tubo';

/** Efeito de tela antiga (linhas de varredura e vinheta). Lembra a escolha da pessoa. */
export function useTubo() {
  const ligado = ref(true);

  function aplicar(on: boolean) {
    ligado.value = on;
    document.body.classList.toggle('crt', on);
    try { localStorage.setItem(CHAVE, on ? '1' : '0'); } catch { /* modo privado */ }
  }

  onMounted(() => {
    let salvo: string | null = null;
    try { salvo = localStorage.getItem(CHAVE); } catch { /* modo privado */ }
    aplicar(salvo !== '0');
  });

  return { ligado, alternar: () => aplicar(!ligado.value) };
}
