// Gamificação estilo Duolingo — Trilha, XP, Ofensiva (Streak), Som & Sessão Rápida
const GAMIFY_KEY = 'hub_ar_gamify_v2';

function loadGamify() {
  try {
    const raw = JSON.parse(localStorage.getItem(GAMIFY_KEY) || '{}');
    return {
      xp: Number(raw.xp) || 0,
      streak: Number(raw.streak) || 0,
      lastDate: raw.lastDate || '',
      soundOn: raw.soundOn !== false,
      sprintsDone: Number(raw.sprintsDone) || 0
    };
  } catch (e) {
    return { xp: 0, streak: 0, lastDate: '', soundOn: true, sprintsDone: 0 };
  }
}

function saveGamify(st) {
  try { localStorage.setItem(GAMIFY_KEY, JSON.stringify(st)); } catch (e) {}
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayStr() {
  const d = new Date(Date.now() - 86400000);
  return d.toISOString().slice(0, 10);
}

function getRank(xp) {
  if (xp >= 300) return { ar: 'فَصِيح', pt: 'Fluente', min: 300, next: 500 };
  if (xp >= 150) return { ar: 'قَارِئ', pt: 'Leitor', min: 150, next: 300 };
  if (xp >= 60)  return { ar: 'مُسَافِر', pt: 'Viajante', min: 60, next: 150 };
  return { ar: 'مُبْتَدِئ', pt: 'Iniciante', min: 0, next: 60 };
}

function playChime(ok = true) {
  const st = loadGamify();
  if (!st.soundOn) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const notes = ok ? [523.25, 659.25, 783.99] : [220, 185];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = ok ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.085;
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(ok ? 0.12 : 0.08, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + (ok ? 0.22 : 0.24));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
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
  const sk = $('hudStreak'), xp = $('hudXp'), sb = $('btnSound');
  if (sk) sk.innerHTML = `<span aria-hidden="true">🔥</span><b>${st.streak}</b>`;
  if (xp) {
    xp.innerHTML = `<span aria-hidden="true">✦</span><b>${st.xp}</b> XP`;
    if (pulse) {
      xp.classList.remove('pulse');
      void xp.offsetWidth;
      xp.classList.add('pulse');
    }
  }
  if (sb) {
    sb.setAttribute('aria-pressed', String(st.soundOn));
    sb.title = st.soundOn ? 'Som ativado (clique para silenciar)' : 'Som silenciado (clique para ativar)';
    sb.innerHTML = st.soundOn
      ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>'
      : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  }
}

// ==================== TRILHA DE APRENDIZADO (ESTILO DUOLINGO) ====================
const NODE_OFFSETS = [0, 56, 84, 34, -44, -76];

function renderPath() {
  const pc = $('pathContent'), sh = $('sprintHost');
  if (!pc) return;
  if (sh) { sh.classList.add('is-hidden'); sh.style.display = 'none'; sh.innerHTML = ''; }
  pc.classList.remove('is-hidden');
  pc.style.display = 'flex';

  const st = loadGamify();
  const rank = getRank(st.xp);
  const doneMap = typeof getPracDone === 'function' ? getPracDone() : {};
  const totalLessons = MODS.reduce((s, m) => s + m.lessons.length, 0);
  const doneCount = Object.values(doneMap).filter(Boolean).length;
  const rankPct = Math.min(100, Math.round(((st.xp - rank.min) / Math.max(1, rank.next - rank.min)) * 100));
  const prov = getDailyProverb();

  // Descobrir a primeira lição ainda não concluída
  let curKey = null;
  for (const m of MODS) {
    for (let i = 0; i < m.lessons.length; i++) {
      if (!doneMap[`${m.id}-${i}`]) { curKey = `${m.id}-${i}`; break; }
    }
    if (curKey) break;
  }
  if (!curKey) curKey = '1-0';

  const unitsHtml = MODS.map(m => {
    const ut = UNIT_THEMES[m.id] || { cls: 'unit-1', ar: 'عَرَبِيّ', emblem: '✦', sub: m.desc, note: '' };
    const mDone = m.lessons.filter((_, i) => doneMap[`${m.id}-${i}`]).length;
    const nodes = m.lessons.map((l, i) => {
      const key = `${m.id}-${i}`;
      const isDone = !!doneMap[key];
      const isCur = key === curKey;
      const offset = NODE_OFFSETS[i % NODE_OFFSETS.length];
      const shortT = l.t.replace(/^\d+\.\s*/, '').split('(')[0].trim();
      return `<div class="path-node-wrap" style="--ox:${offset}px">
        ${isCur ? `<div class="node-float">Começar</div>` : ''}
        <button type="button" class="path-node${isDone ? ' done' : ''}${isCur ? ' current' : ''}" onclick="openPathLesson(${m.id},${i})" title="${escAttr(l.t)}">
          ${isDone ? '<span class="node-star">★</span>' : `<span class="node-idx">${i + 1}</span>`}
        </button>
        <span class="node-lbl">${shortT}</span>
      </div>`;
    }).join('');

    return `<article class="unit-card ${ut.cls}">
      <header class="unit-hd">
        <div>
          <div class="unit-tag">${m.tag} · ${mDone}/${m.lessons.length} concluídas</div>
          <h3>${m.title}</h3>
          <p>${ut.sub}</p>
        </div>
        <div class="unit-hd-right">
          <span class="unit-ar ar">${ut.ar}</span>
          <button type="button" class="ba" onclick="startSprint(${m.id})">Praticar (+25 XP)</button>
        </div>
      </header>
      <div class="path-track">${nodes}</div>
      ${ut.note ? `<div class="unit-cult"><span class="ar ar-inline" style="color:var(--gold)">✦</span> ${ut.note}</div>` : ''}
    </article>`;
  }).join('');

  pc.innerHTML = `
    <div class="path-hero">
      <div class="path-hero-top">
        <div>
          <div class="ar ar-lg hero-ar">أَهْلًا وَسَهْلًا!</div>
          <h2>Ahlan wa Sahlan — sua trilha diária de árabe</h2>
          <p class="muted-txt">MSA como base sólida, notas de conversação real e imersão cultural passo a passo.</p>
        </div>
        <button type="button" class="bp bp-hero" onclick="startSprint(0)">Sessão Rápida (+25 XP)</button>
      </div>
      <div class="hero-stats">
        <div class="hero-stat"><span class="hs-lbl">Nível Árabe</span><span class="hs-val"><span class="ar ar-inline">${rank.ar}</span> ${rank.pt}</span><div class="pbar"><div class="pfill gold" style="transform:scaleX(${rankPct / 100})"></div></div></div>
        <div class="hero-stat"><span class="hs-lbl">Ofensiva</span><span class="hs-val">🔥 ${st.streak} ${st.streak === 1 ? 'dia' : 'dias'}</span><span class="q-src">Sessões: ${st.sprintsDone}</span></div>
        <div class="hero-stat"><span class="hs-lbl">Lições Dominadas</span><span class="hs-val">${doneCount} / ${totalLessons}</span><div class="pbar"><div class="pfill" style="transform:scaleX(${doneCount / Math.max(1, totalLessons)})"></div></div></div>
      </div>
      <div class="proverb-strip">
        <span class="spoke-hd">Provérbio do dia</span>
        <div class="row" style="justify-content:space-between;align-items:center">
          <div><span class="ar ar-md">${prov.ar}</span> <span class="tr">${prov.tr}</span></div>
          ${audioBtn(prov.ar, 'Ouvir')}
        </div>
        <span class="muted-txt" style="font-size:12.5px">“${prov.literal}” — ${prov.meaning}</span>
      </div>
    </div>
    <div class="col" style="gap:20px">${unitsHtml}</div>`;
}

// ==================== SESSÃO RÁPIDA (5 DESAFIOS ESTILO DUOLINGO) ====================
const SPRINT_POOL = [
  { type: 'mc', tag: 'Cultura & Cognato', ar: 'السُّكَّر', prompt: 'Qual palavra em português veio diretamente de السُّكَّر?', opts: ['Açúcar', 'Suco', 'Sal', 'Cereal'], ans: 0, explain: 'السُّكَّر (as-sukkar) trouxe o artigo "al-" que virou o "a-" de açúcar!' },
  { type: 'mc', tag: 'Cumprimento', ar: 'صَبَاحُ النُّورِ', prompt: 'Você ouve صَبَاحُ النُّورِ (manhã de luz). Isso é resposta para quê?', opts: ['Boa noite', 'Bom dia', 'Obrigado', 'Desculpe'], ans: 1, explain: 'صَبَاحُ الْخَيْرِ (bom dia) sempre é respondido com صَبَاحُ النُّورِ!' },
  { type: 'tile', tag: 'Monte a frase', prompt: 'Monte em árabe: “A paz esteja com você”', tiles: ['السَّلَامُ', 'عَلَيْكُمْ', 'شُكْرًا', 'بَيْتٌ'], answer: ['السَّلَامُ', 'عَلَيْكُمْ'], ar: 'السَّلَامُ عَلَيْكُمْ', explain: 'as-salāmu ʿalaykum — cumprimento universal em todo o mundo árabe.' },
  { type: 'tile', tag: 'Monte a frase', prompt: 'Monte em árabe: “Eu sou do Brasil”', tiles: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ', 'قَهْوَةً'], answer: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ'], ar: 'أَنَا مِنَ الْبَرَازِيلِ', explain: 'anā mina l-barāzīl — não precisa de verbo "sou" no presente!' },
  { type: 'tile', tag: 'Monte a frase', prompt: 'Monte em árabe: “A casa é grande”', tiles: ['الْبَيْتُ', 'كَبِيرٌ', 'الْكَبِيرُ', 'صَغِيرٌ'], answer: ['الْبَيْتُ', 'كَبِيرٌ'], ar: 'الْبَيْتُ كَبِيرٌ', explain: 'Definido (الـ) + indefinido (sem الـ) forma a frase nominal completa!' },
  { type: 'tile', tag: 'Monte a frase', prompt: 'Monte em árabe: “Eu quero um café”', tiles: ['أُرِيدُ', 'قَهْوَةً', 'شَايٌ', 'أَيْنَ'], answer: ['أُرِيدُ', 'قَهْوَةً'], ar: 'أُرِيدُ قَهْوَةً', explain: 'MSA: urīdu qahwatan · Na fala: baddī ʾahwa (Levante) / ʿāyiz ʾahwa (Egito).' },
  { type: 'mc', tag: 'MSA × Fala', ar: 'قَهْوَةٌ', prompt: 'Como um morador do Cairo ou Beirute costuma pedir قَهْوَة?', opts: ['ʾahwa', 'kahwa', 'fahwa', 'sahwa'], ans: 0, explain: 'Na fala urbana do Egito e Levante, o ق vira pausa glotal (ʾ)!' },
  { type: 'mc', tag: 'Alfabeto', ar: 'ا د ذ ر ز و', prompt: 'Por que essas 6 letras são chamadas de “teimosas”?', opts: ['Só aparecem no fim', 'Não ligam à esquerda', 'Não têm som', 'São sempre solares'], ans: 1, explain: 'As 6 teimosas aceitam ligação pela direita, mas cortam qualquer ligação à esquerda.' },
  { type: 'mc', tag: 'Cultura & Cognato', ar: 'إِنْ شَاءَ الله', prompt: 'Qual expressão cotidiana do português nasceu de إِنْ شَاءَ الله?', opts: ['Olá', 'Oxalá', 'Amém', 'Talvez'], ans: 1, explain: 'Literalmente “se Deus quiser” — entrou no português via Al-Andalus.' },
  { type: 'mc', tag: 'Negação Viva', ar: 'مِش فَاهِم', prompt: 'O que significa مِش فَاهِم (mish fāhim) no dia a dia?', opts: ['Entendi tudo', 'Não estou entendendo', 'Estou com fome', 'Muito obrigado'], ans: 1, explain: 'مِش (mish) nega adjetivos e particípios no Egito e em grande parte do Levante.' },
  { type: 'mc', tag: 'Raízes', ar: 'مَكْتَبَةٌ', prompt: 'Qual é a raiz de 3 letras escondida em مَكْتَبَةٌ (biblioteca)?', opts: ['م-ك-ت', 'ك-ت-ب', 'د-ر-س', 'س-ل-م'], ans: 1, explain: 'Retirando o prefixo مَـ (lugar) e ة (feminino), sobra ك-ت-ب (escrever).' },
  { type: 'mc', tag: 'Harakat', ar: 'الشَّمْسُ', prompt: 'Como pronunciar corretamente الشَّمْسُ (o sol)?', opts: ['al-shams', 'ash-shams', 'an-shams', 'il-kams'], ans: 1, explain: 'ش é uma letra solar: ela assimila o ل de الـ e ganha shadda!' }
];

