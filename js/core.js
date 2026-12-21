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

const UI_ICONS = {
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  spark: '<rect x="5.5" y="5.5" width="13" height="13" rx="1"/><rect x="5.5" y="5.5" width="13" height="13" rx="1" transform="rotate(45 12 12)"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  slow: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  root: '<circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M12 7.2V12M12 12l-6 4.8M12 12l6 4.8"/>',
  cup: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
  hands: '<path d="M12 21c-4.5 0-8-3.2-8-7.5V8a1.5 1.5 0 0 1 3 0v3M17 11V8a1.5 1.5 0 0 1 3 0v5.5c0 4.3-3.5 7.5-8 7.5"/><path d="M7 11h10"/>',
  arch: '<path d="M4 21V11a8 8 0 0 1 16 0v10"/><path d="M8 21v-8a4 4 0 0 1 8 0v8"/><path d="M2 21h20"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  wave: '<path d="M2 12h2M6 8v8M10 4v16M14 7v10M18 9v6M22 12h-2"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M8 13h8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>'
};

function iconSvg(name, cls = 'ico') {
  const path = UI_ICONS[name] || UI_ICONS.spark;
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function audioBtn(text, label = 'Ouvir', slow = false, hideAriaWord = false) {
  const ico = iconSvg(slow ? 'slow' : 'volume');
  const aria = hideAriaWord
    ? (slow ? 'Ouvir áudio devagar' : 'Ouvir áudio')
    : `${label || (slow ? 'Ouvir devagar' : 'Ouvir')}: ${text}`;
  return `<button type="button" class="audio-btn${slow ? ' slow' : ''}" onclick="speakAr('${escAttr(text)}',this,${slow})" aria-label="${escAttr(aria)}">${ico}${label ? `<span>${escHtml(label)}</span>` : ''}</button>`;
}

function audioPair(text, hideAriaWord = false) {
  return `<span class="audio-pair">${audioBtn(text, 'Ouvir', false, hideAriaWord)}${audioBtn(text, '0.7×', true, hideAriaWord)}</span>`;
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
      <span class="ar-iso">${it.name} ${it.nonConn ? `<span class="badge-stub">${iconSvg('x', 'ico ico-xs')} esq</span>` : ''}</span>
      <span class="tr">${it.phon || it.sound}</span>
    </div>`).join('')}</div>`;
}
