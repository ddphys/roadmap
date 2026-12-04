(function(){
'use strict';
const D = window.MAP_DATA;
const $ = s => document.querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- indexes ----------
const NODES = D.nodes, EDGES = D.edges, TASKS = D.tasks;
const nodeById = new Map(NODES.map(n => [n.id, n]));
const brById = new Map(D.branches.map(b => [b.id, b]));
const inE = new Map(), outE = new Map();
NODES.forEach(n => { inE.set(n.id, []); outE.set(n.id, []); });
EDGES.forEach(e => { outE.get(e.source).push(e); inE.get(e.target).push(e); });
const practiceOf = new Map();
NODES.forEach(n => n.practice.forEach(p => practiceOf.set(p, n.id)));
NODES.forEach(n => {
  const reqIn = inE.get(n.id).filter(e => e.type === 'req').length;
  const anyIn = inE.get(n.id).length, anyOut = outE.get(n.id).length;
  n.struct = (anyIn === 0 && anyOut === 0) ? 'отдельная'
    : reqIn === 0 ? 'вход'
    : reqIn >= 2 ? 'объединяет'
    : anyOut === 0 ? 'конец ветки' : '';
});
const code = id => { const t = TASKS[id]; return t.sec + '-' + String(t.n).padStart(2, '0'); };
const ROUTE_TXT = {core:'Основной', ext:'Расширенный', later:'Можно отложить'};
const REP_TAG = {exam:'ЕГЭ', official:'ФИПИ', entrance:'вуз'};
const REP_TXT = {exam:'реальный экзамен', official:'официальные материалы ФИПИ', training:'тренировочные материалы', variant:'вариант задачи', bank:'есть в банке задач, источник не указан', entrance:'вступительные экзамены вузов', none:'источник не указан', olymp:'олимпиада'};
const brColor = b => `var(--b-${b})`;

// ---------- state ----------
const st = {view:'overview', branch:null, sel:null, route:'all', thumbs:true, cat:'B'};
try { const c = localStorage.getItem('map26.cat'); if (c === 'A' || c === 'B') st.cat = c; } catch(e){}
try { if (localStorage.getItem('map26.thumbs') === 'off') st.thumbs = false; } catch(e){}
try { const r = localStorage.getItem('map26.route'); if (r && ['core','ext','all'].includes(r)) st.route = r; } catch(e){}
const routeVisible = n => (st.cat === 'B' || n.cat === 1) && (st.route === 'all' || (st.route === 'core' ? n.route === 'core' : n.route !== 'later'));

// ---------- pan / zoom ----------
const vp = $('#vp'), world = $('#world'), panel = $('#panel');
let tx = 0, ty = 0, k = 1, bounds = {w:100, h:100};
function applyT(){
  world.style.transform = `translate(${tx}px,${ty}px) scale(${k})`;
  world.style.setProperty('--inv', Math.min(3.2, Math.max(1, 1 / k)).toFixed(3));
  world.style.setProperty('--inv2', Math.min(1.7, Math.max(1, 1 / k)).toFixed(3));
  const g = 24 * k;
  vp.style.backgroundSize = `${g}px ${g}px`;
  vp.style.backgroundPosition = `${tx}px ${ty}px`;
}
// smooth transitions: animate current (tx,ty,k) toward a target
let anim = null, raf = 0;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function stopAnim(){ anim = null; if (raf){ cancelAnimationFrame(raf); raf = 0; } }
function animateTo(nk, ntx, nty){
  if (reduceMotion){ k = nk; tx = ntx; ty = nty; applyT(); return; }
  anim = {k:nk, tx:ntx, ty:nty};
  if (!raf) raf = requestAnimationFrame(stepAnim);
}
function stepAnim(){
  raf = 0; if (!anim) return;
  const a = 0.2;
  // interpolate scale in log space so zoom feels even
  const lk = Math.log(k) + (Math.log(anim.k) - Math.log(k)) * a;
  const nk = Math.exp(lk);
  // keep the zoom anchor consistent: interpolate translation linearly
  tx += (anim.tx - tx) * a; ty += (anim.ty - ty) * a; k = nk;
  if (Math.abs(anim.k - k) < 0.0008 && Math.abs(anim.tx - tx) < 0.4 && Math.abs(anim.ty - ty) < 0.4){ k = anim.k; tx = anim.tx; ty = anim.ty; anim = null; applyT(); return; }
  applyT(); raf = requestAnimationFrame(stepAnim);
}
function zoomAt(f, cx, cy){
  const b = anim || {k, tx, ty};
  const nk = Math.min(2.2, Math.max(0.18, b.k * f));
  const g = nk / b.k;
  animateTo(nk, cx - (cx - b.tx) * g, cy - (cy - b.ty) * g);
}
function fit(pad, force, smooth){
  pad = pad == null ? 30 : pad;
  const r = vp.getBoundingClientRect();
  const kk = Math.min((r.width - pad*2) / bounds.w, (r.height - pad*2) / bounds.h, 1.15);
  const narrow = r.width < 640 && !force && st.view === 'branch';
  const nk = Math.max(narrow ? 0.5 : 0.18, kk);
  const ntx = bounds.w * nk > r.width ? pad : (r.width - bounds.w * nk) / 2;
  let nty = (r.height - bounds.h * nk) / 2;
  if (bounds.h * nk <= r.height) nty = Math.max(pad, nty);
  if (smooth) animateTo(nk, ntx, nty); else { stopAnim(); k = nk; tx = ntx; ty = nty; applyT(); }
}
function nodeVisible(v){
  const r = vp.getBoundingClientRect();
  const x0 = (v.x - v.w/2) * k + tx, x1 = (v.x + v.w/2) * k + tx, y0 = (v.y - v.h/2) * k + ty, y1 = (v.y + v.h/2) * k + ty;
  return x0 >= 8 && y0 >= 8 && x1 <= r.width - 8 && y1 <= r.height - 8;
}
function centerOn(x, y, minK){
  const r = vp.getBoundingClientRect();
  const nk = (minK && k < minK) ? minK : k;
  const sheet = window.matchMedia('(max-width:820px)').matches && !panel.hidden;
  animateTo(nk, r.width / 2 - x * nk, (sheet ? r.height * 0.14 + 40 : r.height / 2) - y * nk);
}
let drag = null, moved = false;
const pts = new Map();
vp.addEventListener('dragstart', e => e.preventDefault());
vp.addEventListener('selectstart', e => e.preventDefault());
vp.addEventListener('pointerdown', e => {
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  if (e.pointerType === 'mouse'){ const sel = window.getSelection && window.getSelection(); if (sel && sel.rangeCount) sel.removeAllRanges(); }
  stopAnim();
  pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
  if (pts.size === 1){ drag = {x:e.clientX, y:e.clientY, tx, ty}; moved = false; }
  else if (pts.size === 2){ const [a,b] = [...pts.values()]; drag = {pinch: Math.hypot(a.x-b.x, a.y-b.y), k, tx, ty, mx:(a.x+b.x)/2, my:(a.y+b.y)/2}; moved = true; }
});
vp.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId) || !drag) return;
  pts.set(e.pointerId, {x:e.clientX, y:e.clientY});
  const r = vp.getBoundingClientRect();
  if (pts.size >= 2 && drag.pinch){
    const [a,b] = [...pts.values()];
    const d = Math.hypot(a.x-b.x, a.y-b.y);
    const mx = (a.x+b.x)/2 - r.left, my = (a.y+b.y)/2 - r.top;
    const nk = Math.min(2.2, Math.max(0.18, drag.k * d / drag.pinch));
    const f = nk / drag.k;
    const ox = drag.mx - r.left, oy = drag.my - r.top;
    tx = mx - (ox - drag.tx) * f; ty = my - (oy - drag.ty) * f; k = nk; applyT();
  } else if (pts.size === 1 && drag.x != null){
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) > 4){ moved = true; vp.classList.add('dragging'); try{ vp.setPointerCapture(e.pointerId); }catch(_){} }
    if (moved){ tx = drag.tx + dx; ty = drag.ty + dy; applyT(); }
  }
});
const endPtr = e => { pts.delete(e.pointerId); if (pts.size === 0){ drag = null; vp.classList.remove('dragging'); } else if (pts.size === 1){ const p=[...pts.values()][0]; drag = {x:p.x, y:p.y, tx, ty}; } };
vp.addEventListener('pointerup', endPtr); vp.addEventListener('pointercancel', endPtr);
vp.addEventListener('click', e => { if (moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
vp.addEventListener('wheel', e => {
  e.preventDefault();
  const r = vp.getBoundingClientRect();
  const cx = e.clientX - r.left, cy = e.clientY - r.top;
  const mouseLike = e.deltaMode === 1 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
  if (e.ctrlKey || mouseLike){ zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.012 : 0.0022)), cx, cy); }
  else { stopAnim(); tx -= e.deltaX; ty -= e.deltaY; applyT(); }
}, {passive:false});
$('#z-in').onclick = () => { const r = vp.getBoundingClientRect(); zoomAt(1.25, r.width/2, r.height/2); };
$('#z-out').onclick = () => { const r = vp.getBoundingClientRect(); zoomAt(0.8, r.width/2, r.height/2); };
$('#z-fit').onclick = () => fit(30, true, true);
vp.addEventListener('click', e => { if (e.target === vp || e.target === world || e.target.closest('svg.edges')) { if (st.sel) select(null); } });

