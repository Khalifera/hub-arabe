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
  const mgTxt = $('mobGoalTxt'), mgBar = $('mobGoalBar');
  if (mgTxt) mgTxt.textContent = `${st.dailyXp} / ${DAILY_GOAL} XP`;
  if (mgBar) mgBar.style.transform = `scaleX(${dailyPct / 100})`;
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
  if (typeof renderDailyQuestsAside === 'function') renderDailyQuestsAside();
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
  let curUnitId = UNITS[0].id;
  let curLIdx = 0;
  for (const u of UNITS) {
    for (let li = 0; li < u.lessons.length; li++) {
      const l = u.lessons[li];
      if (!doneMap[l.id]) { curId = l.id; curSec = u.section || 1; curUnitId = u.id; curLIdx = li; break; }
    }
    if (curId) break;
  }
  if (!curId) { curId = UNITS[0].lessons[0].id; curSec = UNITS[0].section || 1; curUnitId = UNITS[0].id; curLIdx = 0; }
  const activeSec = ACTIVE_SECTION || curSec;
  const secObj = sections.find(s => s.id === activeSec) || sections[0];
  const visibleUnits = UNITS.filter(u => (u.section || 1) === activeSec);

  const secTabsHtml = `<div class="sec-tabs" role="tablist" aria-label="Seções da trilha">${sections.map(s => {
    const sUnits = UNITS.filter(u => (u.section || 1) === s.id);
    const sTotal = sUnits.reduce((a, u) => a + u.lessons.length, 0);
    const sDone = sUnits.reduce((a, u) => a + u.lessons.filter(l => doneMap[l.id]).length, 0);
    const isOn = s.id === activeSec;
    return `<button type="button" role="tab" aria-selected="${isOn}" data-sec="${s.id}" class="sec-tab${isOn ? ' on' : ''}" onclick="setActiveSection(${s.id})">
      <span class="sec-tab-top"><b>${s.tag}</b><span class="meta-count">${sDone}/${sTotal}</span></span>
      <span class="sec-tab-sub">${s.title.split(':')[0]}</span>
    </button>`;
  }).join('')}</div>`;

  const unitsHtml = visibleUnits.map(u => {
    const uDone = u.lessons.filter(l => doneMap[l.id]).length;
    const isFutureUnit = u.id > curUnitId && uDone === 0;
    const nodes = u.lessons.map((l, i) => {
      const isDone = !!doneMap[l.id];
      const isCur = l.id === curId;
      const ox = NODE_OFFSETS[i % NODE_OFFSETS.length];
      const embHtml = isDone
        ? `<span class="node-star">${iconSvg('check', 'ico node-ico')}</span>`
        : (l.emblemIcon ? iconSvg(l.emblemIcon, 'ico node-ico') : `<span class="ar node-emb">${l.emblem}</span>`);
      const btnHtml = `<button type="button" class="path-node${isDone ? ' done' : ''}${isCur ? ' current' : ''}" onclick="openUnitLesson(${u.id}, ${i})" aria-label="${escAttr(u.title + ': ' + l.title)}">
          ${embHtml}
        </button>`;
      const nodeHtml = isCur
        ? `<div class="node-cur-ring"><svg class="node-rub-star" viewBox="0 0 104 104" fill="none" aria-hidden="true"><rect x="17" y="17" width="70" height="70" rx="5" stroke="currentColor" stroke-width="1.4" stroke-opacity="0.72"/><rect x="17" y="17" width="70" height="70" rx="5" transform="rotate(45 52 52)" stroke="currentColor" stroke-width="1.4" stroke-opacity="0.54"/></svg>${btnHtml}</div>`
        : btnHtml;
      const nodeWrapHtml = `<div class="path-node-wrap${isCur ? ' is-cur' : ''}" style="--ox:${ox}px">
        ${isCur ? '<div class="node-float">Começar</div>' : ''}
        ${nodeHtml}
        <span class="node-lbl" dir="ltr">${l.title.replace(/([\u0600-\u06FF\u064B-\u065F]+)/g, '<bdi class="ar-inline">$1</bdi>')}</span>
      </div>`;
      const nextOx = NODE_OFFSETS[(i + 1) % NODE_OFFSETS.length];
      const segHtml = i < u.lessons.length - 1
        ? `<svg class="path-seg${isDone ? ' done' : ''}" viewBox="-90 0 180 30" aria-hidden="true"><path d="M ${ox} 0 C ${ox} 15, ${nextOx} 15, ${nextOx} 30"/></svg>`
        : '';
      return nodeWrapHtml + segHtml;
    }).join('');

    return `<article class="unit-card ${u.cls}${isFutureUnit ? ' is-future' : ''}">
      <div class="zellij-strip" aria-hidden="true"></div>
      <header class="unit-hd">
        <div>
          <div class="unit-tag">${u.tag} · ${uDone}/${u.lessons.length} lições${isFutureUnit ? ' · Próxima etapa' : ''}</div>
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
      <div class="path-hero-arch-row">
        <div class="hero-arch" aria-hidden="true">
          <svg viewBox="0 0 84 96" fill="none">
            <path d="M12 94 V47 C12 24 27 12 42 5 C57 12 72 24 72 47 V94" stroke="var(--gold)" stroke-width="1.7" fill="var(--ac-bg)"/>
            <path d="M18 94 V48 C18 28 30 18 42 12 C54 18 66 28 66 48 V94" stroke="var(--gold)" stroke-width="0.9" stroke-opacity="0.52"/>
            <line x1="5" y1="94" x2="79" y2="94" stroke="var(--gold)" stroke-width="1.3"/>
            <circle cx="42" cy="19" r="2" fill="var(--gold)" fill-opacity="0.72"/>
          </svg>
          <span class="hero-arch-glyph ar">ب</span>
        </div>
        <div class="hero-copy">
          <div class="ar ar-lg hero-ar">أَهْلًا وَسَهْلًا!</div>
          <h2>Sua trilha de árabe</h2>
          <p class="muted-txt">18 unidades em 3 seções progressivas (216 lições) — do traço inicial da escrita até diálogos reais.</p>
          <button type="button" class="bp bp-hero" onclick="openUnitLesson(${curUnitId}, ${curLIdx})">Continuar trilha</button>
        </div>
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
  const srsSteps = [];
  if (typeof getDueSrsItems === 'function') {
    for (const item of getDueSrsItems(4)) {
      if (item.meta && item.meta.type && item.meta.prompt) srsSteps.push({ ...item.meta });
    }
  }
  const doneMap = loadDoneLessons();
  let maxUnitId = 1;
  for (const u of UNITS) {
    if (u.lessons.some(l => doneMap[l.id])) maxUnitId = Math.max(maxUnitId, u.id);
    if (u.lessons.every(l => doneMap[l.id])) maxUnitId = Math.max(maxUnitId, u.id + 1);
  }
  const allSteps = [];
  UNITS.filter(u => u.id <= maxUnitId).forEach(u => u.lessons.forEach(l => {
    (l.steps || []).forEach(s => { if (s.type !== 'teach' && s.type !== 'intro') allSteps.push(s); });
  }));
  const pool = [...srsSteps, ...shuffle(allSteps)].slice(0, 8);
  launchPlayer({ title: srsSteps.length ? 'Sessão Rápida (Revisão SRS)' : 'Sessão Rápida', shortTitle: 'Sessão Rápida', reward: 25, steps: pool, isSprint: true, isDrill: true });
}

// ==================== PLAYER INTERATIVO v6.0 ====================
let PLAYER = null;
let SILENT_UNTIL = 0;

function isSilentMode() {
  return Date.now() < SILENT_UNTIL;
}

function pauseAudio15Min() {
  SILENT_UNTIL = Date.now() + 15 * 60 * 1000;
  stopCurAudio();
  if (PLAYER) {
    const step = PLAYER.steps[PLAYER.idx];
    // Se as opções forem puramente árabes (sem PT), pula sem penalidade; senão converte em leitura visual
    if (step && step.type === 'audio_mc') {
      const optsAllAr = (step.opts || []).every(o => /[\u0621-\u064A]/.test(o) && !/[a-zA-ZÀ-ú]/.test(o));
      if (optsAllAr) { playerNext(); return; }
    }
    renderPlayer();
  }
}

function resumeAudioNow() {
  SILENT_UNTIL = 0;
  if (PLAYER) renderPlayer();
}

function togglePlayerReview() {
  if (!PLAYER) return;
  PLAYER.showReview = !PLAYER.showReview;
  renderPlayer();
}

function launchPlayer({ title, shortTitle = '', steps, reward = 20, lessonId = null, isSprint = false, isMistakeReview = false, isDrill = false }) {
  unlockAudioCtx();
  const list = (steps || []).map(s => {
    const copy = { ...s };
    if ((copy.type === 'mc' || copy.type === 'audio_mc' || copy.type === 'spot_letter' || copy.type === 'blank') && Array.isArray(copy.opts) && copy.opts.length > 1) {
      const correctTxt = copy.opts[copy.ans];
      const shuf = shuffle(copy.opts);
      copy.opts = shuf;
      copy.ans = shuf.indexOf(correctTxt);
    }
    if (copy.type === 'pairs' && Array.isArray(copy.pairs)) {
      const arBase = copy.pairs.map((p, idx) => ({ ...p, idx }));
      const ptBase = copy.pairs.map((p, idx) => ({ ...p, idx }));
      copy._arOrder = shuffle(arBase);
      let ptOrd = shuffle(ptBase);
      if (copy.pairs.length >= 2) {
        for (let tries = 0; tries < 12; tries++) {
          if (ptOrd.every((p, r) => p.idx !== copy._arOrder[r].idx)) break;
          ptOrd = shuffle(ptBase);
        }
        if (ptOrd.some((p, r) => p.idx === copy._arOrder[r].idx)) {
          ptOrd = copy._arOrder.slice(1).concat(copy._arOrder[0]);
        }
      }
      copy._ptOrder = ptOrd;
    }
    if ((copy.type === 'tile' || copy.type === 'word_bank') && Array.isArray(copy.tiles) && copy.tiles.length > 1) {
      let shuf = shuffle(copy.tiles);
      if (Array.isArray(copy.answer) && copy.answer.length > 1) {
        for (let tries = 0; tries < 8; tries++) {
          const matchesPrefix = copy.answer.every((a, idx) => shuf[idx] === a);
          if (!matchesPrefix) break;
          shuf = shuffle(copy.tiles);
        }
      }
      copy.tiles = shuf;
    }
    return copy;
  });
  const totalQ = list.filter(s => s.type !== 'intro' && s.type !== 'teach').length;
  PLAYER = {
    title, shortTitle: shortTitle || title, steps: list, reward, lessonId, isSprint, isMistakeReview, isDrill,
    idx: 0, ok: 0, totalQ, firstTryOk: 0, firstTryTotal: 0, combo: 0, maxCombo: 0,
    answered: false, lastOk: false, chosenOpt: null, tiles: [], hintShown: false,
    pairSelAr: null, pairSelPt: null, pairMatched: [], pairMiss: false,
    history: [], showReview: false, _finished: false, _renderIdx: -1, _fbShown: false
  };
  const ov = $('playerOverlay');
  if (ov) { ov.classList.remove('is-hidden'); ov.style.display = 'flex'; }
  document.body.style.overflow = 'hidden';
  renderPlayer();
}

function handlePlayerKeydown(e) {
  if (!PLAYER || e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = (e.target && e.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  const step = PLAYER.steps[PLAYER.idx];
  if (!step) {
    if (e.key === 'Enter') { e.preventDefault(); closePlayer(); }
    return;
  }
  const k = e.key.toLowerCase();
  if (k === 'enter') {
    if (PLAYER.answered || step.type === 'intro' || step.type === 'teach') {
      e.preventDefault();
      playerNext();
    }
    return;
  }
  if ((k === 'r' || k === 's') && step.ar && /[\u0621-\u064A]/.test(step.ar)) {
    e.preventDefault();
    speakAr(step.ar, null, k === 's');
    return;
  }
  if (!PLAYER.answered && ['1', '2', '3', '4'].includes(k)) {
    if (step.type === 'mc' || step.type === 'audio_mc' || step.type === 'spot_letter' || step.type === 'blank') {
      const idx = Number(k) - 1;
      if (step.opts && idx < step.opts.length) {
        e.preventDefault();
        playerCheckMC(idx);
      }
    }
  }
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
  if (typeof renderDailyQuestsAside === 'function') renderDailyQuestsAside();
}

function playerShowHint() {
  if (!PLAYER || PLAYER.answered) return;
  PLAYER.hintShown = true;
  renderPlayer();
}

function renderTeachFormsStrip(step) {
  if (typeof LETTER_MAP === 'undefined') return '';
  let chars = [];
  if (step.formsFor) {
    chars = [...String(step.formsFor)].filter(c => LETTER_MAP.has(c));
  } else if (step.ar) {
    const clean = typeof stripHarakat === 'function'
      ? stripHarakat(step.ar).replace(/[·\s/]/g, '')
      : String(step.ar).replace(/[\u064B-\u065F\u0670\u0640\u200D·\s/]/g, '');
    if (clean.length >= 1 && clean.length <= 2) {
      chars = [...clean].filter(c => LETTER_MAP.has(c));
    }
  }
  const uniq = [...new Set(chars)].slice(0, 2);
  if (!uniq.length) return '';
  return uniq.map(ch => {
    const l = LETTER_MAP.get(ch);
    if (!l) return '';
    return `<div class="teach-forms">
      <div class="teach-forms-hd">
        <span>4 formas de ${l.name}</span>
        <span class="badge-stub">${l.nonConn ? 'Não liga à esquerda' : 'Liga dos dois lados'}</span>
      </div>
      <div class="teach-forms-grid" dir="rtl">
        <div><span class="ar ar-lg">${l.ar}</span><span class="fl">Isolada</span></div>
        <div><span class="ar ar-lg">${l.init}</span><span class="fl">Inicial</span></div>
        <div><span class="ar ar-lg">${l.med}</span><span class="fl">Medial</span></div>
        <div><span class="ar ar-lg">${l.fin}</span><span class="fl">Final</span></div>
      </div>
    </div>`;
  }).join('');
}

function buildContrastiveFeedback(step, chosenOpt) {
  if (!chosenOpt || !Array.isArray(step.opts)) return '';
  const correctOpt = step.opts[step.ans];
  if (!correctOpt || chosenOpt === correctOpt) return '';
  const cleanStr = s => (typeof stripHarakat === 'function'
    ? stripHarakat(s)
    : String(s || '').replace(/[\u064B-\u065F\u0670\u0640\u200D]/g, '')).trim();
  const cClean = cleanStr(chosenOpt);
  const aClean = cleanStr(correctOpt);
  if (typeof LETTER_MAP !== 'undefined' && LETTER_MAP.has(cClean) && LETTER_MAP.has(aClean)) {
    const cL = LETTER_MAP.get(cClean);
    const aL = LETTER_MAP.get(aClean);
    return `Você marcou <bdi class="ar-inline">${cL.ar}</bdi> (${cL.name} — som “${cL.soundTr || cL.sound}”). A correta é <bdi class="ar-inline">${aL.ar}</bdi> (${aL.name} — som “${aL.soundTr || aL.sound}”).`;
  }
  if (typeof AR_VOCAB !== 'undefined') {
    const cWord = AR_VOCAB.find(v => cleanStr(v.ar) === cClean);
    if (cWord) return `Você marcou <bdi class="ar-inline">${cWord.ar}</bdi> (${cWord.tr} = “${cWord.pt}”).`;
    const cPt = String(chosenOpt).trim().toLowerCase();
    const ptWord = AR_VOCAB.find(v => String(v.pt || '').trim().toLowerCase() === cPt);
    if (ptWord) return `“${ptWord.pt}” corresponde a <bdi class="ar-inline">${ptWord.ar}</bdi> (${ptWord.tr}).`;
  }
  return '';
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
    if (!PLAYER._finished) {
      PLAYER._finished = true;
      const earned = PLAYER.reward;
      const st = awardXp(earned);
      if (PLAYER.lessonId) markLessonDone(PLAYER.lessonId);
      if (PLAYER.isSprint) { st.sprintsDone++; saveGamify(st); }
      if (typeof bumpQuestProgress === 'function') {
        bumpQuestProgress({
          lessons: PLAYER.lessonId ? 1 : 0,
          combo: PLAYER.maxCombo,
          drills: PLAYER.isDrill ? 1 : 0
        });
      }
      playChime(true);
    }
    const stNow = loadGamify();
    const acc = PLAYER.firstTryTotal ? Math.round((PLAYER.firstTryOk / PLAYER.firstTryTotal) * 100) : 100;
    const reviewHtml = PLAYER.showReview && PLAYER.history.length
      ? `<div class="review-list">${PLAYER.history.map(h => `
          <div class="review-item ${h.ok ? 'ok' : 'er'}">
            <div class="card-hd"><b>${h.prompt}</b><span class="meta-count">${h.ok ? 'Acerto' : 'Revisado'}</span></div>
            ${h.ar && h.ar !== '؟' ? `<span class="ar ar-md">${h.ar}</span>` : ''}
            ${h.explain ? `<span class="muted-txt" style="font-size:12px">${h.explain}</span>` : ''}
          </div>`).join('')}</div>`
      : '';
    ov.innerHTML = `<div class="player-shell">
      <div class="player-card sprint-done">
        <div class="ar ar-xl" style="color:var(--gold)">أَحْسَنْتَ!</div>
        <h2>Lição concluída!</h2>
        <p class="muted-txt">Recompensa: <b>+${PLAYER.reward} XP</b> · Atalho: <b>Enter</b> para continuar.</p>
        <div class="hero-stats" style="max-width:480px;width:100%">
          <div class="hero-stat"><span class="hs-lbl">Precisão</span><span class="hs-val">${acc}%</span></div>
          <div class="hero-stat"><span class="hs-lbl">Melhor Combo</span><span class="hs-val">${PLAYER.maxCombo}</span></div>
          <div class="hero-stat"><span class="hs-lbl">XP Total</span><span class="hs-val row" style="gap:5px;justify-content:center">${iconSvg('spark', 'ico ico-sm')}<span>${stNow.xp}</span></span></div>
        </div>
        ${PLAYER.history.length ? `<button type="button" class="bs" onclick="togglePlayerReview()">${PLAYER.showReview ? 'Ocultar revisão' : 'Rever respostas'}</button>` : ''}
        ${reviewHtml}
        <button type="button" class="bp" style="min-width:200px" onclick="closePlayer()">Continuar</button>
      </div>
    </div>`;
    return;
  }

  const step = PLAYER.steps[PLAYER.idx];
  const pct = Math.round((PLAYER.idx / Math.max(1, PLAYER.steps.length)) * 100);
  const stepNum = Math.min(PLAYER.idx + 1, PLAYER.steps.length);
  const hasArAudio = step.ar && /[\u0621-\u064A]/.test(step.ar);
  const silent = isSilentMode();
  const comboHtml = PLAYER.combo >= 2
    ? `<span class="combo-pill${PLAYER.combo >= 5 ? ' gold' : ''}">${PLAYER.combo} seguidas</span>`
    : '';
  const silentBanner = silent
    ? `<div class="silent-banner"><span>Modo sem áudio ativo (15 min)</span><button type="button" class="silent-btn" onclick="resumeAudioNow()">Reativar</button></div>`
    : '';
  const retryPill = step._retried ? '<span class="pill pill-retry">Revisão desta lição</span>' : '';
  const hintHtml = (!PLAYER.answered && step.hint)
    ? (PLAYER.hintShown
      ? `<div class="hint-box">${iconSvg('info', 'ico ico-sm')}<span><b>Dica:</b> ${step.hint}</span></div>`
      : `<div class="row" style="justify-content:center"><button type="button" class="hint-toggle" onclick="playerShowHint()">${iconSvg('info', 'ico ico-xs')}<span>Preciso de uma dica</span></button></div>`)
    : '';
  let body = '';
  const isNewStep = PLAYER._renderIdx !== PLAYER.idx;
  PLAYER._renderIdx = PLAYER.idx;
  const cardCls = isNewStep ? 'player-card step-enter' : 'player-card';

  if (step.type === 'intro' || step.type === 'teach') {
    const label = step.tag || (step.type === 'teach' ? 'Aprenda agora' : 'Novo conceito');
    const mnemonic = step.mnemonic || step.tip || '';
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <span class="pill pill-teach">${label}</span>
        <span class="q-src">${step.title || PLAYER.title}</span>
      </div>
      <div class="word-stage" style="margin-top:4px">
        <div class="stage-hero">
          <div class="ar ar-xl">${step.ar}</div>
          ${step.tr ? `<div class="tr">${step.tr}</div>` : ''}
          ${step.pt ? `<div class="stage-pt">${step.pt}</div>` : ''}
          ${hasArAudio && !silent ? `<div style="margin-top:6px">${audioPair(step.ar)}</div>` : ''}
        </div>
      </div>
      ${renderTeachFormsStrip(step)}
      ${step.breakdown ? renderBreakdownRtl(step.breakdown) : ''}
      ${mnemonic ? `<div class="concept-box"><b>Como lembrar:</b> ${mnemonic}</div>` : ''}
      ${step.spoken ? `<div class="spoke-box"><span class="spoke-hd">Na conversação</span><span>${step.spoken}</span></div>` : ''}
      <button type="button" class="bp" style="width:100%;padding:12px" onclick="playerNext()">${step.cta || 'Entendi — continuar'}</button>
    </div>`;
  } else if (step.type === 'mc' || step.type === 'audio_mc') {
    const isListen = step.type === 'audio_mc';
    const showVisualFallback = isListen && silent;
    const hideQAudio = !isListen && (!!step.hideAudio || /qual som|como se lê|como se pronuncia|qual é o nome/i.test(step.prompt || ''));
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <div class="row" style="gap:6px"><span class="pill">${isListen && !silent ? `${iconSvg('headphones', 'ico ico-xs')}<span>Escute e escolha</span>` : 'Escolha a resposta'}</span>${step.tag ? `<span class="pill pill-teach">${step.tag}</span>` : ''}${retryPill}</div>
        <span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span>
      </div>
      ${silentBanner}
      <h2 class="player-q">${showVisualFallback ? 'Modo sem áudio — identifique a escrita abaixo:' : step.prompt}</h2>
      ${step.ar && step.ar !== '؟' ? `<div class="word-stage">
        <div class="stage-hero">
          ${(!isListen || showVisualFallback) ? `<div class="ar ar-xl">${step.ar}</div>` : ''}
          ${hasArAudio && !silent && !hideQAudio ? audioPair(step.ar, isListen) : ''}
        </div>
      </div>` : ''}
      <div class="choice-grid" id="plOpts">${step.opts.map((o, i) => `
        <button type="button" class="choice-btn keyed" ${PLAYER.answered ? 'disabled' : ''} onclick="playerCheckMC(${i})">
          <span class="keycap" aria-hidden="true">${i + 1}</span>
          <span class="opt-txt ${/[\u0600-\u06FF]/.test(o) ? 'ar ar-md' : ''}">${o}</span>
        </button>`).join('')}</div>
      <div class="row" style="justify-content:center;gap:12px;flex-wrap:wrap">
        ${hintHtml}
        ${isListen && !silent && !PLAYER.answered ? `<button type="button" class="silent-btn" onclick="pauseAudio15Min()">Não posso ouvir agora</button>` : ''}
      </div>
    </div>`;
  } else if (step.type === 'spot_letter') {
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <div class="row" style="gap:6px"><span class="pill pill-teach">Caça à letra</span>${retryPill}</div>
        <span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span>
      </div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="word-stage">
        <div class="stage-hero">
          <div class="ar spot-word" dir="rtl">${step.spotBefore || ''}<mark class="spot-hl">${step.spotMark || ''}</mark>${step.spotAfter || ''}</div>
          ${hasArAudio && !silent ? audioPair(step.ar) : ''}
        </div>
      </div>
      <div class="choice-grid" id="plOpts">${step.opts.map((o, i) => `
        <button type="button" class="choice-btn keyed" ${PLAYER.answered ? 'disabled' : ''} onclick="playerCheckMC(${i})">
          <span class="keycap" aria-hidden="true">${i + 1}</span>
          <span class="opt-txt ar ar-md">${o}</span>
        </button>`).join('')}</div>
      ${hintHtml}
    </div>`;
  } else if (step.type === 'blank') {
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <div class="row" style="gap:6px"><span class="pill pill-teach">Complete a lacuna</span>${retryPill}</div>
        <span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span>
      </div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="word-stage">
        <div class="blank-sentence ar" dir="rtl">
          ${step.pre ? `<span>${step.pre}</span>` : ''}
          <span class="blank-slot" aria-label="lacuna">؟</span>
          ${step.post ? `<span>${step.post}</span>` : ''}
        </div>
        ${step.pt ? `<div class="blank-pt">${step.pt}</div>` : ''}
      </div>
      <div class="choice-grid" id="plOpts">${step.opts.map((o, i) => `
        <button type="button" class="choice-btn keyed" ${PLAYER.answered ? 'disabled' : ''} onclick="playerCheckMC(${i})">
          <span class="keycap" aria-hidden="true">${i + 1}</span>
          <span class="opt-txt ${/[\u0600-\u06FF]/.test(o) ? 'ar ar-md' : ''}">${o}</span>
        </button>`).join('')}</div>
      ${hintHtml}
    </div>`;
  } else if (step.type === 'pairs') {
    const arList = step._arOrder || step.pairs.map((p, idx) => ({ ...p, idx }));
    const ptList = step._ptOrder || step.pairs.map((p, idx) => ({ ...p, idx }));
    const matchedSet = new Set(PLAYER.pairMatched);
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px">
        <div class="row" style="gap:6px"><span class="pill pill-teach">Combine os pares</span>${retryPill}</div>
        <span class="q-src">${PLAYER.pairMatched.length}/${step.pairs.length} pares</span>
      </div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="pair-grid">
        <div class="col" style="gap:8px">${ptList.map(p => {
          const isM = matchedSet.has(p.idx);
          const isS = PLAYER.pairSelPt === p.idx;
          return `<button type="button" class="choice-btn pair-btn${isM ? ' ok' : ''}${isS ? ' sel' : ''}${isS && PLAYER.pairMiss ? ' miss' : ''}" ${isM || PLAYER.answered ? 'disabled' : ''} onclick="playerPickPair('pt',${p.idx})"><b>${p.label}</b></button>`;
        }).join('')}</div>
        <div class="col" style="gap:8px">${arList.map(p => {
          const isM = matchedSet.has(p.idx);
          const isS = PLAYER.pairSelAr === p.idx;
          return `<button type="button" class="choice-btn pair-btn${isM ? ' ok' : ''}${isS ? ' sel' : ''}${isS && PLAYER.pairMiss ? ' miss' : ''}" ${isM || PLAYER.answered ? 'disabled' : ''} onclick="playerPickPair('ar',${p.idx})"><span class="ar ar-md">${p.ar}</span></button>`;
        }).join('')}</div>
      </div>
    </div>`;
  } else if (step.type === 'tile' || step.type === 'word_bank') {
    const isWB = step.type === 'word_bank';
    const dir = step.dir || (isWB ? 'ltr' : 'rtl');
    const isWbRtl = isWB && dir === 'rtl';
    const slot = PLAYER.tiles.length
      ? PLAYER.tiles.map((t, i) => `<button type="button" class="word-tile used" onclick="playerUnpickTile(${i})"><span class="${/[\u0600-\u06FF]/.test(t) ? 'ar ar-md' : ''}">${t}</span></button>`).join('')
      : `<span class="muted-txt" style="font-size:13px">${isWbRtl ? 'Toque nas palavras árabes abaixo (← da direita para a esquerda)' : (dir === 'rtl' ? 'Toque nas peças abaixo (← da direita para a esquerda)' : 'Toque nas palavras abaixo para montar a tradução')}</span>`;
    const bank = step.tiles.map((t, i) => {
      const used = PLAYER.tiles.includes(t);
      return `<button type="button" class="word-tile${used ? ' ghost' : ''}" ${used || PLAYER.answered ? 'disabled' : ''} onclick="playerPickTile(${i})"><span class="${/[\u0600-\u06FF]/.test(t) ? 'ar ar-md' : ''}">${t}</span></button>`;
    }).join('');
    const pillLbl = isWbRtl ? 'Monte em árabe (← RTL)' : (isWB ? 'Banco de palavras' : 'Monte a palavra (RTL)');
    const wbHero = isWbRtl
      ? `<div class="stage-hero"><div class="wb-pt-src">${step.ptSrc || ''}</div></div>`
      : (isWB && step.ar ? `<div class="stage-hero"><div class="ar ar-xl">${step.ar}</div>${hasArAudio && !silent ? audioPair(step.ar) : ''}</div>` : (hasArAudio && !silent ? `<div style="text-align:center">${audioPair(step.ar)}</div>` : ''));
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><div class="row" style="gap:6px"><span class="pill">${pillLbl}</span>${retryPill}</div><span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span></div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="word-stage">
        ${wbHero}
        <div class="tile-slot" dir="${dir}">${slot}</div>
        <div class="tile-bank" dir="${dir}">${bank}</div>
      </div>
      ${hintHtml}
      <div class="row" style="justify-content:center">
        <button type="button" class="bp" ${PLAYER.tiles.length && !PLAYER.answered ? '' : 'disabled'} onclick="playerCheckTiles()">Verificar</button>
        <button type="button" class="bs" ${PLAYER.answered ? 'disabled' : ''} onclick="PLAYER.tiles=[];renderPlayer()">Limpar</button>
      </div>
    </div>`;
  } else if (step.type === 'input') {
    body = `<div class="${cardCls}">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><div class="row" style="gap:6px"><span class="pill">Digite a resposta</span>${retryPill}</div><span class="q-src">${PLAYER.shortTitle || PLAYER.title}</span></div>
      <h2 class="player-q">${step.prompt}</h2>
      <div class="word-stage">
        <div class="stage-hero">
          <div class="ar ar-xl">${step.ar}</div>
          ${hasArAudio && !silent && !step.hideAudio ? audioPair(step.ar) : ''}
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
    const justAns = !PLAYER._fbShown;
    PLAYER._fbShown = true;
    const contrastHtml = !PLAYER.lastOk ? buildContrastiveFeedback(step, PLAYER.chosenOpt) : '';
    const isWbRtlDone = step.type === 'word_bank' && step.dir === 'rtl';
    fb = `<div class="player-fb ${PLAYER.lastOk ? 'ok' : 'er'}${justAns ? ' fb-enter' : ''}">
      <div class="player-fb-inner">
        <div class="col" style="gap:4px">
          <div class="fb-title" dir="ltr">${PLAYER.lastOk ? (PLAYER.combo >= 5 ? `<bdi class="ar-inline">مُمْتَاز!</bdi> ${PLAYER.combo} seguidas!` : '<bdi class="ar-inline">مُمْتَاز!</bdi> Muito bem!') : 'Quase lá — vamos ver o motivo:'}</div>
          ${contrastHtml ? `<div class="fb-contrast">${contrastHtml}</div>` : ''}
          <div class="fb-desc">${step.explain || ''}</div>
          ${!PLAYER.lastOk && !step._retried ? '<div class="fb-requeue">Colocamos este passo no fim da lição para você tentar de novo sem perder progresso.</div>' : ''}
          ${isWbRtlDone && hasArAudio && !silent ? `<div style="margin-top:4px">${audioBtn(step.ar, 'Ouvir frase')}</div>` : (!PLAYER.lastOk && hasArAudio && !silent ? `<div style="margin-top:4px">${audioBtn(step.ar, 'Ouvir de novo')}</div>` : '')}
        </div>
        <button type="button" class="bp" onclick="playerNext()">Continuar</button>
      </div>
    </div>`;
  }

  ov.innerHTML = `<div class="player-shell">
    <div class="player-top">
      <button type="button" class="icon-btn" aria-label="Fechar lição" onclick="closePlayer()">${iconSvg('x')}</button>
      <div class="sprint-bar"><div class="sprint-fill" style="width:${pct}%"></div></div>
      ${comboHtml}
      <div class="step-counter" aria-label="Progresso da lição">${stepNum} / ${PLAYER.steps.length}</div>
    </div>
    <div class="player-body">${body}</div>
    ${fb}
  </div>`;

  // Auto-tocar áudio ao entrar em teach/intro ou audio_mc (se não estiver em modo silencioso)
  if (!PLAYER.answered && !silent && (step.type === 'audio_mc' || step.type === 'intro' || step.type === 'teach') && hasArAudio) {
    setTimeout(() => { if (PLAYER && !PLAYER.answered && !isSilentMode()) speakAr(step.ar); }, 180);
  }
}

