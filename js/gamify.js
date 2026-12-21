// Gamificação, Trilha (6 Unidades / 42 Lições), Meta Diária, AudioContext Chimes & Player Interativo
const GAMIFY_KEY = 'hub_ar_gamify_v3';
const DONE_KEY = 'hub_ar_done_v3';
const DAILY_GOAL = 50;

let _ACTX = null;
function unlockAudioCtx() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!_ACTX) _ACTX = new AC();
    if (_ACTX.state === 'suspended') _ACTX.resume().catch(() => {});
    return _ACTX;
  } catch (e) { return null; }
}

function loadGamify() {
  try {
    const raw = JSON.parse(localStorage.getItem(GAMIFY_KEY) || '{}');
    const today = getTodayStr();
    return {
      xp: Number(raw.xp) || 0,
      dailyXp: raw.dailyDate === today ? (Number(raw.dailyXp) || 0) : 0,
      dailyDate: today,
      streak: Number(raw.streak) || 0,
      lastDate: raw.lastDate || '',
      soundOn: raw.soundOn !== false,
      sprintsDone: Number(raw.sprintsDone) || 0
    };
  } catch (e) {
    return { xp: 0, dailyXp: 0, dailyDate: getTodayStr(), streak: 0, lastDate: '', soundOn: true, sprintsDone: 0 };
  }
}
function saveGamify(st) {
  try { localStorage.setItem(GAMIFY_KEY, JSON.stringify(st)); } catch (e) {}
}
function loadDoneLessons() {
  try { return JSON.parse(localStorage.getItem(DONE_KEY) || '{}'); }
  catch (e) { return {}; }
}
function markLessonDone(id) {
  const d = loadDoneLessons();
  const isNew = !d[id];
  d[id] = true;
  try { localStorage.setItem(DONE_KEY, JSON.stringify(d)); } catch (e) {}
  return isNew;
}

function getTodayStr() { return new Date().toISOString().slice(0, 10); }
function getYesterdayStr() { return new Date(Date.now() - 86400000).toISOString().slice(0, 10); }

function getRank(xp) {
  if (xp >= 1400) return { ar: 'فَصِيح', pt: 'Fluente', min: 1400, next: 2200 };
  if (xp >= 800) return { ar: 'قَارِئ', pt: 'Leitor', min: 800, next: 1400 };
  if (xp >= 400) return { ar: 'مُسَافِر', pt: 'Viajante', min: 400, next: 800 };
  if (xp >= 150) return { ar: 'تِلْمِيذ', pt: 'Aprendiz', min: 150, next: 400 };
  return { ar: 'مُبْتَدِئ', pt: 'Iniciante', min: 0, next: 150 };
}

