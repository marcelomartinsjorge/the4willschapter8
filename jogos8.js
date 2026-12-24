/* ==========================================================================
   Capítulo VIII · os momentos de jogo menores
   ler    — Ler o corpo (a caça, Parte III): todos os suspeitos da noite, seis olhares para dividir
   sala   — O quarto dela (o templo, Parte I): tocar no que olhar; a laje solta abre a cisterna
   roda   — Girar a roda do poço (Parte IV): segurar para girar; o rangido que o Simon conhecia
   chao   — Ouvir o chão (Parte V): tocar junto com três batidas e um silêncio, no meio do vento
   erguer — Erguer a espada (Parte VI): arrastar para cima; o vídeo anda na mão, e o sol some no mesmo movimento
   conta  — Contar os vivos (Parte VI): segurar para andar entre eles; contar duas vezes
   API: window.JOGOS8.<nome>(root, opts) → Promise<resultado>
   ========================================================================== */
(() => {
'use strict';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BOT = () => !!window.__JOGO_BOT;
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const load = (src) => new Promise((res) => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
const L = (o, pt, en) => (o.lang === 'en' ? en : pt);
const sfx = (o, n, v = .7, reserva) => o.A && o.A.sfx && o.A.sfx(n, v, reserva);

// segurar: ponteiro em qualquer lugar do palco, ou Espaço
function segurar(el, onChange) {
  let on = false;
  const set = (v) => { if (v !== on) { on = v; onChange(v); } };
  const down = (e) => { if (e.target.closest('button')) return; e.preventDefault(); set(true); };
  const up = () => set(false);
  const kd = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(true); } };
  const ku = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(false); } };
  el.addEventListener('contextmenu', (e) => e.preventDefault());   // (v26) segurar o dedo não abre menu
  el.addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('keydown', kd); addEventListener('keyup', ku);
  return { get on() { return on; }, set, solta() { el.removeEventListener('pointerdown', down); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', kd); removeEventListener('keyup', ku); } };
}
function palco(root, cls, titulo, dica) {
  root.innerHTML = `<div class="j8-palco ${cls}"><canvas width="1280" height="720"></canvas><div class="j8-top"><b>${esc(titulo)}</b><span class="j8-dica">${esc(dica)}</span></div><div class="j8-num"></div><div class="j8-linha"></div><div class="j8-pe"></div></div>`;
  const p = root.querySelector('.j8-palco');
  return { p, cv: p.querySelector('canvas'), cx: p.querySelector('canvas').getContext('2d'), num: p.querySelector('.j8-num'), linha: p.querySelector('.j8-linha'), pe: p.querySelector('.j8-pe') };
}
const fundo = (cx, img, dim = .5) => {
  cx.fillStyle = '#0d0907'; cx.fillRect(0, 0, 1280, 720);
  if (img) { const s = Math.max(1280 / img.width, 720 / img.height); cx.drawImage(img, (1280 - img.width * s) / 2, (720 - img.height * s) / 2, img.width * s, img.height * s); }
  cx.fillStyle = `rgba(8,5,3,${dim})`; cx.fillRect(0, 0, 1280, 720);
};
const fala = (el, s) => { el.innerHTML = `<p>${esc(s)}</p>`; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); };

/* ------------------------------------------------------------------ LER O CORPO */
function ler(root, o) {
  // (v21) antes de olhar, como ela pergunta: dura, baixa ou calada. O tom muda o que o corpo mostra.
  if (o.tons && !o.tom) return new Promise((resolve) => {
    root.innerHTML = `<div class="j8-ler j8-tom"><div class="j8-ler-bg" style="${o.fundo ? `background-image:url('${esc(o.fundo)}')` : ''}"></div>
      <div class="j8-tom-in"><p class="eyebrow">${esc(o.tomTitulo || '')}</p>${o.tons.map((t) => `<button class="opt j8-tom-b" data-k="${t.k}"><b>${esc(t.rot)}</b><small>${esc(t.desc || '')}</small></button>`).join('')}</div></div>`;
    const vai = (k) => {
      const troca = (o.olharPorTom || {})[k] || {};
      const lista = (o.lista || []).map((sx) => Object.assign({}, sx, { olhar: Object.assign({}, sx.olhar, troca[sx.id] || {}) }));
      ler(root, Object.assign({}, o, { tom: k, lista, max: (o.max || 6) + (k === 'calada' ? 1 : 0) })).then((r) => resolve(Object.assign(r, { tom: k })));
    };
    root.querySelectorAll('.j8-tom-b').forEach((b) => b.onclick = () => vai(b.dataset.k));
    if (BOT()) setTimeout(() => vai(window.__JOGO_BOT_TOM || 'dura'), 5);
  });
  return new Promise((resolve) => {
    const lista = o.lista || [], rot = o.rotulos || {}, ja = o.ja || {};
    const LUG = ['testa', 'orelhas', 'boca', 'pescoco', 'maos', 'pulso'];
    const POS = { testa: [50, 18], orelhas: [24, 33], boca: [50, 44], pescoco: [50, 60], maos: [27, 86], pulso: [73, 86] };
    const MAX = o.max || 6;
    const OLHO = '<svg viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7c3-4 7-6 11-6s8 2 11 6c-3 4-7 6-11 6S4 11 1 7z"/><circle cx="12" cy="7" r="3"/></svg>';
    const vistos = {}, antes = {}; lista.forEach((s) => { vistos[s.id] = []; antes[s.id] = (ja[s.id] || []).filter((k) => s.olhar[k]); });
    let atual = lista[0], usados = 0;
    root.innerHTML = `<div class="j8-ler j8-perto">
      <div class="j8-ler-bg" style="${o.fundo ? `background-image:url('${esc(o.fundo)}')` : ''}"></div>
      <div class="j8-ler-topo">
        <div class="j8-abas">${lista.map((s, k) => `<button class="j8-aba" data-k="${k}"><span class="j8-foto" style="background-image:url('${esc(s.img)}')"></span><b>${esc(s.nome)}</b><small>${esc(s.papel)}</small><span class="j8-pips"></span></button>`).join('')}</div>
        <p class="j8-olhares" aria-label="${L(o, 'Olhares', 'Looks')}"><span class="j8-olhos">${Array.from({ length: MAX }, () => `<i>${OLHO}</i>`).join('')}</span><b>${MAX}</b></p>
      </div>
      <div class="j8-ler-duo">
        <div class="j8-retrato"><span class="j8-foto"></span>
          ${LUG.map((k) => `<button class="j8-ponto" data-k="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%"><i></i><span>${esc(rot[k] || k)}</span></button>`).join('')}
        </div>
        <div class="j8-ler-lado">
          <p class="eyebrow j8-papel"></p><h2 class="j8-nome"></h2>
          <div class="j8-visto"></div>
          <button class="cta j8-pronto">${L(o, 'Mandar todos de volta', 'Send them all back')}</button>
        </div>
      </div></div>`;
    const $ = (s) => root.querySelector(s);
    const cont = $('.j8-olhares b'), visto = $('.j8-visto'), pronto = $('.j8-pronto');
    pronto.disabled = true;
    const abas = () => {
      const maxUm = Math.max(0, ...lista.map((s) => vistos[s.id].length));
      root.querySelectorAll('.j8-aba').forEach((b) => {
        const s = lista[+b.dataset.k], n = vistos[s.id].length;
        b.querySelector('.j8-pips').innerHTML = n ? Array.from({ length: n }, () => '<i></i>').join('') : '';
        // quem ainda não foi olhado chama atenção quando um outro já levou dois olhares
        b.classList.toggle('chama', s !== atual && n === 0 && !antes[s.id].length && maxUm >= 2 && usados < MAX);
      });
      root.querySelectorAll('.j8-olhos i').forEach((el, k) => el.classList.toggle('gasto', k < usados));
    };
    const mostra = (s) => {
      atual = s;
      root.querySelectorAll('.j8-aba').forEach((b) => b.classList.toggle('on', lista[+b.dataset.k] === s));
      $('.j8-retrato .j8-foto').style.backgroundImage = `url('${s.img}')`;
      $('.j8-papel').textContent = s.papel; $('.j8-nome').textContent = s.nome;
      const linhas = antes[s.id].filter((k) => !vistos[s.id].includes(k)).map((k) => `<p class="j8-antes"><b>${esc(rot[k] || k)}.</b> ${esc(s.olhar[k] || '')}</p>`)
        .concat(vistos[s.id].map((k) => `<p><b>${esc(rot[k] || k)}.</b> ${esc(s.olhar[k] || '')}</p>`));
      requestAnimationFrame(() => { visto.scrollTop = visto.scrollHeight; });   // (v26) a última coisa vista fica à vista
      visto.innerHTML = linhas.join('') || `<p class="j8-vazio">${L(o, 'Ainda não olhei.', 'I haven’t looked yet.')}</p>`;
      root.querySelectorAll('.j8-ponto').forEach((b) => {
        const k = b.dataset.k, viu = vistos[s.id].includes(k) || antes[s.id].includes(k);
        b.classList.toggle('visto', viu); b.classList.toggle('apagado', !viu && usados >= MAX); b.disabled = viu || usados >= MAX;
      });
      abas();
    };
    const olha = (k) => {
      if (usados >= MAX || vistos[atual.id].includes(k) || antes[atual.id].includes(k)) return;
      vistos[atual.id].push(k); usados++;
      o.A && o.A.tone && o.A.tone(330, .25, 'sine', .03);
      cont.textContent = MAX - usados; pronto.disabled = false;
      mostra(atual);
      if (usados >= MAX) pronto.focus();
    };
    root.querySelectorAll('.j8-aba').forEach((b) => b.onclick = () => mostra(lista[+b.dataset.k]));
    root.querySelectorAll('.j8-ponto').forEach((b) => b.onclick = () => olha(b.dataset.k));
    pronto.onclick = () => resolve({ olhares: vistos });
    mostra(lista[0]);
    if (BOT()) {
      const quem = window.__JOGO_BOT_QUEM, alvo = lista.find((x) => x.id === quem) || lista[0];
      mostra(alvo); ['testa', 'boca', 'pescoco', 'pulso'].forEach(olha);
      const outro = lista.find((x) => x !== alvo); if (outro) { mostra(outro); ['orelhas', 'maos'].forEach(olha); }
      setTimeout(() => pronto.click(), 10);
    }
  });
}

