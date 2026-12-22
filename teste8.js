/* ==========================================================================
   Cap. VIII · MODO DE TESTE (só entra com ?teste=1 no endereço)
   Só atalhos para testar: o jogo é o mesmo que os leitores veem. Salvamento à
   parte, e nada vai para as estatísticas nem para os outros capítulos.
   Outros endereços: ?teste=1&ir=e05 abre direto numa página; ?teste=1&debug=1
   mostra quadros por segundo.
   ========================================================================== */
(() => {
'use strict';
const L = window.LIVRO, q = new URLSearchParams(location.search), pg = (id) => L.paginas.find((p) => p.id === id);
// ---------------------------------------------------------------- a gaveta do teste
addEventListener('load', () => {
  const S = document.createElement('div'); S.id = 't8';
  const J = [['f06', 'O duelo com o Grakh'], ['f09', 'O Maior'], ['e05', 'A fila (Ler o corpo)'], ['e02', 'Contar o chão'], ['d04', 'A roda do poço'], ['f11', 'Contar os vivos'], ['a06b', 'O quarto dela'], ['c1', 'A segunda noite'], ['d03', 'Onde o Simon caiu'], ['e04b', 'As carroças secas'], ['f13', 'A última tela']];
  S.innerHTML = `<button id="t8b" type="button">teste</button><div id="t8m" hidden>${J.map(([id, n]) => `<button type="button" data-ir="${id}">${n}</button>`).join('')}</div>`;
  document.body.appendChild(S); const m = S.querySelector('#t8m'); S.querySelector('#t8b').onclick = () => { m.hidden = !m.hidden; };
  const prepara = (st) => { Object.assign(st.escolhas, Object.assign({ dolores: 'volto', promessaMae: 'comer', vinho: 'prometer', prece: 'perdao', joseph: 'ficar', espada: 'levar', aubert: 'caderno', lugar: 'pao' }, st.escolhas)); st.f.guardou = true; };
  const ir = (id) => { m.hidden = true; if (!document.getElementById('cover').classList.contains('hide')) document.getElementById('cvGo').click();
    setTimeout(() => { const Z = window.__LIVRO, st = Z.st; prepara(st); delete st.feitos['mg:' + id]; const p = pg(id); if (p.escolha) delete st.escolhas[p.escolha.id]; Z.ir(id); }, 700); };
  S.querySelectorAll('[data-ir]').forEach((b) => { b.onclick = () => { if (document.body.classList.contains('mg-on')) return location.assign('?teste=1&ir=' + b.dataset.ir); ir(b.dataset.ir); }; });
  if (q.get('ir') && pg(q.get('ir'))) document.getElementById('cvGo').addEventListener('click', () => ir(q.get('ir')), { once: true });
  if (q.get('debug')) { const d = document.createElement('div'); d.id = 't8f'; document.body.appendChild(d); let n = 0, t = performance.now(), pior = 0, ult = t; const f = (x) => { n++; pior = Math.max(pior, x - ult); ult = x; if (x - t > 1000) { d.textContent = Math.round(n * 1000 / (x - t)) + ' q/s · pior quadro ' + Math.round(pior) + ' ms'; n = 0; t = x; pior = 0; } requestAnimationFrame(f); }; requestAnimationFrame(f); }
});
})();
