<script setup lang="ts">
import { computed, ref } from 'vue';
import JanelaRetro from '@/components/JanelaRetro.vue';
import PixelGata from '@/components/PixelGata.vue';
import LinkExterno from '@/components/LinkExterno.vue';
import { perfil } from '@/content/perfil';
import { experiencias } from '@/content/experiencias';
import { falas } from '@/content/falas';
import { anosDesde } from '@/utils/datas';

const atual = experiencias.find(e => !e.fim);
const fichas = [
  ...(atual ? [['Agora', `${atual.cargo} na ${atual.org.nome}`]] : []),
  ['Experiência', `${anosDesde(perfil.inicioCarreira)}+ anos`],
  ['Foco', perfil.foco.join(' · ')],
];

const i = ref(0);
const fala = computed(() => falas[i.value]);
const proxima = () => { i.value = (i.value + 1) % falas.length; };
</script>

<template>
  <section id="inicio" class="abertura" aria-labelledby="titulo-inicio">
    <div>
      <p class="prompt" aria-hidden="true">C:\MIRNA&gt; whoami<span class="cursor" /></p>
      <h1 id="titulo-inicio">{{ perfil.nome }}</h1>
      <p class="cargo">{{ perfil.cargo }} <span class="sep" aria-hidden="true">·</span> {{ perfil.local }}</p>
      <p class="resumo">{{ perfil.resumo }}</p>
      <div class="acoes">
        <a class="botao" href="#projetos"><span aria-hidden="true">▶</span> Ver projetos</a>
        <a class="botao sec" href="#contato">Falar comigo</a>
        <LinkExterno class="botao sec" :href="perfil.github">GitHub</LinkExterno>
      </div>
      <dl class="fichas">
        <div v-for="[k, v] in fichas" :key="k"><dt class="rotulo">{{ k }}</dt><dd class="valor">{{ v }}</dd></div>
      </dl>
    </div>

    <JanelaRetro class="sobre" titulo="sobre_mim.exe" divisas aria-label="Aurora e Luna, as gatas de Mirna">
      <div class="painel halftone palco">
        <figure v-for="g in (['aurora', 'luna'] as const)" :key="g" class="gata" :class="{ calada: fala.gata !== g }">
          <PixelGata :nome="g" />
          <figcaption>{{ g }}</figcaption>
        </figure>
      </div>
      <div class="painel cheio quem">{{ fala.gata.toUpperCase() }} DIZ:</div>
      <div class="painel dialogo">
        <p aria-live="polite">{{ fala.texto }}</p>
        <button class="proxima" type="button" @click="proxima">Próxima fala <span aria-hidden="true">▼</span></button>
      </div>
    </JanelaRetro>
  </section>
</template>

<style scoped>
.abertura { display: grid; grid-template-columns: 1.1fr .9fr; gap: 40px; align-items: center; padding-top: 56px; }
.prompt { font-size: 22px; color: var(--lilas); margin-bottom: 12px; }
.cursor { display: inline-block; width: 12px; height: 20px; background: var(--rosa); vertical-align: -3px; margin-left: 4px; animation: pisca 1s steps(1) infinite; }
@keyframes pisca { 50% { opacity: 0; } }
h1 { font-family: var(--f-display); font-weight: 700; font-size: clamp(48px, 6vw, 76px); color: var(--magenta); text-transform: uppercase; line-height: .95;
  text-shadow: 0 0 3px rgba(213, 64, 138, .45); }
.cargo { font-family: var(--f-ui); font-size: 30px; text-transform: uppercase; margin: 12px 0 16px; }
.sep { color: var(--violeta); }
.resumo { max-width: 34em; font-size: 24px; margin-bottom: 24px; }
.fichas { display: flex; flex-wrap: wrap; gap: 12px 16px; margin: 28px 0 0; }
.fichas div { display: flex; flex-direction: column; gap: 2px; }
.fichas dd { margin: 0; }

.palco { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding: 28px 20px 16px; }
.gata { margin: 0; display: grid; justify-items: center; gap: 8px; transition: opacity .2s steps(2); }
.gata :deep(.arte) { width: 100%; max-width: 200px; }
.gata figcaption { font-family: var(--f-ui); font-size: 22px; text-transform: uppercase; color: var(--lilas); }
.gata.calada { opacity: .6; }
.gata:not(.calada) :deep(.arte) { animation: respira 1.6s steps(2) infinite; }
@keyframes respira { 50% { transform: translateY(-4px); } }
.quem { font-family: var(--f-ui); font-size: 22px; padding: 6px 16px; }
.dialogo { min-height: 132px; padding-bottom: 52px; }
.dialogo p { font-family: var(--f-ui); font-size: 28px; line-height: 1.1; text-transform: uppercase; margin: 0; }
.proxima { position: absolute; right: 12px; bottom: 10px; background: none; border: 0; cursor: pointer; color: var(--magenta);
  font-family: var(--f-ui); font-size: 20px; text-transform: uppercase; min-height: 36px; padding: 0 6px; }
.proxima span { display: inline-block; animation: pisca 1s steps(1) infinite; }
.proxima:hover { color: var(--rosa); }

@media (max-width: 860px) { .abertura { grid-template-columns: 1fr; gap: 32px; padding-top: 32px; } }
@media (max-width: 600px) { .dialogo p { font-size: 24px; } }
</style>