/* ------------------------------------------------------------------ O QUARTO DELA (o templo, Parte I) */
function sala(root, o) {
  return new Promise((resolve) => {
    const P = o.pontos || {};
    const POS = { esteira: [24, 52], bacia: [87, 66], janela: [78, 12], laje: [52, 77] };   // em % da IMAGEM (a06-laje)
    root.innerHTML = `<div class="j8-sala">
      <div class="j8-sala-palco"><div class="j8-sala-bg" style="${o.img ? `background-image:url('${esc(o.img)}')` : ''}"></div>
      ${Object.keys(POS).map((k) => `<button class="j8-ponto j8-sp" data-k="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%"><i></i><span>${esc((P[k] || {}).rot || k)}</span></button>`).join('')}</div>
      <div class="j8-sala-txt"><p class="j8-vazio">${esc(o.intro || '')}</p></div>
      <div class="j8-sala-pe"><button class="opt j8-levantar" hidden>${esc(o.levantar || '')}</button><button class="cta j8-subir">${esc(o.subir || '')}</button></div>
    </div>`;
    const $ = (s) => root.querySelector(s), txt = $('.j8-sala-txt'), lev = $('.j8-levantar');
    // o palco tem a proporção da imagem (16:9): cobre a tela no paisagem, cabe inteiro no retrato; os pontos ficam colados no objeto
    const palco = $('.j8-sala-palco'), sala = $('.j8-sala');
    // (v26) a imagem cabe inteira, e o texto tem lugar próprio: antes, no notebook, o texto cobria a laje
    const ajusta = () => { const w = sala.clientWidth, h = sala.clientHeight; if (!w || !h) return;
      const s = w / h < 1.2 ? Math.min(w / 16, h * .5 / 9) : h <= 480 ? Math.min(w * .62 / 16, (h - 16) / 9) : Math.min(w / 16, (h - 190) / 9);
      palco.style.width = (16 * s) + 'px'; palco.style.height = (9 * s) + 'px'; };
    ajusta(); requestAnimationFrame(ajusta); window.addEventListener('resize', ajusta);
    let cisterna = false; const vistos = [];
    const diz = (s) => { txt.innerHTML = `<p>${esc(s)}</p>`; };
    root.querySelectorAll('.j8-sp').forEach((b) => b.onclick = () => {
      const k = b.dataset.k; b.classList.add('visto'); if (!vistos.includes(k)) vistos.push(k);
      diz((P[k] || {}).txt || '');
      // (v21) a laje só abre para quem juntou as duas pistas: o catre amassado na beirada e as marcas em volta da pedra
      lev.hidden = !(vistos.includes('laje') && vistos.includes('esteira') && !cisterna && (k === 'laje' || k === 'esteira'));
      o.A && o.A.tone && o.A.tone(300, .2, 'sine', .03);
    });
    lev.onclick = () => { cisterna = true; lev.hidden = true; diz(o.cisterna || ''); o.A && o.A.sfx && o.A.sfx('pedra-arrasta', .7, () => o.A.hiss && o.A.hiss(.6, 300, 1, .08)); };
    $('.j8-subir').onclick = () => { window.removeEventListener('resize', ajusta); resolve({ cisterna, vistos }); };
    if (BOT()) { root.querySelector('.j8-sp[data-k="esteira"]').click(); root.querySelector('.j8-sp[data-k="laje"]').click(); if (window.__JOGO_BOT_LAJE !== false) lev.click(); setTimeout(() => $('.j8-subir').click(), 10); }
  });
}