function recordPlayerResult(step, ok) {
  PLAYER.answered = true;
  PLAYER.lastOk = ok;
  if (!step._retried) {
    PLAYER.firstTryTotal++;
    if (ok) PLAYER.firstTryOk++;
    PLAYER.history.push({ prompt: step.prompt, ar: step.ar || '', ok, explain: step.explain || '' });
  }
  if (typeof recordSrs === 'function' && step.ar && step.ar !== '؟') {
    const meta = (step.type === 'mc' || step.type === 'audio_mc' || step.type === 'spot_letter' || step.type === 'blank') ? step : null;
    recordSrs(`${step.type}|${step.ar}`, ok, meta);
  }
  if (ok) {
    PLAYER.ok++;
    PLAYER.combo++;
    if (PLAYER.combo > PLAYER.maxCombo) PLAYER.maxCombo = PLAYER.combo;
    playChime(true);
    if (PLAYER.isMistakeReview && typeof clearMistake === 'function') clearMistake(step);
    if (step._letter && typeof bumpLetterMastery === 'function') bumpLetterMastery(step._letter, 1);
  } else {
    PLAYER.combo = 0;
    playChime(false);
    if (!PLAYER.isMistakeReview && !step._retried && typeof recordMistake === 'function') recordMistake(step);
    if (!step._retried) PLAYER.steps.push({ ...step, _retried: true });
  }
}

