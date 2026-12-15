<script setup lang="ts">
import PixelIcone from './PixelIcone.vue';
import PixelLogo from './PixelLogo.vue';
import { perfil } from '@/content/perfil';
import { useSecaoAtual } from '@/composables/useSecaoAtual';
import { useTubo } from '@/composables/useTubo';

const itens = [
  { id: 'inicio', rotulo: 'Início', icone: 'documento' },
  { id: 'experiencia', rotulo: 'Experiência', icone: 'terminal' },
  { id: 'projetos', rotulo: 'Projetos', icone: 'pasta' },
  { id: 'habilidades', rotulo: 'Habilidades', icone: 'disquete' },
  { id: 'formacao', rotulo: 'Formação', icone: 'capelo', soDesktop: true },
  { id: 'contato', rotulo: 'Contato', icone: 'carta' },
];
const atual = useSecaoAtual();
const { ligado, alternar } = useTubo();
</script>

<template>
  <header class="tarefas">
    <a class="marca" href="#inicio" aria-label="Mirna Medeiros, voltar ao início"><PixelLogo /><span>{{ perfil.marca }}</span></a>
    <nav aria-label="Seções">
      <ul>
        <li v-for="i in itens" :key="i.id" :class="{ 'so-desktop': i.soDesktop }">
          <a :href="`#${i.id}`" :aria-current="atual === i.id ? 'true' : undefined">
            <PixelIcone :nome="i.icone" :class="{ 'so-grande': i.id === 'inicio' }" />
            <!-- em tela pequena, o Início usa a logo (a barra de cima com a marca vira estática) -->
            <PixelLogo v-if="i.id === 'inicio'" class="so-pequena" />
            <span class="rot">{{ i.rotulo }}</span>
          </a>
        </li>
      </ul>
    </nav>
    <button class="tubo" type="button" :aria-pressed="ligado" title="Linhas de varredura e vinheta de tela antiga" @click="alternar">
      Efeito tubo: <b>{{ ligado ? 'ligado' : 'desligado' }}</b>
    </button>
  </header>
</template>

<style scoped>
.tarefas { position: sticky; top: 0; z-index: 900; display: flex; align-items: center; gap: 16px; height: var(--barra-h); padding: 0 16px;
  background: var(--painel); box-shadow: inset 0 calc(var(--moldura) * -1) 0 var(--magenta); }
.marca :deep(.logo) { width: 40px; }
.marca { display: flex; align-items: center; gap: 8px; color: var(--magenta); text-decoration: none; font-family: var(--f-ui); font-size: 28px; }
nav { flex: 1; }
ul { display: flex; gap: 4px; justify-content: center; }
nav a { display: flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 10px; text-decoration: none; color: var(--lilas);
  font-family: var(--f-ui); font-size: 22px; text-transform: uppercase; }
nav a .ico { width: 20px; opacity: .75; }
nav a .so-pequena { display: none; }
nav a:hover { color: var(--rosa); background: var(--sombra); }
nav a[aria-current] { color: var(--tubo); background: var(--magenta); }
nav a[aria-current] .ico { opacity: 1; }
.tubo { font-family: var(--f-ui); font-size: 19px; text-transform: uppercase; color: var(--lilas); background: none; border: 0; cursor: pointer;
  min-height: 40px; padding: 0 8px; box-shadow: inset 0 0 0 2px var(--sombra); }
.tubo b { font-weight: normal; color: var(--rosa); }
.tubo[aria-pressed="false"] b { color: var(--lilas); }

@media (max-width: 1080px) {
  .rot { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } /* some da tela, fica para leitor de tela */
  nav a .ico { width: 24px; }
}
@media (max-width: 860px) {
  /* --barra-h é 0 aqui (a barra não fica fixa): a altura vem do conteúdo, senão ele vaza para cima da tela */
  .tarefas { position: static; height: auto; min-height: 56px; padding-top: 6px; padding-bottom: 10px; box-shadow: inset 0 calc(var(--moldura) * -1) 0 var(--sombra); }
  nav { position: fixed; left: 0; right: 0; bottom: 0; z-index: 900; background: var(--painel); box-shadow: inset 0 var(--moldura) 0 var(--magenta);
    padding: 6px 4px calc(6px + env(safe-area-inset-bottom)); }
  ul { justify-content: space-around; }
  nav a { flex-direction: column; gap: 2px; min-height: 56px; min-width: 56px; padding: 4px 6px; font-size: 16px; justify-content: center; }
  .rot { position: static; width: auto; height: auto; overflow: visible; clip-path: none; }
  nav a .ico { width: 22px; }
  .so-desktop { display: none; }
  nav a .so-grande { display: none; }
  nav a .so-pequena { display: inline-block; width: 30px; opacity: 1; }
  .marca { flex: 1; }
}
</style>
