// Utilitários principais — Áudio Web Speech, Análise RTL, Cartões & Harakat
const $ = id => document.getElementById(id);
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => {
  const c = [...a];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
};
const escHtml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escAttr = s => String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const tog = (id, disp = 'block') => {
  const e = $(id);
  if (!e) return;
  const next = e.style.display === disp ? 'none' : disp;
  e.style.display = next;
  if (next !== 'none') e.classList.remove('is-hidden');
};

const HARAKAT_RE = /[\u064B-\u065F\u0670\u0640\u200D]/g;
const IS_HARAKA_RE = /^[\u064B-\u065F\u0670]$/;
const IS_AR_LETTER_RE = /^[\u0621-\u063A\u0641-\u064A\u0671]$/;

function stripHarakat(s) {
  return String(s || '').replace(HARAKAT_RE, '');
}

// Mapa rápido de letras e variações ortográficas (hamza, ta marbuta, alif maqsura)
const LETTER_MAP = new Map();
if (typeof AR_LETTERS !== 'undefined') {
  AR_LETTERS.forEach(l => LETTER_MAP.set(l.ar, l));
}
const EXTRA_INFO = {
  'أ': { name: 'Alif c/ Hamza', base: 'ا', nonConn: true,  sound: 'a / ʾ' },
  'إ': { name: 'Alif c/ Hamza abaixo', base: 'ا', nonConn: true, sound: 'i / ʾ' },
  'آ': { name: 'Alif Madda', base: 'ا', nonConn: true, sound: 'ʾā' },
  'ٱ': { name: 'Alif Waṣla', base: 'ا', nonConn: true, sound: '(liga)' },
  'ؤ': { name: 'Wāw c/ Hamza', base: 'و', nonConn: true, sound: 'ʾ' },
  'ئ': { name: 'Yāʾ c/ Hamza', base: 'ي', nonConn: false, sound: 'ʾ' },
  'ء': { name: 'Hamza', base: 'ء', nonConn: true, sound: 'ʾ (pausa)' },
  'ة': { name: 'Tāʾ Marbūṭa', base: 'ة', nonConn: true, sound: 'a / at' },
  'ى': { name: 'Alif Maqṣūra', base: 'ى', nonConn: true, sound: 'ā' }
};

function getCharInfo(ch) {
  const l = LETTER_MAP.get(ch);
  if (l) return { ar: ch, name: l.name, nonConn: l.nonConn, sound: l.sound, isExtra: false, letter: l };
  const ex = EXTRA_INFO[ch];
  if (ex) return { ar: ch, name: ex.name, nonConn: ex.nonConn, sound: ex.sound, isExtra: true, letter: null };
  return { ar: ch, name: ch, nonConn: true, sound: '', isExtra: true, letter: null };
}

const PHON_BASE = {
  'ا':'ā','أ':'a','إ':'i','آ':'ā','ٱ':'','ب':'b','ت':'t','ث':'th','ج':'j','ح':'ḥ','خ':'kh',
  'د':'d','ذ':'dh','ر':'r','ز':'z','س':'s','ش':'sh','ص':'ṣ','ض':'ḍ','ط':'ṭ','ظ':'ẓ',
  'ع':'ʿ','غ':'gh','ف':'f','ق':'q','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y',
  'ة':'a','ى':'ā','ء':'ʾ','ؤ':'ʾ','ئ':'ʾ'
};
const PHON_HK = {
  '\u064E':'a', '\u0650':'i', '\u064F':'u', '\u0652':'', '\u064B':'an', '\u064D':'in', '\u064C':'un', '\u0670':'ā'
};

