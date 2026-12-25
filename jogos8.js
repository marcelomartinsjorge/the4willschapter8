/* ==========================================================================
   Capítulo VIII · os momentos de jogo menores
   ler    — Ler o corpo (a caça, Parte III): todos os suspeitos da noite, seis olhares para dividir
   sala   — O quarto dela (o templo, Parte I): tocar no que olhar; a laje solta abre a cisterna
   roda   — Girar a roda do poço (Parte IV): segurar para girar; o rangido que o Simon conhecia
   chao   — Ouvir o chão (Parte V): tocar junto com três batidas e um silêncio, no meio do vento
   erguer — Erguer a espada (Parte VI): arrastar para cima; o vídeo anda na mão, e o sol some no mesmo movimento
   conta  — A mão em cada um (Parte VI): encostar a mão nos caídos e esperar o coração; contar duas vezes
   junta  — Parar o bronze (Parte VI): achar no corpo dele o que quebra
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
      duas: { rot: L(o, 'Duas e um silêncio', 'Two and a silence') },   // (v34) o que se ouve quando o vento come uma batida
      tres: { rot: L(o, 'Três, sempre iguais', 'Three, always even') },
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
        if (!abafa) { tum(true); if (k === 'outro') sfx(o, 'batida-bronze', .4); }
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
    const ordem8 = ['cavalo', 'duas', 'outro', 'tres'].sort(() => Math.random() - .5);
    // 2 · o que vem do poente
    let resp = null;
    while (!resp) {
      fala(S.linha, ouvidas ? L(o, 'Escuto outra vez. A noite anda.', 'I listen again. The night moves on.') : L(o, 'Agora o poente.', 'Now the west.'));
      await espera(900); await toca('outro', 3, true); ouvidas++;
      fala(S.linha, L(o, 'Quantas batidas vêm do poente?', 'How many beats come from the west?'));
      const ops = ordem8.map((k) => ({ k, rot: RIT[k].rot }));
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

/* ------------------------------------------------------------------ PARAR O BRONZE (v34)
   O homem de bronze vem andando. O jogador escolhe no corpo dele onde o martelo bate. O bronze amassa e ele continua;
   as juntas são de pedra clara, e só elas estouram. Sem derrota: depois do terceiro erro a pedra brilha. */