function playChime(ok = true) {
  const st = loadGamify();
  if (!st.soundOn) return;
  const ctx = unlockAudioCtx();
  if (!ctx) return;
  try {
    const notes = ok ? [523.25, 659.25, 783.99] : [220, 174.61];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = ok ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.08;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(ok ? 0.14 : 0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  } catch (e) {}
}

function toggleSound() {
  const st = loadGamify();
  st.soundOn = !st.soundOn;
  saveGamify(st);
  updHud();
  if (st.soundOn) playChime(true);
}

function awardXp(amount) {
  const st = loadGamify();
  const today = getTodayStr();
  st.xp += amount;
  st.dailyXp = (st.dailyDate === today ? st.dailyXp : 0) + amount;
  st.dailyDate = today;
  if (st.lastDate !== today) {
    st.streak = st.lastDate === getYesterdayStr() ? st.streak + 1 : 1;
    st.lastDate = today;
  }
  saveGamify(st);
  updHud(true);
  return st;
}

function updHud(pulse = false) {
  const st = loadGamify();
  const rank = getRank(st.xp);
  const dailyPct = Math.min(100, Math.round((st.dailyXp / DAILY_GOAL) * 100));

  document.querySelectorAll('.js-streak').forEach(el => { el.textContent = String(st.streak); });
  document.querySelectorAll('.js-xp').forEach(el => {
    el.textContent = String(st.xp);
    if (pulse && el.parentElement) {
      el.parentElement.classList.remove('pulse');
      void el.parentElement.offsetWidth;
      el.parentElement.classList.add('pulse');
    }
  });
  const dgTxt = $('dailyGoalTxt'), dgBar = $('dailyGoalBar');
  if (dgTxt) dgTxt.textContent = `${st.dailyXp} / ${DAILY_GOAL} XP`;
  if (dgBar) dgBar.style.transform = `scaleX(${dailyPct / 100})`;
  const rkAr = $('asideRankAr'), rkPt = $('asideRankPt'), rkBar = $('asideRankBar');
  if (rkAr) rkAr.textContent = rank.ar;
  if (rkPt) rkPt.textContent = rank.pt;
  if (rkBar) rkBar.style.transform = `scaleX(${Math.min(1, (st.xp - rank.min) / Math.max(1, rank.next - rank.min))})`;

  const pv = $('asideProverb');
  if (pv && typeof getDailyProverb === 'function') {
    const p = getDailyProverb();
    pv.innerHTML = `<div class="ar ar-md">${p.ar}</div><div class="tr">${p.tr}</div><div class="muted-txt" style="font-size:12px">“${p.literal}”</div>${audioBtn(p.ar, 'Ouvir')}`;
  }

  const sb = $('btnSound');
  if (sb) {
    sb.setAttribute('aria-pressed', String(st.soundOn));
    sb.title = st.soundOn ? 'Som ativado' : 'Som silenciado';
    sb.innerHTML = st.soundOn
      ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span>Som</span>'
      : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg><span>Mudo</span>';
  }
}

// ==================== TRILHA PRINCIPAL (3 SEÇÕES / 18 UNIDADES / 216 LIÇÕES) ====================
const NODE_OFFSETS = [0, 48, 72, 48, 0, -48, -72, -48];
let ACTIVE_SECTION = null;

function setActiveSection(secId) {
  ACTIVE_SECTION = secId;
  renderPath();
}

function renderPath() {
  const pc = $('pathContent');
  if (!pc) return;
  const doneMap = loadDoneLessons();
  const sections = (typeof window.SECTIONS !== 'undefined' && Array.isArray(window.SECTIONS)) ? window.SECTIONS : [{ id: 1, tag: 'Seção 1', title: 'Trilha', sub: '' }];

  let curId = null;
  let curSec = 1;
  for (const u of UNITS) {
    for (const l of u.lessons) {
      if (!doneMap[l.id]) { curId = l.id; curSec = u.section || 1; break; }
    }
    if (curId) break;
  }
  if (!curId) { curId = UNITS[0].lessons[0].id; curSec = UNITS[0].section || 1; }
  const activeSec = ACTIVE_SECTION || curSec;
  const secObj = sections.find(s => s.id === activeSec) || sections[0];
  const visibleUnits = UNITS.filter(u => (u.section || 1) === activeSec);

  const secTabsHtml = `<div class="sec-tabs" role="tablist" aria-label="Seções da trilha">${sections.map(s => {
    const sUnits = UNITS.filter(u => (u.section || 1) === s.id);
    const sTotal = sUnits.reduce((a, u) => a + u.lessons.length, 0);
    const sDone = sUnits.reduce((a, u) => a + u.lessons.filter(l => doneMap[l.id]).length, 0);
    const isOn = s.id === activeSec;
    return `<button type="button" role="tab" aria-selected="${isOn}" class="sec-tab${isOn ? ' on' : ''}" onclick="setActiveSection(${s.id})">
      <span class="sec-tab-top"><b>${s.tag}</b><span class="meta-count">${sDone}/${sTotal}</span></span>
      <span class="sec-tab-sub">${s.title.split(':')[0]}</span>
    </button>`;
  }).join('')}</div>`;

  const unitsHtml = visibleUnits.map(u => {
    const uDone = u.lessons.filter(l => doneMap[l.id]).length;
    const nodes = u.lessons.map((l, i) => {
      const isDone = !!doneMap[l.id];
      const isCur = l.id === curId;
      const ox = NODE_OFFSETS[i % NODE_OFFSETS.length];
      const embHtml = isDone
        ? `<span class="node-star">${iconSvg('check', 'ico node-ico')}</span>`
        : (l.emblemIcon ? iconSvg(l.emblemIcon, 'ico node-ico') : `<span class="ar node-emb">${l.emblem}</span>`);
      return `<div class="path-node-wrap" style="--ox:${ox}px">
        ${isCur ? '<div class="node-float">Começar</div>' : ''}
        <button type="button" class="path-node${isDone ? ' done' : ''}${isCur ? ' current' : ''}" onclick="openUnitLesson(${u.id}, ${i})" aria-label="${escAttr(u.title + ': ' + l.title)}">
          ${embHtml}
        </button>
        <span class="node-lbl" dir="ltr">${l.title.replace(/([\u0600-\u06FF\u064B-\u065F]+)/g, '<bdi class="ar-inline">$1</bdi>')}</span>
      </div>`;
    }).join('');

    return `<article class="unit-card ${u.cls}">
      <header class="unit-hd">
        <div>
          <div class="unit-tag">${u.tag} · ${uDone}/${u.lessons.length} lições</div>
          <h3>${u.title}</h3>
          <p>${u.sub}</p>
        </div>
        <div class="unit-hd-right">
          <span class="unit-ar ar">${u.ar}</span>
          <button type="button" class="ba" onclick="openUnitGuide(${u.id})">Guia</button>
        </div>
      </header>
      <div class="path-track">${nodes}</div>
      <div class="unit-cult"><span class="cult-spark">${iconSvg('spark', 'ico ico-xs')}</span> <span>${u.cultureNote}</span></div>
    </article>`;
  }).join('');

  pc.innerHTML = `
    <div class="path-hero">
      <div class="path-hero-top">
        <div>
          <div class="ar ar-lg hero-ar">أَهْلًا وَسَهْلًا!</div>
          <h2>Sua trilha de árabe</h2>
          <p class="muted-txt">18 unidades em 3 seções progressivas (216 lições) — do zero absoluto até diálogos reais.</p>
        </div>
        <button type="button" class="bp bp-hero" onclick="startQuickSprint()">Sessão rápida (+25 XP)</button>
      </div>
    </div>
    ${secTabsHtml}
    <div class="sec-banner"><b>${secObj.tag} — ${secObj.title}</b><span class="muted-txt">${secObj.sub}</span></div>
    <div class="col" style="gap:20px">${unitsHtml}</div>`;
}

function openUnitGuide(unitId) {
  const u = UNITS.find(x => x.id === unitId);
  if (!u) return;
  const dlg = $('guideDialog');
  if (!dlg) return;
  $('guideTitle').textContent = `${u.tag} — ${u.title}`;
  $('guideAr').textContent = u.ar;
  $('guideBody').innerHTML = u.guideHtml || `<p>${u.sub}</p>`;
  if (typeof dlg.showModal === 'function') dlg.showModal();
  else dlg.setAttribute('open', '');
}

function closeUnitGuide() {
  const dlg = $('guideDialog');
  if (dlg && typeof dlg.close === 'function') dlg.close();
}

function openUnitLesson(unitId, lIdx) {
  const u = UNITS.find(x => x.id === unitId);
  if (!u) return;
  const l = u.lessons[lIdx];
  if (!l) return;
  const steps = typeof buildLessonSteps === 'function'
    ? buildLessonSteps(u, l, lIdx)
    : [...(l.intro ? [{ type: 'intro', ...l.intro, title: l.title }] : []), ...(l.steps || [])];
  launchPlayer({
    title: `${u.tag}: ${l.title}`,
    shortTitle: `${u.tag} · Lição ${lIdx + 1}`,
    lessonId: l.id,
    reward: 20,
    steps
  });
}

function startQuickSprint() {
  const allSteps = [];
  UNITS.forEach(u => u.lessons.forEach(l => {
    (l.steps || []).forEach(s => allSteps.push(s));
  }));
  launchPlayer({ title: 'Sessão Rápida', reward: 25, steps: shuffle(allSteps).slice(0, 6), isSprint: true });
}

// ==================== PLAYER INTERATIVO (TELA FOCADA ESTILO DUOLINGO) ====================
let PLAYER = null;

function launchPlayer({ title, shortTitle = '', steps, reward = 20, lessonId = null, isSprint = false, isMistakeReview = false }) {
  unlockAudioCtx();
  const list = (steps || []).map(s => {
    const copy = { ...s };
    if ((copy.type === 'mc' || copy.type === 'audio_mc') && Array.isArray(copy.opts) && copy.opts.length > 1) {
      const correctTxt = copy.opts[copy.ans];
      const shuf = shuffle(copy.opts);
      copy.opts = shuf;
      copy.ans = shuf.indexOf(correctTxt);
    }
    return copy;
  });
  const totalQ = list.filter(s => s.type !== 'intro' && s.type !== 'teach').length;
  PLAYER = { title, shortTitle: shortTitle || title, steps: list, reward, lessonId, isSprint, isMistakeReview, idx: 0, ok: 0, totalQ, answered: false, lastOk: false, tiles: [], hintShown: false };
  const ov = $('playerOverlay');
  if (ov) { ov.classList.remove('is-hidden'); ov.style.display = 'flex'; }
  document.body.style.overflow = 'hidden';
  renderPlayer();
}

function closePlayer() {
  stopCurAudio();
  PLAYER = null;
  const ov = $('playerOverlay');
  if (ov) { ov.classList.add('is-hidden'); ov.style.display = 'none'; }
  document.body.style.overflow = '';
  if (typeof renderPath === 'function') renderPath();
  if (typeof renderLettersHub === 'function' && ACTIVE_TAB === 'letters') renderLettersHub();
  if (typeof renderPracticeHub === 'function' && ACTIVE_TAB === 'practice') renderPracticeHub();
  if (typeof renderProgressPage === 'function' && ACTIVE_TAB === 'progress') renderProgressPage();
}

function playerShowHint() {
  if (!PLAYER || PLAYER.answered) return;
  PLAYER.hintShown = true;
  renderPlayer();
}

function renderBreakdownRtl(items) {
  if (!items || !items.length) return '';
  return `<div class="bd-wrap">
    <div class="bd-head">${iconSvg('info', 'ico ico-xs')}<span>Leia da direita para a esquerda</span><span class="bd-arrow" aria-hidden="true">←</span></div>
    <div class="bd-row" dir="rtl">${items.map((it, idx) => `
      <div class="bd-card">
        <span class="bd-step">${idx + 1}º</span>
        <span class="ar ar-lg">${it.ar}</span>
        <span class="tr">${it.tr || ''}</span>
        ${it.note ? `<span class="bd-note">${it.note}</span>` : ''}
      </div>`).join('')}</div>
  </div>`;
}

function renderPlayer() {
  const ov = $('playerOverlay');
  if (!ov || !PLAYER) return;

  if (PLAYER.idx >= PLAYER.steps.length) {
    const earned = PLAYER.reward;
    const st = awardXp(earned);
    if (PLAYER.lessonId) markLessonDone(PLAYER.lessonId);
    if (PLAYER.isSprint) { st.sprintsDone++; saveGamify(st); }
    playChime(true);
    ov.innerHTML = `<div class="player-shell">
      <div class="player-card sprint-done">
        <div class="ar ar-xl" style="color:var(--gold)">أَحْسَنْتَ!</div>
        <h2>Lição concluída!</h2>
        <p class="muted-txt">Você praticou no seu ritmo e revisou o que precisava. Recompensa: <b>+${earned} XP</b></p>
        <div class="hero-stats" style="max-width:420px;width:100%">
          <div class="hero-stat"><span class="hs-lbl">XP Total</span><span class="hs-val row" style="gap:6px;justify-content:center">${iconSvg('spark', 'ico ico-sm')}<span>${st.xp}</span></span></div>
          <div class="hero-stat"><span class="hs-lbl">Ofensiva</span><span class="hs-val row" style="gap:6px;justify-content:center">${iconSvg('flame', 'ico ico-sm')}<span>${st.streak}</span></span></div>
        </div>
        <button type="button" class="bp" style="min-width:200px" onclick="closePlayer()">Continuar</button>
      </div>
    </div>`;
    return;
  }

  const step = PLAYER.steps[PLAYER.idx];
  const pct = Math.round((PLAYER.idx / Math.max(1, PLAYER.steps.length)) * 100);
  const stepNum = Math.min(PLAYER.idx + 1, PLAYER.steps.length);
  const hasArAudio = step.ar && /[\u0621-\u064A]/.test(step.ar);
  const retryPill = step._retried ? '<span class="pill pill-retry">Revisão desta lição</span>' : '';
  const hintHtml = (!PLAYER.answered && step.hint)
    ? (PLAYER.hintShown
      ? `<div class="hint-box">${iconSvg('info', 'ico ico-sm')}<span><b>Dica:</b> ${step.hint}</span></div>`
      : `<div class="row" style="justify-content:center"><button type="button" class="hint-toggle" onclick="playerShowHint()">${iconSvg('info', 'ico ico-xs')}<span>Preciso de uma dica</span></button></div>`)
    : '';
  let body = '';

  if (step.type === 'intro' || step.type === 'teach') {
    const label = step.tag || (step.type === 'teach' ? 'Aprenda agora' : 'Novo conceito');
    const mnemonic = step.mnemonic || step.tip || '';
    body = `<div class="player-card">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <span class="pill pill-teach">${label}</span>
        <span class="q-src">${step.title || PLAYER.title}</span>
      </div>
      <div class="word-stage" style="margin-top:4px">
        <div class="stage-hero">
          <div class="ar ar-xl">${step.ar}</div>
          ${step.tr ? `<div class="tr">${step.tr}</div>` : ''}
          ${step.pt ? `<div class="stage-pt">${step.pt}</div>` : ''}
          ${hasArAudio ? `<div style="margin-top:6px">${audioPair(step.ar)}</div>` : ''}
        </div>
      </div>
      ${step.breakdown ? renderBreakdownRtl(step.breakdown) : ''}
      ${mnemonic ? `<div class="concept-box"><b>Como lembrar:</b> ${mnemonic}</div>` : ''}
      ${step.spoken ? `<div class="spoke-box"><span class="spoke-hd">Na conversação</span><span>${step.spoken}</span></div>` : ''}
      <button type="button" class="bp" style="width:100%;padding:12px" onclick="playerNext()">${step.cta || 'Entendi — continuar'}</button>
    </div>`;
  } else if (step.type === 'mc' || step.type === 'audio_mc') {
    const isListen = step.type === 'audio_mc';
    body = `<div class="player-card">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <div class="row" style="gap:6px"><span class="pill">${isListen ? `${iconSvg('headphones', 'ico ico-xs')}<span>Escute e escolha</span>` : 'Escolha a resposta'}</span>${retryPill}</div>
        <span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span>
      </div>
      <h2 class="player-q">${step.prompt}</h2>
      ${step.ar && step.ar !== '؟' ? `<div class="word-stage">
        <div class="stage-hero">
          ${!isListen ? `<div class="ar ar-xl">${step.ar}</div>` : ''}
          ${hasArAudio ? audioPair(step.ar) : ''}
        </div>
      </div>` : ''}
      <div class="choice-grid" id="plOpts">${step.opts.map((o, i) => `
        <button type="button" class="choice-btn" ${PLAYER.answered ? 'disabled' : ''} onclick="playerCheckMC(${i})">
          <span class="${/[\u0600-\u06FF]/.test(o) ? 'ar ar-md' : ''}">${o}</span>
        </button>`).join('')}</div>
      ${hintHtml}
    </div>`;
  } else if (step.type === 'tile') {
    const slot = PLAYER.tiles.length
      ? PLAYER.tiles.map((t, i) => `<button type="button" class="word-tile used" onclick="playerUnpickTile(${i})"><span class="ar ar-md">${t}</span></button>`).join('')
      : '<span class="muted-txt" style="font-size:13px">Toque nas peças abaixo para montar (← da direita para a esquerda)</span>';
    const bank = step.tiles.map((t, i) => {
      const used = PLAYER.tiles.includes(t);
      return `<button type="button" class="word-tile${used ? ' ghost' : ''}" ${used || PLAYER.answered ? 'disabled' : ''} onclick="playerPickTile(${i})"><span class="ar ar-md">${t}</span></button>`;
    }).join('');
    body = `<div class="player-card">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><div class="row" style="gap:6px"><span class="pill">Monte a palavra (RTL)</span>${retryPill}</div><span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span></div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="word-stage">
        ${hasArAudio ? `<div style="text-align:center">${audioPair(step.ar)}</div>` : ''}
        <div class="tile-slot" dir="rtl">${slot}</div>
        <div class="tile-bank" dir="rtl">${bank}</div>
      </div>
      ${hintHtml}
      <div class="row" style="justify-content:center">
        <button type="button" class="bp" ${PLAYER.tiles.length && !PLAYER.answered ? '' : 'disabled'} onclick="playerCheckTiles()">Verificar</button>
        <button type="button" class="bs" ${PLAYER.answered ? 'disabled' : ''} onclick="PLAYER.tiles=[];renderPlayer()">Limpar</button>
      </div>
    </div>`;
  } else if (step.type === 'input') {
    body = `<div class="player-card">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><div class="row" style="gap:6px"><span class="pill">Digite a resposta</span>${retryPill}</div><span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span></div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="word-stage">
        <div class="stage-hero">
          <div class="ar ar-xl">${step.ar}</div>
          ${hasArAudio ? audioPair(step.ar) : ''}
        </div>
      </div>
      ${hintHtml}
      <div class="row">
        <input id="plInput" type="text" placeholder="${step.placeholder || ''}" ${PLAYER.answered ? 'disabled' : ''} onkeydown="if(event.key==='Enter'){event.preventDefault();playerCheckInput();}"/>
        <button type="button" class="bp" ${PLAYER.answered ? 'disabled' : ''} onclick="playerCheckInput()">Verificar</button>
      </div>
    </div>`;
  }

  let fb = '';
  if (PLAYER.answered) {
    fb = `<div class="player-fb ${PLAYER.lastOk ? 'ok' : 'er'}">
      <div class="player-fb-inner">
        <div class="col" style="gap:4px">
          <div class="fb-title">${PLAYER.lastOk ? 'مُمْتَاز! Muito bem!' : 'Quase lá — vamos ver o motivo:'}</div>
          <div class="fb-desc">${step.explain || ''}</div>
          ${!PLAYER.lastOk && !step._retried ? '<div class="fb-requeue">Colocamos este passo no fim da lição para você tentar de novo sem perder progresso.</div>' : ''}
          ${!PLAYER.lastOk && hasArAudio ? `<div style="margin-top:4px">${audioBtn(step.ar, 'Ouvir de novo')}</div>` : ''}
        </div>
        <button type="button" class="bp" onclick="playerNext()">Continuar</button>
      </div>
    </div>`;
  }

  ov.innerHTML = `<div class="player-shell">
    <div class="player-top">
      <button type="button" class="icon-btn" aria-label="Fechar lição" onclick="closePlayer()">${iconSvg('x')}</button>
      <div class="sprint-bar"><div class="sprint-fill" style="width:${pct}%"></div></div>
      <div class="step-counter" aria-label="Progresso da lição">${stepNum} / ${PLAYER.steps.length}</div>
    </div>
    <div class="player-body">${body}</div>
    ${fb}
  </div>`;

  // Auto-tocar áudio ao entrar em teach/intro ou audio_mc
  if (!PLAYER.answered && (step.type === 'audio_mc' || step.type === 'intro' || step.type === 'teach') && hasArAudio) {
    setTimeout(() => { if (PLAYER && !PLAYER.answered) speakAr(step.ar); }, 180);
  }
}

function recordPlayerResult(step, ok) {
  PLAYER.answered = true;
  PLAYER.lastOk = ok;
  if (ok) {
    PLAYER.ok++;
    playChime(true);
    if (PLAYER.isMistakeReview && typeof clearMistake === 'function') clearMistake(step);
    if (step._letter && typeof bumpLetterMastery === 'function') bumpLetterMastery(step._letter, 1);
  } else {
    playChime(false);
    if (!PLAYER.isMistakeReview && !step._retried && typeof recordMistake === 'function') recordMistake(step);
    if (!step._retried) PLAYER.steps.push({ ...step, _retried: true });
  }
}

function playerCheckMC(i) {
  if (!PLAYER || PLAYER.answered) return;
  const step = PLAYER.steps[PLAYER.idx];
  recordPlayerResult(step, i === step.ans);
  renderPlayer();
  const btns = document.querySelectorAll('#plOpts .choice-btn');
  if (btns[step.ans]) btns[step.ans].classList.add('ok');
  if (!PLAYER.lastOk && btns[i]) btns[i].classList.add('er');
}

function playerPickTile(i) {
  if (!PLAYER || PLAYER.answered) return;
  const t = PLAYER.steps[PLAYER.idx].tiles[i];
  if (!PLAYER.tiles.includes(t)) { PLAYER.tiles.push(t); renderPlayer(); }
}
function playerUnpickTile(i) {
  if (!PLAYER || PLAYER.answered) return;
  PLAYER.tiles.splice(i, 1);
  renderPlayer();
}
function playerCheckTiles() {
  if (!PLAYER || PLAYER.answered) return;
  const step = PLAYER.steps[PLAYER.idx];
  const ok = PLAYER.tiles.length === step.answer.length && PLAYER.tiles.every((t, i) => t === step.answer[i]);
  recordPlayerResult(step, ok);
  renderPlayer();
}
function playerCheckInput() {
  if (!PLAYER || PLAYER.answered) return;
  const inp = $('plInput');
  const norm = s => String(s || '').toLowerCase().trim()
    .replace(/[āàáâã]/g, 'a').replace(/[īìíî]/g, 'i').replace(/[ūùúû]/g, 'u')
    .replace(/[ḥṣḍṭẓʿʾ'`\-.\s]/g, '');
  const v = norm(inp ? inp.value : '');
  const step = PLAYER.steps[PLAYER.idx];
  const ok = !!v && step.accept.some(a => norm(a) === v);
  recordPlayerResult(step, ok);
  renderPlayer();
}
function playerNext() {
  if (!PLAYER) return;
  PLAYER.idx++;
  PLAYER.answered = false;
  PLAYER.tiles = [];
  PLAYER.hintShown = false;
  renderPlayer();
}