function analyzeArabicWord(raw) {
  const text = String(raw || '').trim();
  const units = [];
  for (const ch of text) {
    if (ch === '\u200D' || ch === '\u0640') continue;
    if (IS_HARAKA_RE.test(ch)) {
      if (units.length) units[units.length - 1].marks += ch;
      continue;
    }
    if (IS_AR_LETTER_RE.test(ch)) {
      units.push({ ch, marks: '', info: getCharInfo(ch) });
    } else if (/\s/.test(ch)) {
      units.push({ sep: true, ch: ' ' });
    }
  }

  // Determinar posição contextual (Isolada / Inicial / Medial / Final)
  const letters = [];
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.sep) { letters.push(u); continue; }
    const prev = i > 0 && !units[i - 1].sep ? units[i - 1] : null;
    const next = i < units.length - 1 && !units[i + 1].sep ? units[i + 1] : null;
    const connRight = !!(prev && !prev.info.nonConn && prev.ch !== 'ء');
    const connLeft = !!(next && !u.info.nonConn && u.ch !== 'ء');

    let pos = 'Isolada', ctx = u.ch;
    if (connRight && connLeft) { pos = 'Medial'; ctx = '\u200D' + u.ch + '\u200D'; }
    else if (connRight) { pos = 'Final'; ctx = '\u200D' + u.ch; }
    else if (connLeft) { pos = 'Inicial'; ctx = u.ch + '\u200D'; }

    // Transliteração aproximada
    const hasShadda = u.marks.includes('\u0651');
    let p = PHON_BASE[u.ch] !== undefined ? PHON_BASE[u.ch] : '';
    if (hasShadda && p) p = p + p;
    let v = '';
    for (const mk of u.marks) {
      if (PHON_HK[mk] !== undefined) v += PHON_HK[mk];
    }
    if (u.ch === 'ة') {
      p = v ? 't' : 'a';
    } else if (u.ch === 'ا' && (u.marks.includes('\u064B') || (prev && prev.marks.includes('\u064B')))) {
      p = ''; v = (prev && prev.marks.includes('\u064B')) ? '' : 'an';
    } else if (u.ch === 'ا' && prev && prev.marks.includes('\u064E')) {
      p = 'ā';
    } else if (u.ch === 'و' && !v && prev && prev.marks.includes('\u064F')) {
      p = 'ū';
    } else if (u.ch === 'ي' && !v && prev && prev.marks.includes('\u0650')) {
      p = 'ī';
    }

    letters.push({
      ch: u.ch,
      marks: u.marks,
      display: u.ch + u.marks,
      ctx: ctx + u.marks,
      pos,
      name: u.info.name,
      nonConn: u.info.nonConn,
      sound: u.info.sound,
      phon: p + v
    });
  }

  const realLetters = letters.filter(x => !x.sep);
  const tr = letters.map(x => x.sep ? ' ' : x.phon).join('').replace(/aā/g, 'ā').replace(/uū/g, 'ū').replace(/iī/g, 'ī').replace(/\s+/g, ' ').trim();
  const joined = realLetters.length ? text : '';
  return { joined, plain: stripHarakat(text), letters: realLetters, allUnits: letters, tr };
}

let _CUR_AUDIO = null;
let _CUR_BTN = null;

function lookupAudioSrc(text) {
  if (typeof AR_AUDIO_MAP === 'undefined') return null;
  const raw = String(text || '').trim();
  if (AR_AUDIO_MAP[raw]) return AR_AUDIO_MAP[raw];
  const noParen = raw.replace(/\([^)]*\)/g, '').trim();
  if (AR_AUDIO_MAP[noParen]) return AR_AUDIO_MAP[noParen];
  if (noParen.includes(' / ')) {
    const first = noParen.split(' / ')[0].trim();
    if (AR_AUDIO_MAP[first]) return AR_AUDIO_MAP[first];
    const fp = stripHarakat(first);
    if (AR_AUDIO_MAP[fp]) return AR_AUDIO_MAP[fp];
  }
  const plain = stripHarakat(noParen);
  if (plain && AR_AUDIO_MAP[plain]) return AR_AUDIO_MAP[plain];
  return null;
}

function stopCurAudio() {
  if (_CUR_AUDIO) {
    try { _CUR_AUDIO.pause(); } catch (e) {}
    _CUR_AUDIO = null;
  }
  if (_CUR_BTN) {
    _CUR_BTN.classList.remove('speaking');
    _CUR_BTN = null;
  }
}

function playLetterSequence(text, btn, slow) {
  const letters = [...stripHarakat(text)].filter(ch => IS_AR_LETTER_RE.test(ch));
  const srcs = letters.map(ch => lookupAudioSrc(ch)).filter(Boolean);
  if (!srcs.length) return false;
  let i = 0;
  if (btn) { btn.classList.add('speaking'); _CUR_BTN = btn; }
  const next = () => {
    if (i >= srcs.length) { stopCurAudio(); return; }
    const a = new Audio(srcs[i++]);
    a.playbackRate = slow ? 0.78 : 1.05;
    _CUR_AUDIO = a;
    a.onended = next;
    a.onerror = next;
    a.play().catch(next);
  };
  next();
  return true;
}

