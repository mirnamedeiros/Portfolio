<script setup lang="ts">
// Logo do MIRNA.EXE: a gata ranzinza (só a cabeça, com orelhas, tons roxo-escuros), com contorno externo.
// A arte fica em docs/pixel/ranzinza.mjs; o favicon é a silhueta dela (docs/pixel/favicon.mjs).
import { gataRanzinza, PALETAS, comContorno, COR_CONTORNO, LOGO_OFICIAL } from '../../docs/pixel/ranzinza.mjs';
import { svgDaGrade } from '@/utils/pixel';

const cores = PALETAS[LOGO_OFICIAL.paleta].cores;
const svg = svgDaGrade(comContorno(gataRanzinza(LOGO_OFICIAL.forma)), c => (c === 'D' ? COR_CONTORNO : cores[c] ?? null));
</script>

<template>
  <span class="ico logo" v-html="svg" />
</template>
