<script setup lang="ts">
import { computed } from 'vue';
import CabecaSecao from '@/components/CabecaSecao.vue';
import JanelaRetro from '@/components/JanelaRetro.vue';
import ListaTags from '@/components/ListaTags.vue';
import LinkExterno from '@/components/LinkExterno.vue';
import PixelIcone from '@/components/PixelIcone.vue';
import { projetos } from '@/content/projetos';
import type { Area, Projeto } from '@/content/types';
import { useProjetosFiltro } from '@/composables/useProjetosFiltro';

const { area, arquivoAberto } = useProjetosFiltro();
const filtros: { id: Area | 'todos'; rotulo: string }[] = [
  { id: 'todos', rotulo: 'Todos' }, { id: 'front', rotulo: 'Front-end' }, { id: 'back', rotulo: 'Back-end' }, { id: 'design', rotulo: 'Design' },
];
const passa = (p: Projeto) => area.value === 'todos' || p.area.includes(area.value);
const destaques = computed(() => projetos.filter(p => p.destaque && passa(p)));
const arquivo = computed(() => projetos.filter(p => !p.destaque && passa(p)));
const contagem = computed(() => {
  const n = destaques.value.length + arquivo.value.length;
  const resto = arquivo.value.length && !arquivoAberto.value ? ` · ${arquivo.value.length} no arquivo` : '';
  return `${n} de ${projetos.length} projetos${resto}`;
});
const onToggle = (ev: Event) => { arquivoAberto.value = (ev.target as HTMLDetailsElement).open; };
</script>

<template>
  <section id="projetos" aria-labelledby="titulo-proj">
    <CabecaSecao id="titulo-proj" titulo="Projetos" arquivo="C:\MIRNA\PROJETOS\" />
    <div class="filtros" role="group" aria-label="Filtrar projetos por área">
      <button v-for="f in filtros" :key="f.id" type="button" :aria-pressed="area === f.id" @click="area = f.id">{{ f.rotulo }}</button>
      <p class="contagem" aria-live="polite">{{ contagem }}</p>
    </div>

    <ul class="grade">
      <JanelaRetro v-for="p in destaques" :id="`proj-${p.id}`" :key="p.id" tag="li" class="projeto" :titulo="p.id">
        <div class="painel foto"><img class="duotom" :src="p.imagem" :alt="`Tela do ${p.nome}`" loading="lazy" width="640" height="400"></div>
        <div class="painel texto">
          <h3>{{ p.nome }}</h3>
          <p>{{ p.resumo }}</p>
          <p v-if="p.detalhe" class="muted">{{ p.detalhe }}</p>
          <ListaTags :itens="p.tecnologias" />
          <div class="acoes">
            <LinkExterno v-for="(l, i) in p.links" :key="l.url" class="botao mini" :class="{ sec: i > 0 }" :href="l.url" :sobre="`do ${p.nome}`">{{ l.tipo }}</LinkExterno>
          </div>
        </div>
      </JanelaRetro>
    </ul>
    <p v-if="!destaques.length" class="vazio">Nenhum projeto em destaque nesta área. Veja o arquivo abaixo.</p>

    <details v-if="arquivo.length" class="arquivo" :open="arquivoAberto" @toggle="onToggle">
      <summary><PixelIcone nome="pasta" />arquivo/ <span class="muted">projetos de faculdade e protótipos</span> <span class="qtd">({{ arquivo.length }})</span></summary>
      <ul class="lista-arquivo">
        <li v-for="p in arquivo" :id="`proj-${p.id}`" :key="p.id">
          <img class="duotom" :src="p.imagem" alt="" loading="lazy" width="160" height="100">
          <div>
            <h3>{{ p.nome }}</h3>
            <p>{{ p.resumo }} {{ p.detalhe }}</p>
            <ListaTags :itens="p.tecnologias" />
          </div>
          <div class="acoes">
            <LinkExterno v-for="l in p.links" :key="l.url" class="botao mini sec" :href="l.url" :sobre="`do ${p.nome}`">{{ l.tipo }}</LinkExterno>
          </div>
        </li>
      </ul>
    </details>
  </section>
</template>

<style scoped>
.filtros { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 20px; }
.filtros button { font-family: var(--f-ui); font-size: 21px; text-transform: uppercase; min-height: 40px; padding: 0 14px; cursor: pointer; border: 0;
  background: var(--tubo); color: var(--lilas); box-shadow: inset 0 0 0 2px var(--violeta-escuro); }
.filtros button:hover { color: var(--rosa); box-shadow: inset 0 0 0 2px var(--magenta); }
.filtros button[aria-pressed="true"] { background: var(--magenta); color: var(--tubo); box-shadow: none; }
.contagem { margin: 0 0 0 auto; color: var(--lilas); }
.grade { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.projeto :deep(.miolo) { height: calc(100% - 28px); grid-template-rows: auto 1fr; }
.foto { padding: 0; box-shadow: none; overflow: hidden; aspect-ratio: 16 / 10; background: var(--tubo); }
.foto img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .3s steps(3); }
.projeto:hover .foto img { transform: scale(1.04); }
.texto { display: flex; flex-direction: column; }
h3 { font-size: 30px; text-transform: uppercase; margin-bottom: 6px; }
.texto p { font-size: 21px; }
.texto .acoes { margin-top: auto; padding-top: 8px; }
.vazio { color: var(--lilas); }
.arquivo { margin-top: 20px; background: var(--painel); box-shadow: inset 0 0 0 2px var(--sombra); padding: 12px 16px; }
.arquivo > summary { font-size: 24px; color: var(--rosa); }
.arquivo > summary .muted { font-family: var(--f-texto); text-transform: none; font-size: 20px; }
.qtd { color: var(--lilas); }
.lista-arquivo { display: grid; gap: 4px; margin-top: 12px; }
.lista-arquivo li { display: grid; grid-template-columns: 160px 1fr auto; gap: 20px; align-items: center; padding: 12px; background: var(--tubo); }
.lista-arquivo img { aspect-ratio: 16 / 10; object-fit: cover; object-position: top; }
.lista-arquivo h3 { font-size: 26px; }
.lista-arquivo p { font-size: 20px; margin: 0; }
.lista-arquivo :deep(.tags) { margin: 6px 0 0; }

@media (max-width: 1080px) { .grade { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 860px) {
  .lista-arquivo li { grid-template-columns: 96px 1fr; }
  .lista-arquivo li .acoes { grid-column: 1 / -1; }
  .contagem { flex-basis: 100%; margin: 4px 0 0; }
}
@media (max-width: 600px) { .grade { grid-template-columns: 1fr; } }
</style>