function speakAr(text, btn, slow = false) {
  const clean = String(text || '').trim();
  if (!clean) return;
  stopCurAudio();

  const src = lookupAudioSrc(clean);
  if (src) {
    const a = new Audio(src);
    a.playbackRate = slow ? 0.72 : 1.0;
    _CUR_AUDIO = a;
    if (btn) { btn.classList.add('speaking'); _CUR_BTN = btn; }
    a.onended = stopCurAudio;
    a.onerror = stopCurAudio;
    a.play().catch(() => { stopCurAudio(); });
    return;
  }

  // Fallback: Web Speech SOMENTE se houver voz árabe instalada; senão toca letras em MP3
  if ('speechSynthesis' in window) {
    const voices = window.speechSynthesis.getVoices() || [];
    const arVoice = voices.find(v => /^ar/i.test(v.lang));
    if (arVoice) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(clean.replace(/[·()]/g, ' ').trim());
        u.lang = 'ar-SA';
        u.rate = slow ? 0.65 : 0.9;
        u.voice = arVoice;
        if (btn) { btn.classList.add('speaking'); _CUR_BTN = btn; }
        u.onend = stopCurAudio;
        u.onerror = stopCurAudio;
        window.speechSynthesis.speak(u);
        return;
      } catch (e) {}
    }
  }
  playLetterSequence(clean, btn, slow);
}

function audioBtn(text, label = 'Ouvir', slow = false) {
  const ico = slow
    ? '<span aria-hidden="true">🐢</span>'
    : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
  return `<button type="button" class="audio-btn${slow ? ' slow' : ''}" onclick="speakAr('${escAttr(text)}',this,${slow})" aria-label="${escAttr(label || (slow ? 'Ouvir devagar' : 'Ouvir'))}: ${escAttr(text)}">${ico}${label ? `<span>${escHtml(label)}</span>` : ''}</button>`;
}

function audioPair(text) {
  return `<span class="audio-pair">${audioBtn(text, 'Ouvir', false)}${audioBtn(text, '0.7×', true)}</span>`;
}

function renderLetterStrip(chars, title = '') {
  const cards = chars.map(ch => {
    const l = LETTER_MAP.get(ch);
    if (!l) return '';
    return `<div class="letter-tile${l.nonConn ? ' stub' : ''}">
      <div class="tile-top"><span class="tile-name">${l.name}</span>${l.nonConn ? '<span class="badge-stub">Teimosa</span>' : `<span>#${l.id}</span>`}</div>
      <div class="ar ar-lg">${l.ar}</div>
      <div class="tr">${l.sound}</div>
      <div class="form-mini">
        <div><span class="ar">${l.ar}</span><span class="fl">Iso</span></div>
        <div><span class="ar">${l.init}</span><span class="fl">Ini</span></div>
        <div><span class="ar">${l.med}</span><span class="fl">Med</span></div>
        <div><span class="ar">${l.fin}</span><span class="fl">Fin</span></div>
      </div>
      ${audioBtn(l.ex.ar, '')}
    </div>`;
  }).join('');
  return `${title ? `<div class="stage-hd"><span>${title}</span></div>` : ''}<div class="letter-strip">${cards}</div>`;
}

function renderWordShowcase(ar, tr, pt, subtitle = 'Exemplo em foco') {
  return `<div class="stage-hd"><span>${subtitle}</span>${audioBtn(ar, 'Ouvir')}</div>
    <div class="stage-hero">
      <div class="ar ar-xl">${ar}</div>
      <div class="tr">${tr}</div>
      <div class="stage-pt">${pt}</div>
    </div>`;
}

function renderCritCards(targetId, items, opts = {}) {
  const el = $(targetId);
  if (!el) return;
  const badge = opts.badge ? `<span class="pill">${opts.badge}</span>` : '';
  const cards = (items || []).map(it => {
    const tone = it.tone ? ` crit-${it.tone}` : '';
    return `<div class="crit-item${tone}"><span class="crit-k">${it.k}</span><span class="crit-v">${it.v}</span>${it.sub ? `<span class="crit-sub">${it.sub}</span>` : ''}</div>`;
  }).join('');
  el.innerHTML = `<div class="crit-panel"><div class="crit-hd"><span class="crit-title">${opts.title || 'Resumo da Sessão'}</span>${badge}</div><div class="crit-grid">${cards}</div></div>`;
}

function renderDecompCards(analysis) {
  if (!analysis.letters.length) return '<div class="empty-state"><span>Digite uma palavra em árabe acima para analisar.</span></div>';
  return `<div class="decomp-row">${analysis.letters.map((it, idx) => `
    <div class="decomp-card${it.nonConn ? ' stub' : ''}">
      <span class="pos">${idx + 1} · ${it.pos}</span>
      <span class="ar-ctx">${it.ctx}</span>
      <span class="ar-iso">${it.name} ${it.nonConn ? '<span class="badge-stub">✕ esq</span>' : ''}</span>
      <span class="tr">${it.phon || it.sound}</span>
    </div>`).join('')}</div>`;
}
