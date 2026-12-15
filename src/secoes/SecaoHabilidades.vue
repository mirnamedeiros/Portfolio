<script setup lang="ts">
import { computed, ref } from 'vue';
import CabecaSecao from '@/components/CabecaSecao.vue';
import JanelaRetro from '@/components/JanelaRetro.vue';
import { habilidades, notas } from '@/content/habilidades';
import { experiencias } from '@/content/experiencias';
import { projetos } from '@/content/projetos';
import { ondeUsei } from '@/utils/ondeUsei';
import { rotuloMes } from '@/utils/datas';
import { useProjetosFiltro } from '@/composables/useProjetosFiltro';

const escolhida = ref('Java');
const usos = computed(() => ondeUsei(escolhida.value, experiencias, projetos));
const total = (t: string) => ondeUsei(t, experiencias, projetos).total;
const { mostrarArquivo } = useProjetosFiltro();
</script>

<template>
  <section id="habilidades" aria-labelledby="titulo-hab">
    <CabecaSecao id="titulo-hab" titulo="Habilidades" arquivo="inventario.exe">Escolha uma tecnologia para ver onde ela foi usada.</CabecaSecao>
    <div class="inventario">
      <div class="grupos">
        <div v-for="g in habilidades" :key="g.grupo">
          <h3>{{ g.grupo }}</h3>
          <div class="itens">
            <button v-for="t in g.itens" :key="t" type="button" class="item" :aria-pressed="escolhida === t" @click="escolhida = t">
              {{ t }}<span v-if="total(t)" class="n" :aria-label="`${total(t)} usos`">{{ total(t) }}</span>
            </button>
          </div>
        </div>
      </div>

      <JanelaRetro class="detalhe" :titulo="escolhida" aria-live="polite">
        <div class="painel">
          <p v-if="notas[escolhida]">{{ notas[escolhida] }}</p>
          <template v-if="usos.experiencias.length">
            <h4>No trabalho</h4>
            <ul class="usos">
              <li v-for="e in usos.experiencias" :key="e.id">
                <a :href="`#exp-${e.id}`">{{ e.org.nome }}</a>
                <span class="muted">{{ e.cargo.toLowerCase() }} · {{ rotuloMes(e.inicio) }} → {{ e.fim ? rotuloMes(e.fim) : 'hoje' }}</span>
              </li>
            </ul>
          </template>
          <template v-if="usos.projetos.length">
            <h4>Em projetos</h4>
            <ul class="usos">
              <li v-for="p in usos.projetos" :key="p.id">
                <a :href="`#proj-${p.id}`" @click="!p.destaque && mostrarArquivo()">{{ p.nome }}</a>
                <span class="muted">{{ p.resumo }}</span>
              </li>
            </ul>
          </template>
          <p v-if="!usos.total" class="muted">Usei em estudos e projetos que ainda não estão aqui.</p>
        </div>
      </JanelaRetro>
    </div>
  </section>
</template>

<style scoped>
.inventario { display: grid; grid-template-columns: 1.3fr 1fr; gap: 24px; align-items: start; }
.grupos { display: grid; gap: 20px; }
h3 { font-size: 22px; text-transform: uppercase; color: var(--lilas); margin-bottom: 8px; }
.itens { display: flex; flex-wrap: wrap; gap: 8px; }
.item { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 14px; cursor: pointer; border: 0;
  font-family: var(--f-ui); font-size: 23px; text-transform: uppercase; background: var(--painel); color: var(--rosa); box-shadow: inset 0 0 0 2px var(--violeta-escuro); }
.item:has(.n) { padding-right: 6px; }
.n { min-width: 26px; height: 26px; display: grid; place-items: center; background: var(--sombra); color: var(--lilas); font-size: 18px; }
.item:hover { box-shadow: inset 0 0 0 2px var(--magenta); }
.item[aria-pressed="true"] { background: var(--magenta); color: var(--tubo); box-shadow: none; }
.item[aria-pressed="true"] .n { background: var(--tubo); color: var(--magenta); }
.detalhe { position: sticky; top: calc(var(--barra-h) + 20px); }
h4 { font-size: 20px; text-transform: uppercase; color: var(--magenta); margin: 12px 0 6px; }
.usos { display: grid; gap: 12px; }
.usos li { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 12px; row-gap: 2px; font-size: 21px; }
.usos a { font-family: var(--f-ui); font-size: 22px; text-transform: uppercase; }
@media (max-width: 860px) { .inventario { grid-template-columns: 1fr; } .detalhe { position: static; } }
</style>