let SPRINT = null;

function startSprint() {
  const qs = shuffle(SPRINT_POOL).slice(0, 5);
  SPRINT = { qs, idx: 0, hearts: 3, ok: 0, selectedTiles: [], answered: false, lastOk: false };
  const pc = $('pathContent'), sh = $('sprintHost');
  if (pc) { pc.classList.add('is-hidden'); pc.style.display = 'none'; }
  if (sh) { sh.classList.remove('is-hidden'); sh.style.display = 'flex'; }
  renderSprintStep();
}

function exitSprint() {
  SPRINT = null;
  renderPath();
}

function renderSprintStep() {
  const sh = $('sprintHost');
  if (!sh || !SPRINT) return;
  if (SPRINT.hearts <= 0 || SPRINT.idx >= SPRINT.qs.length) {
    const won = SPRINT.hearts > 0 && SPRINT.ok >= 3;
    const reward = won ? 25 : 10;
    const st = awardXp(reward);
    if (won) { st.sprintsDone++; saveGamify(st); }
    playChime(true);
    sh.innerHTML = `<div class="sprint-box sprint-done">
      <div class="ar ar-xl" style="color:var(--gold)">${won ? 'أَحْسَنْتَ!' : 'مُحَاوَلَة رَائِعَة!'}</div>
      <h2>${won ? 'Sessão concluída!' : 'Ótimo treino!'}</h2>
      <p class="muted-txt">Você acertou <b>${SPRINT.ok}/${SPRINT.qs.length}</b> desafios e ganhou <b>+${reward} XP</b>.</p>
      <div class="hero-stats" style="max-width:460px;width:100%">
        <div class="hero-stat"><span class="hs-lbl">XP Total</span><span class="hs-val">✦ ${st.xp}</span></div>
        <div class="hero-stat"><span class="hs-lbl">Ofensiva</span><span class="hs-val">🔥 ${st.streak} ${st.streak === 1 ? 'dia' : 'dias'}</span></div>
      </div>
      <div class="row">
        <button type="button" class="bp" onclick="exitSprint()">Voltar para a Trilha</button>
        <button type="button" class="ba" onclick="startSprint()">Jogar novamente</button>
      </div>
    </div>`;
    return;
  }

  const q = SPRINT.qs[SPRINT.idx];
  const pct = Math.round((SPRINT.idx / SPRINT.qs.length) * 100);
  const heartsHtml = [0, 1, 2].map(i => `<span class="${i < SPRINT.hearts ? 'ht-on' : 'ht-off'}" aria-hidden="true">♥</span>`).join('');
  let body = '';
  if (q.type === 'mc') {
    body = `<div class="word-stage">
      <div class="stage-hd"><span>${q.tag}</span>${audioBtn(q.ar, 'Ouvir')}</div>
      <div class="stage-hero"><div class="ar ar-xl">${q.ar}</div></div>
    </div>
    <p class="ex-en">${q.prompt}</p>
    <div class="choice-grid" id="spChoices">${q.opts.map((o, i) => `<button type="button" class="choice-btn" onclick="checkSprintMC(${i},this)"><b>${o}</b></button>`).join('')}</div>`;
  } else {
    const slotHtml = SPRINT.selectedTiles.length
      ? SPRINT.selectedTiles.map((t, i) => `<button type="button" class="word-tile used" onclick="unpickTile(${i})"><span class="ar ar-md">${t}</span></button>`).join('')
      : '<span class="muted-txt" style="font-size:13px">Toque nas peças abaixo para montar a frase…</span>';
    const bankHtml = q.tiles.map((t, i) => {
      const used = SPRINT.selectedTiles.includes(t);
      return `<button type="button" class="word-tile${used ? ' ghost' : ''}" ${used ? 'disabled' : ''} onclick="pickTile(${i})"><span class="ar ar-md">${t}</span></button>`;
    }).join('');
    body = `<div class="word-stage">
      <div class="stage-hd"><span>${q.tag}</span>${audioBtn(q.ar, 'Ouvir frase')}</div>
      <p class="ex-en" style="text-align:center"><b>${q.prompt}</b></p>
      <div class="tile-slot" dir="rtl">${slotHtml}</div>
      <div class="tile-bank" dir="rtl">${bankHtml}</div>
    </div>
    <div class="row" style="justify-content:center">
      <button type="button" class="bp" ${SPRINT.selectedTiles.length ? '' : 'disabled'} onclick="checkSprintTiles()">Verificar</button>
      <button type="button" class="bs" onclick="SPRINT.selectedTiles=[];renderSprintStep()">Limpar</button>
    </div>`;
  }

  let fbHtml = '';
  if (SPRINT.answered) {
    fbHtml = `<div class="sprint-fb ${SPRINT.lastOk ? 'ok' : 'er'}">
      <div>
        <div class="fb-title">${SPRINT.lastOk ? 'مُمْتَاز! (Mumtāz — Excelente!)' : 'Quase! Confira a resposta:'}</div>
        <div class="fb-desc">${q.explain}</div>
      </div>
      <button type="button" class="bp" onclick="nextSprintQ()">Continuar</button>
    </div>`;
  }

  sh.innerHTML = `<div class="sprint-box">
    <div class="sprint-top">
      <button type="button" class="icon-btn" aria-label="Sair da sessão" onclick="exitSprint()"><svg class="ico" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      <div class="sprint-bar"><div class="sprint-fill" style="width:${pct}%"></div></div>
      <div class="hearts" aria-label="${SPRINT.hearts} vidas">${heartsHtml}</div>
    </div>
    ${body}
    ${fbHtml}
  </div>`;
}