function junta(root, o) {
  return new Promise(async (resolve) => {
    if (BOT()) return setTimeout(() => resolve({ erros: 0 }), 5);
    const S = palco(root, 'j8-junta j8-campo', L(o, 'O bronze', 'The bronze'), ''), cx = S.cx, A = o.A, img = await load(o.img);
    if (!img) return resolve({ erros: 0 });
    // pontos na imagem f-bronze (1920 de largura): as juntas de pedra e o corpo dele
    const JUNTAS = [[1158, 408, 52], [1442, 405, 52], [1305, 732, 60], [1348, 748, 46], [1052, 697, 46], [1110, 712, 40], [939, 435, 42], [890, 672, 42], [813, 452, 38], [1664, 345, 60], [1888, 825, 70]];
    const CORPO = [[1310, 110, 82], [1310, 300, 118], [1310, 470, 100], [1215, 250, 62], [1410, 255, 62], [1290, 600, 100], [1330, 640, 70], [1140, 520, 48], [1480, 500, 56], [1300, 880, 62], [1250, 930, 60], [1310, 1000, 60], [1060, 200, 56], [1060, 360, 72], [1050, 560, 66], [1045, 860, 50], [900, 300, 60], [890, 520, 56], [1840, 230, 100], [1830, 500, 110]];
    const TECLA = [[1310, 110], [1310, 300], [1158, 408], [1305, 732]], EIXO = 1312, H = 720, f = img.width / 1920;
    let W = 1280, K = 1, fim = false, last = performance.now(), t0 = last, z = 1, zAlvo = 1, erros = 0, tremor = 0, clarao = 0, quebrou = 0, trava = 0, sel = -1, ultPasso = 0; const pecas = [], marcas = [];
    const mede = () => { const r = S.p.getBoundingClientRect(), px = Math.min(1440, Math.max(480, r.height * Math.min(2.5, window.devicePixelRatio || 1))); W = H * Math.max(.4, r.width / Math.max(1, r.height)); K = px / H; S.cv.width = Math.round(W * K); S.cv.height = Math.round(px); };
    mede(); addEventListener('resize', mede);
    const cam = () => { const e = Math.max(H / 1072, W / 1920) * 1.03 * z, passo = quebrou ? 0 : (performance.now() - t0) / 1000 * Math.PI * 1.1, bx = Math.sin(passo) * 3, by = -Math.abs(Math.sin(passo)) * 5, w = 1920 * e, h = img.height / f * e;
      return { e, x: clamp(W * (W > 620 ? .5 : .52) - EIXO * e + bx, W - w, 0), y: clamp(H * .5 - 520 * e - (h - H) * 0 + by, H - h, 0) }; };
    const larga = () => { fim = true; removeEventListener('resize', mede); removeEventListener('keydown', kd); };
    const bate = (ix, iy) => {
      if (fim || quebrou || performance.now() < trava) return;
      const perto = (l) => l.some(([x, y, r]) => Math.hypot(ix - x, iy - y) < r), certo = perto(JUNTAS);
      if (!certo && !perto(CORPO)) return;
      trava = performance.now() + 700; sel = -1; tremor = certo ? 1.4 : .8; clarao = certo ? 1 : .45;
      for (let k = 0; k < (certo ? 190 : 16); k++) { const a = Math.random() * Math.PI * 2, v = (certo ? 260 : 190) * (.25 + Math.random()); pecas.push({ x: ix, y: iy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, r: certo ? 1 + Math.pow(Math.random(), 5) * 11 : 1 + Math.random() * 1.6, l: Math.random(), f: Array.from({ length: 6 }, (_, i) => [i * 1.047 + Math.random() * .7, .45 + Math.random() * .75]), g: Math.random() * 6, t: 0, d: certo ? 1 + Math.random() : .35 + Math.random() * .4, pedra: certo }); }
      if (certo) {
        quebrou = performance.now(); S.linha.innerHTML = ''; sfx(o, 'martelo-pedra', 1); sfx(o, 'bronze-impacto', .6); if (navigator.vibrate) try { navigator.vibrate([90, 40, 60]); } catch (e) { /* sem vibração */ }
        marcas.push({ x: ix, y: iy, pedra: true }); setTimeout(() => { larga(); resolve({ erros }); }, 1900);
      } else {
        erros++; marcas.push({ x: ix, y: iy }); zAlvo = Math.min(1.45, zAlvo + .11); sfx(o, 'bronze-impacto', .75); if (navigator.vibrate) try { navigator.vibrate(35); } catch (e) { /* sem vibração */ }
        fala(S.linha, L(o, 'O martelo amassa o bronze. Ele continua andando.', 'The hammer dents the bronze. It keeps walking.'));
      }
    };
    S.p.addEventListener('pointerdown', (e) => { e.preventDefault(); const r = S.cv.getBoundingClientRect(), c = cam(); bate(((e.clientX - r.left) / r.width * W - c.x) / c.e, ((e.clientY - r.top) / r.height * H - c.y) / c.e); });
    const kd = (e) => { if (/^Arrow/.test(e.key)) { e.preventDefault(); sel = (sel + (e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? 3 : 1)) % 4; } else if ((e.key === ' ' || e.key === 'Enter') && sel >= 0 && !e.repeat) { e.preventDefault(); bate(...TECLA[sel]); } };
    addEventListener('keydown', kd);
    S.p._junta = { get erros() { return erros; }, na: (x, y) => { const c = cam(); return [(x * c.e + c.x) / W, (y * c.e + c.y) / H]; } };   // só leitura, para os testes
    fala(S.linha, L(o, 'Onde ele quebra?', 'Where does it break?'));
    const loop = (now) => {
      if (fim) return; const dt = Math.min(.05, (now - last) / 1000); last = now;
      z += (zAlvo + (quebrou ? .16 : 0) + (quebrou ? 0 : Math.min(.10, (now - t0) / 1000 * .006)) - z) * Math.min(1, dt * 3); tremor = Math.max(0, tremor - dt * 2.4); clarao = Math.max(0, clarao - dt * 3);
      if (!quebrou && now - ultPasso > 909) { ultPasso = now; if (A && A.ctx && A.tone) { A.tone(44, .3, 'sine', .16, 0, .6); A.hiss(.18, 120, .8, .05, 0, 'lowpass'); } }
      const c = cam(), q = tremor * 7; cx.setTransform(K, 0, 0, K, (Math.random() - .5) * q * K, (Math.random() - .5) * q * K);
      cx.drawImage(img, c.x, c.y, 1920 * c.e, img.height / f * c.e);
      cx.fillStyle = 'rgba(34,20,10,.30)'; cx.fillRect(-20, -20, W + 40, H + 40);
      const ponto = (m) => [m.x * c.e + c.x, m.y * c.e + c.y];
      marcas.forEach((m) => { const [x, y] = ponto(m), r = (m.pedra ? 46 : 26) * c.e, g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, m.pedra ? 'rgba(12,7,4,.95)' : 'rgba(10,6,3,.62)'); g.addColorStop(.6, m.pedra ? 'rgba(14,8,5,.7)' : 'rgba(10,6,3,.3)'); g.addColorStop(1, 'rgba(10,6,3,0)'); cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2); });
      if (erros >= 3 && !quebrou) { const a = .5 + .5 * Math.sin(now / 260); cx.save(); cx.globalCompositeOperation = 'lighter'; JUNTAS.slice(0, 3).forEach(([jx, jy, r]) => { const [x, y] = ponto({ x: jx, y: jy }), R = r * 1.5 * c.e, g = cx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(255,236,200,${.5 * a})`); g.addColorStop(1, 'rgba(255,220,170,0)'); cx.fillStyle = g; cx.fillRect(x - R, y - R, R * 2, R * 2); }); cx.restore(); }
      for (let i = pecas.length - 1; i >= 0; i--) { const p = pecas[i]; p.t += dt; if (p.t > p.d) { pecas.splice(i, 1); continue; } p.vy += 620 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.g += dt * 7; const [x, y] = ponto(p), a = 1 - p.t / p.d;
        if (p.pedra) { const tom = 62 + p.l * 78; cx.save(); cx.translate(x, y); cx.rotate(p.g); cx.scale(1, .55 + .45 * Math.abs(Math.cos(p.g * .8))); cx.fillStyle = `rgba(${tom + 14},${tom + 4},${tom - 8},${Math.min(1, a * 1.8)})`; cx.beginPath(); p.f.forEach(([an, m], i) => cx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * p.r * m, Math.sin(an) * p.r * m)); cx.closePath(); cx.fill(); if (p.r > 4) { cx.fillStyle = `rgba(${tom + 70},${tom + 56},${tom + 36},${a * .7})`; cx.beginPath(); p.f.slice(0, 3).forEach(([an, m], i) => cx[i ? 'lineTo' : 'moveTo'](Math.cos(an) * p.r * m * .9, Math.sin(an) * p.r * m * .9)); cx.fill(); } cx.restore(); }
        else { cx.strokeStyle = `rgba(255,214,140,${a})`; cx.lineWidth = p.r; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - p.vx * .03, y - p.vy * .03); cx.stroke(); } }
      if (quebrou) { const d = (now - quebrou) / 1000, [x, y] = ponto(marcas[marcas.length - 1]), R = (60 + d * 560) , a = clamp(.35 + d * .75, 0, 1), g = cx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, `rgba(196,176,146,${a})`); g.addColorStop(.55, `rgba(180,158,126,${a * .7})`); g.addColorStop(1, 'rgba(170,148,116,0)'); cx.fillStyle = g; cx.fillRect(-20, -20, W + 40, H + 40); if (d > 1.1) { cx.fillStyle = `rgba(20,13,8,${clamp((d - 1.1) / .7, 0, 1)})`; cx.fillRect(-20, -20, W + 40, H + 40); } }
      const v = cx.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(18,10,5,.62)'); v.addColorStop(.24, 'rgba(18,10,5,.0)'); v.addColorStop(.8, 'rgba(18,10,5,0)'); v.addColorStop(1, 'rgba(18,10,5,.6)'); cx.fillStyle = v; cx.fillRect(-20, -20, W + 40, H + 40);
      if (clarao > 0) { cx.fillStyle = `rgba(255,240,214,${clarao * .4})`; cx.fillRect(-20, -20, W + 40, H + 40); }
      if (sel >= 0 && !quebrou) { const [x, y] = ponto({ x: TECLA[sel][0], y: TECLA[sel][1] }); cx.strokeStyle = 'rgba(255,224,170,.95)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(x, y, 34, 0, 7); cx.stroke(); }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}

/* ------------------------------------------------------------------ A MÃO EM CADA UM (v34)
   Seis paradas no campo, dois homens caídos em cada uma. Encostar a mão e esperar: em quem está vivo o coração
   bate, ele levanta, e os que estavam perto levantam junto. Em quem não está, tudo escurece.
   Quem vive dá sinal antes (um dedo, a poeira na frente do elmo), cada vez mais fraco. Na última parada não há ninguém.
   O total vem sempre das escolhas do capítulo: quem ela não achou levanta sozinho quando ela vai embora. */
// w: largura no chão de perto · pb: a sombra embaixo dos pés, dentro da imagem · peito e elmo: onde bate e onde respira
const CAIDOS = {
  costas: { w: 365, q: 4, pb: .119, peito: [.623, .22], elmo: [.689, .114] },
  lado: { w: 421, q: 4, pb: .144, peito: [.31, .488], elmo: [.187, .514] },
  joelhos: { w: 218, q: 4, pb: .074, peito: [.464, .305], elmo: [.327, .231] },
  pe: { w: 170, q: 1, pb: .065, peito: [.5, .28], elmo: [.5, .093] },
  pe2: { w: 177, q: 1, pb: .065, peito: [.5, .28], elmo: [.5, .093] },
  pe3: { w: 238, q: 1, pb: .065, peito: [.5, .28], elmo: [.5, .093] },
};
async function conta(root, o) {
  if (BOT()) return contaAntiga(root, o);
  const im = {}; let falta = false;
  root.innerHTML = '<div class="j8-palco"></div>';
  await Promise.all(Object.keys(CAIDOS).map(async (k) => { im[k] = await load('assets/sprites/vivos/' + k + '.webp'); if (!im[k]) falta = true; }));
  const campo = await load(o.campo || o.img);
  if (falta || !campo) return contaAntiga(root, o);   // sem as imagens, a contagem de antes
  const rostos = await Promise.all((o.rostos || []).map(async (r) => ({ nome: r.nome, im: await load(r.img) })));
  return new Promise((resolve) => {
    const S = palco(root, 'j8-conta j8-campo', L(o, 'Os vivos', 'The living'), ''), cx = S.cx, A = o.A;
    const total = Math.max(6, o.total || 6), H = 720, HOR = 238, alea = (a, b) => a + Math.random() * (b - a);
    let W = 1280, K = 1, ret = false;
    const mede = () => { const r = S.p.getBoundingClientRect(), px = Math.min(1440, Math.max(480, r.height * Math.min(2.5, window.devicePixelRatio || 1))); W = H * Math.max(.4, r.width / Math.max(1, r.height)); K = px / H; S.cv.width = Math.round(W * K); S.cv.height = Math.round(px); ret = W < 620; };
    mede(); addEventListener('resize', mede);

    // quantos levantam com cada um que ela acha
    const VIVOS = [1, 1, 2, 1, 1, 0], pesos = [.22, .19, .17, .16, .14, .12], partes = pesos.map((p) => Math.max(1, Math.floor(total * p)));
    for (let i = 0, s = total - partes.reduce((a, b) => a + b, 0); s > 0; i = (i + 1) % 6, s--) partes[i]++;
    for (let i = 0; partes.reduce((a, b) => a + b, 0) > total; i = (i + 1) % 6) if (partes[i] > 1) partes[i]--;
    const FORCA = [1, .85, .7, .55, .42, 0], POSES = [['lado', 'costas'], ['costas', 'lado'], ['costas', 'joelhos'], ['joelhos', 'costas'], ['costas', 'lado'], ['lado', 'costas']];
    let qual = 0;
    const paradas = VIVOS.map((nv, c) => {
      const ordem = c === 0 ? [1] : nv === 2 ? [0, 1] : nv ? [Math.random() < .5 ? 0 : 1] : [];
      const homens = POSES[c].map((pose, k) => ({ pose, k, vira: (c + k) % 2 === 0, vivo: ordem.includes(k), sinal: alea(.6, 1.6), mexe: 0, t: 0, ergue: 0, visto: false }));
      homens.filter((h) => h.vivo).forEach((h) => { h.parte = partes[qual]; h.fica = ['pe2', 'pe3', 'pe', 'pe2', 'pe3', 'pe'][qual]; h.rosto = [1, 3, 5].indexOf(qual) >= 0 ? rostos[[1, 3, 5].indexOf(qual)] : null; qual++; });
      return { homens, forca: FORCA[c], juntos: [] };
    });
    // onde cada parada olha no campo (centro, espelhado)
    const OLHA = [[.36, 0], [.17, 0], [.86, 0], [.45, 1], [.25, 0], [.86, 1]];
    const LUGAR = { r: [[.66, .60], [.47, .875]], p: [[.72, .655], [.34, .865]] };
    const escala = (y) => 1.93 * (y - .33) * (ret ? .92 - .18 * clamp((y - .6) / .27, 0, 1) : .95);
    const caixa = (h, c) => {
      let [u, y] = LUGAR[ret ? 'r' : 'p'][h.k]; if (ret ? c % 2 : OLHA[c][1]) u = 1 - u;
      const s = escala(y), D = CAIDOS[h.pose], i = im[h.pose], w = D.w * s, a = w * (i.height / D.q) / i.width;
      return { x: u * W, y: y * H + a * D.pb, w, h: a, s, nev: y < .7 ? 1 : 0 };
    };

    let c = 0, n = 0, mao = null, anda = 0, indo = false, fim = false, mostra = null, volta = 1, last = performance.now(), sel = -1, escuro = 0, achou = 0, veu = .22;
    const po = [];
    const ar = {};
    const comAr = (pose, k) => { if (!k) return im[pose]; const id = pose + k; if (ar[id]) return ar[id]; const i = im[pose], g = document.createElement('canvas'), z = k === 1 ? .62 : .4; g.width = Math.round(i.width * z); g.height = Math.round(i.height * z); const x = g.getContext('2d'); x.drawImage(i, 0, 0, g.width, g.height); x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(214,190,152,${k === 1 ? .15 : .42})`; x.fillRect(0, 0, g.width, g.height);
      return (ar[id] = g); };
    const sprite = (pose, x, y, w, q, vira, alfa, nev = 0) => {
      const D = CAIDOS[pose], i = comAr(pose, nev), ih = i.height / D.q, hh = w * ih / i.width, f = clamp(q * (D.q - 1), 0, D.q - 1), a = Math.floor(f), b = Math.min(D.q - 1, a + 1), r = f - a;
      cx.save(); cx.translate(x, y); if (vira) cx.scale(-1, 1); cx.globalAlpha *= alfa;
      cx.drawImage(i, 0, a * ih, i.width, ih, -w / 2, -hh, w, hh);
      if (r > .02) { cx.globalAlpha *= r; cx.drawImage(i, 0, b * ih, i.width, ih, -w / 2, -hh, w, hh); }
      cx.restore();
    };
    const ponto = (h, b, qual2) => { const p = CAIDOS[h.pose][qual2]; return [b.x + (p[0] - .5) * b.w * (h.vira ? -1 : 1), b.y - b.h + p[1] * b.h]; };
    const homem = (h, cc) => {
      const b = caixa(h, cc), e = h.ergue, chao = b.y - b.h * CAIDOS[h.pose].pb;
      if (ret && h.k === 1 && e > 0) { const v = clamp(e * 1.15, 0, 1), alvo = (cc % 2 ? .72 : .28) * W; b.x += (alvo - b.x) * v * v * (3 - 2 * v); }   // no celular em pé, quem levanta dá um passo para o lado e não cobre o outro
      if (e <= 0) return sprite(h.pose, b.x, b.y, b.w, h.mexe, h.vira, 1, b.nev);
      // deitado → de joelhos → de pé
      const alt = (q) => { const w = CAIDOS[q].w * b.s; return [w, chao + CAIDOS[q].pb * w * (im[q].height / CAIDOS[q].q) / im[q].width]; };
      const [wj, yj] = alt('joelhos'), P0 = h.fica || 'pe', [wp, yp] = alt(P0), m = h.pose === 'joelhos' ? .2 : .5, solto = (v) => v * v * (3 - 2 * v);
      if (h.pose !== 'joelhos' && e < m) { const v = solto(e / m); sprite(h.pose, b.x, b.y, b.w, 1, h.vira, 1 - v, b.nev); sprite('joelhos', b.x, yj + (1 - v) * 26 * b.s, wj, 1 - v, h.vira, v, b.nev); }
      else { const v = solto(clamp((e - m) / (1 - m), 0, 1)); if (v < 1) sprite('joelhos', b.x, yj, wj, 0, h.vira, 1 - v, b.nev); sprite(P0, b.x, yp + (1 - v) * 60 * b.s, wp, 0, h.vira, v, b.nev); }
    };
    // os de longe: o tamanho segue a perspectiva da própria foto (quem está em pé tem 931 × (y − 0,40) de altura), com os pés e a sombra na areia
    const outro = (k) => ({ q: ['pe2', 'joelhos', 'pe3', 'pe'][k % 4], vira: k % 4 === 1 || k % 8 > 4, k: alea(.94, 1.05) });
    const longe = (j, x, a) => { const alt = 931 * (j.y - .40) * (j.q === 'joelhos' ? .71 : 1) * j.k, D = CAIDOS[j.q], i = im[j.q], ih = i.height / D.q, h = alt / (1 - D.pb); sprite(j.q, x, j.y * H + h * D.pb, h * i.width / ih, 0, j.vira, a, j.y < .56 ? 2 : j.y < .68 ? 1 : 0); };
    const cena = (cc) => {
      const P = paradas[cc]; if (!P) return;
      P.juntos.forEach((j) => { if (j.t > 0) longe(j, j.u * W, clamp(j.t / 1.1, 0, 1)); });
      P.homens.forEach((h) => homem(h, cc));
    };
    // o campo da f10, com a areia limpa na frente; o horizonte fica sempre na mesma altura
    const PW = campo.width * H / campo.height;
    const ceu = (cc, z0, a, desvio = 0) => {
      const [u, esp] = OLHA[cc % OLHA.length], z = Math.max(W / PW, 1) * (ret ? 1 : 1.12) * z0, w = PW * z, x = clamp(W / 2 - u * w + desvio, W - w, 0);
      cx.save(); cx.globalAlpha = a; if (esp) { cx.translate(W, 0); cx.scale(-1, 1); } cx.drawImage(campo, x, HOR - HOR * z, w, H * z); cx.restore();
    };
    const luz = () => {
      const g = cx.createLinearGradient(0, 0, 0, H * .46); g.addColorStop(0, 'rgba(24,13,6,.78)'); g.addColorStop(.45, 'rgba(24,13,6,.44)'); g.addColorStop(1, 'rgba(24,13,6,0)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H * .46);
      const b = cx.createLinearGradient(0, H * .8, 0, H); b.addColorStop(0, 'rgba(24,13,6,0)'); b.addColorStop(1, 'rgba(24,13,6,.6)'); cx.fillStyle = b; cx.fillRect(0, H * .8, W, H * .2);
      cx.fillStyle = `rgba(20,11,6,${veu})`; cx.fillRect(0, 0, W, H);   // a luz volta enquanto ela conta
    };
    const desenha = () => {
      cx.setTransform(K, 0, 0, K, 0, 0); cx.globalAlpha = 1;
      if (volta === 2) return revista();
      const v = anda > 0 ? anda * anda * (3 - 2 * anda) : 0;
      if (v > 0) { ceu(c, 1 + .35 * v, 1); ceu(c + 1, 1, clamp(v * 1.5 - .25, 0, 1)); } else ceu(c, 1, 1);
      const camada = (cc, z, a) => { if (a <= .01) return; cx.save(); cx.globalAlpha = a; cx.translate(W / 2, HOR); cx.scale(z, z); cx.translate(-W / 2, -HOR); cena(cc); cx.restore(); };
      if (v > 0) { camada(c + 1, .7 + .3 * v, clamp(v * 1.7 - .6, 0, 1)); camada(c, 1 + .9 * v, clamp(1 - v * 1.9, 0, 1)); } else camada(c, 1, 1);
      po.forEach((p) => { if (p.t <= 0) return; const a = p.f * Math.sin(Math.PI * clamp(p.t / p.d, 0, 1)); const g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r); g.addColorStop(0, `rgba(250,234,204,${a})`); g.addColorStop(.5, `rgba(246,226,190,${a * .45})`); g.addColorStop(1, 'rgba(244,222,184,0)'); cx.fillStyle = g; cx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); });
      luz();
      if (escuro > .01 && mao) {
        const h = mao.h, b = caixa(h, c);
        cx.fillStyle = `rgba(5,3,2,${.86 * escuro})`; cx.fillRect(0, 0, W, H);
        const some = mao.vivo ? 1 : clamp(1.35 - mao.t / 2.2, .1, 1);   // em quem não está, ele também vai sumindo no escuro
        cx.save(); cx.globalAlpha = some; homem(h, c); cx.restore();
        if (mao.luz > 0) { const [x, y] = ponto(h, b, 'peito'), R = (70 + 120 * (1 - mao.luz)) * Math.max(.7, b.s); cx.save(); cx.globalCompositeOperation = 'lighter'; const g = cx.createRadialGradient(x, y, 2, x, y, R); g.addColorStop(0, `rgba(255,176,104,${.62 * mao.luz * mao.f})`); g.addColorStop(1, 'rgba(255,140,70,0)'); cx.fillStyle = g; cx.fillRect(x - R, y - R, R * 2, R * 2); cx.strokeStyle = `rgba(255,214,164,${.7 * mao.luz * mao.f})`; cx.lineWidth = 2; cx.beginPath(); cx.arc(x, y, R * .62, 0, Math.PI * 2); cx.stroke(); cx.restore(); }
      }
      if (sel >= 0 && !mao && !indo) { const b = caixa(paradas[c].homens[sel], c); cx.strokeStyle = 'rgba(255,224,170,.9)'; cx.lineWidth = 2; cx.strokeRect(b.x - b.w / 2 - 6, b.y - b.h - 6, b.w + 12, b.h + 12); }
      if (mostra) {
        const r = mostra.r, a = clamp(mostra.t < .3 ? mostra.t / .3 : mostra.t > 1.9 ? (2.2 - mostra.t) / .3 : 1, 0, 1), y0 = 224, R = 50;
        cx.save(); cx.globalAlpha = a;
        if (r.im) { cx.save(); cx.beginPath(); cx.arc(W / 2, y0, R, 0, Math.PI * 2); cx.clip(); const s = R * 2 / Math.min(r.im.width, r.im.height); cx.drawImage(r.im, W / 2 - r.im.width * s / 2, y0 - r.im.height * s / 2, r.im.width * s, r.im.height * s); cx.restore(); }
        cx.strokeStyle = 'rgba(232,214,182,.8)'; cx.lineWidth = 2; cx.beginPath(); cx.arc(W / 2, y0, R + 1, 0, Math.PI * 2); cx.stroke();
        cx.fillStyle = '#fff2da'; cx.shadowColor = '#000'; cx.shadowBlur = 8; cx.font = '26px "Cormorant Garamond", Georgia, serif'; cx.textAlign = 'center'; cx.fillText(r.nome, W / 2, y0 + R + 28); cx.restore();
      }
    };
    // a segunda contagem: todos de pé, e ela passa na frente
    // poucos por vez, espalhados na areia, do mesmo jeito que os que ela levantou
    let f2 = 0; const NR = ret ? 13 : 15, FUNDOS = [.60, .82, .545, .69, .56, .87, .54, .64, .76];
    const jeito = Array.from({ length: NR }, (_, i) => Object.assign(outro(i), { i, y: FUNDOS[i % 9], d: alea(-.12, .12) })), porFundo = jeito.slice().sort((a, b) => a.y - b.y);
    const revista = () => {
      const v = f2 / total, passo = ret ? .37 : .19;
      ceu(4, 1, 1, (.5 - v) * W * .3);
      porFundo.forEach((j) => { const perto = .35 + 1.9 * (j.y - .5), x = W / 2 + ((j.i + .5 + j.d) - v * NR) * W * passo * (perto + .45); if (x > -240 && x < W + 240) longe(j, x, 1); });
      veu = .06; luz();
    };

    const levanta = (h, sozinho) => {
      h.de = true; h.vivo = false; h.sobe = true; achou++;
      sfx(o, 'manopla', sozinho ? .25 : .5); if (!sozinho) S.linha.innerHTML = '';
      const P = paradas[c]; const JU = ret ? [[.12, .537], [.91, .532]] : [[.10, .55], [.90, .54]], ja = P.juntos.length;   // só alguns aparecem; os outros a poeira esconde
      JU.slice(0, Math.min(JU.length, h.parte - 1)).forEach(([u, y], k) => { if (!ja) P.juntos.push(Object.assign(outro(k + c), { q: k ? 'joelhos' : ['pe3', 'pe', 'pe2'][c % 3], u: (c % 2 ? 1 - u : u) + alea(-.02, .02), y, t: -.7 - k * .5 })); }); P.juntos.sort((a, b) => a.y - b.y);
      for (let k = 0; k < h.parte; k++) setTimeout(() => { if (fim) return; n++; S.num.textContent = String(n); A && A.tone && A.tone(220, .12, 'sine', .02); if (k % 2) sfx(o, 'passo-areia', .18); }, 500 + k * 220);
      if (h.rosto) mostra = { r: h.rosto, t: -.5 };
    };
    const pega = (h) => { if (indo || fim || volta !== 1 || h.sobe || mao) return; mao = { h, t: 0, prox: .55 + (1 - paradas[c].forca) * .9, b: 0, luz: 0, f: 0, vivo: h.vivo }; h.visto = true; if (A && A.cala) A.cala(true); };
    const larga = () => { if (!mao || mao.solta) return; mao.solta = true; if (A && A.cala) A.cala(false); };
    const onde = (e) => { const r = S.cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; let m = null, md = 1e9;
      paradas[c].homens.forEach((h) => { if (h.sobe) return; const b = caixa(h, c), dx = Math.max(0, Math.abs(x - b.x) - b.w / 2), dy = Math.max(0, y - b.y, b.y - b.h - y), d = Math.hypot(dx, dy) * 1000 + Math.hypot(x - b.x, y - b.y + b.h / 2); if (Math.hypot(dx, dy) < 16 && d < md) { md = d; m = h; } }); return m; };
    const pd = (e) => { if (e.target.closest('button')) return; e.preventDefault(); sel = -1; const h = onde(e); if (h) pega(h); };
    const kd = (e) => {
      if (volta !== 1 || indo) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); const L2 = paradas[c].homens; for (let i = 0; i < 2; i++) { sel = sel < 0 ? 0 : 1 - sel; if (!L2[sel].sobe) break; } }
      else if ((e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))) { e.preventDefault(); if (!e.repeat && sel >= 0) pega(paradas[c].homens[sel]); }
    };
    const ku = (e) => { if (e.key === ' ' || e.key === 'Enter') larga(); }, cm = (e) => e.preventDefault();
    S.p.addEventListener('pointerdown', pd); S.p.addEventListener('contextmenu', cm); addEventListener('pointerup', larga); addEventListener('pointercancel', larga); addEventListener('blur', larga); addEventListener('keydown', kd); addEventListener('keyup', ku);
    const limpa = () => { removeEventListener('resize', mede); removeEventListener('pointerup', larga); removeEventListener('pointercancel', larga); removeEventListener('blur', larga); removeEventListener('keydown', kd); removeEventListener('keyup', ku); if (A && A.cala) A.cala(false); };

    S.linha.innerHTML = `<p>${L(o, 'Encoste a mão e espere.', 'Lay your hand on him and wait.')}</p>`;
    S.pe.innerHTML = `<button class="opt j8-andar">${L(o, 'Andar', 'Walk on')}</button>`;
    const bt = S.pe.querySelector('button');
    bt.onclick = () => {
      if (indo || mao || fim) return; indo = true; sel = -1; bt.classList.add('off'); bt.blur(); S.linha.innerHTML = '';
      const faltam = paradas[c].homens.filter((h) => h.vivo && !h.sobe), subindo = paradas[c].homens.some((h) => h.sobe && h.ergue < 1);
      faltam.forEach((h) => levanta(h, true));
      const espera = faltam.length ? 900 + 220 * Math.max(...faltam.map((h) => h.parte)) : subindo ? 900 : 60;
      setTimeout(() => { if (c >= paradas.length - 1) return segunda(); po.length = 0; anda = .0001; }, espera);
    };
    const segunda = () => {
      const pronto = () => { if (n < total) return setTimeout(pronto, 120); setTimeout(() => { volta = 2; n = 0; f2 = 0; S.num.textContent = ''; S.linha.innerHTML = `<p>${L(o, 'Conto outra vez.', 'I count again.')}</p>`; }, 500); };
      pronto();
    };
    const loop = (now) => {
      if (fim) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (volta === 2) {
        f2 = Math.min(total, f2 + dt * Math.max(9, total / 5)); const m = Math.floor(f2);
        if (m > n) { n = m; S.num.textContent = String(n); A && A.tone && A.tone(196, .12, 'sine', .012); }
        if (n >= total) { fim = true; limpa(); desenha(); sfx(o, 'sol-volta', .35); setTimeout(() => resolve({ total, achou }), 1400); return; }
        desenha(); return requestAnimationFrame(loop);
      }
      const P = paradas[c]; veu += (.22 * (1 - n / total) - veu) * Math.min(1, dt * 1.5);
      if (anda > 0) {
        const antes = anda; anda += dt / 1.7; if (antes < .05 && anda >= .05) sfx(o, 'passos-areia', .55); if (antes < .62 && anda >= .62) sfx(o, 'passos-areia', .4);
        if (anda >= 1) { anda = 0; c++; indo = false; bt.classList.remove('off'); }
      }
      P.homens.forEach((h) => {
        if (h.sobe) { h.mexe = 0; h.ergue = Math.min(1, h.ergue + dt / 1.5); return; }
        if (!h.vivo) return;
        h.sinal -= dt;   // o sinal de quem está vivo: a poeira na frente do elmo e os dedos
        if (h.sinal <= 0) { h.sinal = alea(2.1, 3.4) + (1 - P.forca) * .8; h.t = 1; if (!anda) { const b = caixa(h, c), [x, y] = ponto(h, b, 'elmo'), lado = h.vira ? 1 : -1; for (let k = 0; k < 9; k++) po.push({ x: x + lado * alea(0, 10), y: y + alea(-4, 6), vx: lado * alea(14, 60) * b.s, vy: alea(-20, 4) * b.s, r: 4 + 5 * b.s, cr: alea(14, 26) * b.s, t: -k * .07, d: alea(1, 1.7), f: .34 * P.forca }); } }
        h.t = Math.max(0, h.t - dt / 1.1); h.mexe = Math.pow(Math.sin(Math.PI * 2 * Math.min(1, 1 - h.t)), 2) * (h.t > 0 ? 1 : 0) * (.35 + .65 * P.forca);
      });
      P.juntos.forEach((j) => { j.t += dt; });
      for (let i = po.length - 1; i >= 0; i--) { const p = po[i]; p.t += dt; if (p.t > 0) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.cr * dt; } if (p.t > p.d || anda > 0) po.splice(i, 1); }
      if (mostra) { mostra.t += dt; if (mostra.t > 2.2) mostra = null; }
      if (mao) {
        mao.luz = Math.max(0, mao.luz - dt * 2.1);
        if (mao.solta) { escuro -= dt * 3.2; if (escuro <= 0) { escuro = 0; mao = null; } }
        else {
          mao.t += dt; escuro = Math.min(1, escuro + dt * 1.9);
          if (mao.vivo && mao.t >= mao.prox) {
            if (mao.b >= 3) { const h = mao.h; larga(); levanta(h, false); }
            else { mao.b++; mao.f = .4 + .2 * mao.b; mao.luz = 1; mao.prox = mao.t + .98 - mao.b * .07; if (A && A.batida) A.batida(.25 + .22 * mao.b); sfx(o, 'coracao-lento', .35 + .15 * mao.b); if (navigator.vibrate) try { navigator.vibrate([30, 110, 22]); } catch (e) { /* sem vibração */ } }
          }
        }
      }
      desenha(); requestAnimationFrame(loop);
    };
    S.p._campo = { get c() { return c; }, get n() { return n; }, get indo() { return indo; }, get mao() { return !!mao; }, get volta() { return volta; }, homens: () => paradas[c].homens.map((h) => { const b = caixa(h, c); return { vivo: h.vivo, sobe: !!h.sobe, x: b.x / W, y: (b.y - b.h / 2) / H, w: b.w / W, h: b.h / H, pose: h.pose, sinal: h.t }; }) };   // só leitura, para os testes
    requestAnimationFrame(loop);
  });
}

/* a contagem de antes: só quando faltam as imagens */
function contaAntiga(root, o) {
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

window.JOGOS8 = { pegaVid, ler, sala, roda, chao, erguer, junta, conta };
})();
