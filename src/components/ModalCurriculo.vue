<script setup lang="ts">
// Currículo em modal: prévia no estilo do site + PDF em português e em inglês, gerados dos mesmos dados.
// Abre pelo botão do rodapé ou pelo endereço #curriculo; fecha com Esc, com o botão ou clicando fora.
import { computed, onMounted, ref, watch } from 'vue';
import { montarCurriculo, caminhoPdf, type Idioma } from '@/content/curriculo';
import { useCurriculo } from '@/composables/useCurriculo';

const IDIOMAS: { id: Idioma; rotulo: string; nome: string }[] = [
  { id: 'pt', rotulo: 'PT', nome: 'Português' },
  { id: 'en', rotulo: 'EN', nome: 'English' },
];
const idioma = ref<Idioma>('pt');
const cv = computed(() => montarCurriculo(idioma.value));
const pdf = computed(() => caminhoPdf(idioma.value));
const lang = computed(() => (idioma.value === 'en' ? 'en' : 'pt-BR'));
const textos = computed(() => idioma.value === 'pt'
  ? { baixar: 'Baixar PDF', abrir: 'Abrir PDF', novaAba: '(abre em nova aba)', fechar: 'Fechar' }
  : { baixar: 'Download PDF', abrir: 'Open PDF', novaAba: '(opens in a new tab)', fechar: 'Close' });

const { aberto, abrir, fechar } = useCurriculo();
const dialogo = ref<HTMLDialogElement>();

watch(aberto, v => {
  const d = dialogo.value;
  if (!d) return;
  if (v && !d.open) d.showModal();
  if (!v && d.open) d.close();
});
onMounted(() => { if (location.hash === '#curriculo') abrir(); });
// clique no fundo escuro (fora da janela) fecha
const cliqueFora = (e: MouseEvent) => { if (e.target === dialogo.value) fechar(); };
</script>

<template>
  <dialog ref="dialogo" class="modal" aria-labelledby="titulo-cv" @close="fechar" @click="cliqueFora">
    <div class="janela">
      <div class="barra">
        <span class="bloco" />
        <span id="titulo-cv" class="titulo">{{ cv.arquivo }}</span>
        <button type="button" class="fechar" :lang="lang" @click="fechar">{{ textos.fechar }} <span aria-hidden="true">×</span></button>
      </div>
      <div class="miolo">
        <div class="controles">
          <div class="idiomas" role="group" aria-label="Idioma do currículo">
            <button v-for="i in IDIOMAS" :key="i.id" type="button" class="idioma" :aria-pressed="idioma === i.id"
              :lang="i.id === 'en' ? 'en' : 'pt-BR'" @click="idioma = i.id">
              {{ i.rotulo }}<span class="sr"> · {{ i.nome }}</span>
            </button>
          </div>
          <div class="acoes" :lang="lang">
            <a class="botao" :href="pdf" :download="cv.arquivo"><span aria-hidden="true">▼</span> {{ textos.baixar }}</a>
            <a class="botao sec" :href="pdf" target="_blank" rel="noopener">{{ textos.abrir }}<span class="sr"> {{ textos.novaAba }}</span></a>
          </div>
        </div>

        <div class="rolagem" :lang="lang">
          <article class="painel cv">
            <header>
              <h2 class="nome">{{ cv.nome }}</h2>
              <p class="cargo">{{ cv.cargo }} <span class="sep" aria-hidden="true">·</span> {{ cv.local }}</p>
              <ul class="links">
                <li v-for="l in cv.links" :key="l.rotulo"><b>{{ l.rotulo }}:</b> <a :href="l.url" target="_blank" rel="noopener">{{ l.texto }}</a></li>
              </ul>
            </header>

            <h3>{{ cv.titulos.resumo }}</h3>
            <p>{{ cv.resumo }}</p>

            <h3>{{ cv.titulos.experiencia }}</h3>
            <div v-for="e in cv.experiencias" :key="e.cargo + e.periodo" class="item">
              <div class="linha"><strong>{{ e.cargo }}</strong><span class="periodo">{{ e.periodo }}</span></div>
              <p class="onde">{{ e.onde }}</p>
              <ul class="feitos"><li v-for="f in e.feitos" :key="f">{{ f }}</li></ul>
              <p v-if="e.tecnologias" class="tec">{{ e.tecnologias }}</p>
            </div>

            <h3>{{ cv.titulos.formacao }}</h3>
            <div v-for="c in cv.formacao" :key="c.curso" class="item">
              <div class="linha"><strong>{{ c.curso }}</strong><span class="periodo">{{ c.periodo }}</span></div>
              <p class="onde">{{ c.instituicao }}</p>
            </div>

            <h3>{{ cv.titulos.habilidades }}</h3>
            <ul class="habilidades">
              <li v-for="h in cv.habilidades" :key="h.grupo"><b>{{ h.grupo }}:</b> {{ h.itens }}</li>
            </ul>
          </article>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.modal { width: min(960px, calc(100vw - 24px)); max-width: none; max-height: calc(100vh - 24px); padding: 0; border: 0; background: none;
  color: inherit; overflow: visible; }
