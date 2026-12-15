<script setup lang="ts">
import { computed } from 'vue';
import { CORES, ICONES } from '../../docs/pixel/icones.mjs';
import { svgDaGrade } from '@/utils/pixel';

const props = defineProps<{ nome: string }>();
const svg = computed(() => svgDaGrade(ICONES[props.nome], c => CORES[c] ?? null));
</script>

<template>
  <span class="ico" v-html="svg" />
</template>