/* ------------------------------------------------------------------ A RODA DO POÇO */
function roda(root, o) {
  return new Promise(async (resolve) => {
    const S = palco(root, 'j8-roda', L(o, 'A roda do poço', 'The well wheel'), L(o, 'Segure para girar. Solte quando quiser.', 'Hold to turn. Let go when you want.'));
    const img = await load(o.img), CHEIO = 12, LEMBRA = o.lembra || [];   // (v21) a cada três voltas, uma lembrança do Simon
    let lembrou = 0;
    let ang = 0, vel = 0, voltas = 0, meia = 0, parado = 0, comecou = false, fim = false, last = performance.now(), tranco = 0, baldeSoou = false;
    const poco = window.CENAS8 && !BOT() ? await window.CENAS8.poco(S, o) : null; if (poco) root.classList.add('poco');   // (v33)
    last = performance.now();
    const h = segurar(S.p, () => {});
    const range = () => sfx(o, 'rangido-roda', .55, () => { o.A && o.A.tone && (o.A.tone(180, .45, 'sawtooth', .025, 0, .7), o.A.hiss(.4, 900, 4, .03)); });
    // (v27) a roda é feita da madeira da própria foto
    let mad = null, bgR = null;
    if (img) {
      const f = img.width / 1000, c = document.createElement('canvas'); c.width = 170; c.height = 150; c.getContext('2d').drawImage(img, 700 * f, 395 * f, 150 * f, 132 * f, 0, 0, 170, 150); mad = c;
      bgR = document.createElement('canvas'); bgR.width = 1280; bgR.height = 720; const b = bgR.getContext('2d'); b.filter = 'blur(9px)'; b.drawImage(img, -20, -20, 1320, 760); b.filter = 'none';
    }
    const desenha8 = () => {
      const cx = S.cx, X = 640, Y = 320, R = innerWidth < innerHeight ? 148 : 205, pat = cx.createPattern(mad, 'repeat'); fundo(cx, bgR, .5);
      const prof = clamp(1 - voltas / CHEIO - (ang % 6.2832) / 6.2832 / CHEIO, 0, 1), vib = h.on ? Math.sin(performance.now() / 22) * tranco * 3 : 0;
      const g0 = cx.createRadialGradient(X, 690, 30, X, 690, 330); g0.addColorStop(0, 'rgba(0,0,0,.95)'); g0.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g0; cx.fillRect(280, 480, 720, 240);
      const rx = X + 62, by = 560 + prof * 190;   // a corda e o balde sobem do escuro do poço
      cx.strokeStyle = '#3a2a1a'; cx.lineWidth = 11; cx.beginPath(); cx.moveTo(rx, Y); cx.quadraticCurveTo(rx + vib, (Y + by) / 2, rx, by); cx.stroke();
      cx.strokeStyle = '#a5804f'; cx.lineWidth = 7; cx.setLineDash([11, 2]); cx.lineDashOffset = -ang * 62; cx.stroke(); cx.setLineDash([]);
      cx.save(); cx.translate(rx, by); cx.fillStyle = pat; cx.beginPath(); cx.moveTo(-40, 0); cx.lineTo(40, 0); cx.lineTo(33, 66); cx.lineTo(-33, 66); cx.closePath(); cx.fill(); cx.fillStyle = 'rgba(0,0,0,.45)'; cx.fill(); cx.strokeStyle = '#241a12'; cx.lineWidth = 5; [14, 50].forEach((y) => { cx.beginPath(); cx.moveTo(-39, y); cx.lineTo(39, y); cx.stroke(); });
      if (voltas >= CHEIO - 1) { cx.fillStyle = 'rgba(150,180,200,.55)'; cx.beginPath(); cx.ellipse(0, 3, 36, 6, 0, 0, 6.2832); cx.fill(); } cx.restore();
      cx.save(); cx.translate(X + (h.on ? (Math.random() - .5) * tranco * 4 : 0), Y + (h.on ? (Math.random() - .5) * tranco * 3 : 0));
      cx.shadowColor = 'rgba(0,0,0,.75)'; cx.shadowBlur = 26; cx.shadowOffsetY = 14; cx.rotate(ang); cx.fillStyle = pat;
      for (let k = 0; k < 8; k++) { cx.save(); cx.rotate(k * Math.PI / 4); cx.beginPath(); cx.moveTo(20, -13); cx.lineTo(R - 14, -9); cx.lineTo(R - 14, 9); cx.lineTo(20, 13); cx.closePath(); cx.fill(); cx.restore(); }
      cx.beginPath(); cx.arc(0, 0, R + 17, 0, 6.2832); cx.arc(0, 0, R - 17, 0, 6.2832, true); cx.fill();
      cx.shadowColor = 'transparent';
      cx.strokeStyle = 'rgba(18,10,5,.65)'; cx.lineWidth = 3; [R + 17, R - 17].forEach((q) => { cx.beginPath(); cx.arc(0, 0, q, 0, 6.2832); cx.stroke(); });
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8; cx.strokeStyle = 'rgba(18,10,5,.55)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(Math.cos(a) * (R - 17), Math.sin(a) * (R - 17)); cx.lineTo(Math.cos(a) * (R + 17), Math.sin(a) * (R + 17)); cx.stroke(); cx.fillStyle = '#2b1f16'; cx.beginPath(); cx.arc(Math.cos(a - .39) * R, Math.sin(a - .39) * R, 5, 0, 6.2832); cx.fill(); }
      cx.fillStyle = pat; cx.beginPath(); cx.arc(0, 0, 40, 0, 6.2832); cx.fill(); cx.strokeStyle = '#2b1f16'; cx.lineWidth = 7; cx.stroke();
      cx.strokeStyle = '#3a2c20'; cx.lineWidth = 19; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(R * .6, 0); cx.stroke();
      cx.fillStyle = h.on ? '#c79a62' : '#9a744a'; cx.beginPath(); cx.arc(R * .6, 0, 21, 0, 6.2832); cx.fill(); cx.strokeStyle = 'rgba(25,14,8,.7)'; cx.lineWidth = 3; cx.stroke();
      cx.restore();
      const lz = cx.createLinearGradient(X - R, Y - R, X + R, Y + R); lz.addColorStop(0, 'rgba(255,190,120,.16)'); lz.addColorStop(.5, 'rgba(0,0,0,0)'); lz.addColorStop(1, 'rgba(0,0,0,.42)'); cx.fillStyle = lz; cx.beginPath(); cx.arc(X, Y, R + 18, 0, 6.2832); cx.fill();   // a luz não gira com a roda
    };
    const desenha = () => {
      if (mad) return desenha8();
      const cx = S.cx; fundo(cx, img, .55);
      const X = 640, Y = 300, R = 150;
      // corda e balde
      const prof = clamp(1 - voltas / CHEIO - (ang % (Math.PI * 2)) / (Math.PI * 2) / CHEIO, 0, 1);
      const vib = h.on ? Math.sin(performance.now() / 22) * tranco * 2.5 : 0;   // a corda esticada vibra com o peso
      cx.strokeStyle = '#8a6f4d'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(X + R * .25, Y); cx.quadraticCurveTo(X + R * .25 + vib, (Y + 470 + prof * 220) / 2, X + R * .25, 470 + prof * 220); cx.stroke();
      cx.fillStyle = 'rgba(0,0,0,.6)'; cx.fillRect(470, 470, 340, 260);
      cx.fillStyle = '#5a4430'; cx.fillRect(X + R * .25 - 26, 470 + prof * 220, 52, 44);
      if (voltas >= CHEIO) { cx.fillStyle = 'rgba(120,160,190,.7)'; cx.fillRect(X + R * .25 - 22, 470 + prof * 220 + 4, 44, 8); }
      // a boca do poço
      cx.fillStyle = '#3b2f25'; cx.fillRect(450, 450, 380, 24);
      // a roda
      // (v18) o peso: a roda treme no ponto duro da volta
      cx.save(); cx.translate(X + (h.on ? (Math.random() - .5) * tranco * 4 : 0), Y + (h.on ? (Math.random() - .5) * tranco * 3 : 0)); cx.rotate(ang);
      cx.strokeStyle = '#6e5538'; cx.lineWidth = 16; cx.beginPath(); cx.arc(0, 0, R, 0, Math.PI * 2); cx.stroke();
      cx.lineWidth = 9; for (let k = 0; k < 8; k++) { cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(Math.cos(k * Math.PI / 4) * R, Math.sin(k * Math.PI / 4) * R); cx.stroke(); }
      cx.fillStyle = '#4a3a28'; cx.beginPath(); cx.arc(0, 0, 18, 0, Math.PI * 2); cx.fill();
      // a manivela
      cx.strokeStyle = '#3d2f20'; cx.lineWidth = 12; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(R * .55, 0); cx.stroke();
      cx.fillStyle = h.on ? '#b38b57' : '#8b6b43'; cx.beginPath(); cx.arc(R * .55, 0, 15, 0, Math.PI * 2); cx.fill();
      cx.restore();
      // os postes
      cx.fillStyle = '#4a3a28'; cx.fillRect(X - R - 30, Y - 20, 22, 470 - Y + 20); cx.fillRect(X + R + 8, Y - 20, 22, 470 - Y + 20);
    };
    const loop = (now) => {
      if (fim) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const quer = h.on || (BOT() && voltas < (window.__JOGO_BOT_RODA || 5));
      if (quer) comecou = true;
      // (v18) a manivela pesa mais na subida: a volta tem um ponto duro e um ponto que cede
      const subida = (1 + Math.sin(ang)) / 2;
      tranco = quer ? subida : 0;
      vel += ((quer ? 5.4 * (1.25 - subida * .7) : 0) - vel) * dt * (quer ? 1.6 : 3.2);
      const antes = ang; ang += vel * dt;
      const m = Math.floor(ang / Math.PI); if (m > meia) { meia = m; range(); if (m % 2 === 0 && o.A && o.A.tone) { o.A.tone(62, .3, 'sine', .07, 0, .8); o.A.hiss(.25, 140, .7, .03, 0, 'lowpass'); } }
      if (!poco && !baldeSoou && voltas >= CHEIO - 2) { baldeSoou = true; sfx(o, 'balde-poco', .5); }
      voltas = Math.floor(ang / (Math.PI * 2));
      S.num.textContent = voltas > 0 ? String(voltas) : '';
      { const n = Math.min(LEMBRA.length, Math.floor(voltas / 3)); if (n > lembrou && voltas < CHEIO) { lembrou = n; fala(S.linha, LEMBRA[n - 1]); } }
      if (voltas >= CHEIO) { S.linha.innerHTML = `<p>${L(o, 'O balde bate na boca do poço, cheio.', 'The bucket knocks against the lip of the well, full.')}</p>`; return acaba(1200); }
      if (comecou && vel < .25 && !quer) { parado += dt; if (parado > (BOT() ? .05 : 2.2)) return acaba(200); } else parado = 0;
      if (poco) poco.quadro({ ang, on: h.on, tranco, dt });
      if (!poco || ang < 10) desenha(); requestAnimationFrame(loop);
    };
    const acaba = async (ms) => { fim = true; h.solta(); if (poco) { await poco.fim(voltas >= CHEIO); return resolve({ voltas, lembrou: voltas >= CHEIO ? LEMBRA.length : lembrou }); } desenha(); setTimeout(() => resolve({ voltas, lembrou: voltas >= CHEIO ? LEMBRA.length : lembrou }), BOT() ? 10 : ms); };
    requestAnimationFrame(loop);
  });
}

