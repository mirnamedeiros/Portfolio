<script setup lang="ts">
defineProps<{ id: string; titulo: string; arquivo: string }>();
</script>

<template>
  <header class="cabeca">
    <h2 :id="id">{{ titulo }}</h2>
    <span class="arquivo-nome" aria-hidden="true">{{ arquivo }}</span>
    <p v-if="$slots.default" class="contagem"><slot /></p>
  </header>
</template>

<style scoped>
.cabeca { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 16px; margin-bottom: 24px; }
h2 { font-size: 44px; color: var(--magenta); text-transform: uppercase; }
.arquivo-nome { font-family: var(--f-ui); font-size: 20px; color: var(--violeta); text-transform: uppercase; }
.contagem { flex-basis: 100%; color: var(--lilas); margin: 0; }
@media (max-width: 600px) { h2 { font-size: 40px; } }
</style>
