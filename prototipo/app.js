import { PERFIL, EXPERIENCIAS, PROJETOS, HABILIDADES, NOTAS, FORMACAO, FALAS } from './dados.js';
import { ICONES, CORES } from '../docs/pixel/icones.mjs';
import { CORES_OFICIAIS, colorir } from '../docs/pixel/mascotes.mjs';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- pixel art -> SVG (retângulos por trecho, nítido em qualquer escala)
function svgDe(grade, cor = c => c) {
  const h = grade.length, w = Math.max(...grade.map(l => l.length));
  let r = '';
  grade.forEach((l, y) => {
    let x = 0;
    while (x < w) { const c = l[x]; let n = 1; while (x + n < w && l[x + n] === c) n++; const f = c && c !== '.' ? cor(c) : null; if (f) r += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${f}"/>`; x += n; }
  });
  return `<svg class="px" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${r}</svg>`;
}
const icone = nome => svgDe(ICONES[nome], c => CORES[c]);
$$('[data-icone]').forEach(el => { el.innerHTML = icone(el.dataset.icone); });
$$('.gata').forEach(el => { $('.arte', el).innerHTML = svgDe(colorir(el.dataset.gata, CORES_OFICIAIS[el.dataset.gata])); });

// ---------- datas
const MESES = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const hoje = new Date();
const mesDe = s => { const [a, m] = s.split('-').map(Number); return a * 12 + (m - 1); };
const mesHoje = hoje.getFullYear() * 12 + hoje.getMonth();
const rotuloMes = s => { const [a, m] = s.split('-'); return `${MESES[m - 1]} ${a}`; };
function duracao(ini, fim) {
  const total = (fim ? mesDe(fim) : mesHoje) - mesDe(ini) + 1;
  const a = Math.floor(total / 12), m = total % 12;
  return [a && `${a} ${a > 1 ? 'anos' : 'ano'}`, m && `${m} ${m > 1 ? 'meses' : 'mês'}`].filter(Boolean).join(' e ');
}
const anosCarreira = Math.floor((mesHoje - mesDe(PERFIL.inicioCarreira)) / 12);

// ---------- perfil
$$('[data-campo]').forEach(el => { el.textContent = PERFIL[el.dataset.campo]; });
$$('[data-campo-href]').forEach(el => { const k = el.dataset.campoHref; el.href = k === 'mailto' ? `mailto:${PERFIL.email}` : PERFIL[k]; });
const atual = EXPERIENCIAS.find(e => !e.fim);
$('#fichas').innerHTML = [
  ['Agora', `${atual.cargo} na ${atual.org}`],
  ['Experiência', `${anosCarreira}+ anos`],
  ['Foco', PERFIL.foco.join(' · ')],
].map(([k, v]) => `<div><dt class="rotulo">${k}</dt><dd class="valor">${esc(v)}</dd></div>`).join('');

// ---------- falas das gatas
let fala = 0;
function mostrarFala() {
  const f = FALAS[fala];
  $('#quem-fala').textContent = `A ${f.gata.toUpperCase()} DIZ:`;
  $('#fala').textContent = f.texto;
  $$('.gata').forEach(g => g.classList.toggle('calada', g.dataset.gata !== f.gata));
}
$('#proxima').addEventListener('click', () => { fala = (fala + 1) % FALAS.length; mostrarFala(); });
mostrarFala();

// ---------- experiência
const ativas = EXPERIENCIAS.filter(e => !e.fim).length;
$('#resumo-exp').textContent = `${EXPERIENCIAS.length} experiências · ${ativas} em andamento · desde ${rotuloMes(PERFIL.inicioCarreira).toLowerCase()}`;
$('#lista-exp').innerHTML = EXPERIENCIAS.map(e => `
  <li class="missao${e.fim ? '' : ' ativa'}" id="exp-${e.id}">
    <div class="quando">
      <span class="periodo">${rotuloMes(e.inicio)} → ${e.fim ? rotuloMes(e.fim) : 'HOJE'}</span>
      <span class="dur">${duracao(e.inicio, e.fim)}</span>
    </div>
    <article class="painel">
      <span class="rotulo ${e.fim ? 'apagado' : ''}">${e.fim ? 'Concluída' : 'Em andamento'}</span>
      <h3>${esc(e.cargo)} <span class="em">· ${esc(e.org)}</span></h3>
      <p class="tipo">${esc(e.tipo)}</p>
      <p>${esc(e.resumo)}</p>
      <ul class="tags" aria-label="Tecnologias">${e.tecnologias.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <details><summary>O que eu fiz</summary><ul class="feitos">${e.feitos.map(f => `<li>${esc(f)}</li>`).join('')}</ul></details>
    </article>
  </li>`).join('');

// ---------- projetos
const linkProj = (p, l) => `<a class="botao ${l === p.links[0] ? '' : 'sec'} mini" href="${esc(l.url)}" target="_blank" rel="noopener">${l.tipo} <span aria-hidden="true">↗</span><span class="sr"> do ${esc(p.nome)} (abre em nova aba)</span></a>`;
const cartao = p => `
  <li class="janela projeto" data-area="${p.area.join(' ')}" id="proj-${p.id}">
    <div class="barra"><span class="bloco"></span><span class="titulo">${esc(p.id)}</span></div>
    <div class="miolo">
      <div class="painel foto"><img class="duotom" src="${esc(p.imagem)}" alt="Tela do ${esc(p.nome)}" loading="lazy" width="640" height="400"></div>
      <div class="painel texto">
        <h3>${esc(p.nome)}</h3>
        <p>${esc(p.resumo)}</p>
        ${p.detalhe ? `<p class="muted">${esc(p.detalhe)}</p>` : ''}
        <ul class="tags" aria-label="Tecnologias">${p.tecnologias.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="acoes">${p.links.map(l => linkProj(p, l)).join('')}</div>
      </div>
    </div>
  </li>`;
const linhaArquivo = p => `
  <li data-area="${p.area.join(' ')}" id="proj-${p.id}">
    <img class="duotom" src="${esc(p.imagem)}" alt="" loading="lazy" width="160" height="100">
    <div><h3>${esc(p.nome)}</h3><p>${esc(p.resumo)} ${esc(p.detalhe)}</p>
    <ul class="tags">${p.tecnologias.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="acoes">${p.links.map(l => linkProj(p, l)).join('')}</div>
  </li>`;
const destaques = PROJETOS.filter(p => p.destaque), arquivo = PROJETOS.filter(p => !p.destaque);
$('#lista-proj').innerHTML = destaques.map(cartao).join('');
$('#lista-arquivo').innerHTML = arquivo.map(linhaArquivo).join('');

function filtrar(area) {
  $$('.filtros button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.area === area)));
  let vis = 0, visArq = 0;
  $$('#lista-proj > li, #lista-arquivo > li').forEach(li => {
    const ok = area === 'todos' || li.dataset.area.split(' ').includes(area);
    li.hidden = !ok;
    if (ok) li.closest('#lista-arquivo') ? visArq++ : vis++;
  });
  $('#qtd-arquivo').textContent = `(${visArq})`;
  $('#contagem-proj').textContent = `${vis + visArq} de ${PROJETOS.length} projetos` + (visArq && !$('#arquivo').open ? ` · ${visArq} no arquivo` : '');
}
$$('.filtros button').forEach(b => b.addEventListener('click', () => filtrar(b.dataset.area)));
$('#arquivo').addEventListener('toggle', () => filtrar($('.filtros [aria-pressed="true"]').dataset.area));
filtrar('todos');

// ---------- habilidades: onde cada uma foi usada
function ondeUsei(t) {
  const exps = EXPERIENCIAS.filter(e => e.tecnologias.includes(t));
  const projs = PROJETOS.filter(p => p.tecnologias.includes(t));
  return { exps, projs };
}
$('#grupos-hab').innerHTML = HABILIDADES.map(g => `
  <div class="grupo">
    <h3>${g.grupo}</h3>
    <div class="itens">${g.itens.map(t => { const u = ondeUsei(t); const n = u.exps.length + u.projs.length; return `<button type="button" class="item" data-tec="${esc(t)}" aria-pressed="false">${esc(t)}${n ? `<span class="n" aria-label="${n} usos">${n}</span>` : ""}</button>`; }).join('')}</div>
  </div>`).join('');

function mostrarHab(t) {
  $$('.item').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tec === t)));
  const { exps, projs } = ondeUsei(t);
  const exp = exps.map(e => `<li><a href="#exp-${e.id}">${esc(e.org)}</a> <span class="muted">${esc(e.cargo.toLowerCase())} · ${rotuloMes(e.inicio).toLowerCase()} → ${e.fim ? rotuloMes(e.fim).toLowerCase() : 'hoje'}</span></li>`).join('');
  const pro = projs.map(p => `<li><a href="#proj-${p.id}" data-abre-arquivo="${p.destaque ? '' : '1'}">${esc(p.nome)}</a> <span class="muted">${esc(p.resumo)}</span></li>`).join('');
  $('#detalhe-hab').innerHTML = `
    <div class="barra"><span class="bloco"></span><span class="titulo">${esc(t)}</span></div>
    <div class="miolo"><div class="painel">
      ${NOTAS[t] ? `<p>${esc(NOTAS[t])}</p>` : ''}
      ${exp ? `<h4>No trabalho</h4><ul class="usos">${exp}</ul>` : ''}
      ${pro ? `<h4>Em projetos</h4><ul class="usos">${pro}</ul>` : ''}
      ${!exp && !pro ? '<p class="muted">Usei em estudos e projetos que ainda não estão aqui.</p>' : ''}
    </div></div>`;
}
$('#grupos-hab').addEventListener('click', ev => { const b = ev.target.closest('.item'); if (b) mostrarHab(b.dataset.tec); });
$('#detalhe-hab').addEventListener('click', ev => { const a = ev.target.closest('[data-abre-arquivo="1"]'); if (a) { filtrar('todos'); $('#arquivo').open = true; } });
mostrarHab('Java');

