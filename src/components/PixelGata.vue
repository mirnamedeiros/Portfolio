<script setup lang="ts">
// Aurora e Luna desenhadas com a cabeça da logo (docs/pixel/ranzinza.mjs), escolhidas em 2026-12-15.
import { computed } from 'vue';
import { mascoteRanzinza } from '../../docs/pixel/ranzinza.mjs';
import { svgDaGrade } from '@/utils/pixel';

const props = defineProps<{ nome: 'aurora' | 'luna' }>();
const svg = computed(() => svgDaGrade(mascoteRanzinza(props.nome)));
</script>

<template>
  <div class="arte" v-html="svg" />
</template>
