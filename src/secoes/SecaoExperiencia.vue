<script setup lang="ts">
import CabecaSecao from '@/components/CabecaSecao.vue';
import ListaTags from '@/components/ListaTags.vue';
import LinkExterno from '@/components/LinkExterno.vue';
import { experiencias } from '@/content/experiencias';
import { perfil } from '@/content/perfil';
import { duracao, rotuloMes } from '@/utils/datas';

const ativas = experiencias.filter(e => !e.fim).length;
</script>

<template>
  <section id="experiencia" aria-labelledby="titulo-exp">
    <CabecaSecao id="titulo-exp" titulo="Experiência" arquivo="missoes.log">
      {{ experiencias.length }} experiências · {{ ativas }} em andamento · desde {{ rotuloMes(perfil.inicioCarreira) }}
    </CabecaSecao>
    <ol class="linha-tempo">
      <li v-for="e in experiencias" :id="`exp-${e.id}`" :key="e.id" class="missao" :class="{ ativa: !e.fim }">
        <div class="quando">
          <span class="periodo">{{ rotuloMes(e.inicio) }} → {{ e.fim ? rotuloMes(e.fim) : 'hoje' }}</span>
          <span class="dur">{{ duracao(e.inicio, e.fim) }}</span>
        </div>
        <article class="painel">
          <span class="rotulo" :class="{ apagado: e.fim }">{{ e.fim ? 'Concluída' : 'Em andamento' }}</span>
          <h3>
            {{ e.cargo }} <span class="em">·
              <LinkExterno v-if="e.org.url" :href="e.org.url" :sobre="`site da ${e.org.nome}`">{{ e.org.nome }}</LinkExterno>
              <template v-else>{{ e.org.nome }}</template></span>
          </h3>
          <p class="tipo">
            {{ e.tipo }}<template v-if="e.produto"> · produto: {{ e.produto }}</template><template v-if="e.parceria"> · com {{ e.parceria.nome }}</template>
          </p>
          <p v-if="e.cargoAnterior" class="tipo">Entrei como {{ e.cargoAnterior.toLowerCase() }}.</p>
          <p>{{ e.resumo }}</p>
          <ul v-if="e.projetos" class="subprojetos">
            <li v-for="p in e.projetos" :key="p.nome"><h4>{{ p.nome }}</h4><p>{{ p.resumo }}</p></li>
          </ul>
          <ListaTags :itens="e.tecnologias" />
          <details>
            <summary>O que eu fiz</summary>
            <ul class="feitos"><li v-for="f in e.feitos" :key="f">{{ f }}</li></ul>
          </details>
        </article>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.linha-tempo { display: grid; gap: 20px; position: relative; }
.linha-tempo::before { content: ''; position: absolute; left: 200px; top: 8px; bottom: 8px; width: var(--u); background: var(--sombra); }
.missao { display: grid; grid-template-columns: 180px 1fr; gap: 40px; position: relative; }
.missao::before { content: ''; position: absolute; left: 194px; top: 14px; width: 16px; height: 16px; background: var(--magenta-escuro); box-shadow: 0 0 0 4px var(--tubo); }
.missao.ativa::before { background: var(--magenta); }
.quando { text-align: right; padding-top: 6px; display: grid; gap: 2px; align-content: start; }
.periodo { font-family: var(--f-ui); font-size: 22px; text-transform: uppercase; }
.dur { color: var(--lilas); font-size: 20px; }
.painel { box-shadow: inset 0 0 0 var(--moldura) var(--magenta-escuro); }
.ativa .painel { box-shadow: inset 0 0 0 var(--moldura) var(--magenta); }
h3 { font-size: 30px; text-transform: uppercase; margin: 10px 0 2px; }
.em, .em a { color: var(--magenta); }
.em a:hover { color: var(--rosa); }
.tipo { color: var(--lilas); font-size: 20px; }
.subprojetos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0; }
.subprojetos li { background: var(--tubo); box-shadow: inset 0 0 0 2px var(--violeta-escuro); padding: 12px; }
.subprojetos h4 { font-size: 24px; text-transform: uppercase; color: var(--magenta); margin-bottom: 4px; }
.subprojetos p { font-size: 20px; margin: 0; }

@media (max-width: 860px) {
  .linha-tempo::before { left: 6px; }
  .missao { grid-template-columns: 1fr; gap: 6px; padding-left: 32px; }
  .missao::before { left: 0; top: 8px; }
  .quando { text-align: left; display: flex; gap: 12px; align-items: baseline; padding: 0; }
  .subprojetos { grid-template-columns: 1fr; }
}
</style>
