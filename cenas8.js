/* ==========================================================================
   Capítulo VIII · cenas vivas (v33). Peça separada: sem este arquivo, ou se uma
   mídia não carregar, o capítulo volta sozinho ao que era antes.
   poco   — a roda do poço (d04): ela gira e só olha para a água. O Simon aparece
            no reflexo; no fim, o balde quebra a água e quem está lá é ela.
   escuro — o Maior (antes da f08): os olhos dela ainda não veem no escuro do
            eclipse. Cada batida do coração mostra um pouco mais.
   API: window.CENAS8.pega(imgs) · poco(S, o) → {quadro, fim} | null · escuro(root, o) → Promise
   ========================================================================== */
(() => {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const CALMO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const guardadas = {};
const load = (src) => guardadas[src] || (guardadas[src] = new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => { delete guardadas[src]; res(null); }; i.src = src; }));
const pega = (d) => Promise.all([d.base].concat(d.agua).map(load));

/* ------------------------------------------------------------------ O POÇO
   medidas na imagem de 2576 de largura, com 320 px de parede a mais no alto */
const LARG = 2576, CX = 1288, CY = 364 + 320, RA = 404, DISCO = 430;
async function poco(S, o) {
  if (!o.poco) return null;
  const t = await Promise.race([pega(o.poco), new Promise((r) => setTimeout(() => r(null), 9000))]);
  if (!t || t.some((i) => !i)) return null;
  const [base, ...agua] = t;
  const cv = document.createElement('canvas'); cv.className = 'cv-poco'; S.p.insertBefore(cv, S.p.querySelector('.j8-top'));
  const cx = cv.getContext('2d'), ag = document.createElement('canvas'), ac = ag.getContext('2d'), tp = document.createElement('canvas'), tc = tp.getContext('2d');
  // a vista embaçada: a mesma imagem, encolhida e esticada (sem filtro, que o iPhone não tem no canvas)
  const borra = (im) => { const c = document.createElement('canvas'); c.width = c.height = 40; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, 40, 40); return c; };
  const turva = [null, null, null, borra(agua[3]), borra(agua[4])];
  let W = 0, H = 0, D = 1, T = 0, luz = 0, amp = 1, qual = 0, antes = 0, passa = 1, zoom = 0, lagrima = 0, aneis = [], vivo = true, ultAnel = 0;
  const mede = () => { W = innerWidth; H = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(W * D); cv.height = Math.round(H * D); };
  mede(); addEventListener('resize', mede);
  const troca = (n) => { if (n === qual) return; antes = qual; qual = n; passa = 0; amp += CALMO ? 1 : 5; };
  const anel = (f = 1) => { if (!CALMO) aneis.push({ t: 0, f }); };

  const pintaAgua = (R) => {
    const L = Math.ceil(R * 2 * D); if (ag.width !== L) { ag.width = ag.height = tp.width = tp.height = L; }
    ac.setTransform(1, 0, 0, 1, 0, 0); ac.globalAlpha = 1; ac.globalCompositeOperation = 'source-over'; ac.clearRect(0, 0, L, L);
    const cam = (im, a) => {
      if (!im || a <= .01) return; ac.globalAlpha = a;
      if (amp > 5 && !CALMO && a > .995) {   // a água quebrada: anéis que entortam a imagem, do balde para fora
        const f = im.width / (DISCO * 2), s0 = (DISCO - RA) * f, sl = RA * 2 * f, F = clamp((amp - 5) / 13, 0, 1), m = L / 2, mx = L * .5, my = L * .52;
        for (let j = 38; j >= 1; j--) {
          const rr = j / 38 * m * 1.06, on = Math.sin(j * .62 - T * 13) + .5 * Math.sin(j * 1.37 - T * 21), e = 1 + F * .26 * on, d = F * 9 * D * Math.sin(j * .9 + T * 9);
          ac.save(); ac.beginPath(); ac.arc(mx, my, rr, 0, 6.2832); ac.clip(); ac.drawImage(im, s0, s0, sl, sl, mx - m * e + d, my - m * e * 1.04, L * e, L * e); ac.restore();
        }
        return;
      }
      const f = im.width / (DISCO * 2), s0 = (DISCO - RA) * f, sl = RA * 2 * f, n = Math.max(60, Math.round(L / (3 * D))), q = L / n, A = amp * D * (CALMO ? .3 : 1);
      for (let k = 0; k < n; k++) {
        const y = k * q, u = y / D, dx = A * (Math.sin(u * .085 + T * 2.7) + .55 * Math.sin(u * .19 - T * 3.9)), dy = A * .5 * Math.sin(u * .06 + T * 2.1);
        tc.drawImage(im, s0, clamp(s0 + ((y + dy) / L) * sl, 0, im.height - 2), sl, Math.max(1, sl / n), dx, y, L, q + 1);
      }
      ac.drawImage(tp, 0, 0);
    };
    cam(amp > 5 && turva[antes] ? turva[antes] : agua[antes], 1); if (turva[antes] && lagrima > 0 && amp <= 5) cam(turva[antes], Math.min(.99, lagrima));
    if (passa < 1 || antes !== qual) { cam(agua[qual], suave(passa)); if (turva[qual] && lagrima > 0) cam(turva[qual], lagrima * suave(passa)); }
    // as ondas do tranco
    ac.globalAlpha = 1; ac.lineWidth = 1.6 * D;
    for (const a of aneis) { const r = a.t * L * .42, v = Math.max(0, 1 - a.t / 1.5) * .085 * a.f; ac.lineWidth = (2 + a.t * 5) * D; ac.strokeStyle = `rgba(210,225,240,${v})`; ac.beginPath(); ac.ellipse(L * .5, L * .52, r, r * .93, 0, 0, 6.2832); ac.stroke(); }
    // a sombra da borda e o brilho do céu
    const g = ac.createRadialGradient(L / 2, L * .54, L * .3, L / 2, L * .5, L * .5); g.addColorStop(0, 'rgba(4,6,10,0)'); g.addColorStop(.8, 'rgba(4,6,10,.35)'); g.addColorStop(1, 'rgba(4,6,10,.95)'); ac.fillStyle = g; ac.fillRect(0, 0, L, L);
    ac.fillStyle = `rgba(4,6,10,${1 - luz})`; ac.fillRect(0, 0, L, L);
  };
  const pinta = () => {
    const pe = H > W, z = suave(zoom), R = pe ? Math.min(W * (.31 + .16 * z), H * .29) : H * (.29 + .1 * z), s = Math.max(R / RA, pe ? 0 : W / LARG), r = s * RA, x0 = W / 2, y0 = pe ? H * .36 : Math.max(H * .43, r + 8);
    cx.setTransform(D, 0, 0, D, 0, 0); cx.globalAlpha = 1; cx.fillStyle = '#0a0705'; cx.fillRect(0, 0, W, H);
    const f = base.width / LARG; cx.drawImage(base, x0 - CX * s, y0 - CY * s, base.width / f * s, base.height / f * s);
    // ela só olha para a água: em volta escurece
    const fora = Math.hypot(W, H) * .62, v = cx.createRadialGradient(x0, y0, r * .98, x0, y0, Math.max(fora, r * 1.6)), a = .3 + .55 * z; v.addColorStop(0, `rgba(8,5,4,${.05 + .3 * z})`); v.addColorStop(.3, `rgba(8,5,4,${a})`); v.addColorStop(1, `rgba(8,5,4,${Math.min(.97, a + .3)})`); cx.fillStyle = v; cx.fillRect(0, 0, W, H);
    const b = cx.createLinearGradient(0, H * .56, 0, H * .8); b.addColorStop(0, 'rgba(8,5,4,0)'); b.addColorStop(1, `rgba(8,5,4,${pe ? .92 : .5})`); cx.fillStyle = b; cx.fillRect(0, H * .5, W, H * .5);
    pintaAgua(r); cx.save(); cx.beginPath(); cx.arc(x0, y0, r, 0, 6.2832); cx.clip(); cx.drawImage(ag, x0 - r, y0 - r, r * 2, r * 2); cx.restore();
    // a corda
    const gira = pinta.ang || 0, xa = x0 + r * .72, ya = y0 + r * .36, xb = x0 + r * 1.32, yb = H + 20, tr = pinta.vib || 0;
    const corda = cx.createLinearGradient(xa, ya, xb, yb); corda.addColorStop(0, '#2a2016'); corda.addColorStop(.3, '#6e5333'); corda.addColorStop(1, '#17100a');
    cx.lineCap = 'round'; cx.save(); const tx = (xa + xb) / 2 + Math.sin(T * 48) * tr * 3, ty = (ya + yb) / 2;
    [['#120b06', 1.3], [corda, 1]].forEach(([cor, k]) => { cx.fillStyle = cor; const w1 = r * .012 * k, w2 = r * .045 * k; cx.beginPath(); cx.moveTo(xa - w1, ya); cx.quadraticCurveTo(tx - (w1 + w2) / 2, ty, xb - w2, yb); cx.lineTo(xb + w2, yb); cx.quadraticCurveTo(tx + (w1 + w2) / 2, ty, xa + w1, ya); cx.fill(); });
    cx.strokeStyle = 'rgba(29,19,11,.75)'; for (let k = 0; k < 44; k++) { let u = (k / 44 + gira * .11) % 1; u = u * u; const i = 1 - u, px = i * i * xa + 2 * i * u * tx + u * u * xb, py = i * i * ya + 2 * i * u * ty + u * u * yb, w = r * (.012 + .033 * u); cx.lineWidth = Math.max(.8, w * .3); cx.beginPath(); cx.moveTo(px - w, py + w * .7); cx.lineTo(px + w, py - w * .7); cx.stroke(); }
    cx.restore();
    // os olhos dela: a imagem inteira dobra de leve
    if (lagrima > .05) { cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = .34 * lagrima; cx.drawImage(cv, 4 * D * lagrima, 2.5 * D * lagrima); cx.globalAlpha = 1; }
  };
  const anda = (dt) => { T += dt; passa = Math.min(1, passa + dt / 1.7); if (passa >= 1) antes = qual; aneis.forEach((a) => { a.t += dt; }); aneis = aneis.filter((a) => a.t < 1.5); };
  const abafa = (x) => { if (o.A && o.A.ctx && o.A.abafa) o.A.abafa(x); };
  let abafado = -1;
  return {
    quadro(st) {
      const v = st.ang / 6.2832, abre = suave((v - .35) / 1.1);
      cv.style.opacity = abre; const top = S.p.querySelector('.j8-top'); if (top) top.style.opacity = 1 - suave((v - 1.2) / 1.2);
      anda(st.dt); luz += ((st.on ? 1 : .22) - luz) * Math.min(1, st.dt * (st.on ? 1.6 : 1.1));
      amp += ((.7 + st.tranco * 2.1) - amp) * Math.min(1, st.dt * 1.5); zoom += (clamp((v - .8) / 8, 0, 1) - zoom) * Math.min(1, st.dt * 2);
      troca(v < 3 ? 0 : v < 6 ? 1 : v < 9 ? 2 : 3); lagrima += ((v > 9.6 ? clamp((v - 9.6) / 2.2, 0, 1) * .85 : 0) - lagrima) * Math.min(1, st.dt * 2);
      if (Math.floor(v * 2) > ultAnel) { ultAnel = Math.floor(v * 2); anel(); }
      const ab = st.on ? clamp((v - .5) / 4, 0, .85) : .25; if (Math.abs(ab - abafado) > .06) { abafado = ab; abafa(ab); }
      pinta.ang = st.ang; pinta.vib = st.on ? st.tranco : 0; if (abre > .004) pinta();
    },
    // cheio: o balde bate, a água cai de volta e quebra o Simon. Quando assenta, é ela
    fim(cheio) {
      return new Promise((res) => {
        const sai = () => { vivo = false; removeEventListener('resize', mede); abafa(0); res(); };
        if (!cheio) { abafa(0); setTimeout(sai, 500); return; }
        const t0 = performance.now(); let ult = t0, passo = 0; pinta.vib = 0;
        const som = (n, v) => o.A && o.A.sfx && o.A.sfx(n, v);
        const roda = (now) => {
          if (!vivo) return; const dt = Math.min(.05, (now - ult) / 1000); ult = now; const t = (now - t0) / 1000;
          if (passo === 0) { passo = 1; som('balde-poco', .75); }
          if (passo === 1 && t > .7) { passo = 2; som('despejar', .8); amp = CALMO ? 2 : 14; anel(3); }
          if (passo === 2 && t > .8) { passo = 3; anel(2.4); } if (passo === 3 && t > 1.15) { passo = 4; anel(2); antes = qual; qual = 0; passa = 0; }
          if (passo === 4 && t > 2.9) { passo = 5; antes = 0; qual = 4; passa = 0; amp = Math.min(amp, 4); }
          if (passo === 5 && t > 5.6) { passo = 6; abafa(0); }
          amp += ((t < .7 ? 1.5 : t < 2.3 ? (CALMO ? 2 : 20) : .7) - amp) * Math.min(1, dt * (t < 2.3 ? 5 : 2.4)); lagrima += ((t < 2.9 ? .85 : t < 4.2 ? .7 : .16) - lagrima) * Math.min(1, dt * 1.5); luz += (1 - luz) * dt * 2; zoom = Math.min(1, zoom + dt * .1);
          anda(dt); pinta(); if (t > 9) return sai(); requestAnimationFrame(roda);
        };
        requestAnimationFrame(roda);
      });
    },
  };
}