function playerPickPair(side, idx) {
  if (!PLAYER || PLAYER.answered) return;
  const step = PLAYER.steps[PLAYER.idx];
  if (!step || step.type !== 'pairs') return;
  PLAYER.pairMiss = false;
  if (side === 'ar') {
    PLAYER.pairSelAr = idx;
    const item = step.pairs[idx];
    if (item && !isSilentMode()) speakAr(item.audioAr || item.ar);
  } else {
    PLAYER.pairSelPt = idx;
  }
  if (PLAYER.pairSelAr !== null && PLAYER.pairSelPt !== null) {
    if (PLAYER.pairSelAr === PLAYER.pairSelPt) {
      if (!PLAYER.pairMatched.includes(idx)) PLAYER.pairMatched.push(idx);
      playChime(true);
      PLAYER.pairSelAr = null;
      PLAYER.pairSelPt = null;
      if (PLAYER.pairMatched.length >= step.pairs.length) {
        recordPlayerResult(step, true);
      }
    } else {
      PLAYER.pairMiss = true;
      PLAYER.combo = 0;
      playChime(false);
      PLAYER.pairSelAr = null;
      PLAYER.pairSelPt = null;
    }
  }
  renderPlayer();
}

function playerCheckMC(i) {
  if (!PLAYER || PLAYER.answered) return;
  const step = PLAYER.steps[PLAYER.idx];
  PLAYER.chosenOpt = (step.opts && step.opts[i] !== undefined) ? step.opts[i] : null;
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
  PLAYER._fbShown = false;
  PLAYER.chosenOpt = null;
  PLAYER.tiles = [];
  PLAYER.hintShown = false;
  PLAYER.pairSelAr = null;
  PLAYER.pairSelPt = null;
  PLAYER.pairMatched = [];
  PLAYER.pairMiss = false;
  renderPlayer();
}
