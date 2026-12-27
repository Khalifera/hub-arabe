// Repetição Espaçada (SRS estilo Birdbrain) + 3 Missões Diárias (v6.0)
const SRS_KEY = 'hub_ar_srs_v1';
const QUESTS_KEY = 'hub_ar_quests_v1';
const SRS_INTERVALS = [1, 3, 7, 14, 30]; // dias

function loadSrs() {
  try { return JSON.parse(localStorage.getItem(SRS_KEY) || '{}'); }
  catch (e) { return {}; }
}

function saveSrs(map) {
  try { localStorage.setItem(SRS_KEY, JSON.stringify(map)); } catch (e) {}
}

function recordSrs(key, ok, meta = null) {
  if (!key) return;
  const map = loadSrs();
  const now = Date.now();
  const prev = map[key] || { strength: 0, reps: 0, lapses: 0, lastSeen: 0, nextDue: 0, meta: null };
  let strength = prev.strength;
  let reps = prev.reps + 1;
  let lapses = prev.lapses;
  let nextDue;

  if (ok) {
    strength = Math.min(5, strength + 1);
    const days = SRS_INTERVALS[Math.min(strength - 1, SRS_INTERVALS.length - 1)] || 1;
    nextDue = now + days * 86400000;
  } else {
    strength = 0;
    lapses++;
    nextDue = now; // revisa imediatamente
  }

  map[key] = { strength, reps, lapses, lastSeen: now, nextDue, meta: meta || prev.meta };
  saveSrs(map);
}

function getDueSrsItems(limit = 6) {
  const map = loadSrs();
  const now = Date.now();
  return Object.entries(map)
    .filter(([, v]) => v && v.nextDue <= now && v.meta)
    .sort((a, b) => (a[1].strength - b[1].strength) || (a[1].nextDue - b[1].nextDue))
    .slice(0, limit)
    .map(([key, v]) => ({ key, ...v }));
}

function getSrsStats() {
  const map = loadSrs();
  const now = Date.now();
  const vals = Object.values(map);
  return {
    tracked: vals.length,
    mastered: vals.filter(v => v.strength >= 4).length,
    due: vals.filter(v => v.nextDue <= now).length
  };
}

// ==================== 3 MISSÕES DIÁRIAS ====================
function _defaultQuests(today) {
  return {
    date: today,
    lessons: 0,
    bestCombo: 0,
    drills: 0,
    claimed: { lessons: false, combo: false, drills: false }
  };
}

function loadQuests() {
  const today = typeof getTodayStr === 'function' ? getTodayStr() : new Date().toISOString().slice(0, 10);
  try {
    const raw = JSON.parse(localStorage.getItem(QUESTS_KEY) || '{}');
    if (raw.date !== today) return _defaultQuests(today);
    return {
      date: today,
      lessons: Number(raw.lessons) || 0,
      bestCombo: Number(raw.bestCombo) || 0,
      drills: Number(raw.drills) || 0,
      claimed: {
        lessons: !!(raw.claimed && raw.claimed.lessons),
        combo: !!(raw.claimed && raw.claimed.combo),
        drills: !!(raw.claimed && raw.claimed.drills)
      }
    };
  } catch (e) {
    return _defaultQuests(today);
  }
}

function saveQuests(q) {
  try { localStorage.setItem(QUESTS_KEY, JSON.stringify(q)); } catch (e) {}
}

function bumpQuestProgress({ lessons = 0, combo = 0, drills = 0 } = {}) {
  const q = loadQuests();
  if (lessons > 0) q.lessons += lessons;
  if (drills > 0) q.drills += drills;
  if (combo > q.bestCombo) q.bestCombo = combo;

  let bonusXp = 0;
  if (q.lessons >= 1 && !q.claimed.lessons) { q.claimed.lessons = true; bonusXp += 15; }
  if (q.bestCombo >= 5 && !q.claimed.combo) { q.claimed.combo = true; bonusXp += 15; }
  if (q.drills >= 1 && !q.claimed.drills) { q.claimed.drills = true; bonusXp += 15; }

  saveQuests(q);
  if (bonusXp > 0 && typeof awardXp === 'function') awardXp(bonusXp);
  renderDailyQuestsAside();
  return { quests: q, bonusXp };
}

function renderDailyQuestsAside() {
  const q = loadQuests();
  const srs = getSrsStats();
  const doneCnt = [q.claimed.lessons, q.claimed.combo, q.claimed.drills].filter(Boolean).length;
  const mqTxt = $('mobQuestsTxt'), mqBar = $('mobQuestsBar'), mBtn = $('mobHudBtn');
  if (mqTxt) mqTxt.textContent = `${doneCnt}/3`;
  if (mqBar) {
    mqBar.style.transform = `scaleX(${doneCnt / 3})`;
    mqBar.classList.toggle('gold', doneCnt === 3);
  }
  if (mBtn) mBtn.textContent = srs.due > 0 ? `Revisar (${srs.due})` : 'Sessão rápida';

  const box = $('asideQuests');
  if (!box) return;
  const list = [
    { label: 'Concluir 1 lição da trilha', cur: Math.min(1, q.lessons), target: 1, done: q.claimed.lessons },
    { label: 'Acertar 5 seguidas (combo)', cur: Math.min(5, q.bestCombo), target: 5, done: q.claimed.combo },
    { label: 'Fazer 1 treino em Praticar', cur: Math.min(1, q.drills), target: 1, done: q.claimed.drills }
  ];
  box.innerHTML = list.map(it => `
    <div class="quest-row${it.done ? ' done' : ''}">
      <div class="card-hd" style="gap:6px">
        <span class="q-lbl">${it.done ? `<span class="q-chk">${iconSvg('check', 'ico ico-xs')}</span>` : ''}${it.label}</span>
        <span class="meta-count">${it.done ? '+15 XP' : `${it.cur}/${it.target}`}</span>
      </div>
      <div class="pbar pbar-sm"><div class="pfill${it.done ? ' gold' : ''}" style="transform:scaleX(${it.cur / it.target})"></div></div>
    </div>`).join('') + (srs.due > 0
      ? `<button type="button" class="srs-note" onclick="startQuickSprint()">${iconSvg('refresh', 'ico ico-xs')}<span>${srs.due} ${srs.due === 1 ? 'item pronto' : 'itens prontos'} para revisão</span></button>`
      : '');
}
