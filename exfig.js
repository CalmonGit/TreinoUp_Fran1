'use strict';
/* =====================================================================
   Figura de cada exercício (miniatura no treino e figura na ficha)
   e gesto de arrastar a folha para baixo para fechar.
   Usa a figura feminina (img/body-*.svg) com os músculos do exercício pintados: principal em vermelho, secundário em laranja.
   Se existir img/ex/<id>.webp (foto da própria execução), ela entra no lugar: basta pôr o id em EX_IMG.
   ===================================================================== */

const EX_IMG = new Set(['db_hammer_curl','cable_curl','cable_pushdown','db_front_raise','machine_shoulder_press','machine_row','close_grip_pulldown','standing_calf_raise','weighted_glute_bridge','seated_leg_extension','db_lunge','horizontal_leg_press','smith_squat','db_step_up','lying_leg_curl','cable_glute_kickback','cable_hip_abduction','db_romanian_deadlift','bulgarian_split_squat','machine_hip_abduction']);
const EX_V = 1; // muda quando alguma imagem é trocada
const exImg = id => EX_IMG.has(id) ? id : null;

const exCol = w => w >= 1 ? ['#f5502a', .82] : ['#ffb347', .68];
const SIDE_W = { front: { shoulders: .8 }, back: { shoulders: .3 } };
function exSide(id) {
  const map = MG[id] || {}; const sum = v => Object.keys(BODY_BOX[v]).reduce((a, m) => a + (map[m] || 0) * (SIDE_W[v][m] ?? 1), 0);
  return sum('back') > sum('front') ? 'back' : 'front';
}
// figura + regiões dos músculos do exercício, num svg com o recorte pedido
function exSVG(id, v, vb, cls = '') {
  const map = MG[id] || {};
  const regs = BODY_REG[v].filter(([m]) => map[m]).map(([m, sh]) => { const [c, o] = exCol(map[m]); return `<g style="fill:${c};opacity:${o}" filter="url(#ex-soft)">${sh}</g>`; }).join('');
  return `<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><filter id="ex-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter><image href="img/body-${v}.svg" width="250" height="650"/>${regs}</svg>`;
}
// recorte quadrado em volta dos músculos principais
function exBox(id, v) {
  const map = MG[id] || {}; const C = BODY_BOX[v];
  let ms = Object.keys(map).filter(m => map[m] >= 1 && C[m]);
  if (!ms.length) ms = Object.keys(map).filter(m => C[m]);
  if (!ms.length) return [0, 0, 250];
  let [x0, y0, x1, y1] = [1e9, 1e9, -1, -1];
  ms.forEach(m => { const b = C[m]; x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); });
  const size = Math.min(250, Math.max(120, (x1 - x0) * 1.25, (y1 - y0) * 1.25));
  const x = Math.min(Math.max((x0 + x1) / 2 - size / 2, 0), 250 - size);
  const y = Math.min(Math.max((y0 + y1) / 2 - size / 2, 0), 650 - size);
  return [x, y, size];
}
function exThumbSVG(id) {
  const k = exImg(id); if (k) return `<img src="img/ex/${k}-t.webp?v=${EX_V}" alt="" loading="lazy">`;
  const v = exSide(id); const [x, y, s] = exBox(id, v);
  return exSVG(id, v, `${x} ${y} ${s} ${s}`, 'exs');
}
function exFigHTML(id) {
  const map = MG[id] || {};
  const prim = Object.keys(map).filter(m => map[m] >= 1).map(m => MUSCLES[m]);
  const sec = Object.keys(map).filter(m => map[m] < 1).map(m => MUSCLES[m]);
  const k = exImg(id); const img = k ? `<img class="exf-img" src="img/ex/${k}.webp?v=${EX_V}" alt="">` : '';
  const fig = v => `<span class="eu-full">${exSVG(id, v, '0 0 250 650')}</span>`;
  return `<div class="exfig${img ? ' com-img' : ''}">${img || `<div class="exf-b">${fig('front')}${fig('back')}</div>`}
    <div class="exf-l">${prim.length ? `<div><i style="background:#f5502a"></i><span><b>Principal</b>${prim.join(', ')}</span></div>` : ''}${sec.length ? `<div><i style="background:#ffb347"></i><span><b>Ajuda</b>${sec.join(', ')}</span></div>` : ''}</div></div>`;
}

/* ---------- arrastar a folha para baixo para fechar ---------- */
(function () {
  const s = $('#sheet'); let y0 = null, dy = 0, t0 = 0, drag = false;
  s.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const onGrab = e.target.closest('.grab') || e.touches[0].clientY - s.getBoundingClientRect().top < 44;
    if (s.scrollTop > 0 && !onGrab) { y0 = null; return; }
    if (e.target.closest('input,textarea,select,iframe,video')) { y0 = null; return; }
    y0 = e.touches[0].clientY; dy = 0; t0 = Date.now(); drag = false;
  }, { passive: true });
  s.addEventListener('touchmove', e => {
    if (y0 == null) return;
    dy = e.touches[0].clientY - y0;
    if (!drag && dy > 8 && s.scrollTop <= 0) { drag = true; s.style.transition = 'none'; }
    if (drag) { if (e.cancelable) e.preventDefault(); s.style.transform = `translateY(${Math.max(0, dy)}px)`; $('#sheet-bg').style.opacity = String(Math.max(.2, 1 - dy / 400)); }
  }, { passive: false });
  const end = () => {
    if (y0 == null) return; y0 = null;
    if (!drag) return;
    const fast = dy > 40 && dy / Math.max(1, Date.now() - t0) > .5;
    s.style.transition = 'transform .2s ease'; $('#sheet-bg').style.opacity = '';
    if (dy > 110 || fast) { s.style.transform = 'translateY(100%)'; setTimeout(() => { s.style.transform = ''; s.style.transition = ''; closeSheet(); }, 180); }
    else { s.style.transform = ''; setTimeout(() => { s.style.transition = ''; }, 200); }
    drag = false;
  };
  s.addEventListener('touchend', end); s.addEventListener('touchcancel', end);
})();
