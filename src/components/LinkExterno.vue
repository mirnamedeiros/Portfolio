<script setup lang="ts">
// Link que abre em nova aba e avisa isso para leitor de tela.
defineProps<{ href: string; sobre?: string }>();
</script>

<template>
  <a :href="href" target="_blank" rel="noopener"><slot /> <span aria-hidden="true">↗</span><span class="sr"><template v-if="sobre"> {{ sobre }}</template> (abre em nova aba)</span></a>
</template>
