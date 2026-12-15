<script setup lang="ts">
withDefaults(defineProps<{ titulo: string; tag?: string; divisas?: boolean }>(), { tag: 'div', divisas: false });
</script>

<template>
  <component :is="tag" class="janela">
    <div class="barra">
      <span class="bloco" />
      <span class="titulo">{{ titulo }}</span>
      <span v-if="divisas" class="divisas" aria-hidden="true">&lt;&lt;&lt;</span>
    </div>
    <div class="miolo"><slot /></div>
  </component>
</template>