// ---------- layout + drawing ----------
function layout(nodes, edges, opt){
  const g = new dagre.graphlib.Graph({multigraph:true});
  g.setGraph(Object.assign({rankdir:'LR', nodesep:22, ranksep:80, edgesep:12, marginx:24, marginy:24}, opt||{}));
  g.setDefaultEdgeLabel(() => ({}));
  nodes.forEach(n => g.setNode(n.key, {width:n.w, height:n.h}));
  edges.forEach((e, i) => g.setEdge(e.from, e.to, {weight: e.weight || 1, minlen: e.minlen || 1}, 'e' + i));
  dagre.layout(g);
  const pos = new Map(); nodes.forEach(n => pos.set(n.key, g.node(n.key)));
  const paths = edges.map((e, i) => g.edge({v:e.from, w:e.to, name:'e'+i}).points);
  const gr = g.graph();
  return {pos, paths, w: gr.width, h: gr.height};
}
function curve(p){
  if (p.length < 2) return '';
  let d = `M${p[0].x},${p[0].y}`;
  if (p.length === 2) return d + `L${p[1].x},${p[1].y}`;
  for (let i = 0; i < p.length - 1; i++){
    const p0 = p[i-1] || p[i], p1 = p[i], p2 = p[i+1], p3 = p[i+2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${c1x},${c1y} ${c2x},${c2y} ${p2.x},${p2.y}`;
  }
  return d;
}
function midPoint(p){ if (p.length % 2) return p[(p.length-1)/2]; const a = p[p.length/2-1], b = p[p.length/2]; return {x:(a.x+b.x)/2, y:(a.y+b.y)/2}; }
const SVGNS = 'http://www.w3.org/2000/svg';
function markers(svg){
  const defs = document.createElementNS(SVGNS, 'defs');
  defs.innerHTML = [
    ['m-def','mk-def'],['m-in','mk-in'],['m-out','mk-out']
  ].map(([id, cl]) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="${cl}" d="M0,0L10,5L0,10z"/></marker>`).join('')
  + `<marker id="m-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path class="mk-open" d="M1,1L9,5L1,9z"/></marker>`;
  svg.appendChild(defs);
}

let curEdges = [];   // {el, hit, e(edge data or null), path}
let curNodes = new Map(); // key -> {el, kind, id}

function dotsHTML(d){ let s=''; for (let i=1;i<=5;i++) s += `<i class="${i<=d?'f':''}"></i>`; return `<span class="dots" title="Сложность ${d} из 5 (методическая оценка)" aria-label="Сложность ${d} из 5">${s}</span>`; }
function routePill(n){
  if (n.route === 'core') return `<span class="pill core" title="Основной маршрут, шаг ${n.order}">шаг ${n.order}</span>`;
  if (n.route === 'ext') return `<span class="pill ext" title="Расширенный маршрут">доп.</span>`;
  return `<span class="pill later" title="Можно отложить">позже</span>`;
}
function taskNodeHTML(n, showBranch){
  const rep = REP_TAG[n.rep] ? `<span class="rep ${n.rep}" title="Метка источника: ${REP_TXT[n.rep]}">${REP_TAG[n.rep]}</span>` : '<span class="rep"></span>';
  const t = TASKS[n.id];
  const thumb = !st.thumbs ? '' : `<span class="n-thumb" aria-hidden="true">${t.fig ? `<img src="${t.fig}" alt="">` : brById.get(n.branch).art}</span>`;
  return `${thumb}<span class="n-main"><span class="n-top">${routePill(n)}<span class="n-id">${code(n.id)} · #${n.id}</span>${showBranch?`<span class="chip" style="--bc:${brColor(n.branch)}" title="${esc(brById.get(n.branch).title)}">${n.branch}</span>`:''}</span>
    <span class="n-title">${esc(n.title)}</span>
    <span class="n-foot">${dotsHTML(n.diff)}${n.struct?`<span class="tag st">${n.struct}</span>`:''}${rep}${n.practice.length?`<span class="prac" title="Вариантов для дополнительной практики">+${n.practice.length}</span>`:''}</span></span>`;
}

function newCanvas(w, h){
  world.innerHTML = ''; curEdges = []; curNodes = new Map();
  bounds = {w: Math.max(w, 200), h: Math.max(h, 120)};
  world.style.width = bounds.w + 'px'; world.style.height = bounds.h + 'px';
  const svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('class', 'edges');
  svg.setAttribute('width', bounds.w); svg.setAttribute('height', bounds.h);
  markers(svg); world.appendChild(svg);
  return svg;
}
function makeEdge(svg, e, d, pts){
  const p = document.createElementNS(SVGNS, 'path');
  p.setAttribute('d', d);
  p.setAttribute('class', 'edge ' + (e.type || '') + ' ' + (e.cls || ''));
  p.setAttribute('marker-end', e.type === 'use' ? 'url(#m-open)' : 'url(#m-def)');
  svg.appendChild(p);
  let hit = null;
  if (e.tip){
    hit = document.createElementNS(SVGNS, 'path'); hit.setAttribute('d', d); hit.setAttribute('class', 'edge hit');
    const t = document.createElementNS(SVGNS, 'title'); t.textContent = e.tip; hit.appendChild(t); svg.appendChild(hit);
  }
  curEdges.push({el:p, hit, e, pts});
  if (e.count){
    const m = midPoint(pts); const c = document.createElement('span'); c.className = 'ecount';
    c.style.left = m.x + 'px'; c.style.top = m.y + 'px'; c.textContent = e.count; c.title = e.tip || ''; world.appendChild(c);
  }
}
function makeNode(n, cx, cy){
  const el = document.createElement(n.tag || 'button');
  if (el.tagName === 'BUTTON') el.type = 'button';
  el.className = 'node ' + n.cls;
  el.style.left = (cx - n.w/2) + 'px'; el.style.top = (cy - n.h/2) + 'px';
  el.style.width = n.w + 'px'; el.style.height = n.h + 'px';
  el.innerHTML = n.html;
  if (n.title) el.title = n.title;
  if (n.onClick) el.addEventListener('click', ev => { ev.stopPropagation(); n.onClick(); });
  world.appendChild(el);
  curNodes.set(n.key, {el, kind:n.kind, id:n.id, x:cx, y:cy, w:n.w, h:n.h});
}
function draw(spec){
  // spec: {nodes:[{key,w,h,kind,id,html,cls,onClick}], edges:[{from,to,type,cls,data,tip,count}], opt}
  const L = layout(spec.nodes, spec.edges, spec.opt);
  const svg = newCanvas(L.w, L.h);
  spec.edges.forEach((e, i) => { const pts = L.paths[i]; if (pts) makeEdge(svg, e, curve(pts), pts); });
  spec.nodes.forEach(n => { const p = L.pos.get(n.key); makeNode(n, p.x, p.y); });
}

// ---------- views ----------
function crossBranch(){
  const m = new Map();
  EDGES.forEach(e => {
    const a = nodeById.get(e.source).branch, b = nodeById.get(e.target).branch;
    if (a === b || e.type !== 'req') return;
    const key = a + '>' + b;
    if (!m.has(key)) m.set(key, {from:a, to:b, list:[]});
    m.get(key).list.push(e);
  });
  return [...m.values()];
}
function renderOverview(){
  const nodes = D.branches.map(b => {
    const ns = NODES.filter(n => n.branch === b.id);
    const vis = ns.filter(routeVisible);
    const tasks = ns.reduce((s, n) => s + 1 + n.practice.length, 0);
    const core = ns.filter(n => n.route === 'core').map(n => n.order).sort((a,b)=>a-b);
    const entries = ns.filter(n => n.struct === 'вход').length;
    const html = `<span class="b-art">${b.art}</span><span class="b-head"><span class="chip" style="--bc:${brColor(b.id)}">${b.id}</span><span class="b-title">${esc(b.title)}</span></span>
      <span class="b-models">${b.models.map(esc).join(' · ')}</span>
      <span class="b-stats"><span><b>${vis.length}</b> ${st.route==='all'?'узлов':'узлов в маршруте'}</span><span><b>${tasks}</b> задач с вариантами</span>${core.length?`<span>основной: шаги <b class="mono">${fmtSteps(core)}</b></span>`:'<span>вне основного маршрута</span>'}${entries?`<span>точек входа: <b>${entries}</b></span>`:''}</span>`;
    return {key:'b-'+b.id, w:270, h:300, kind:'branch', id:b.id, html, cls:'branch' + (vis.length?'':' off'), onClick:() => go('b-'+b.id)};
  });
  const cb = crossBranch();
  const edges = cb.map(c => ({from:'b-'+c.from, to:'b-'+c.to, type:'req', cls:'ov', count:c.list.length,
    tip: `${brById.get(c.from).short} → ${brById.get(c.to).short}: ${c.list.length} обязат. ${c.list.length===1?'связь':'связи'}\n` + c.list.map(e => `${nodeById.get(e.source).title} → ${nodeById.get(e.target).title}`).join('\n')}));
  draw({nodes, edges, opt:{ranksep:80, nodesep:30}});
  // sections not yet on the map: a column on the right
  const x0 = bounds.w + 20; let y0 = 24;
  D.meta.notYet.forEach(t => {
    const el = document.createElement('div'); el.className = 'node branch todo';
    Object.assign(el.style, {left:x0 + 'px', top:y0 + 'px', width:'240px', height:'78px'});
    el.innerHTML = `<span class="b-head"><span class="b-title">${esc(t)}</span></span><span class="b-models">Раздел №26 ещё не добавлен на карту</span>`;
    world.appendChild(el); y0 += 96;
  });
  bounds.w = x0 + 264; bounds.h = Math.max(bounds.h, y0 + 10);
  world.style.width = bounds.w + 'px';
  fit();
  setHint('Обзор веток. Стрелка: ветка опирается на навыки предыдущей (число: сколько задач на них опирается). Нажмите на ветку, чтобы открыть задачи.');
}
function fmtSteps(arr){
  const out = []; let s = arr[0], p = arr[0];
  for (let i = 1; i <= arr.length; i++){ const v = arr[i]; if (v === p + 1){ p = v; continue; } out.push(s === p ? `${s}` : `${s}–${p}`); s = p = v; }
  return out.join(', ');
}
function taskSpec(n, showBranch){
  const cls = 'task r-' + n.route + (routeVisible(n) ? '' : ' off') + (st.thumbs ? ' has-thumb' : '');
  return {key:n.id, w:st.thumbs ? 278 : 224, h:96, kind:'task', id:n.id, html:taskNodeHTML(n, showBranch), cls, onClick:() => select(n.id),
    title: `${n.title}\n${ROUTE_TXT[n.route]}${n.order?`, шаг ${n.order}`:''} · сложность ${n.diff}/5`};
}
function edgeTip(e){ return `${e.type==='req'?'Обязательная предпосылка':'Полезная связь'}: ${nodeById.get(e.source).title} → ${nodeById.get(e.target).title}\n${e.why}`; }
function renderBranch(bid){
  const ns = NODES.filter(n => n.branch === bid);
  const ids = new Set(ns.map(n => n.id));
  const nodes = ns.map(n => taskSpec(n, false));
  const edges = [];
  const ghosts = new Map();
  EDGES.forEach(e => {
    const a = ids.has(e.source), b = ids.has(e.target);
    if (a && b) edges.push({from:e.source, to:e.target, type:e.type, data:e, tip:edgeTip(e), cls: offCls(e)});
    else if ((a || b) && e.scope === 'task'){
      const other = a ? e.target : e.source; const gk = 'g-' + other + (a ? '-out' : '-in');
      if (!ghosts.has(gk)){
        const on = nodeById.get(other);
        ghosts.set(gk, {key:gk, w:196, h:66, kind:'ghost', id:other, cls:'ghost' + (routeVisible(on)?'':' off'), title:'Задача из другой ветки: нажмите, чтобы перейти',
          html:`<span class="g-br"><span class="chip" style="--bc:${brColor(on.branch)}">${on.branch}</span>${a?'дальше в ветке':'из ветки'} «${esc(brById.get(on.branch).short)}»</span><span class="g-title">${esc(on.title)}</span>`,
          onClick:() => go('t-' + other)});
      }
      edges.push(a ? {from:e.source, to:gk, type:e.type, data:e, tip:edgeTip(e), cls:offCls(e)} : {from:gk, to:e.target, type:e.type, data:e, tip:edgeTip(e), cls:offCls(e)});
    }
  });
  draw({nodes: nodes.concat([...ghosts.values()]), edges, opt:{ranksep:70, nodesep:20}});
  fit();
  const b = brById.get(bid);
  const deps = [...new Set(EDGES.filter(e => e.type === 'req' && ids.has(e.target) && !ids.has(e.source)).map(e => nodeById.get(e.source).branch))];
  setHint(`<span class="h-art">${b.art}</span><span class="h-txt"><b>${esc(b.title)}.</b> ${esc(b.desc)}${deps.length ? `<br><span class="muted">Опирается на ветки: ${deps.map(x => `<button class="h-br" data-b="${x}"><span class="chip" style="--bc:${brColor(x)}">${x}</span> ${esc(brById.get(x).short)}</button>`).join(' ')}</span>` : ''}${ghosts.size ? '<br><span class="muted">Пунктирные карточки: ключевые задачи из других веток.</span>' : ''}</span>`, true);
}
function offCls(e){ const a = nodeById.get(e.source), b = nodeById.get(e.target); return (routeVisible(a) && routeVisible(b)) ? '' : 'off'; }
function renderAll(){
  const PADX = 20, PADT = 118, PADB = 18, MINW = 400;
  const sub = {};
  D.branches.forEach(b => {
    const ns = NODES.filter(n => n.branch === b.id);
    const ids = new Set(ns.map(n => n.id));
    const specN = ns.map(n => taskSpec(n, false));
    const specE = EDGES.filter(e => ids.has(e.source) && ids.has(e.target)).map(e => ({from:e.source, to:e.target, type:e.type, data:e, tip:edgeTip(e), cls:offCls(e)}));
    const L = layout(specN, specE, {ranksep:56, nodesep:16, marginx:0, marginy:0});
    sub[b.id] = {specN, specE, L, w:Math.max(MINW, L.w + PADX*2), h:L.h + PADT + PADB, inner:L.w};
  });
  const cb = crossBranch();
  const PL = layout(D.branches.map(b => ({key:b.id, w:sub[b.id].w, h:sub[b.id].h})), cb.map(c => ({from:c.from, to:c.to})), {ranksep:110, nodesep:46, marginx:30, marginy:30});
  const svg = newCanvas(PL.w, PL.h);
  D.branches.forEach(b => {
    const s = sub[b.id], p = PL.pos.get(b.id);
    const x0 = p.x - s.w/2, y0 = p.y - s.h/2;
    s.ox = x0 + (s.w - s.inner) / 2; s.oy = y0 + PADT;
    const fr = document.createElement('div'); fr.className = 'cluster';
    Object.assign(fr.style, {left:x0 + 'px', top:y0 + 'px', width:s.w + 'px', height:s.h + 'px', '--bc':brColor(b.id)});
    fr.style.setProperty('--bc', brColor(b.id));
    fr.innerHTML = `<button type="button" class="cl-head" title="Открыть ветку"><span class="cl-art">${b.art}</span><span class="cl-title"><span class="chip" style="--bc:${brColor(b.id)}">${b.id}</span><span>${esc(b.title)}</span></span></button>`;
    fr.querySelector('.cl-head').addEventListener('click', ev => { ev.stopPropagation(); go('b-' + b.id); });
    world.insertBefore(fr, svg);
  });
  D.branches.forEach(b => { const s = sub[b.id]; s.specE.forEach((e, i) => { const pts = s.L.paths[i].map(q => ({x:q.x + s.ox, y:q.y + s.oy})); makeEdge(svg, e, curve(pts), pts); }); });
  D.branches.forEach(b => { const s = sub[b.id]; s.specN.forEach(n => { const q = s.L.pos.get(n.key); makeNode(n, q.x + s.ox, q.y + s.oy); }); });
  EDGES.forEach(e => {
    const A = nodeById.get(e.source), B = nodeById.get(e.target);
    if (A.branch === B.branch || e.scope !== 'task') return;
    const a = curNodes.get(e.source), b = curNodes.get(e.target);
    const dx = b.x - a.x, dy = b.y - a.y;
    let p0, p3, c1, c2;
    if (Math.abs(dx) > 160){
      const sx = Math.sign(dx);
      p0 = {x:a.x + sx*a.w/2, y:a.y}; p3 = {x:b.x - sx*b.w/2, y:b.y};
      const h = Math.max(60, Math.abs(p3.x - p0.x) * 0.45);
      c1 = {x:p0.x + sx*h, y:p0.y}; c2 = {x:p3.x - sx*h, y:p3.y};
    } else {
      const sy = Math.sign(dy) || 1;
      p0 = {x:a.x, y:a.y + sy*a.h/2}; p3 = {x:b.x, y:b.y - sy*b.h/2};
      const h = Math.max(60, Math.abs(p3.y - p0.y) * 0.45);
      c1 = {x:p0.x, y:p0.y + sy*h}; c2 = {x:p3.x, y:p3.y - sy*h};
    }
    const d = `M${p0.x},${p0.y}C${c1.x},${c1.y} ${c2.x},${c2.y} ${p3.x},${p3.y}`;
    makeEdge(svg, {type:e.type, data:e, tip:edgeTip(e), cls:offCls(e) + ' cross'}, d, [p0, c1, c2, p3]);
  });
  fit();
  setHint('Вся карта: ветки в рамках. Между ветками проведены только ключевые связи; остальные видны в карточке задачи.');
}
let hintOff = false; try { hintOff = localStorage.getItem('map26.hint') === 'off'; } catch(e){}
function setHint(t, html){
  const h = $('#hint-t');
  if (html){ h.innerHTML = t; h.querySelectorAll('[data-b]').forEach(b => b.onclick = () => go('b-' + b.dataset.b)); } else h.textContent = t;
  $('#hint').classList.toggle('rich', !!html); $('#hint').hidden = hintOff && !html;
}
$('#hint-x').onclick = () => { hintOff = true; $('#hint').hidden = true; try { localStorage.setItem('map26.hint','off'); } catch(e){} };

// ---------- selection ----------
function clearLabels(){ world.querySelectorAll('.elabel').forEach(x => x.remove()); }
function applySelection(){
  clearLabels();
  const sel = st.sel;
  const keyOf = id => { if (curNodes.has(id)) return id; return null; };
  curNodes.forEach(v => v.el.classList.remove('sel','prev','next','dim'));
  curNodes.forEach(v => { const r = v.el.querySelector('.rel'); if (r) r.remove(); });
  curEdges.forEach(c => { c.el.classList.remove('in','out','dim'); if (c.e && c.e.type) c.el.setAttribute('marker-end', c.e.type==='use'?'url(#m-open)':'url(#m-def)'); });
  if (!sel) return;
  const prevIds = new Set(inE.get(sel).map(e => e.source)), nextIds = new Set(outE.get(sel).map(e => e.target));
  curNodes.forEach((v, key) => {
    if (v.kind === 'task' || v.kind === 'ghost'){
      if (v.id === sel && v.kind === 'task') v.el.classList.add('sel');
      else if (prevIds.has(v.id) && (v.kind === 'task' || key.endsWith('-in'))) addRel(v.el, 'prev', 'до');
      else if (nextIds.has(v.id) && (v.kind === 'task' || key.endsWith('-out'))) addRel(v.el, 'next', 'дальше');
      else v.el.classList.add('dim');
    }
  });
  const hl = [];
  curEdges.forEach(c => {
    if (!c.e || !c.e.data) return;
    const d = c.e.data;
    if (d.target === sel){ c.el.classList.add('in'); if (d.type==='req') c.el.setAttribute('marker-end','url(#m-in)'); hl.push({c, cls:'in'}); }
    else if (d.source === sel){ c.el.classList.add('out'); if (d.type==='req') c.el.setAttribute('marker-end','url(#m-out)'); hl.push({c, cls:'out'}); }
    else c.el.classList.add('dim');
  });
  // bring highlighted edges to front
  hl.forEach(({c}) => { const svg = c.el.parentNode; svg.appendChild(c.el); if (c.hit) svg.appendChild(c.hit); });
}
function addRel(el, cls, txt){ el.classList.add(cls); const r = document.createElement('span'); r.className = 'rel'; r.textContent = txt; el.appendChild(r); }
function select(id, opts){
  st.sel = id;
  applySelection();
  renderPanel();
  if (id){
    if (location.hash !== '#t-' + id) history.replaceState(null, '', '#t-' + id);
    const v = curNodes.get(id);
    if (v && ((opts && opts.center) || window.matchMedia('(max-width:820px)').matches || !nodeVisible(v))) centerOn(v.x, v.y, 0.6);
  } else {
    const h = st.view === 'branch' ? '#b-' + st.branch : '#' + st.view;
    history.replaceState(null, '', h);
  }
}

// ---------- side card ----------
const CAT_TXT = {1:'Категория 1: в исходном банке указан экзамен, демоверсия, ЕГКР или сборник ФИПИ', 2:'Категория 2: архив, тренировочный вариант или источник не подтверждён', 3:'Категория 3: исключена из карты. Причина указана в реестре'};
function condBlock(id, extra){
  const t = TASKS[id];
  const labs = t.labels.length ? t.labels.map(l => `<span>${esc(l.text)} <span class="muted">(${REP_TXT[l.type]}${l.found ? ', найдено поиском' : ''})</span>${l.found && l.url ? ` <a href="${l.url}" target="_blank" rel="noopener">где ↗</a>` : ''}</span>`).join('') : '<span>Источник не найден</span>';
  return `<div class="cond">
    <div class="text">${esc(t.text)}</div>
    ${t.fig ? `<figure><img src="${t.fig}" alt="Рисунок к задаче #${id}" loading="lazy"></figure>` : ''}
    <div class="src"><span class="mono">${code(id)} · #${id}</span><span class="catpill c${t.cat}" title="${CAT_TXT[t.cat]}">кат. ${t.cat}</span>${labs}<a href="${t.url}" target="_blank" rel="noopener">Открыть оригинал ↗</a></div>
    ${extra || ''}
  </div>`;
}
function linkItem(e, dir){
  const other = nodeById.get(dir === 'in' ? e.source : e.target);
  return `<li><button data-go="${other.id}"><span class="l-top"><span class="ltype ${e.type}">${e.type==='req'?'обязательно':'полезно'}</span><span class="chip" style="--bc:${brColor(other.branch)}">${other.branch}</span><span class="mono">${code(other.id)}</span>${other.route==='core'?`<span>шаг ${other.order}</span>`:''}</span>
    <span class="l-t">${esc(other.title)}</span><span class="l-why">${esc(e.why)}</span></button></li>`;
}
function repText(n){
  const byType = {};
  n.repLabels.forEach(l => { (byType[l.type] = byType[l.type] || []).push(l); });
  const lines = [];
  [['exam','Метки реальных экзаменов'],['official','Официальные материалы ФИПИ'],['training','Тренировочные материалы'],['variant','Варианты задач с известным источником'],['bank','Есть в других банках, источник не указан']].forEach(([t, name]) => {
    if (byType[t]){ const uniq = [...new Map(byType[t].map(l => [l.text + l.task, l])).values()]; lines.push(`<li><b>${name}:</b> ${uniq.map(l => `${esc(l.text)} <span class="muted mono">#${l.task}</span>`).join('; ')}</li>`); }
  });
  const noSrc = [n.id].concat(n.practice).filter(i => !TASKS[i].labels.length);
  if (noSrc.length) lines.push(`<li><b>Источник не найден:</b> <span class="mono">${noSrc.map(i => '#' + i).join(', ')}</span></li>`);
  return `<ul class="plain small">${lines.join('')}</ul>
    <p class="small muted">В банке у этой группы ${n.groupSize} ${plural(n.groupSize,'вариант','варианта','вариантов')}. Частота на реальном ЕГЭ не установлена. Метки собраны из банка и из результатов поиска. В условиях задач поисковые находки помечены отдельно. Сверка с первоисточниками ещё предстоит.</p>`;
}
function plural(n, a, b, c){ const m10 = n % 10, m100 = n % 100; if (m10 === 1 && m100 !== 11) return a; if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return b; return c; }
function renderPanel(){
  const id = st.sel;
  if (!id){ panel.hidden = true; return; }
  const n = nodeById.get(id), b = brById.get(n.branch);
  const ins = inE.get(id), outs = outE.get(id);
  const routeLine = n.route === 'core' ? `Основной маршрут · шаг ${n.order} из ${D.meta.stats.core}` : ROUTE_TXT[n.route];
  panel.innerHTML = `<div class="p-in">
    <div class="p-head">
      <button class="p-close" id="p-close" aria-label="Закрыть карточку">×</button>
      <div class="p-kicker"><span class="chip" style="--bc:${brColor(n.branch)}">${n.branch}</span><button class="tbtn" style="padding:2px 8px;font-size:12px" data-branch="${n.branch}">${esc(b.title)}</button><span class="mono">${code(id)} · #${id}</span></div>
      <h2>${esc(n.title)}</h2>
      <div class="p-badges">
        <span class="pill ${n.route}">${routeLine}</span>
        <span class="pill soft">${dotsHTML(n.diff)}&nbsp;сложность ${n.diff}/5</span>
        ${REP_TAG[n.rep] ? `<span class="rep ${n.rep}" style="margin:0;padding:4px 8px;font-size:11px">${REP_TXT[n.rep]}</span>` : `<span class="pill soft">${REP_TXT[n.rep]}</span>`}
        ${n.struct ? `<span class="pill soft"><i>${n.struct}</i></span>` : ''}
      </div>
    </div>
    <section class="sec"><h3>Условие</h3>${condBlock(id)}</section>
    <section class="sec"><h3>Зачем решать эту задачу</h3><p>${esc(n.why)}</p></section>
    <section class="sec"><dl class="kv">
      <dt>Модель</dt><dd>${esc(n.model)}</dd>
      <dt>Ключевой приём</dt><dd>${esc(n.technique)}</dd>
      <dt>Новое здесь</dt><dd>${esc(n.newIdea)}</dd>
      <dt>Сложнее, чем раньше</dt><dd>${esc(n.harder)}</dd>
    </dl></section>
    <section class="sec"><h3>Нужно уметь до</h3><ul class="plain">${n.before.map(x => `<li>${esc(x).replace(/\((\d{5,6})(, (\d{5,6}))?\)/g, (m, a, _b, c) => '(' + [a, c].filter(Boolean).map(i => TASKS[i] ? code(i) : i).join(', ') + ')')}</li>`).join('')}</ul></section>
    <section class="sec"><h3>Рекомендуемые предыдущие задачи</h3>${ins.length ? `<ul class="links">${ins.slice().sort((a,b)=>a.type<b.type?-1:1).map(e => linkItem(e,'in')).join('')}</ul>` : `<p class="muted small">Нет: это точка входа.</p>`}</section>
    <section class="sec"><h3>Что дальше</h3>${outs.length ? `<ul class="links">${outs.slice().sort((a,b)=>a.type<b.type?-1:1).map(e => linkItem(e,'out')).join('')}</ul>` : `<p class="muted small">${n.struct==='отдельная'?'Убедительных связей с другими задачами подборки нет.':'Приём этой задачи дальше в исследованной подборке не развивается (конечная ветка). Это не значит, что задача бесполезна.'}</p>`}</section>
    <section class="sec"><h3>Сложность и приоритет</h3>
      <p><b>Сложность ${n.diff}/5.</b> ${esc(n.diffWhy)} <span class="muted small">Методическая оценка внутри подборки №26: число новых идей, самостоятельность построения модели, разбор случаев, связи между условиями.</span></p>
      <p><b>${ROUTE_TXT[n.route]}.</b> ${esc(n.routeWhy)}</p>
    </section>
    <section class="sec"><h3>Встречаемость: на чём основана оценка</h3>${repText(n)}</section>
    ${n.practice.length ? `<section class="sec"><h3>Дополнительная практика · ${n.practice.length}</h3>
      <p class="small muted" style="margin-bottom:8px">Та же модель и логика решения; отличаются числа, обозначения или искомая величина.</p>
      ${n.practice.map(p => { const t = TASKS[p]; const note = n.practiceNote[p]; return `<details class="pr" id="pr-${p}"><summary><span class="mono">${code(p)} · #${p}</span><span class="muted">${esc(t.src || 'в банке источник не указан')}</span>${note?`<span class="note">${esc(note)}</span>`:''}</summary><div class="pr-body">${condBlock(p)}</div></details>`; }).join('')}
    </section>` : ''}
  </div>`;
  panel.hidden = false;
  panel.scrollTop = 0;
  $('#p-close').onclick = () => select(null);
  panel.querySelectorAll('[data-go]').forEach(bn => bn.onclick = () => go('t-' + bn.dataset.go));
  panel.querySelectorAll('[data-branch]').forEach(bn => bn.onclick = () => go('b-' + bn.dataset.branch, true));
}

// ---------- navigation ----------
function renderCrumbs(){
  const c = $('#crumbs');
  const parts = [];
  parts.push(st.view === 'overview' && !st.branch ? `<span class="cur">Обзор веток</span>` : `<button data-nav="overview">Обзор веток</button>`);
  if (st.view === 'branch'){ const b = brById.get(st.branch); parts.push(`<span class="sep">/</span><span class="chip" style="--bc:${brColor(b.id)}">${b.id}</span><span class="cur">${esc(b.title)}</span>`); }
  parts.push(`<span class="sep">·</span>` + (st.view === 'all' ? `<span class="cur">Вся карта</span>` : `<button data-nav="all">Вся карта</button>`));
  c.innerHTML = parts.join('');
  c.querySelectorAll('[data-nav]').forEach(b => b.onclick = () => go(b.dataset.nav));
}
function render(){
  if (st.view === 'overview') renderOverview();
  else if (st.view === 'branch') renderBranch(st.branch);
  else renderAll();
  renderCrumbs();
  applySelection();
  renderPanel();
}
function go(target, keepSel){
  if (target === 'overview' || target === 'all'){ st.view = target; st.branch = null; st.sel = null; render(); history.replaceState(null,'','#'+target); return; }
  if (target.startsWith('b-')){ const b = target.slice(2); if (!brById.has(b)) return; st.view = 'branch'; st.branch = b; if (!keepSel || (st.sel && nodeById.get(st.sel).branch !== b)) st.sel = null; render(); if (st.sel){ const v = curNodes.get(st.sel); if (v) centerOn(v.x, v.y); } history.replaceState(null,'', st.sel ? '#t-'+st.sel : '#'+target); return; }
  if (target.startsWith('t-')){
    let id = target.slice(2); let openPr = null;
    if (!nodeById.has(id) && practiceOf.has(id)){ openPr = id; id = practiceOf.get(id); }
    if (!nodeById.has(id)) return;
    const n = nodeById.get(id);
    if (st.view !== 'all' && !(st.view === 'branch' && st.branch === n.branch)){ st.view = 'branch'; st.branch = n.branch; st.sel = id; render(); }
    else { st.sel = id; applySelection(); renderPanel(); renderCrumbs(); }
    const v = curNodes.get(id); if (v) centerOn(v.x, v.y, 0.8);
    history.replaceState(null,'','#t-'+id);
    if (openPr){ const d = document.getElementById('pr-' + openPr); if (d){ d.open = true; setTimeout(() => d.scrollIntoView({block:'start'}), 30); } }
  }
}
function fromHash(){
  const h = (location.hash || '').slice(1);
  if (!h) return go('overview');
  if (h === 'overview' || h === 'all' || h.startsWith('b-') || h.startsWith('t-')) go(h); else go('overview');
}
window.addEventListener('hashchange', fromHash);
let rT; window.addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => { if (!st.sel) fit(); }, 150); });

