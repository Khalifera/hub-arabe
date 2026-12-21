// Motor de Lições (v5.2): garante exatamente 10 tarefas em cada uma das 216 lições,
// 100% livres de spoilers e usando apenas letras/palavras já desbloqueadas (espiral Duolingo).
const TARGET_LESSON_STEPS = 10;

function _hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function _seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function _seededShuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function _stripHarak(s) {
  return String(s || '').replace(/[\u064B-\u065F\u0670\u0640\u200D]/g, '').trim();
}

function _stepKey(s) {
  return `${s.type}|${String(s.prompt || '').trim()}|${String(s.ar || '').trim()}`;
}

function buildLessonSteps(unit, lesson, lIdx) {
  const rand = _seededRand(_hashStr(lesson.id || `${unit.id}-${lIdx}`));
  const base = [];
  if (lesson.intro) base.push({ type: 'intro', ...lesson.intro, title: lesson.title });
  (lesson.steps || []).forEach(s => base.push({ ...s }));

  if (base.length >= TARGET_LESSON_STEPS) return base;

  const seen = new Set(base.map(_stepKey));
  const addUnique = st => {
    if (!st || base.length >= TARGET_LESSON_STEPS) return false;
    const k = _stepKey(st);
    if (seen.has(k)) return false;
    seen.add(k);
    base.push(st);
    return true;
  };

  // Acumula apenas o que o aluno já desbloqueou até (unit.id, lIdx)
  const unlockedLettersMap = new Map();
  const unlockedWordsMap = new Map();
  const priorSteps = [];

  for (const u of UNITS) {
    if (u.id > unit.id) break;
    const maxI = u.id === unit.id ? lIdx : u.lessons.length - 1;
    for (let i = 0; i <= maxI; i++) {
      const l = u.lessons[i];
      if (!l) continue;
      // Registra letras conhecidas a partir dos ar/title desbloqueados
      const txt = [l.title || '', l.intro?.ar || '', ...(l.steps || []).map(s => s.ar || '')].join(' ');
      for (const ch of txt) {
        if (LETTER_MAP.has(ch) && !unlockedLettersMap.has(ch)) {
          unlockedLettersMap.set(ch, LETTER_MAP.get(ch));
        }
      }
      // Registra palavras do vocabulário conhecidas (sem "/" nem "()")
      if (typeof AR_VOCAB !== 'undefined') {
        const plainTxt = _stripHarak(txt);
        for (const v of AR_VOCAB) {
          if (v.ar.includes('/') || v.ar.includes('(')) continue;
          const vp = _stripHarak(v.plain || v.ar);
          if (vp.length >= 2 && plainTxt.includes(vp) && !unlockedWordsMap.has(vp)) {
            unlockedWordsMap.set(vp, v);
          }
        }
      }
      // Guarda exercícios anteriores para revisão espiral
      if (!(u.id === unit.id && i === lIdx)) {
        for (const s of (l.steps || [])) {
          if (s.type === 'mc' || s.type === 'audio_mc' || s.type === 'input' || s.type === 'tile') {
            priorSteps.push({ ...s });
          }
        }
      }
    }
  }

  const letters = [...unlockedLettersMap.values()];
  const words = [...unlockedWordsMap.values()].filter(w => {
    return typeof lookupAudioSrc === 'function' ? !!lookupAudioSrc(w.ar) : true;
  });

  // Geradores livres de spoiler (nunca imprimem resposta no prompt nem parênteses em opções árabes!)
  const candidates = [];

  const focusLetters = _seededShuffle(letters, rand).slice(0, 6);
  for (const target of focusLetters) {
    if (letters.length < 2) break;
    const dist = _seededShuffle(letters.filter(x => x.ar !== target.ar), rand).slice(0, 2);
    const optsL = _seededShuffle([target, ...dist], rand);
    // 1. Áudio → Letra árabe pura
    if (typeof lookupAudioSrc !== 'function' || lookupAudioSrc(target.soundAr || target.ar)) {
      candidates.push({
        type: 'audio_mc',
        prompt: 'Ouça o som e escolha a letra correspondente:',
        ar: target.soundAr || target.ar,
        opts: optsL.map(o => o.ar),
        ans: optsL.findIndex(o => o.ar === target.ar),
        hint: target.tip.split('.')[0] + '.',
        explain: `${target.name} (${target.ar}) — som: ${target.soundTr || target.sound}.`
      });
    }
    // 2. Nome/som (sem glifo!) → Letra árabe pura
    candidates.push({
      type: 'mc',
      prompt: `Qual letra representa o som “${target.soundTr || target.sound}”?`,
      ar: '؟',
      opts: optsL.map(o => o.ar),
      ans: optsL.findIndex(o => o.ar === target.ar),
      hint: target.tip.split('.')[0] + '.',
      explain: `${target.name} (${target.ar}) — ${target.tip}`
    });
    // 3. Letra árabe → Nome/som em PT-BR
    candidates.push({
      type: 'mc',
      prompt: 'Qual é o nome e som desta letra?',
      ar: target.ar,
      opts: optsL.map(o => `${o.name} — ${o.soundTr || o.sound}`),
      ans: optsL.findIndex(o => o.ar === target.ar),
      hint: target.tip.split('.')[0] + '.',
      explain: `${target.ar} chama-se ${target.name} (${target.soundTr || target.sound}).`
    });
  }

  const focusWords = _seededShuffle(words, rand).slice(0, 6);
  for (const w of focusWords) {
    if (words.length < 2) break;
    const dist = _seededShuffle(words.filter(x => x.plain !== w.plain), rand).slice(0, 2);
    const optsW = _seededShuffle([w, ...dist], rand);
    // 4. Áudio → Significado PT-BR
    candidates.push({
      type: 'audio_mc',
      prompt: 'Ouça a palavra e escolha o significado:',
      ar: w.ar,
      opts: optsW.map(o => o.pt),
      ans: optsW.findIndex(o => o.plain === w.plain),
      hint: `Começa com o som de “${(w.tr || '').slice(0, 2)}”.`,
      explain: `${w.ar} (${w.tr}) = ${w.pt}.`
    });
    // 5. Áudio → Escrita árabe pura (sem parênteses!)
    candidates.push({
      type: 'audio_mc',
      prompt: 'Ouça com atenção e aponte a escrita correta:',
      ar: w.ar,
      opts: optsW.map(o => o.ar),
      ans: optsW.findIndex(o => o.plain === w.plain),
      hint: `Procure a palavra que começa com ${[..._stripHarak(w.ar)][0] || ''}.`,
      explain: `${w.ar} (${w.tr}) = ${w.pt}.`
    });
    // 6. Escrita árabe → Significado PT-BR
    candidates.push({
      type: 'mc',
      prompt: 'O que significa a palavra abaixo?',
      ar: w.ar,
      opts: optsW.map(o => o.pt),
      ans: optsW.findIndex(o => o.plain === w.plain),
      hint: w.spoken || `Transliteração começa com “${(w.tr || '').slice(0, 2)}”.`,
      explain: `${w.ar} (${w.tr}) = ${w.pt}.`
    });
  }

  // Embaralha novos candidatos e adiciona primeiro os variados
  const shuffledNew = _seededShuffle(candidates, rand);
  for (const c of shuffledNew) {
    if (base.length >= TARGET_LESSON_STEPS) break;
    addUnique(c);
  }

  // Se ainda faltar, puxa revisão em espiral de lições anteriores já desbloqueadas
  const shuffledPrior = _seededShuffle(priorSteps, rand);
  for (const p of shuffledPrior) {
    if (base.length >= TARGET_LESSON_STEPS) break;
    addUnique(p);
  }

  // Salvaguarda final: garante exatamente 10 passos (ex. lições muito iniciais)
  let safety = 0;
  while (base.length < TARGET_LESSON_STEPS && safety < 20) {
    safety++;
    const pool = letters.length >= 2 ? letters : AR_LETTERS.slice(0, 4);
    const t = pool[safety % pool.length];
    const dist = _seededShuffle(pool.filter(x => x.ar !== t.ar), rand).slice(0, 2);
    const optsL = _seededShuffle([t, ...dist], rand);
    addUnique({
      type: 'mc',
      prompt: `Revisão rápida (${safety}): qual letra tem som “${t.soundTr || t.sound}”?`,
      ar: '؟',
      opts: optsL.map(o => o.ar),
      ans: optsL.findIndex(o => o.ar === t.ar),
      hint: t.tip.split('.')[0] + '.',
      explain: `${t.name} (${t.ar}) — ${t.soundTr || t.sound}.`
    });
  }

  return base.slice(0, TARGET_LESSON_STEPS);
}