/* ------------------------------------------------------------------ CONTAR O CHÃO (v21)
   Ela não acompanha o ritmo: conta e compara. Primeiro o batedor mostra o galope e a marcha,
   limpos. Depois vem o que bate no poente, no meio do vento. Ela diz o que é. Ouvir de novo
   dá certeza, mas a noite anda (cada repetição custa um dos reforços da vigia). */
function chao(root, o) {
  return new Promise(async (resolve) => {
    const S = palco(root, 'j8-chao', L(o, 'O ouvido na areia', 'An ear to the sand'), L(o, 'Ouça e compare. Depois diga quantas são.', 'Listen and compare. Then say how many.'));
    const img = await load(o.img), A = o.A;
    const RIT = {   // tempos das batidas dentro de um ciclo (s) e o tamanho do ciclo
      cavalo: { b: [0, .14, .3, .42], c: 1.0, rot: L(o, 'Quatro, juntas', 'Four, all together'), diz: L(o, 'Isto é cavalo. Quatro, tropeçando.', 'This is a horse. Four, stumbling.') },
      homem: { b: [0, .5], c: 1.0, rot: L(o, 'Duas, sempre iguais', 'Two, always even'), diz: L(o, 'Isto é homem a pé. Dois, iguais.', 'This is men on foot. Two, even.') },
      outro: { b: [0, .62, 1.24], c: 2.48, rot: L(o, 'Três e um silêncio', 'Three and a silence') },
    };
    let fim = false, ondas = [], tremor = 0, ouvidas = 0, tocando = false, rajadas = [];
    const tum = (forte) => { tremor = 1; ondas.push(performance.now()); if (!A || !A.ctx) return; A.tone(46, .32, 'sine', forte ? .32 : .14, 0, .6); A.hiss(.22, 110, .8, forte ? .12 : .05, 0, 'lowpass'); };
    const vento = (d) => { A && A.hiss && A.hiss(d, 700 + Math.random() * 500, .5, .07); };
    const espera = (ms) => new Promise((r) => setTimeout(r, BOT() ? 5 : ms));
    // toca um ritmo por n ciclos; com vento, algumas batidas somem embaixo dele
    const toca = async (k, ciclos, comVento) => {
      tocando = true; const r = RIT[k], t0 = performance.now();
      const evs = []; for (let c = 0; c < ciclos; c++) r.b.forEach((x) => evs.push(c * r.c + x));
      const V8 = [[[1.1, .4], [r.c + .5, .35], [2 * r.c - .12, .35]], [[.5, .35], [2 * r.c + 1.1, .4]], [[2 * r.c + 1.1, .4]]];   // (v27) na primeira escuta, o vento come uma batida de cada volta; na segunda, uma volta passa inteira
      const cobre = comVento ? V8[Math.min(2, ouvidas)] : [];
      rajadas = cobre.map(([t, d]) => ({ t0: t0 + t * 1000, d: d * 1000 }));
      cobre.forEach(([t, d]) => setTimeout(() => vento(d), BOT() ? 0 : t * 1000));
      for (const t of evs) {
        await new Promise((res) => setTimeout(res, BOT() ? 1 : Math.max(0, t0 + t * 1000 - performance.now())));
        const abafa = cobre.some(([a, d]) => t > a && t < a + d);
        if (!abafa) tum(true);
      }
      await espera(700); tocando = false;
    };
    const desenha = () => {
      if (fim) return;
      const cx = S.cx, agora = performance.now(); fundo(cx, img, .74);
      const g = cx.createRadialGradient(640, 420, 40, 640, 420, 520); g.addColorStop(0, 'rgba(120,96,70,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(0, 0, 1280, 720);
      tremor = Math.max(0, tremor - .06);
      cx.fillStyle = 'rgba(214,186,140,.55)';
      for (let k = 0; k < 220; k++) { const a = k * 2.399, r = 30 + (k % 37) * 13; const x = 640 + Math.cos(a) * r, y = 420 + Math.sin(a) * r * .45; cx.fillRect(x + (Math.random() - .5) * tremor * 5, y + (Math.random() - .5) * tremor * 3, 2, 2); }
      ondas = ondas.filter((w) => agora - w < 1100);
      ondas.forEach((w) => { const d = (agora - w) / 1000; cx.strokeStyle = `rgba(230,205,160,${.35 * (1 - d / 1.1)})`; cx.lineWidth = 2; cx.beginPath(); cx.ellipse(640, 420, 60 + d * 380, (60 + d * 380) * .4, 0, 0, Math.PI * 2); cx.stroke(); });
      rajadas.forEach((r) => { const d = agora - r.t0; if (d > 0 && d < r.d) { cx.fillStyle = `rgba(190,170,140,${.16 * Math.sin(Math.PI * d / r.d)})`; cx.fillRect(0, 0, 1280, 720); } });
      requestAnimationFrame(desenha);
    };
    requestAnimationFrame(desenha);
    const pe = S.pe;
    const botoes = (lista) => new Promise((res) => {
      pe.innerHTML = lista.map((b) => `<button class="opt j8-bt" data-k="${b.k}">${esc(b.rot)}</button>`).join('');
      pe.querySelectorAll('.j8-bt').forEach((el) => el.onclick = () => { pe.innerHTML = ''; res(el.dataset.k); });
      if (BOT()) setTimeout(() => res(window.__JOGO_BOT_CHAO || 'outro'), 5);
    });
    // 1 · o batedor ensina
    fala(S.linha, L(o, 'Encosto o ouvido na areia.', 'I put my ear to the sand.')); await espera(1400);
    fala(S.linha, RIT.cavalo.diz); await toca('cavalo', 3, false);
    fala(S.linha, RIT.homem.diz); await toca('homem', 3, false);
    const ordem8 = ['cavalo', 'homem', 'outro'].sort(() => Math.random() - .5);
    // 2 · o que vem do poente
    let resp = null;
    while (!resp) {
      fala(S.linha, ouvidas ? L(o, 'Escuto outra vez. A noite anda.', 'I listen again. The night moves on.') : L(o, 'Agora o poente.', 'Now the west.'));
      await espera(900); await toca('outro', 3, true); ouvidas++;
      fala(S.linha, L(o, 'Quantas batidas vêm do poente?', 'How many beats come from the west?'));
      const ops = [{ k: 'cavalo', rot: RIT.cavalo.rot }, { k: 'homem', rot: RIT.homem.rot }, { k: 'outro', rot: RIT.outro.rot }];
      ops.sort((a, b) => ordem8.indexOf(a.k) - ordem8.indexOf(b.k));
      if (ouvidas < 3) ops.push({ k: 'denovo', rot: L(o, 'Ouvir de novo', 'Listen again') });
      const k = await botoes(ops);
      if (k !== 'denovo') resp = k;
    }
    const certo = resp === 'outro';
    fala(S.linha, certo ? L(o, 'Três batidas e um silêncio. Não é cavalo, nem homem.', 'Three beats and a silence. Not horse, not men.') : L(o, 'Levanto a cabeça. Não tenho certeza.', 'I lift my head. I am not sure.'));
    await espera(1500); fim = true;
    resolve({ acertos: certo ? 6 : 0, resposta: resp, ouvidas });
  });
}

/* ------------------------------------------------------------------ ERGUER A ESPADA */
/* (v28) O jogador ergue a espada com a mão: arrastar para cima move o vídeo quadro a quadro, e o sol some no mesmo
   movimento. O duelo cobra aqui: quem saiu ferido puxa mais vezes. Não há derrota. No alto, ele puxa para baixo para
   golpear, e o escuro chega antes do golpe. Sem vídeo, fica a cena antiga (erguerCena).
   O vídeo: quadros 0–63 = a subida da lâmina em câmera lenta (só os múltiplos de 3 são quadros originais); 64–227 = o resto. */
const FPS8 = 24, Q_ALTO = 128, Q_FIM = 226, Q_LENTO = 63;
const guardaVid = {};
const pegaVid = (src) => (guardaVid[src] = guardaVid[src] || fetch(src).then((r) => (r.ok ? r.blob() : null)).then((b) => (b ? URL.createObjectURL(b) : null)).catch(() => null));
const alturaDe = (q) => (q < .22 ? q / .22 * 40 : q < .72 ? 40 + (q - .22) / .5 * 35 : 75 + (q - .72) / .28 * 25);   // o braço, em texto: baixa, no ombro, no alto
async function erguer(root, o) {
  if (BOT() || !o.video) return erguerCena(root, o);
  const S = palco(root, 'j8-erguer j8-ev', L(o, 'Erguer a espada', 'Raise the sword'), '');
  S.cv.remove();
  S.p.insertAdjacentHTML('afterbegin', `<div class="ev-q"><video muted playsinline preload="auto"></video></div><div class="ev-luz"></div>`);
  S.p.insertAdjacentHTML('beforeend', '<div class="ev-seta" aria-hidden="true"><i></i><i></i></div><div class="ev-preto"></div>');
  const v = S.p.querySelector('video'), quadro = S.p.querySelector('.ev-q'), luz = S.p.querySelector('.ev-luz'), preto = S.p.querySelector('.ev-preto'), seta = S.p.querySelector('.ev-seta'), dica = S.p.querySelector('.j8-dica');
  S.p.appendChild(dica);   // a instrução fica embaixo, perto do dedo
  v.muted = true; if (o.img) quadro.style.backgroundImage = `url('${o.img}')`;
  const pronto = await Promise.race([
    pegaVid(o.video).then((u) => u && new Promise((r) => { v.onloadeddata = () => r(true); v.onerror = () => r(false); v.src = u; v.load(); })),
    new Promise((r) => setTimeout(() => r(false), 15000)),
  ]);
  if (!pronto) return erguerCena(root, o);
  try { await v.play(); } catch (e) { /* sem play, o seek ainda desenha */ }
  v.pause();
  return new Promise((resolve) => {
    const vida = o.vida == null ? 70 : o.vida, CEDE = vida < 25;
    const GANHO = vida >= 55 ? .62 : vida >= 25 ? .44 : .36;       // quanto sobe um arrasto do tamanho da tela
    const CAI = vida >= 55 ? .022 : vida >= 25 ? .04 : .05;        // o peso, quando ninguém puxa
    const TEMPO = 20, TOQUE = matchMedia('(pointer: coarse)').matches;
    let alvo = 0, pos = 0, max = 0, vel = 0, fase = 'sobe', tFase = 0, puxou = false, y0 = null, desce = 0, batT = 0, last = null, t = 0, qAtual = -1, fim = false, teclaT = 0, golpe = false;
    const diz = (s) => { if (dica.textContent !== s) dica.textContent = s; };
    const SOBE = TOQUE ? L(o, 'Arraste para cima.', 'Drag upward.') : L(o, 'Arraste para cima, ou aperte ↑ mais de uma vez.', 'Drag upward, or press ↑ more than once.');
    const BAIXA = TOQUE ? L(o, 'Agora, para baixo.', 'Now, down.') : L(o, 'Agora, para baixo, com o mouse ou com ↓.', 'Now, down, with the mouse or with ↓.');
    diz(SOBE);
    const muda = (f) => { fase = f; tFase = 0; S.p.dataset.fase = f; }; muda('sobe');
    const puxa = (d) => {                                          // d: fração da altura da tela, para cima
      if (fim) return;
      if (fase === 'sobe' && d > 0) { if (!puxou) { puxou = true; S.p.classList.add('ev-ja'); } alvo = Math.min(1, alvo + d * GANHO * (1 - .3 * Math.sin(Math.PI * pos))); }
      else if (fase === 'alto' && tFase > .35) { desce = d < 0 ? desce - d : Math.max(0, desce - d); if (desce > .07) corta(true); }
    };
    const down = (e) => { if (e.target.closest('button')) return; e.preventDefault(); y0 = e.clientY; desce = 0; try { S.p.setPointerCapture(e.pointerId); } catch (x) {} };
    const move = (e) => { if (y0 == null) return; const h = S.p.clientHeight || innerHeight; puxa((y0 - e.clientY) / h); y0 = e.clientY; };
    const up = () => { y0 = null; };
    const kd = (e) => {
      const cima = e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W', baixo = e.key === 'ArrowDown' || e.key === 's' || e.key === 'S', acao = e.key === ' ' || e.key === 'Enter';
      if (!cima && !baixo && !acao) return; e.preventDefault(); if (e.repeat) return;
      if (fase === 'sobe' && (cima || acao)) teclaT = .3; else if (fase === 'alto' && (baixo || acao)) puxa(-.1);
    };
    const menu = (e) => e.preventDefault();
    S.p.addEventListener('pointerdown', down); S.p.addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('keydown', kd); S.p.addEventListener('contextmenu', menu);
    const vis = () => { if (document.hidden) v.pause(); else if (fase === 'alto' && !fim) v.play().catch(() => {}); };
    document.addEventListener('visibilitychange', vis);
    const solta = () => { S.p.removeEventListener('pointerdown', down); S.p.removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', kd); S.p.removeEventListener('contextmenu', menu); document.removeEventListener('visibilitychange', vis); };
    // o escuro fecha: depressa quando ela tenta golpear, devagar quando o sol se fecha sozinho
    const corta = (g) => {
      if (fim) return; fim = true; golpe = !!g; solta(); diz(''); S.linha.innerHTML = '';
      const ms = g ? 160 : 1300; if (g) sfx(o, 'golpe-ar', .5);
      preto.style.transition = `opacity ${ms}ms ${g ? 'ease-in' : 'ease'}`; preto.style.opacity = 1;
      setTimeout(() => { v.pause(); resolve({ altura: Math.round(alturaDe(pos)), pico: Math.round(alturaDe(max)), golpe }); v.removeAttribute('src'); v.load(); }, ms + 650);
    };
    const poe = (q, exato) => {                                    // parado, a lâmina fica num quadro original
      q = Math.round(q); if (exato && q < Q_LENTO) q = Math.round(q / 3) * 3;
      if (q === qAtual || v.seeking) return; qAtual = q; v.currentTime = (q + .5) / FPS8;
    };
    const loop = (now) => {
      if (fim) return;
      const dt = last == null ? 0 : Math.min(.05, (now - last) / 1000); last = now; t += dt; tFase += dt;
      if (fase === 'sobe') {
        if (teclaT > 0) { teclaT -= dt; puxa(dt * .95); }
        const antes = pos;
        pos += (alvo - pos) * Math.min(1, dt * 7);                 // o braço vem atrás da mão
        if (y0 == null && teclaT <= 0) { alvo = Math.max(0, max - .12, alvo - CAI * dt); }
        max = Math.max(max, pos); vel = Math.abs(pos - antes) / Math.max(dt, .001);
        poe(pos * Q_ALTO, vel < .06);
        if (pos > .985) { pos = max = 1; muda(CEDE ? 'cede' : 'alto'); if (fase === 'alto') { diz(BAIXA); v.currentTime = Q_ALTO / FPS8; v.playbackRate = .8; v.play().catch(() => {}); } else diz(''); }
        else if (t > TEMPO) corta(false);
      } else if (fase === 'alto') {
        if (v.currentTime * FPS8 >= Q_FIM - 1) { v.pause(); }
        if (tFase > 8) corta(false);
      } else if (fase === 'cede') {                                // o braço não aguenta: a ponta desce enquanto o escuro fecha
        pos = 1 - .9 * Math.min(1, Math.max(0, tFase - .7) / 1.7) ** 1.6; poe(pos * Q_ALTO, false);
        if (tFase > 1.5) corta2();
      }
      // o coração, o tremor e a luz
      batT -= dt; if (batT <= 0) { batT = 60 / (88 + pos * 62); if (o.A && o.A.batida) o.A.batida(.4 + pos * .5); quadro.animate && quadro.animate([{ transform: 'scale(1)' }, { transform: `scale(${1 + .004 + pos * .006})` }, { transform: 'scale(1)' }], { duration: 320 }); }
      const tr = (fase === 'sobe' ? .25 + pos * .75 : 1) * (vida >= 55 ? 1.1 : vida >= 25 ? 2 : 2.8); v.style.transform = `translate(${((Math.random() - .5) * tr).toFixed(2)}px,${((Math.random() - .5) * tr).toFixed(2)}px) scale(1.012)`;
      luz.style.opacity = (Math.max(0, t - TEMPO + 5) / 5 * (fase === 'sobe' ? .75 : 0) + max * .12).toFixed(3);
      S.linha.innerHTML !== '' || fase !== 'sobe' || (S.linha.innerHTML = `<p></p>`);
      const linha = S.linha.firstElementChild, s = fase === 'sobe' && pos < .3 ? L(o, 'Ele respira de boca aberta.', 'He breathes through his open mouth.') : max > .6 && tFase < 5 ? L(o, 'A luz fica rala.', 'The light thins.') : '';
      if (linha && linha.textContent !== s) { linha.textContent = s; linha.style.visibility = s ? '' : 'hidden'; }
      requestAnimationFrame(loop);
    };
    let c2 = false; const corta2 = () => { if (c2) return; c2 = true; preto.style.transition = 'opacity 1100ms ease'; preto.style.opacity = 1; setTimeout(() => corta(false), 1100); };
    requestAnimationFrame(loop);
  });
}
/* a cena antiga: só quando o vídeo não carrega (e nos robôs de teste) */
function erguerCena(root, o) {
  return new Promise(async (resolve) => {
    const S = palco(root, 'j8-erguer', L(o, 'Erguer a espada', 'Raise the sword'), '');
    // (v21) sem jogo: a espada sobe sozinha até onde o braço ainda deixa (o duelo cobra aqui), e o sol é comido antes
    const ALVO = clamp(o.alvo != null ? o.alvo : 1, .1, 1), CEDE = !!o.cede;
    const img = await load(o.img);
    const DUR = 9;                                   // o sol não espera a espada
    let alt = 0, maxAlt = 0, t0 = null, fim = false, last = performance.now(), batT = 0, zumbe = 0;
    const h = { on: false, solta() {} };
    const desenha = (p) => {
      const cx = S.cx; fundo(cx, img, .35 + p * .55);
      // o sol, e o pedaço preto que entra pela borda (a lua só aparece onde cobre o sol)
      const sx = 980, sy = 150, sr = 62, mx = sx + sr * 2.05 * (1 - p), my = sy - 8 * (1 - p);
      if (p > .9) { const g = cx.createRadialGradient(sx, sy, sr, sx, sy, sr * 2.4); g.addColorStop(0, `rgba(255,240,215,${(p - .9) * 6})`); g.addColorStop(1, 'rgba(255,240,215,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(sx, sy, sr * 2.4, 0, Math.PI * 2); cx.fill(); }
      cx.save(); cx.beginPath(); cx.arc(sx, sy, sr, 0, Math.PI * 2); cx.clip();
      cx.fillStyle = `rgba(255,236,190,${.95 - p * .2})`; cx.fillRect(sx - sr, sy - sr, sr * 2, sr * 2);
      cx.fillStyle = '#070505'; cx.beginPath(); cx.arc(mx, my, sr * 1.02, 0, Math.PI * 2); cx.fill();
      cx.restore();
      // a espada: a lâmina sobe de baixo, com a guarda e o punho na mão que não se vê
      const ponta = 720 - (180 + alt * 430), guarda = Math.min(700, ponta + 400);
      // (v18) o braço treme mais quanto mais alto e quanto mais tempo
      const treme = (alt * .7 + p * .6) * 3.2;
      cx.save(); cx.translate(600 + (Math.random() - .5) * treme, (Math.random() - .5) * treme * .6); cx.rotate((Math.random() - .5) * treme * .002);
      const brilho = .9 - p * .55;
      cx.fillStyle = `rgba(196,194,188,${brilho})`;
      // (v27) a lâmina com aço, sulco e punho de couro
      const w = 21, aco = cx.createLinearGradient(-w, 0, w, 0); aco.addColorStop(0, `rgba(92,94,98,${brilho})`); aco.addColorStop(.42, `rgba(214,214,210,${brilho})`); aco.addColorStop(.5, `rgba(70,72,76,${brilho})`); aco.addColorStop(.58, `rgba(168,168,166,${brilho})`); aco.addColorStop(1, `rgba(60,60,64,${brilho})`);
        cx.shadowColor = 'rgba(0,0,0,.6)'; cx.shadowBlur = 18; cx.fillStyle = aco; cx.beginPath(); cx.moveTo(0, ponta); cx.quadraticCurveTo(w * .7, ponta + 34, w * .82, ponta + 78); cx.lineTo(w, guarda); cx.lineTo(-w, guarda); cx.lineTo(-w * .82, ponta + 78); cx.quadraticCurveTo(-w * .7, ponta + 34, 0, ponta); cx.fill(); cx.shadowColor = 'transparent';
        const fio = cx.createLinearGradient(0, ponta, 0, guarda); fio.addColorStop(0, `rgba(255,244,220,${brilho * .85})`); fio.addColorStop(1, 'rgba(255,244,220,.05)'); cx.strokeStyle = fio; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(0, ponta); cx.quadraticCurveTo(w * .7, ponta + 34, w * .82, ponta + 78); cx.lineTo(w, guarda); cx.stroke();
        const gd = cx.createLinearGradient(0, guarda, 0, guarda + 18); gd.addColorStop(0, '#8b7a5e'); gd.addColorStop(1, '#2c241a'); cx.fillStyle = gd; cx.beginPath(); cx.moveTo(-86, guarda + 4); cx.quadraticCurveTo(0, guarda - 4, 86, guarda + 4); cx.lineTo(84, guarda + 16); cx.quadraticCurveTo(0, guarda + 20, -84, guarda + 16); cx.closePath(); cx.fill();
        cx.fillStyle = '#3a271a'; cx.fillRect(-12, guarda + 17, 24, 96); cx.strokeStyle = 'rgba(12,7,4,.7)'; cx.lineWidth = 3; for (let y = guarda + 24; y < guarda + 110; y += 11) { cx.beginPath(); cx.moveTo(-12, y); cx.lineTo(12, y + 6); cx.stroke(); }
        cx.restore();

      // as sombras ganham borda, e o escuro fecha pelas beiradas
      cx.fillStyle = `rgba(0,0,0,${p * .5})`; cx.fillRect(0, 600, 1280, 120);
      const vg = cx.createRadialGradient(640, 360, 260 - p * 120, 640, 360, 820 - p * 260); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${.25 + p * .6})`); cx.fillStyle = vg; cx.fillRect(0, 0, 1280, 720);
    };
    const loop = (now) => {
      if (fim) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (t0 == null) t0 = now;
      const tt = (now - t0) / 1000, alvoAgora = CEDE && tt > 5.6 ? .2 : CEDE ? .95 : ALVO;
      const quer = alt < alvoAgora;
      // (v18) quanto mais alto, mais pesa (chega ao topo em ~7 s; o sol leva 9)
      alt = clamp(alt + (quer ? dt * .2 * (1 - alt * .55) : -dt * (CEDE ? .24 : .12)), 0, 1); maxAlt = Math.max(maxAlt, alt);
      const p = t0 == null ? 0 : clamp((now - t0) / 1000 / (BOT() ? .2 : DUR), 0, 1);
      
      batT -= dt; if (batT <= 0 && o.A && o.A.batida) { batT = 60 / (88 + p * 70); o.A.batida(.4 + p * .5); }
      S.linha.innerHTML = t0 == null ? `<p>${L(o, 'Ele respira de boca aberta.', 'He breathes through his open mouth.')}</p>` : p > .55 ? `<p>${L(o, 'A luz fica rala.', 'The light thins.')}</p>` : '';
      desenha(p);
      if (p >= 1) { fim = true; h.solta(); setTimeout(() => resolve({ altura: Math.round(alt * 100), pico: Math.round(maxAlt * 100) }), BOT() ? 10 : 1100); return; }   // (v18) altura = onde a espada está quando o sol fecha
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}

/* ------------------------------------------------------------------ CONTAR OS VIVOS */
function conta(root, o) {
  return new Promise(async (resolve) => {
    const S = palco(root, 'j8-conta', L(o, 'Os vivos', 'The living'), L(o, 'Toque em cada um.', 'Touch each one.'));
    const img = await load(o.img), total = Math.max(1, o.total || 1);
    const rostos = await Promise.all((o.rostos || []).map(async (r) => ({ nome: r.nome, im: await load(r.img) })));
    const marcas = rostos.map((_, k) => Math.round(total * (k + 1) / (rostos.length + 1)));
    let n = 0, f = 0, volta = 1, fim = false, last = performance.now(), mostra = null, pausa = 0, toque = 0;
    // (v18) a primeira volta é devagar, mas não passa de ~18 s; a segunda confere depressa (~5 s)
    const V1 = Math.max(2.2, total / 18), V2 = Math.max(9, total / 5);
    // (v21) um toque por homem na primeira volta (depois do trigésimo, cada toque vale dois); a segunda volta anda sozinha
    let pedido = 0;
    const toque1 = (e) => { if (fim || volta !== 1 || mostra || pausa > 0) return; if (e && e.target && e.target.closest && e.target.closest('button')) return; if (e && e.preventDefault) e.preventDefault(); pedido += n >= 30 ? 2 : 1; };
    S.p.addEventListener('pointerdown', toque1);
    const kd1 = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) toque1(); } };
    addEventListener('keydown', kd1);
    const h = { on: false, solta() { S.p.removeEventListener('pointerdown', toque1); removeEventListener('keydown', kd1); } };
    // (v27) soldados de verdade, de costas, recortados de uma imagem do próprio capítulo
    const vivos8 = (await Promise.all([0, 1, 2].map((k) => load('assets/sprites/vivos/' + k + '.webp')))).filter(Boolean);
    const jeito = Array.from({ length: Math.max(8, total + 6) }, (_, k) => ({ s: k % 3, vira: Math.random() < .5, alt: .94 + Math.random() * .14, tomba: Math.random() < .3 ? (Math.random() < .5 ? -1 : 1) * (.05 + Math.random() * .06) : 0, senta: Math.random() < .22 ? 70 + Math.random() * 40 : 0 }));
    let ergue = 0;
    const desenha8 = () => {
      const luz = volta === 1 ? n / total : 1, cx = S.cx, ESP = 250; fundo(cx, img, .8 - luz * .34);
      const ini = Math.floor(f) - 3;
      for (let i = ini; i < ini + 8; i++) {
        if (i < 0 || i >= total) continue;
        const j = jeito[i], sp = vivos8[j.s % vivos8.length], x = 640 + (i + .5 - f) * ESP, tocado = i < n || volta === 2, e = i === n - 1 && volta === 1 ? Math.max(0, toque) : 0;
        const up = tocado ? 1 : 0, y = 728 + (j.senta ? j.senta * (1 - up * .8) : 0), hh = 470 * j.alt, ww = sp.width * hh / sp.height;
        cx.save(); cx.translate(x, y); cx.rotate(j.tomba * (1 - up * .7)); cx.scale(j.vira ? -1 : 1, 1);
        cx.globalAlpha = 1; cx.drawImage(sp, -ww / 2, -hh, ww, hh);
        cx.globalCompositeOperation = 'source-atop'; cx.restore();
        if (!tocado) { cx.save(); cx.translate(x, y); cx.rotate(j.tomba); cx.scale(j.vira ? -1 : 1, 1); cx.globalAlpha = .62; cx.drawImage(sombra(sp), -ww / 2, -hh, ww, hh); cx.restore(); }
        if (e > 0) { const g = cx.createRadialGradient(x, y - hh * .72, 4, x, y - hh * .72, 120); g.addColorStop(0, `rgba(255,206,140,${.75 * e})`); g.addColorStop(1, 'rgba(255,190,120,0)'); cx.save(); cx.globalCompositeOperation = 'lighter'; cx.fillStyle = g; cx.fillRect(x - 120, y - hh * .72 - 120, 240, 240); cx.restore(); }
      }
      const gr = cx.createLinearGradient(0, 560, 0, 720); gr.addColorStop(0, 'rgba(12,8,5,0)'); gr.addColorStop(1, 'rgba(12,8,5,.92)'); cx.fillStyle = gr; cx.fillRect(0, 560, 1280, 160);
    };
    const sombra = (im) => { if (im._s) return im._s; const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#0b0705'; x.fillRect(0, 0, c.width, c.height); return (im._s = c); };
    const gente = []; for (let k = 0; k < 14; k++) gente.push({ x: 120 + k * 92, h: 170 + Math.random() * 50, ferido: Math.random() < .3, faixa: Math.random() < .3, tipoia: Math.random() < .2 });
    const desenha = () => {
      // (v18) a luz volta enquanto ela conta: o escuro do eclipse vira dia
      const luz = volta === 1 ? n / total : 1;
      const cx = S.cx; if (vivos8.length) desenha8(); else fundo(cx, img, .72 - luz * .3);
      if (!vivos8.length) gente.forEach((g) => {
        const x = ((g.x - f * 92) % 1300 + 1300) % 1300 - 10, b = 642, h = g.h;
        cx.save(); cx.translate(x, b); if (g.ferido) cx.rotate(-.12);
        cx.fillStyle = 'rgba(12,9,7,.92)';
        cx.fillRect(-15, -h * .45, 12, h * .45); cx.fillRect(3, -h * .45, 12, h * .45);              // pernas
        cx.beginPath(); cx.moveTo(-24, -h * .8); cx.quadraticCurveTo(0, -h * .86, 24, -h * .8); cx.lineTo(18, -h * .43); cx.lineTo(-18, -h * .43); cx.closePath(); cx.fill();   // tronco e ombros
        cx.fillRect(-30, -h * .79, 8, h * .34); if (!g.tipoia) cx.fillRect(22, -h * .79, 8, h * .34); // braços
        cx.beginPath(); cx.arc(0, -h * .9, 13, 0, Math.PI * 2); cx.fill();                               // cabeça
        if (volta === 1 && toque > 0 && Math.abs(x - 640) < 46) { cx.fillStyle = `rgba(255,214,160,${toque * .5})`; cx.beginPath(); cx.arc(-30 + 4, -h * .62, 10, 0, Math.PI * 2); cx.fill(); cx.globalAlpha = toque * .25; cx.fillRect(-24, -h * .8, 48, h * .37); cx.globalAlpha = 1; }   // a mão dela no ombro de quem conta
        if (g.faixa) { cx.fillStyle = 'rgba(214,200,176,.55)'; cx.fillRect(-13, -h * .93, 26, 6); }
        if (g.tipoia) { cx.fillStyle = 'rgba(214,200,176,.45)'; cx.beginPath(); cx.moveTo(-20, -h * .8); cx.lineTo(24, -h * .62); cx.lineTo(18, -h * .56); cx.lineTo(-22, -h * .74); cx.fill(); }
        cx.restore();
      });
      cx.fillStyle = 'rgba(0,0,0,.35)'; cx.fillRect(0, 640, 1280, 80);
      if (mostra) {
        const r = mostra.r, a = clamp(mostra.t < .3 ? mostra.t / .3 : mostra.t > 1.5 ? (1.8 - mostra.t) / .3 : 1, 0, 1);
        cx.globalAlpha = a;
        if (r.im) { cx.save(); cx.beginPath(); cx.arc(640, 300, 110, 0, Math.PI * 2); cx.clip(); const s = 220 / Math.min(r.im.width, r.im.height); cx.drawImage(r.im, 640 - r.im.width * s / 2, 300 - r.im.height * s / 2, r.im.width * s, r.im.height * s); cx.restore(); }
        else { cx.fillStyle = 'rgba(60,46,34,.9)'; cx.beginPath(); cx.arc(640, 300, 110, 0, Math.PI * 2); cx.fill(); }
        cx.strokeStyle = 'rgba(232,214,182,.7)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(640, 300, 112, 0, Math.PI * 2); cx.stroke();
        cx.fillStyle = '#efe2c8'; cx.font = '28px "Cormorant Garamond", Georgia, serif'; cx.textAlign = 'center'; cx.fillText(r.nome, 640, 450);
        cx.globalAlpha = 1;
      }
    };
    const loop = (now) => {
      if (fim) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (pausa > 0) { pausa -= dt; if (mostra) mostra.t += dt; desenha(); return requestAnimationFrame(loop); }
      if (mostra) { mostra.t += dt; if (mostra.t > 1.8) mostra = null; }
      if (BOT() && volta === 1 && !mostra) pedido = total;
      const quer = volta === 1 ? f < Math.min(total, pedido) : true;
      const vel = (volta === 1 ? Math.max(V1 * 4, 14) : V2) * (BOT() ? 40 : 1);
      toque = Math.max(0, toque - dt * 2.2);
      if (quer && !mostra) {
        f += dt * vel;
        if (volta === 1 && f > pedido) f = pedido;
        const novo = Math.min(total, Math.floor(f));
        if (novo > n) {
          n = novo; o.A && o.A.tone && o.A.tone(volta === 1 ? 220 : 196, .12, 'sine', volta === 1 ? .025 : .012);
          if (volta === 1) { toque = 1; if (n % 2) sfx(o, 'passo-areia', .25, () => { o.A && o.A.hiss && o.A.hiss(.18, 600, .6, .03); }); }
          if (volta === 1) { const k = marcas.indexOf(n); if (k >= 0) { mostra = { r: rostos[k], t: 0 }; } }
        }
      }
      S.num.textContent = n ? String(n) : '';
      if (n >= total && !mostra) {
        if (volta === 1) { volta = 2; n = 0; f = 0; pausa = BOT() ? .01 : 1.6; S.linha.innerHTML = `<p>${L(o, 'Conto outra vez.', 'I count again.')}</p>`; }
        else { fim = true; h.solta(); desenha(); sfx(o, 'sol-volta', .35); setTimeout(() => resolve({ total }), BOT() ? 10 : 1400); return; }
      } else if (volta === 1 && !n) S.linha.innerHTML = `<p>${L(o, 'Encosto a mão em cada um.', 'I put my hand on each one.')}</p>`;
      else if (volta === 1) S.linha.innerHTML = '';
      desenha(); requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}

window.JOGOS8 = { pegaVid, ler, sala, roda, chao, erguer, conta };
})();