// ---------- route toggle ----------
function setRoute(r){
  st.route = r;
  try { localStorage.setItem('map26.route', r); } catch(e){}
  document.querySelectorAll('[data-route]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.route === r)));
  const keepT = {tx, ty, k};
  render();
  if (st.view !== 'overview'){ tx = keepT.tx; ty = keepT.ty; k = keepT.k; applyT(); }
}
document.querySelectorAll('[data-route]').forEach(b => b.onclick = () => setRoute(b.dataset.route));
const thBtn = $('#btn-thumbs');
thBtn.setAttribute('aria-pressed', String(st.thumbs));
thBtn.onclick = () => { st.thumbs = !st.thumbs; thBtn.setAttribute('aria-pressed', String(st.thumbs)); try { localStorage.setItem('map26.thumbs', st.thumbs ? 'on' : 'off'); } catch(e){} const sel = st.sel; render(); if (sel){ st.sel = sel; applySelection(); renderPanel(); } };
document.querySelectorAll('[data-route]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.route === st.route)));
function setCat(c){
  st.cat = c;
  try { localStorage.setItem('map26.cat', c); } catch(e){}
  document.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === c)));
  const keepT = {tx, ty, k};
  render();
  if (st.view !== 'overview'){ tx = keepT.tx; ty = keepT.ty; k = keepT.k; applyT(); }
}
document.querySelectorAll('[data-cat]').forEach(b => { b.onclick = () => setCat(b.dataset.cat); b.setAttribute('aria-pressed', String(b.dataset.cat === st.cat)); });

