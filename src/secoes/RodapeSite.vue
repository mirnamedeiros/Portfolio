<script setup lang="ts">
import { perfil } from '@/content/perfil';
import { useCurriculo } from '@/composables/useCurriculo';

const { abrir } = useCurriculo();
</script>

<template>
  <footer class="rodape">
    <p>{{ perfil.marca }} v3 · {{ perfil.local }} · feito com Vue</p>
    <button class="cv" type="button" aria-haspopup="dialog" @click="abrir">curriculo.pdf</button>
  </footer>
</template>

<style scoped>
.rodape { max-width: var(--largura); margin: 0 auto; padding: 20px 24px 32px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center;
  box-shadow: inset 0 var(--moldura) 0 var(--sombra); }
p { margin: 0; color: var(--lilas); }
/* discreto: o currículo é para uso de Mirna, não um destaque do portfólio */
.cv { background: none; border: 0; cursor: pointer; color: var(--violeta); font-family: var(--f-ui); font-size: 20px; text-transform: uppercase;
  min-height: 40px; padding: 0 8px; }
.cv:hover { color: var(--rosa); }
</style>