/* ------------------------------------------------------------------ O ESCURO */
function escuro(root, o) {
  return new Promise((res) => {
    const A = o.A; root.innerHTML = `<div class="cv-escuro"><video playsinline preload="auto"></video><button class="ic pular cv-pular" type="button">${o.pular || ''}</button></div>`;
    const v = root.querySelector('video'), b = root.querySelector('.cv-pular'), cxa = root.querySelector('.cv-escuro');
    let ok = false, n = 0, alvo = 0, clar = 0, k = 0, ult = performance.now(), t = 0, comecou = false;
    const BATE = [.9, 1.8, 2.6, 3.3, 3.9, 4.4, 4.85, 5.25, 5.6, 5.95, 6.25, 6.55];
    const veu = (x) => { v.style.filter = x >= .995 ? 'none' : `brightness(${(.62 + .38 * x).toFixed(3)}) contrast(${(5.2 - 4.2 * x).toFixed(3)})`; };
    const fim = () => {
      if (ok) return; ok = true; clearTimeout(espera); removeEventListener('keydown', tecla); cxa.classList.add('sai');
      const v0 = v.volume, d0 = performance.now(); const some = () => { const u = (performance.now() - d0) / 600; try { v.volume = clamp(v0 * (1 - u), 0, 1); } catch (e) {} if (u < 1) requestAnimationFrame(some); else { v.pause(); v.removeAttribute('src'); v.load(); if (A && A.ctx) { A.cala(false); } res(comecou); } }; some();
    };
    const tecla = (e) => { if (t > 1.2 && !e.repeat && ['Escape', 'Enter', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); fim(); } };
    const espera = setTimeout(() => { if (!comecou) fim(); }, 4500);   // vídeo que não chega não prende ninguém
    addEventListener('keydown', tecla); b.onclick = fim; v.onended = fim; v.onerror = fim;
    veu(0); if (A && A.ctx) A.cala(true);
    const anda = (now) => {
      if (ok) return; const dt = Math.min(.05, (now - ult) / 1000); ult = now; t = v.currentTime || 0; if (t > .05) comecou = true;
      if (k < BATE.length && t >= BATE[k]) { k++; alvo = Math.pow(k / BATE.length, 1.25); clar = CALMO ? 0 : .1 * (1 - alvo); if (A && A.ctx && A.on !== false && A.batida) A.batida(clamp(.35 + k * .06, 0, 1)); }
      n += (alvo - n) * Math.min(1, dt * 5); clar *= Math.exp(-dt * 6); veu(clamp(n + clar, 0, 1));
      try { v.volume = clamp((t - 2.2) / 3.2, 0, 1) * .9; } catch (e) {}
      b.classList.toggle('on', t > 1.4); requestAnimationFrame(anda);
    };
    try { v.volume = 0; } catch (e) {} v.muted = !(A && A.on); v.src = o.src;
    v.play().catch(() => { v.muted = true; v.play().catch(fim); });
    requestAnimationFrame(anda);
  });
}
window.CENAS8 = { pega, poco, escuro };
})();