function pickTile(i) {
  if (!SPRINT || SPRINT.answered) return;
  const t = SPRINT.qs[SPRINT.idx].tiles[i];
  if (!SPRINT.selectedTiles.includes(t)) {
    SPRINT.selectedTiles.push(t);
    renderSprintStep();
  }
}

function unpickTile(i) {
  if (!SPRINT || SPRINT.answered) return;
  SPRINT.selectedTiles.splice(i, 1);
  renderSprintStep();
}

function checkSprintMC(i, btn) {
  if (!SPRINT || SPRINT.answered) return;
  const q = SPRINT.qs[SPRINT.idx];
  SPRINT.answered = true;
  SPRINT.lastOk = (i === q.ans);
  if (SPRINT.lastOk) { SPRINT.ok++; playChime(true); }
  else { SPRINT.hearts--; playChime(false); }
  renderSprintStep();
  const btns = document.querySelectorAll('#spChoices .choice-btn');
  if (btns[q.ans]) btns[q.ans].classList.add('ok');
  if (!SPRINT.lastOk && btns[i]) btns[i].classList.add('er');
}

function checkSprintTiles() {
  if (!SPRINT || SPRINT.answered) return;
  const q = SPRINT.qs[SPRINT.idx];
  SPRINT.answered = true;
  const ok = SPRINT.selectedTiles.length === q.answer.length && SPRINT.selectedTiles.every((t, i) => t === q.answer[i]);
  SPRINT.lastOk = ok;
  if (ok) { SPRINT.ok++; playChime(true); }
  else { SPRINT.hearts--; playChime(false); }
  renderSprintStep();
}

function nextSprintQ() {
  if (!SPRINT) return;
  SPRINT.idx++;
  SPRINT.answered = false;
  SPRINT.selectedTiles = [];
  renderSprintStep();
}