// ---------- search ----------
const q = $('#q'), res = $('#results');
const norm = s => String(s).toLowerCase().replace(/ё/g,'е');
const index = NODES.map(n => ({n, hay: norm([n.id, code(n.id), n.title, n.model, n.technique, n.newIdea, brById.get(n.branch).title, n.practice.join(' '), n.practice.map(code).join(' ')].join(' '))}));
let resItems = [], resOn = 0;
function doSearch(){
  const s = norm(q.value.trim());
  if (!s){ res.hidden = true; return; }
  const terms = s.replace('#','').split(/\s+/).filter(Boolean);
  resItems = index.filter(x => terms.every(t => x.hay.includes(t))).map(x => x.n);
  const pr = [...practiceOf.keys()].filter(p => p.includes(s.replace('#','')) || code(p).includes(s));
  res.innerHTML = '';
  const make = (n, sub, target) => { const b = document.createElement('button'); b.type='button'; b.innerHTML = `<span class="chip" style="--bc:${brColor(n.branch)}">${n.branch}</span><span class="r-t">${esc(n.title)}</span><span class="r-s mono">${sub}</span>`; b.onclick = () => { res.hidden = true; q.blur(); go('t-' + target); }; res.appendChild(b); return b; };
  const shown = [];
  resItems.slice(0, 10).forEach(n => shown.push(make(n, `${code(n.id)} · #${n.id} · ${ROUTE_TXT[n.route]}${n.order?` (шаг ${n.order})`:''}`, n.id)));
  pr.slice(0, 5).forEach(p => { const n = nodeById.get(practiceOf.get(p)); shown.push(make(n, `#${p} (${code(p)}): вариант для практики к ${code(n.id)}`, p)); });
  if (!shown.length){ const d = document.createElement('div'); d.className='empty'; d.textContent = 'Ничего не найдено. Попробуйте ID задачи или слово из названия приёма.'; res.appendChild(d); }
  resOn = 0; if (shown[0]) shown[0].classList.add('on');
  res.hidden = false;
}
q.addEventListener('input', doSearch);
q.addEventListener('focus', () => { if (q.value.trim()) doSearch(); });
q.addEventListener('keydown', e => {
  const btns = [...res.querySelectorAll('button')];
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){ e.preventDefault(); if (!btns.length) return; btns[resOn] && btns[resOn].classList.remove('on'); resOn = (resOn + (e.key==='ArrowDown'?1:-1) + btns.length) % btns.length; btns[resOn].classList.add('on'); btns[resOn].scrollIntoView({block:'nearest'}); }
  else if (e.key === 'Enter'){ if (btns[resOn]) btns[resOn].click(); }
  else if (e.key === 'Escape'){ res.hidden = true; q.blur(); }
});
document.addEventListener('click', e => { if (!e.target.closest('.search')) res.hidden = true; });

