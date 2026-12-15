<script setup lang="ts">
import { ref } from 'vue';
import JanelaRetro from '@/components/JanelaRetro.vue';
import PixelIcone from '@/components/PixelIcone.vue';
import LinkExterno from '@/components/LinkExterno.vue';
import { perfil } from '@/content/perfil';

const aviso = ref('');
let t: ReturnType<typeof setTimeout> | undefined;
async function copiar() {
  try { await navigator.clipboard.writeText(perfil.email); aviso.value = 'E-mail copiado.'; }
  catch { aviso.value = `Não consegui copiar. O e-mail é ${perfil.email}`; }
  clearTimeout(t);
  t = setTimeout(() => { aviso.value = ''; }, 4000);
}
</script>

<template>
  <section id="contato" aria-labelledby="titulo-cont">
    <JanelaRetro titulo="contato.mail" divisas>
      <div class="painel">
        <h2 id="titulo-cont">Vamos conversar?</h2>
        <p>Estou aberta a conversas sobre vagas, projetos e parcerias. O jeito mais rápido é por e-mail.</p>
        <p class="email"><PixelIcone nome="carta" /><a :href="`mailto:${perfil.email}`">{{ perfil.email }}</a></p>
        <div class="acoes">
          <button class="botao" type="button" @click="copiar">Copiar e-mail</button>
          <a class="botao sec" :href="`mailto:${perfil.email}`">Escrever e-mail</a>
          <LinkExterno class="botao sec" :href="perfil.github">GitHub</LinkExterno>
          <LinkExterno class="botao sec" :href="perfil.linkedin">LinkedIn</LinkExterno>
          <LinkExterno class="botao sec" :href="perfil.lattes">Lattes</LinkExterno>
        </div>
        <p class="aviso" role="status">{{ aviso }}</p>
      </div>
    </JanelaRetro>
  </section>
</template>

<style scoped>
#contato { padding-bottom: 72px; }
.painel { padding: 28px; }
h2 { font-size: 44px; color: var(--magenta); text-transform: uppercase; margin-bottom: 8px; }
.email { display: flex; align-items: center; gap: 12px; margin: 16px 0 20px; }
.email :deep(.ico) { width: 36px; }
.email a { font-family: var(--f-ui); font-size: clamp(26px, 4vw, 40px); color: var(--rosa); word-break: break-all; }
.aviso { min-height: 1.3em; margin: 12px 0 0; color: var(--lilas); }
@media (max-width: 600px) { h2 { font-size: 40px; } .painel { padding: 20px; } }
</style>