// ---------- formação
$('#lista-form').innerHTML = FORMACAO.map(f => `
  <li class="painel">
    <span class="ico">${icone('capelo')}</span>
    <div><span class="rotulo ${f.status === 'Concluído' ? 'apagado' : ''}">${f.status}</span>
    <h3>${esc(f.curso)}</h3><p class="tipo">${esc(f.quando)}</p><p>${esc(f.resumo)}</p></div>
  </li>`).join('');

// ---------- contato: copiar e-mail
$('#copiar').addEventListener('click', async () => {
  const aviso = $('#aviso-copia');
  try { await navigator.clipboard.writeText(PERFIL.email); aviso.textContent = 'E-mail copiado.'; }
  catch { aviso.textContent = `Não consegui copiar. O e-mail é ${PERFIL.email}`; }
  clearTimeout(aviso._t); aviso._t = setTimeout(() => { aviso.textContent = ''; }, 4000);
});

// ---------- efeito tubo (lembra a escolha)
const tubo = $('#tubo');
function aplicarTubo(on) {
  document.body.classList.toggle('crt', on);
  tubo.setAttribute('aria-pressed', String(on));
  $('b', tubo).textContent = on ? 'ligado' : 'desligado';
  try { localStorage.setItem('mirnaos-tubo', on ? '1' : '0'); } catch {}
}
let salvo = null; try { salvo = localStorage.getItem('mirnaos-tubo'); } catch {}
aplicarTubo(salvo !== '0');
tubo.addEventListener('click', () => aplicarTubo(tubo.getAttribute('aria-pressed') !== 'true'));

// ---------- rádio (só visual no protótipo)
const radio = $('#radio');
radio.addEventListener('click', () => radio.setAttribute('aria-pressed', String(radio.getAttribute('aria-pressed') !== 'true')));

// ---------- seção atual na barra de tarefas
const links = new Map($$('.tarefas nav a').map(a => [a.hash.slice(1), a]));
const obs = new IntersectionObserver(ents => {
  ents.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.removeAttribute('aria-current'));
    links.get(e.target.id)?.setAttribute('aria-current', 'true');
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main > section').forEach(s => obs.observe(s));
