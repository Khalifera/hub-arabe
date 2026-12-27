// Navegação, Tema, Página de Progresso & Bootstrap — Hub de Árabe v3.0
let ACTIVE_TAB = 'path';

function setTab(t) {
  ACTIVE_TAB = t;
  if (typeof stopMatchTimer === 'function') stopMatchTimer();
  const map = {
    path: 'vPath',
    letters: 'vLetters',
    practice: 'vPracticeHub',
    culture: 'vTools',
    progress: 'vProgress'
  };
  Object.entries(map).forEach(([k, pid]) => {
    const active = k === t;
    const panel = $(pid);
    if (panel) {
      panel.classList.toggle('is-hidden', !active);
      panel.style.display = active ? 'flex' : 'none';
    }
    const navBtn = $('nav_' + k);
    if (navBtn) {
      navBtn.classList.toggle('on', active);
      navBtn.setAttribute('aria-current', active ? 'page' : 'false');
    }
  });
  if (t === 'path' && typeof renderPath === 'function') renderPath();
  if (t === 'letters' && typeof renderLettersHub === 'function') renderLettersHub();
  if (t === 'practice' && typeof renderPracticeHub === 'function') renderPracticeHub();
  if (t === 'culture' && typeof setScope === 'function') setScope('vocab');
  if (t === 'progress') renderProgressPage();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderProgressPage() {
  const box = $('progressContent');
  if (!box) return;
  const st = loadGamify();
  const rank = getRank(st.xp);
  const doneMap = loadDoneLessons();
  const dailyPct = Math.min(100, Math.round((st.dailyXp / DAILY_GOAL) * 100));
  const totalLessons = UNITS.reduce((s, u) => s + u.lessons.length, 0);
  const doneTotal = UNITS.reduce((s, u) => s + u.lessons.filter(l => doneMap[l.id]).length, 0);
  const mistakes = typeof loadMistakes === 'function' ? loadMistakes().length : 0;

  const sections = (typeof window.SECTIONS !== 'undefined' && Array.isArray(window.SECTIONS)) ? window.SECTIONS : [{ id: 1, tag: 'Seção 1', title: 'Trilha', sub: '' }];
  const unitRows = sections.map(s => {
    const sUnits = UNITS.filter(u => (u.section || 1) === s.id);
    const sDone = sUnits.reduce((a, u) => a + u.lessons.filter(l => doneMap[l.id]).length, 0);
    const sTot = sUnits.reduce((a, u) => a + u.lessons.length, 0);
    const rows = sUnits.map(u => {
      const uDone = u.lessons.filter(l => doneMap[l.id]).length;
      const pct = Math.round((uDone / u.lessons.length) * 100);
      return `<div class="prog-unit">
        <div class="card-hd"><span><b>${u.tag}:</b> ${u.title}</span><span class="meta-count">${uDone}/${u.lessons.length} (${pct}%)</span></div>
        <div class="pbar"><div class="pfill" style="transform:scaleX(${pct / 100})"></div></div>
      </div>`;
    }).join('');
    return `<div class="col" style="gap:8px;margin-top:6px">
      <div class="card-hd"><span class="spoke-hd">${s.tag} · ${s.title}</span><span class="pill">${sDone}/${sTot}</span></div>
      ${rows}
    </div>`;
  }).join('');

  box.innerHTML = `
    <div class="hub-head">
      <div><h2>Seu Progresso</h2><p class="muted-txt">Acompanhe ofensiva, meta diária, unidades concluídas e marcos do idioma.</p></div>
      <button type="button" class="bs" onclick="openResetDlg()">Limpar marcações manuais</button>
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><span class="hs-lbl">Patente</span><span class="hs-val"><span class="ar ar-inline">${rank.ar}</span> ${rank.pt}</span><span class="q-src">Total: ${st.xp} XP</span></div>
      <div class="hero-stat"><span class="hs-lbl">Meta Diária</span><span class="hs-val">${st.dailyXp} / ${DAILY_GOAL} XP</span><div class="pbar"><div class="pfill gold" style="transform:scaleX(${dailyPct / 100})"></div></div></div>
      <div class="hero-stat"><span class="hs-lbl">Lições</span><span class="hs-val">${doneTotal} / ${totalLessons}</span><span class="q-src">Erros pendentes: ${mistakes}</span></div>
    </div>
    <div class="doc-block">
      <h3>Progresso por Unidade</h3>
      <div class="col" style="gap:10px">${unitRows}</div>
    </div>
    <div class="doc-block">
      <div class="card-hd"><h3>Marcos &amp; Conquistas (Automático + Autoavaliação)</h3><span id="pTxt" class="ok">0%</span></div>
      <div class="pbar"><div id="pFill" class="pfill"></div></div>
      <ul id="chkBox"></ul>
    </div>`;
  if (typeof mountChecklist === 'function') mountChecklist();
}

function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const m = $('metaTheme');
  if (m) m.setAttribute('content', t === 'light' ? '#f6f1e6' : '#0d1815');
  const b = $('btnTheme');
  if (b) b.setAttribute('aria-label', t === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro');
  try { localStorage.setItem('hub_ar_theme_v1', t); } catch (e) {}
  if (typeof LAB_STATE !== 'undefined' && LAB_STATE.mode === 'draw' && $('drawCanvas')) drawGuideCanvas();
}

function togTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

(function init() {
  let saved = 'dark';
  try { saved = localStorage.getItem('hub_ar_theme_v1') || 'dark'; } catch (e) {}
  applyTheme(saved);
  document.addEventListener('pointerdown', () => { if (typeof unlockAudioCtx === 'function') unlockAudioCtx(); }, { once: true });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (PLAYER) closePlayer();
      closeUnitGuide();
      return;
    }
    if (PLAYER && typeof handlePlayerKeydown === 'function') handlePlayerKeydown(e);
  });
  updHud();
  setTab('path');
})();
