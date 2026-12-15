<script setup lang="ts">
defineProps<{ itens: string[] }>();
</script>

<template>
  <ul v-if="itens.length" class="tags" aria-label="Tecnologias">
    <li v-for="t in itens" :key="t">{{ t }}</li>
  </ul>
</template>
