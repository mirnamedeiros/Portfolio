<script setup lang="ts">
import BarraTarefas from '@/components/BarraTarefas.vue';
import SecaoAbertura from '@/secoes/SecaoAbertura.vue';
import SecaoExperiencia from '@/secoes/SecaoExperiencia.vue';
import SecaoProjetos from '@/secoes/SecaoProjetos.vue';
import SecaoHabilidades from '@/secoes/SecaoHabilidades.vue';
import SecaoFormacao from '@/secoes/SecaoFormacao.vue';
import ModalCurriculo from '@/components/ModalCurriculo.vue';
import SecaoContato from '@/secoes/SecaoContato.vue';
import RodapeSite from '@/secoes/RodapeSite.vue';
</script>

<template>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>

  <!-- filtro duotom invertido da identidade: prints viram tela de fósforo -->
  <svg width="0" height="0" style="position: absolute" aria-hidden="true" focusable="false">
    <filter id="duotom" color-interpolation-filters="sRGB">
      <feColorMatrix type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 1 0" />
      <feComponentTransfer>
        <feFuncR type="table" tableValues="0.89 0.83 0.40 0.04" />
        <feFuncG type="table" tableValues="0.38 0.25 0.12 0.03" />
        <feFuncB type="table" tableValues="0.62 0.54 0.45 0.06" />
      </feComponentTransfer>
    </filter>
  </svg>

  <BarraTarefas />
  <main id="conteudo" tabindex="-1">
    <SecaoAbertura />
    <SecaoExperiencia />
    <SecaoProjetos />
    <SecaoHabilidades />
    <SecaoFormacao />
    <SecaoContato />
  </main>
  <RodapeSite />
  <ModalCurriculo />
</template>