.modal::backdrop { background: rgb(10 7 16 / .88); }
.modal > .janela { display: flex; flex-direction: column; max-height: calc(100vh - 24px); }
.miolo { flex: 1; min-height: 0; grid-template-rows: auto minmax(0, 1fr); }
.rolagem { overflow-y: auto; min-height: 0; scrollbar-color: var(--magenta) var(--tubo); }
.fechar { border: 0; background: var(--tubo); color: var(--rosa); font-family: var(--f-ui); font-size: 20px; text-transform: uppercase;
  min-height: 24px; padding: 0 10px; cursor: pointer; }
.fechar:hover { background: var(--sombra); }
.controles { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; }
.idiomas { display: flex; }
.idioma { min-height: 44px; min-width: 64px; padding: 0 14px; cursor: pointer; border: 0; font-family: var(--f-ui); font-size: 24px;
  background: var(--painel); color: var(--rosa); box-shadow: inset 0 0 0 2px var(--violeta-escuro); }
.idioma:hover { box-shadow: inset 0 0 0 2px var(--magenta); }
.idioma[aria-pressed="true"] { background: var(--magenta); color: var(--tubo); box-shadow: none; }
.cv { padding: 28px 32px; }
.nome { font-size: 40px; color: var(--magenta); text-transform: uppercase; }
.cargo { font-family: var(--f-ui); font-size: 24px; text-transform: uppercase; color: var(--rosa); margin: 2px 0 10px; }
.sep { color: var(--violeta); }
.links { display: flex; flex-wrap: wrap; gap: 4px 20px; font-size: 20px; }
.links b, .habilidades b { color: var(--lilas); font-weight: normal; }
.links a { word-break: break-all; }
h3 { font-size: 22px; text-transform: uppercase; color: var(--magenta); margin: 24px 0 10px; padding-bottom: 4px;
  box-shadow: inset 0 -2px 0 var(--magenta-escuro); }
.item + .item { margin-top: 14px; }
.linha { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 16px; }
.linha strong { font-family: var(--f-ui); font-weight: normal; font-size: 24px; text-transform: uppercase; color: var(--rosa); }
.periodo { color: var(--lilas); }
.onde { color: var(--magenta); margin: 0 0 4px; }
.feitos { display: grid; gap: 2px; }
.feitos li { position: relative; padding-left: 18px; }
.feitos li::before { content: '·'; position: absolute; left: 4px; color: var(--magenta); }
.tec { color: var(--lilas); font-size: 19px; margin: 4px 0 0 18px; }
.habilidades { display: grid; gap: 2px; }
@media (max-width: 600px) { .cv { padding: 20px 16px; } .nome { font-size: 32px; } }
</style>
