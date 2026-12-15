<script setup lang="ts">
import CabecaSecao from '@/components/CabecaSecao.vue';
import PixelIcone from '@/components/PixelIcone.vue';
import { formacao } from '@/content/formacao';
</script>

<template>
  <section id="formacao" aria-labelledby="titulo-form">
    <CabecaSecao id="titulo-form" titulo="Formação" arquivo="formacao.txt" />
    <ul class="formacao">
      <li v-for="f in formacao" :key="f.curso" class="painel">
        <PixelIcone nome="capelo" />
        <div>
          <span class="rotulo" :class="{ apagado: f.status === 'Concluído' }">{{ f.status }}</span>
          <h3>{{ f.curso }}</h3>
          <p class="quando">{{ f.quando }}</p>
          <p>{{ f.resumo }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.formacao { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
li { display: flex; gap: 16px; align-items: flex-start; box-shadow: inset 0 0 0 var(--moldura) var(--magenta-escuro); }
li > :deep(.ico) { width: 48px; margin-top: 4px; }
h3 { font-size: 28px; text-transform: uppercase; margin: 10px 0 2px; }
.quando { color: var(--lilas); font-size: 20px; }
@media (max-width: 860px) { .formacao { grid-template-columns: 1fr; } }
</style>