// ---------- modals ----------
const modal = $('#modal');
function openModal(title, tabs, initial){
  $('#m-title').textContent = title;
  const tb = $('#m-tabs'); tb.innerHTML = '';
  if (tabs.length > 1){
    tb.className = 'seg';
    tabs.forEach((t, i) => { const b = document.createElement('button'); b.type='button'; b.textContent = t.name; b.setAttribute('aria-pressed', String(i === (initial||0))); b.onclick = () => { tb.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed','false')); b.setAttribute('aria-pressed','true'); show(t); }; tb.appendChild(b); });
  } else tb.className = '';
  const show = t => { $('#m-body').innerHTML = t.html(); $('#m-body').scrollTop = 0; if (t.after) t.after($('#m-body')); };
  show(tabs[initial||0]);
  modal.hidden = false;
  $('#m-close').focus();
}
$('#m-close').onclick = () => { modal.hidden = true; };
modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape'){ if (!modal.hidden) modal.hidden = true; else if (st.sel) select(null); } });
function wireGo(root){ root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { modal.hidden = true; go('t-' + b.dataset.go); }); }

function routeRow(n, num){
  return `<li><button data-go="${n.id}"><span class="num">${num}</span><span class="chip" style="--bc:${brColor(n.branch)}">${n.branch}</span><span class="rt">${esc(n.title)}<br><span class="rs">${esc(n.routeWhy)}</span></span><span class="rs mono">${code(n.id)}${REP_TAG[n.rep]?` · ${REP_TAG[n.rep]}`:''}</span></button></li>`;
}
function routeHTML(){
  const core = NODES.filter(n => n.route === 'core').sort((a,b) => a.order - b.order);
  const ext = NODES.filter(n => n.route === 'ext'), later = NODES.filter(n => n.route === 'later');
  const entries = NODES.filter(n => n.struct === 'вход');
  const byBr = list => D.branches.map(b => ({b, items:list.filter(n => n.branch === b.id)})).filter(x => x.items.length);
  return `<h3>Начало</h3>
    <p>Начинать с шага 1 (${code(core[0].id)}). Точки входа, где нет обязательных предпосылок: ${entries.map(n => `<button class="tbtn" style="padding:1px 7px;font-size:12px" data-go="${n.id}">${code(n.id)} ${esc(n.title)}</button>`).join(' ')}. Ветки можно проходить параллельно: порядок шагов учитывает только обязательные предпосылки.</p>
    <h3>Основной маршрут · ${core.length} шагов</h3>
    <ul class="route-list">${core.map(n => routeRow(n, n.order)).join('')}</ul>
    <h3>Критерий завершения</h3>
    <p>Маршрут пройден, когда ученик без подсказки решает по одной новой задаче на приём каждого основного шага (если в карточке есть дополнительная практика, задачу можно взять оттуда) и сам распознаёт модели:</p>
    <ul class="plain"><li>сила под углом: N ≠ mg; натяжение через «систему + одно тело»;</li><li>наклонная вверх и вниз с проверкой «останется ли / поедет ли обратно»;</li><li>связка через неподвижный блок: выбор направления движения, покой с трением покоя, внутренние силы (давление, натяжение, сила на ось, пружина);</li><li>доска и брусок: условие «как одно целое», кто задаёт предел, проскальзывание с относительной кинематикой, связь через блок на стене;</li><li>тело на ускоряющемся клине; подвижный блок со связью 2:1; мгновенное ускорение после пережигания нити.</li></ul>
    <p class="muted small">Прохождение карты не гарантирует баллы за №26: в этом проходе не учтены законы сохранения, статика и обоснование применимости законов.</p>
    <h3>Расширенный маршрут: полезно после основного · ${ext.length}</h3>
    ${byBr(ext).map(x => `<p style="margin:10px 0 4px"><span class="chip" style="--bc:${brColor(x.b.id)}">${x.b.id}</span> <b>${esc(x.b.title)}</b></p><ul class="route-list">${x.items.map(n => routeRow(n, '·')).join('')}</ul>`).join('')}
    <h3>Можно временно отложить · ${later.length}</h3>
    <p class="small muted">Отложенные задачи не бесполезны: это задачи со сложной геометрией или без меток экзамена, приёмы которых уже освоены на других шагах.</p>
    <ul class="route-list">${later.map(n => routeRow(n, '·')).join('')}</ul>`;
}
$('#btn-route').onclick = () => openModal('Маршрут подготовки', [{name:'Маршрут', html:routeHTML, after:wireGo}]);

function legendHTML(){
  const svgE = (dash, open, cls) => `<svg width="64" height="14" viewBox="0 0 64 14" aria-hidden="true"><path d="M2,7H54" style="fill:none;stroke:var(${cls||'--line-strong'});stroke-width:${cls?2.4:1.6}" ${dash?'stroke-dasharray="5 4"':''}/><path d="${open?'M52,2L62,7L52,12z':'M52,2L62,7L52,12z'}" style="fill:${open?'var(--canvas)':'var('+(cls||'--line-strong')+')'};stroke:var(${cls||'--line-strong'});stroke-width:1.2"/></svg>`;
  return `<div class="legend-grid">
    <div class="lg"><b>Связи</b>
      <div class="lg-row">${svgE(false,false)}<span><b>Обязательная предпосылка:</b> следующий шаг опирается на навык из этой задачи (его можно освоить и на вариантах из практики).</span></div>
      <div class="lg-row">${svgE(true,true)}<span><b>Полезная связь:</b> перенос идеи, порядок не обязателен.</span></div>
      <div class="lg-row">${svgE(false,false,'--hl-in')}<span>При выборе задачи: связи <b>к ней</b> (предпосылки), у карточки метка «до».</span></div>
      <div class="lg-row">${svgE(false,false,'--hl-out')}<span>Связи <b>от неё</b> (следующие шаги), метка «дальше».</span></div>
      <p class="small muted" style="margin:0">Наведите на стрелку, чтобы прочитать, почему она есть. Полный текст связей в карточке задачи.</p>
    </div>
    <div class="lg"><b>Маршрут</b>
      <div class="lg-row"><span class="pill core">шаг 12</span><span>Основной маршрут, номер шага. Рамка карточки сплошная, тёмная.</span></div>
      <div class="lg-row"><span class="pill ext">доп.</span><span>Расширенный: полезно после основного.</span></div>
      <div class="lg-row"><span class="pill later">позже</span><span>Можно временно отложить. Рамка пунктиром.</span></div>
      <p class="small muted" style="margin:0">Переключатель «Основной / + Расширенный / Все» приглушает задачи вне выбранного маршрута.</p>
    </div>
    <div class="lg"><b>Сложность</b>
      <div class="lg-row">${dotsHTML(1)}<span>1: одна идея, модель задана</span></div>
      <div class="lg-row">${dotsHTML(3)}<span>3: разбор случаев или новая модель</span></div>
      <div class="lg-row">${dotsHTML(5)}<span>5: много идей и связей между условиями</span></div>
      <p class="small muted" style="margin:0">Методическая оценка внутри подборки №26. Длинные вычисления сложность не повышают.</p>
    </div>
    <div class="lg"><b>Категории источников</b>
      <div class="lg-row"><span class="catpill c1">кат. 1</span><span>В исходном банке указан экзамен (год и волна), демоверсия, ЕГКР или сборник ФИПИ. Предварительно: с ФИПИ ещё не сверено.</span></div>
      <div class="lg-row"><span class="catpill c2">кат. 2</span><span>Архивные задачи (в том числе Решу ЕГЭ типа Д29), тренировочные варианты, источник не найден.</span></div>
      <p class="small muted" style="margin:0">Режим «Подтверждённые» приглушает узлы, у которых главная задача относится к категории 2. В режиме «С сомнительными» обе категории видны одинаково. Категорию каждого варианта для практики можно посмотреть в его карточке.</p>
    </div>
    <div class="lg"><b>Метки источника</b>
      <div class="lg-row"><span class="rep exam" style="margin:0">ЕГЭ</span><span>В группе есть задача с меткой реального экзамена (основная, досрочная, резервная волна, пересдача).</span></div>
      <div class="lg-row"><span class="rep official" style="margin:0">ФИПИ</span><span>Есть метка официальных материалов: демоверсия, банк ФИПИ, ЕГКР, сборник Демидовой.</span></div>
      <p class="small muted" style="margin:0">Метка не равна частоте: частота на реальном ЕГЭ не установлена. «+3» справа: число вариантов для дополнительной практики.</p>
    </div>
    <div class="lg"><b>Роль задачи в ветке</b>
      <div class="lg-row"><span class="tag st">вход</span><span>нет обязательных предпосылок</span></div>
      <div class="lg-row"><span class="tag st">объединяет</span><span>опирается на две и больше освоенных идей</span></div>
      <div class="lg-row"><span class="tag st">конец ветки</span><span>приём дальше в подборке не развивается</span></div>
      <div class="lg-row"><span class="tag st">отдельная</span><span>нет убедительных связей с остальными</span></div>
    </div>
    <div class="lg"><b>Ветки</b>
      ${D.branches.map(b => `<div class="lg-row"><span class="chip" style="--bc:${brColor(b.id)}">${b.id}</span><span>${esc(b.title)}</span></div>`).join('')}
      <p class="small muted" style="margin:0">Пунктирные карточки внутри ветки: задачи из других веток, на которые есть связь.</p>
    </div>
  </div>`;
}
$('#btn-legend').onclick = () => openModal('Легенда', [{name:'Легенда', html:legendHTML}]);

function coverageHTML(){
  const s = D.meta.stats;
  const srcCount = {};
  Object.values(TASKS).filter(t => !t.excluded).forEach(t => { const ty = t.labels.length ? t.labels.map(l => l.type).sort((a,b) => ({exam:0,official:1,training:2,variant:3,bank:4})[a] - ({exam:0,official:1,training:2,variant:3,bank:4})[b])[0] : 'none'; srcCount[ty] = (srcCount[ty]||0) + 1; });
  return `<h3>Что исследовано</h3>
    <p>Дата анализа: <b>${D.meta.analysisDate}</b>. ${esc(D.meta.coverage)}</p>
    <ul class="plain">${D.meta.sections.map(x => `<li><span class="mono">${x.code}</span> ${esc(x.title)}</li>`).join('')}</ul>
    <div class="statgrid">
      <div class="stat"><b>${s.total}</b><span>задач просмотрено</span></div>
      <div class="stat"><b>${s.excludedOlymp}</b><span>исключено: олимпиады</span></div>
      <div class="stat"><b>${s.excludedEntrance}</b><span>исключено: вступительные вузов</span></div>
      <div class="stat"><b>${s.foundSrc}</b><span>источник найден поиском</span></div>
      <div class="stat"><b>${s.excludedOther}</b><span>исключено: статика</span></div>
      <div class="stat"><b>${s.included}</b><span>включено в карту</span></div>
      <div class="stat"><b>${s.nodes}</b><span>основных узлов</span></div>
      <div class="stat"><b>${s.practice}</b><span>вариантов в доп. практике</span></div>
      <div class="stat"><b>${s.core}/${s.ext}/${s.later}</b><span>основной / расширенный / отложить</span></div>
      <div class="stat"><b>${s.edgesReq}+${s.edgesUse}</b><span>связей: обязательных + полезных</span></div>
    </div>
    <p class="small">Включённые задачи по лучшей метке источника: реальный экзамен ${srcCount.exam||0}, официальные материалы ${srcCount.official||0}, тренировочные ${srcCount.training||0}, вариант задачи с известным источником ${srcCount.variant||0}, есть в других банках без источника ${srcCount.bank||0}, источник не найден ${srcCount.none||0}.</p>
    <h3>Поиск источников</h3>
    <p class="small">У ${s.foundSrc + s.noSrc} включённых задач в исходном банке не было источника. Поиском по интернету (Решу ЕГЭ, подборки реальных вариантов ЕГЭ, сборники задач) источник или место, где задача встречается, найдено у ${s.foundSrc}; не найдено у ${s.noSrc}. Ещё ${s.excludedFound} ${plural(s.excludedFound,'задача оказалась','задачи оказались','задач оказались')} олимпиадными или вступительными и ${plural(s.excludedFound,'исключена','исключены','исключены')}. У части задач с источником найдены дополнительные экзаменационные метки. В карточках есть пометка «найдено поиском». Ссылка «где» доступна, если сохранён адрес находки.</p>
    <h3>Чего ещё нет</h3>
    <ul class="plain"><li>Подтемы №26 вне динамики: законы сохранения, статика и другие разделы.</li><li>Новые задачи из «Решу ЕГЭ», открытого банка ФИПИ и других банков не добавлялись: эти банки использовались только для поиска источников.</li><li>Ответы и разборы на карту не выводятся. Ответы банка в выгрузке свёрнуты и не сверялись.</li></ul>
    <h3>Ограничения</h3>
    <ul class="plain">
      <li>Происхождение задач взято из пометок «Источники» в банке задач без проверки по первоисточникам. Найденные поиском источники взяты со сторонних сайтов и тоже не сверялись с официальными КИМ; сохранённые ссылки на места находок приведены в карточках. Задача, найденная только в другом банке без источника, не считается экзаменационной.</li>
      <li>Встречаемость дана только категориями меток. Частота на реальном ЕГЭ не установлена; число вариантов в банке не используется как вероятность.</li>
      <li>Для основных узлов проверены модель, нужные случаи и соответствие приёма решению; численные ответы на карту не выводятся.</li>
      <li>Сложность и приоритеты: методическая оценка, а не статистика.</li>
      <li>Обоснование применимости законов (часть критериев №26) в этом проходе не учитывается.</li>
      <li>Рисунки взяты из выгрузки банка и перекрашены; иллюстрации к веткам нарисованы отдельно.</li>
    </ul>
    <h3>Спорные методические решения</h3>
    <ul class="plain">
      <li>Обратные задачи (найти μ вместо F, массу вместо ускорения) объединены с прямыми: модель и логика решения те же.</li>
      <li>Задачи о покое (границы массы, трение покоя) оставлены в динамике: они стоят в подтемах динамики банка и используют трение покоя на границе движения. Задача про яхту (#19910) исключена как чистая статика.</li>
      <li>Задачи вступительных экзаменов вузов исключены по решению преподавателя.</li>
      <li>В режиме «Вся карта» между ветками показаны выбранные связи задач. Обзор объединяет обязательные связи между каждой парой веток. В карточке задачи перечислены все её обязательные и полезные связи.</li>
      <li>#71449 и #166023 (сила приложена к бруску) прикреплены к узлу #136822: структура уравнений та же, меняется только тело, к которому приложена сила.</li>
      <li>#47411 и #112655 разделены, хотя уравнения совпадают: разные формулировки («покоится» и «равномерно относительно клина»), обе с метками экзамена.</li>
      <li>#136136 (шайба на наклонной, график v(t)) оставлена: она была в демоверсии ЕГЭ 2002, хотя впервые встречается во вступительных МФТИ 1992.</li>
      <li>Простая задача #78751 («как одно целое», доска 3m) исключена как олимпиадная (Физтех 2018), поэтому вход в ветку «Доска и брусок» теперь задача #158974.</li>
      <li>#18309 и #130349 отнесены к ветке «Сила под углом и реакция опоры», хотя стоят в разных подтемах банка: ветки построены по приёму, а не по подтеме.</li>
    </ul>`;
}
function registryHTML(){
  return `<div class="filters">
      <select id="f-sec" aria-label="Подтема"><option value="">Все подтемы</option>${D.meta.sections.map(x => `<option value="${x.code}">${x.code} ${esc(x.title)}</option>`).join('')}</select>
      <select id="f-st" aria-label="Статус"><option value="">Все статусы</option><option value="node">Основной узел</option><option value="pr">Доп. практика (дубль)</option><option value="ex">Исключена</option></select>
      <input id="f-q" type="search" placeholder="ID, источник, модель" aria-label="Фильтр реестра">
      <span class="small muted" id="f-n"></span>
    </div>
    <div class="tablewrap"><table class="reg"><thead><tr><th>№ в подтеме</th><th>ID</th><th>Источник (метка банка)</th><th>Статус</th><th>Модель / группа</th><th>Причина</th></tr></thead><tbody id="reg-body"></tbody></table></div>`;
}
function registryRows(){
  const rows = Object.values(TASKS).sort((a,b) => a.sec === b.sec ? a.n - b.n : a.sec < b.sec ? -1 : 1).map(t => {
    let status, stCode, model = '', reason = '';
    if (t.excluded){ status = 'Исключена'; stCode = 'ex'; reason = t.excluded; }
    else if (nodeById.has(t.id)){ const n = nodeById.get(t.id); status = 'Основной узел' + (n.order ? `, шаг ${n.order}` : ''); stCode = 'node'; model = `<span class="chip" style="--bc:${brColor(n.branch)}">${n.branch}</span> ${esc(n.title)}`; reason = n.practice.length ? `Группа из ${n.practice.length + 1}` : 'Единственная в группе'; }
    else { const n = nodeById.get(practiceOf.get(t.id)); status = 'Доп. практика'; stCode = 'pr'; model = `к <button class="lnk" data-go="${n.id}">${code(n.id)} ${esc(n.title)}</button>`; reason = n.practiceNote[t.id] || 'Та же модель; отличаются числа, обозначения или искомая величина.'; }
    return {t, stCode, html:`<tr class="${stCode==='ex'?'ex':''}"><td class="mono">${t.sec}-${String(t.n).padStart(2,'0')}</td><td class="mono"><a href="${t.url}" target="_blank" rel="noopener">#${t.id}</a>${stCode!=='ex'?` <button class="lnk" data-go="${t.id}" title="Показать на карте">на карте</button>`:''}</td><td>${esc(t.src || '')}${t.found ? `${t.src ? '<br>' : ''}<span class="muted">найдено:</span> ${t.found.map(f => esc(f.text)).join('; ')}` : (t.src ? '' : '<span class="muted">в банке не указан</span>')}</td><td>${status}</td><td>${model}</td><td>${esc(reason)}</td></tr>`, hay: norm([t.id, t.src, (t.found||[]).map(f => f.text).join(' '), status, model.replace(/<[^>]+>/g,''), reason].join(' '))};
  });
  return rows;
}
function wireRegistry(root){
  const rows = registryRows();
  const body = root.querySelector('#reg-body');
  const upd = () => {
    const sec = root.querySelector('#f-sec').value, s = root.querySelector('#f-st').value, qq = norm(root.querySelector('#f-q').value.trim());
    const list = rows.filter(r => (!sec || r.t.sec === sec) && (!s || r.stCode === s) && (!qq || r.hay.includes(qq)));
    body.innerHTML = list.map(r => r.html).join('');
    root.querySelector('#f-n').textContent = `Показано: ${list.length} из ${rows.length}`;
    wireGo(body);
  };
  ['#f-sec','#f-st','#f-q'].forEach(s => root.querySelector(s).addEventListener('input', upd));
  upd();
}
function howtoHTML(){
  return `<h3>Как добавить задачи</h3>
    <p>Для новой задачи нужны условие, рисунок и источник. Проверьте ID в реестре. Для новой модели добавьте узел и поясните его связи. Вариант уже известной модели добавьте в практику существующего узла.</p>
    <p>Следующий раздел — статика. Для него преподаватель передаст отдельный PDF банка задач.</p>
    <h3>Как устроены данные</h3>
    <p class="small">Все задачи, ветки и связи хранятся внутри этого HTML в <span class="mono">window.MAP_DATA</span>. ID узла совпадает с ID задачи в банке. У каждой связи есть тип (<span class="mono">req</span>: обязательная предпосылка, <span class="mono">use</span>: полезная связь) и объяснение. После изменения карты проверьте, что обе задачи каждой связи есть среди узлов и что обязательные связи не образуют циклов. У каждого шага основного маршрута обязательные предпосылки должны входить в тот же маршрут и стоять раньше.</p>`;
}
$('#btn-reg').onclick = () => openModal('Реестр и охват', [
  {name:'Охват и ограничения', html:coverageHTML},
  {name:'Реестр задач', html:registryHTML, after:wireRegistry},
  {name:'Как пополнять', html:howtoHTML}
]);

// ---------- boot ----------
$('#partial').textContent = 'частичная версия';
$('#partial').title = `Подтемы 07–09, ${D.meta.stats.included} задач. Подробности в «Реестре».`;
fromHash();
})();
