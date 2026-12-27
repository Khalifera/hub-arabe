// Motor de Lições v6.0 — Curva em 3 Atos, 4 novos formatos (pairs, blank, word_bank, spot_letter),
// 70% foco no tema atual + 30% revisão espiral/SRS, zero spoilers e exatamente 10 tarefas por lição.
const TARGET_LESSON_STEPS = 10;

// Frases reais para completar lacuna (desbloqueadas por unidade e lição mínima)
const BLANK_BANK = [
  { minUnit: 1, minLesson: 5, pre: '', post: 'ا ر', opts: ['دَ', 'رَ', 'ا'], ans: 0, pt: 'lar / casa (dār)', explain: 'دَار (dār) = lar / casa.', hint: 'Qual letra abre a palavra “dār”?' },
  { minUnit: 1, minLesson: 9, pre: 'بَ', post: 'ب', opts: ['ا', 'و', 'ر', 'د'], ans: 0, pt: 'porta (bāb)', explain: 'بَاب (bāb) = porta.', hint: 'Vogal longa “ā” entre os dois ب.' },
  { minUnit: 1, minLesson: 7, pre: 'دُ', post: 'ر', opts: ['و', 'ا', 'د', 'ر'], ans: 0, pt: 'lares / casas (dūr)', explain: 'دُور (dūr) = lares / casas.', hint: 'Vogal longa “ū”.' },
  { minUnit: 2, minLesson: 3, pre: 'بَ', post: 'تٌ', opts: ['يْ', 'نْ', 'ا', 'و'], ans: 0, pt: 'casa (bayt)', explain: 'بَيْتٌ (bayt) = casa.', hint: '2 pontos embaixo no meio.' },
  { minUnit: 2, minLesson: 4, pre: 'بِ', post: 'تٌ', opts: ['نْ', 'يْ', 'رْ', 'بْ'], ans: 0, pt: 'menina / filha (bint)', explain: 'بِنْتٌ (bint) = menina / filha.', hint: '1 ponto em cima no meio.' },
  { minUnit: 2, minLesson: 7, pre: 'دَ', post: 'سٌ', opts: ['رْ', 'يْ', 'نْ', 'و'], ans: 0, pt: 'lição / aula (dars)', explain: 'دَرْسٌ (dars) = lição / aula.', hint: 'A letra “r” teimosa.' },
  { minUnit: 4, minLesson: 3, pre: 'سَ', post: 'مٌ', opts: ['لَا', 'بَا', 'دَا', 'رَا'], ans: 0, pt: 'paz (salām)', explain: 'سَلَامٌ (salām) = paz.', hint: 'Ligadura Lām + Alif.' },
  { minUnit: 3, minLesson: 1, pre: 'صَ', post: 'حٌ', opts: ['بَا', 'نَا', 'تَا', 'دَا'], ans: 0, pt: 'manhã (ṣabāḥ)', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.', hint: 'Começa com Bāʾ + Alif.' },
  { minUnit: 3, minLesson: 11, pre: 'كِ', post: 'بٌ', opts: ['تَا', 'بَا', 'سَا', 'نَا'], ans: 0, pt: 'livro (kitāb)', explain: 'كِتَابٌ (kitāb) = livro.', hint: 'Sílaba “tā”.' },
  { minUnit: 4, minLesson: 1, pre: 'كَ', post: 'يم', opts: ['رِ', 'بِ', 'دِ', 'مِ'], ans: 0, pt: 'Karim (nome próprio)', explain: 'كَرِيم (Karīm) — nome próprio.', hint: 'Som de “r” vibrante com kasra.' },
  { minUnit: 6, minLesson: 7, pre: 'الْبَيْتُ', post: '', opts: ['كَبِيرٌ', 'كَبِيرَةٌ', 'مِنْ'], ans: 0, pt: 'A casa é grande.', explain: 'الْبَيْتُ كَبِيرٌ = a casa é grande (masc.).', hint: 'بَيْتٌ é masculino!' },
  { minUnit: 6, minLesson: 10, pre: 'الْكِتَابُ', post: '', opts: ['جَدِيدٌ', 'جَدِيدَةٌ', 'فِي'], ans: 0, pt: 'O livro é novo.', explain: 'الْكِتَابُ جَدِيدٌ = o livro é novo.', hint: 'كِتَابٌ não termina com ة.' },
  { minUnit: 7, minLesson: 7, pre: 'الْمَدِينَةُ', post: '', opts: ['جَمِيلَةٌ', 'جَمِيلٌ', 'أَنَا'], ans: 0, pt: 'A cidade é bonita.', explain: 'الْمَدِينَةُ جَمِيلَةٌ = a cidade é bonita (fem.).', hint: 'Observe o ة no fim de مَدِينَةٌ.' },
  { minUnit: 7, minLesson: 8, pre: 'الْغُرْفَةُ', post: '', opts: ['صَغِيرَةٌ', 'صَغِيرٌ', 'نَحْنُ'], ans: 0, pt: 'O quarto é pequeno.', explain: 'الْغُرْفَةُ صَغِيرَةٌ = o quarto é pequeno.', hint: 'غُرْفَةٌ é feminina.' },
  { minUnit: 8, minLesson: 6, pre: 'أَنَا', post: 'الْبَرَازِيلِ', opts: ['مِنَ', 'فِي', 'أَوْ', 'لَا'], ans: 0, pt: 'Eu sou do Brasil.', explain: 'أَنَا مِنَ الْبَرَازِيلِ = eu sou do Brasil.', hint: 'Preposição “de / vindo de”.' },
  { minUnit: 9, minLesson: 1, pre: 'مَا', post: '؟', opts: ['اسْمُكَ', 'بَيْتِي', 'مِنْ'], ans: 0, pt: 'Qual é o seu nome?', explain: 'مَا اسْمُكَ؟ = qual é o seu nome?', hint: 'Pergunta de apresentação.' },
  { minUnit: 10, minLesson: 1, pre: 'صَبَاحُ الْخَيْرِ ← صَبَاحُ', post: '', opts: ['النُّورِ', 'السُّوقِ', 'الْبَيْتِ'], ans: 0, pt: 'Bom dia! ← Manhã de luz!', explain: 'صَبَاحُ النُّورِ = manhã de luz!', hint: 'Resposta poética a bom dia.' },
  { minUnit: 11, minLesson: 1, pre: 'أَنَا', post: 'الْمَطْعَمِ', opts: ['فِي', 'مِنَ', 'لَا', 'كَمْ'], ans: 0, pt: 'Estou no restaurante.', explain: 'أَنَا فِي الْمَطْعَمِ = estou no restaurante.', hint: 'Preposição “em / dentro”.' },
  { minUnit: 12, minLesson: 1, pre: '', post: 'قَهْوَةً مِنْ فَضْلِكَ', opts: ['أُرِيدُ', 'أَنَا', 'مَا', 'أَيْنَ'], ans: 0, pt: 'Quero um café, por favor.', explain: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ = quero um café, por favor.', hint: 'Verbo “eu quero”.' },
  { minUnit: 13, minLesson: 1, pre: 'أَنَا', post: 'الْعَرَبِيَّةَ', opts: ['أَدْرُسُ', 'أَشْرَبُ', 'مِصْرُ'], ans: 0, pt: 'Eu estudo árabe.', explain: 'أَدْرُسُ الْعَرَبِيَّةَ = eu estudo árabe.', hint: 'Raiz د-ر-س (estudar).' },
  { minUnit: 15, minLesson: 1, pre: 'كُتُبٌ', post: '', opts: ['جَدِيدَةٌ', 'جَدِيدٌ', 'بَيْتٌ'], ans: 0, pt: 'Livros novos.', explain: 'Plural de coisas usa adjetivo feminino singular!', hint: 'كُتُبٌ é plural não humano.' },
  { minUnit: 16, minLesson: 1, pre: 'أَمْسِ', post: 'شَايًا', opts: ['شَرِبْتُ', 'أَشْرَبُ', 'مِائَةٌ'], ans: 0, pt: 'Ontem bebi chá.', explain: 'أَمْسِ شَرِبْتُ شَايًا = ontem bebi chá.', hint: 'أَمْسِ pede passado (sufixo ـتُ).' },
  { minUnit: 17, minLesson: 1, pre: 'أَيْنَ', post: '؟', opts: ['الْفُنْدُقُ', 'غَالِي', 'نَعَمْ'], ans: 0, pt: 'Onde fica o hotel?', explain: 'أَيْنَ الْفُنْدُقُ؟ = onde fica o hotel?', hint: 'Substantivo de lugar.' },
  { minUnit: 18, minLesson: 1, pre: '', post: 'فَهِمْتُ', opts: ['مَا', 'لَا', 'فِي'], ans: 0, pt: 'Não entendi.', explain: 'مَا فَهِمْتُ = não entendi (passado usa مَا).', hint: 'Qual partícula nega o passado?' }
];

// Frases para Word Bank (tradução em blocos PT-BR ou montagem árabe)
const WORD_BANK_DATA = [
  { minUnit: 6, minLesson: 7, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['A', 'casa', 'é', 'grande', 'porta', 'pequena'], answer: ['A', 'casa', 'é', 'grande'], explain: 'الْبَيْتُ كَبِيرٌ = A casa é grande.' },
  { minUnit: 6, minLesson: 10, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْكِتَابُ جَمِيلٌ', tiles: ['O', 'livro', 'é', 'bonito', 'novo', 'casa'], answer: ['O', 'livro', 'é', 'bonito'], explain: 'الْكِتَابُ جَمِيلٌ = O livro é bonito.' },
  { minUnit: 7, minLesson: 6, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْمَدْرَسَةُ جَدِيدَةٌ', tiles: ['A', 'escola', 'é', 'nova', 'cidade', 'velha'], answer: ['A', 'escola', 'é', 'nova'], explain: 'الْمَدْرَسَةُ جَدِيدَةٌ = A escola é nova.' },
  { minUnit: 8, minLesson: 6, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tiles: ['Eu', 'sou', 'do', 'Brasil', 'Egito', 'no'], answer: ['Eu', 'sou', 'do', 'Brasil'], explain: 'أَنَا مِنَ الْبَرَازِيلِ = Eu sou do Brasil.' },
  { minUnit: 9, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'عَائِلَتِي كَبِيرَةٌ', tiles: ['Minha', 'família', 'é', 'grande', 'casa', 'pequena'], answer: ['Minha', 'família', 'é', 'grande'], explain: 'عَائِلَتِي كَبِيرَةٌ = Minha família é grande.' },
  { minUnit: 11, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَنَا فِي الْمَطْعَمِ', tiles: ['Estou', 'no', 'restaurante', 'do', 'mercado'], answer: ['Estou', 'no', 'restaurante'], explain: 'أَنَا فِي الْمَطْعَمِ = Estou no restaurante.' },
  { minUnit: 12, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', tiles: ['Quero', 'um', 'café,', 'por', 'favor', 'chá,'], answer: ['Quero', 'um', 'café,', 'por', 'favor'], explain: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ = Quero um café, por favor.' },
  { minUnit: 13, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَدْرُسُ الْعَرَبِيَّةَ', tiles: ['Eu', 'estudo', 'árabe', 'bebo', 'café'], answer: ['Eu', 'estudo', 'árabe'], explain: 'أَدْرُسُ الْعَرَبِيَّةَ = Eu estudo árabe.' },
  { minUnit: 16, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَمْسِ دَرَسْتُ', tiles: ['Ontem', 'eu', 'estudei', 'amanhã', 'fui'], answer: ['Ontem', 'eu', 'estudei'], explain: 'أَمْسِ دَرَسْتُ = Ontem eu estudei.' },
  { minUnit: 18, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'لَا أَفْهَمُ', tiles: ['Eu', 'não', 'entendo', 'quero', 'sim'], answer: ['Eu', 'não', 'entendo'], explain: 'لَا أَفْهَمُ = Eu não entendo.' }
];

// Palavras reais ricas para o exercício spot_letter (caça à letra na forma cursiva)
const SPOT_WORDS = [
  { minUnit: 1, minLesson: 9, word: 'بَاب', plain: 'باب', tr: 'bāb' },
  { minUnit: 1, minLesson: 5, word: 'دَار', plain: 'دار', tr: 'dār' },
  { minUnit: 1, minLesson: 7, word: 'دُور', plain: 'دور', tr: 'dūr' },
  { minUnit: 2, minLesson: 1, word: 'بَيْتٌ', plain: 'بيت', tr: 'bayt' },
  { minUnit: 2, minLesson: 1, word: 'بِنْتٌ', plain: 'بنت', tr: 'bint' },
  { minUnit: 2, minLesson: 1, word: 'دَرْسٌ', plain: 'درس', tr: 'dars' },
  { minUnit: 2, minLesson: 1, word: 'سَلَامٌ', plain: 'سلام', tr: 'salām' },
  { minUnit: 2, minLesson: 1, word: 'شَمْسٌ', plain: 'شمس', tr: 'shams' },
  { minUnit: 2, minLesson: 1, word: 'خُبْزٌ', plain: 'خبز', tr: 'khubz' },
  { minUnit: 2, minLesson: 1, word: 'جَمِيلٌ', plain: 'جميل', tr: 'jamīl' },
  { minUnit: 3, minLesson: 1, word: 'صَبَاحٌ', plain: 'صباح', tr: 'ṣabāḥ' },
  { minUnit: 3, minLesson: 1, word: 'طَرِيقٌ', plain: 'طريق', tr: 'ṭarīq' },
  { minUnit: 3, minLesson: 1, word: 'قَهْوَةٌ', plain: 'قهوة', tr: 'qahwa' },
  { minUnit: 3, minLesson: 1, word: 'كِتَابٌ', plain: 'كتاب', tr: 'kitāb' },
  { minUnit: 4, minLesson: 1, word: 'مَدِينَةٌ', plain: 'مدينة', tr: 'madīna' },
  { minUnit: 5, minLesson: 1, word: 'مَكْتَبٌ', plain: 'مكتب', tr: 'maktab' },
  { minUnit: 6, minLesson: 1, word: 'مَدْرَسَةٌ', plain: 'مدرسة', tr: 'madrasa' },
  { minUnit: 11, minLesson: 1, word: 'مَطْعَمٌ', plain: 'مطعم', tr: 'maṭʿam' },
  { minUnit: 17, minLesson: 1, word: 'فُنْدُقٌ', plain: 'فندق', tr: 'funduq' }
];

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
  if (s.type === 'pairs') return 'pairs|' + (s.pairs || []).map(p => p.ar).join(',');
  if (s.type === 'blank') return `blank|${s.pre}|${s.post}|${s.opts[s.ans]}`;
  if (s.type === 'spot_letter') return `spot|${s.word}|${s.spotIdx}`;
  return `${s.type}|${String(s.prompt || '').trim()}|${String(s.ar || '').trim()}`;
}

// Destaca uma letra específica (com seus harakat) dentro da palavra árabe cursiva
function _splitWordForSpot(word, targetPlainIdx) {
  const chars = [...word];
  const groups = [];
  for (const ch of chars) {
    if (/[\u064B-\u065F\u0670]/.test(ch) && groups.length) {
      groups[groups.length - 1] += ch;
    } else {
      groups.push(ch);
    }
  }
  let baseCount = 0;
  for (let i = 0; i < groups.length; i++) {
    const base = _stripHarak(groups[i]);
    if (baseCount === targetPlainIdx) {
      return {
        before: groups.slice(0, i).join(''),
        mark: groups[i],
        after: groups.slice(i + 1).join(''),
        baseChar: base
      };
    }
    if (LETTER_MAP.has(base)) baseCount++;
  }
  return null;
}

function _hasAudio(ar) {
  return typeof lookupAudioSrc === 'function' ? !!lookupAudioSrc(ar) : true;
}

function _makePairsStep(unitLetters, unitWords, allLetters, allWords, rand) {
  const pairs = [];
  const usedAr = new Set();
  const pushPair = (ar, label, audioAr) => {
    if (!ar || usedAr.has(ar) || pairs.length >= 4) return;
    if (audioAr && !_hasAudio(audioAr)) return;
    usedAr.add(ar);
    pairs.push({ ar, label, audioAr: audioAr || ar });
  };
  // 70% foco na unidade atual
  for (const w of _seededShuffle(unitWords, rand)) {
    if (pairs.length >= 3) break;
    pushPair(w.ar, w.pt, w.ar);
  }
  for (const l of _seededShuffle(unitLetters, rand)) {
    if (pairs.length >= 4) break;
    pushPair(l.ar, l.soundTr || l.name, l.soundAr || l.ar);
  }
  // Completa com pool desbloqueado
  for (const w of _seededShuffle(allWords, rand)) {
    if (pairs.length >= 4) break;
    pushPair(w.ar, w.pt, w.ar);
  }
  for (const l of _seededShuffle(allLetters, rand)) {
    if (pairs.length >= 4) break;
    pushPair(l.ar, l.soundTr || l.name, l.soundAr || l.ar);
  }
  if (pairs.length < 3) return null;
  return {
    type: 'pairs',
    prompt: 'Combine cada item árabe com o som ou significado correspondente:',
    pairs,
    explain: 'Excelente! Associar pares fixa o som e a escrita ao mesmo tempo.'
  };
}

function buildLessonSteps(unit, lesson, lIdx) {
  const rand = _seededRand(_hashStr(lesson.id || `${unit.id}-${lIdx}`));
  const base = [];
  if (lesson.intro) base.push({ type: 'intro', ...lesson.intro, title: lesson.title });
  (lesson.steps || []).forEach(s => base.push({ ...s }));

  if (base.length >= TARGET_LESSON_STEPS) return base;

  const seen = new Set(base.map(_stepKey));

  // Coleta letras/palavras da UNIDADE atual (foco 70%) e cumulativas (revisão 30%)
  const unitLettersMap = new Map();
  const unitWordsMap = new Map();
  const allLettersMap = new Map();
  const allWordsMap = new Map();
  const priorSteps = [];

  for (const u of UNITS) {
    if (u.id > unit.id) break;
    const maxI = u.id === unit.id ? lIdx : u.lessons.length - 1;
    for (let i = 0; i <= maxI; i++) {
      const l = u.lessons[i];
      if (!l) continue;
      // Registra estritamente letras ensinadas (emblema + cartões teach de letras; a partir da U5 todas as 28 já estão liberadas)
      const letterSources = [l.emblem || ''];
      for (const s of (l.steps || [])) {
        if (s.type === 'teach' && s.ar) {
          const cleanTeach = _stripHarak(s.ar).replace(/[·\s/]/g, '');
          if (u.id >= 5 || cleanTeach.length <= 2) letterSources.push(s.ar);
        }
      }
      if (u.id >= 5) {
        for (const lt of AR_LETTERS) allLettersMap.set(lt.ar, lt);
      }
      for (const ch of letterSources.join(' ')) {
        if (LETTER_MAP.has(ch)) {
          allLettersMap.set(ch, LETTER_MAP.get(ch));
          if (u.id === unit.id) unitLettersMap.set(ch, LETTER_MAP.get(ch));
        }
      }
      const txt = [l.title || '', l.intro?.ar || '', ...(l.steps || []).map(s => s.ar || '')].join(' ');
      if (typeof AR_VOCAB !== 'undefined') {
        const plainTxt = _stripHarak(txt);
        for (const v of AR_VOCAB) {
          if (v.ar.includes('/') || v.ar.includes('(')) continue;
          const vp = _stripHarak(v.plain || v.ar);
          const allCharsTaught = unit.id >= 5 || [...vp].every(c => !LETTER_MAP.has(c) || allLettersMap.has(c));
          if (vp.length >= 2 && plainTxt.includes(vp) && allCharsTaught && _hasAudio(v.ar)) {
            allWordsMap.set(vp, v);
            if (u.id === unit.id) unitWordsMap.set(vp, v);
          }
        }
      }
      if (!(u.id === unit.id && i === lIdx)) {
        for (const s of (l.steps || [])) {
          if (s.type === 'mc' || s.type === 'audio_mc' || s.type === 'input' || s.type === 'tile') {
            const optsAr = (s.opts || []).join(' ');
            const okLetters = unit.id >= 5 || [..._stripHarak(optsAr)].every(c => !LETTER_MAP.has(c) || allLettersMap.has(c));
            if (okLetters) priorSteps.push({ ...s });
          }
        }
      }
    }
  }

  const unitLetters = [...unitLettersMap.values()];
  const allLetters = [...allLettersMap.values()];
  const unitWords = [...unitWordsMap.values()];
  const allWords = [...allWordsMap.values()];
  const distractorLetters = allLetters.length >= 2 ? allLetters : AR_LETTERS;
  const isUnlocked = item => item.minUnit < unit.id || (item.minUnit === unit.id && (item.minLesson || 1) <= lIdx + 1);
  const usesOnlyTaughtLetters = str => unit.id >= 5 || [..._stripHarak(str)].every(c => !LETTER_MAP.has(c) || allLettersMap.has(c));

  // Buckets por tipo cognitivo para garantir curva em 3 atos (sem repetir o mesmo tipo seguido!)
  const act2Pool = { audio: [], spot: [], blank: [], mc: [] };
  const act3Pool = { prod: [] };

  // 1) spot_letter (caça à letra em palavra real — somente palavras cujas letras já foram ensinadas)
  const availSpots = _seededShuffle(SPOT_WORDS.filter(sw => isUnlocked(sw) && usesOnlyTaughtLetters(sw.word)), rand);
  for (const sw of availSpots.slice(0, 4)) {
    const plainLetters = [..._stripHarak(sw.word)].filter(c => LETTER_MAP.has(c));
    if (!plainLetters.length) continue;
    const pickIdx = Math.floor(rand() * plainLetters.length);
    const sp = _splitWordForSpot(sw.word, pickIdx);
    if (!sp || !LETTER_MAP.has(sp.baseChar)) continue;
    const target = LETTER_MAP.get(sp.baseChar);
    const dist = _seededShuffle(distractorLetters.filter(x => x.ar !== target.ar), rand).slice(0, 3);
    const optsL = _seededShuffle([target, ...dist], rand);
    act2Pool.spot.push({
      type: 'spot_letter',
      prompt: 'Qual letra aparece destacada dentro desta palavra?',
      ar: sw.word,
      word: sw.word,
      spotIdx: pickIdx,
      spotBefore: sp.before,
      spotMark: sp.mark,
      spotAfter: sp.after,
      opts: optsL.map(o => o.ar),
      ans: optsL.findIndex(o => o.ar === target.ar),
      hint: `Observe a posição e os pontos: som de “${target.soundTr || target.sound}”.`,
      explain: `Na palavra ${sw.word} (${sw.tr}), a letra destacada é ${target.ar} (${target.name} — ${target.soundTr || target.sound}).`
    });
  }

  // 2) blank (completar lacuna em frase real — garante que nenhuma letra não ensinada apareça)
  const availBlanks = _seededShuffle(BLANK_BANK.filter(b => isUnlocked(b) && usesOnlyTaughtLetters(`${b.pre}${b.post}${b.opts.join('')}`)), rand);
  for (const b of availBlanks.slice(0, 4)) {
    act2Pool.blank.push({
      type: 'blank',
      prompt: 'Complete a lacuna com a opção correta:',
      ar: `${b.pre} ${b.post}`.trim(),
      pt: b.pt || '',
      pre: b.pre,
      post: b.post,
      opts: b.opts.slice(),
      ans: b.ans,
      hint: b.hint,
      explain: b.explain
    });
  }

  // 3) word_bank + input + tile (produção ativa — Ato 3)
  const availWB = _seededShuffle(WORD_BANK_DATA.filter(w => isUnlocked(w) && _hasAudio(w.ar)), rand);
  for (const wb of availWB.slice(0, 2)) {
    act3Pool.prod.push({
      type: 'word_bank',
      dir: wb.dir || 'ltr',
      prompt: wb.prompt,
      ar: wb.ar,
      tiles: wb.tiles.slice(),
      answer: wb.answer.slice(),
      explain: wb.explain
    });
  }
  const prodWords = _seededShuffle(unitWords.length ? unitWords : allWords, rand).slice(0, 2);
  for (const w of prodWords) {
    const cleanTr = (w.tr || '').toLowerCase().replace(/[āàáâã]/g, 'a').replace(/[īìíî]/g, 'i').replace(/[ūùúû]/g, 'u').replace(/[ḥṣḍṭẓʿʾ'`\-.\s]/g, '');
    if (cleanTr.length >= 2) {
      act3Pool.prod.push({
        type: 'input',
        prompt: 'Ouça e digite a transliteração simples da palavra:',
        ar: w.ar,
        accept: [cleanTr, w.tr],
        placeholder: 'Ex: salam',
        hint: `Significa “${w.pt}”.`,
        explain: `${w.ar} (${w.tr}) = ${w.pt}.`
      });
    }
  }

  // 4) audio_mc + mc (com opções desbloqueadas, priorizando 70% unidade atual!)
  const focusLetters = _seededShuffle([...unitLetters, ..._seededShuffle(allLetters, rand).slice(0, 2)], rand);
  for (const target of focusLetters.slice(0, 5)) {
    if (distractorLetters.length < 2) break;
    const dist = _seededShuffle(distractorLetters.filter(x => x.ar !== target.ar), rand).slice(0, 3);
    const optsL = _seededShuffle([target, ...dist], rand);
    if (_hasAudio(target.soundAr || target.ar)) {
      act2Pool.audio.push({
        type: 'audio_mc',
        prompt: 'Ouça o som e escolha a letra correspondente:',
        ar: target.soundAr || target.ar,
        _targetKey: `L:${target.ar}`,
        opts: optsL.map(o => o.ar),
        ans: optsL.findIndex(o => o.ar === target.ar),
        hint: target.tip.split('.')[0] + '.',
        explain: `${target.name} (${target.ar}) — som: ${target.soundTr || target.sound}.`
      });
    }
    act2Pool.mc.push({
      type: 'mc',
      prompt: `Qual letra representa o som “${target.soundTr || target.sound}”?`,
      ar: '؟',
      _targetKey: `L:${target.ar}`,
      opts: optsL.map(o => o.ar),
      ans: optsL.findIndex(o => o.ar === target.ar),
      hint: target.tip.split('.')[0] + '.',
      explain: `${target.name} (${target.ar}) — ${target.tip}`
    });
  }

  const focusWords = _seededShuffle([...unitWords, ..._seededShuffle(allWords, rand).slice(0, 2)], rand);
  for (const w of focusWords.slice(0, 4)) {
    const wPool = allWords.length >= 4 ? allWords : (typeof AR_VOCAB !== 'undefined' ? AR_VOCAB.filter(v => !v.ar.includes('/') && !v.ar.includes('(')) : []);
    if (wPool.length < 3) break;
    const dist = _seededShuffle(wPool.filter(x => x.plain !== w.plain), rand).slice(0, 3);
    const optsW = _seededShuffle([w, ...dist], rand);
    act2Pool.audio.push({
      type: 'audio_mc',
      prompt: 'Ouça a palavra e aponte a escrita correta:',
      ar: w.ar,
      _targetKey: `W:${w.plain}`,
      opts: optsW.map(o => o.ar),
      ans: optsW.findIndex(o => o.plain === w.plain),
      hint: `Significa “${w.pt}”.`,
      explain: `${w.ar} (${w.tr}) = ${w.pt}.`
    });
    act2Pool.mc.push({
      type: 'mc',
      prompt: 'O que significa a palavra abaixo?',
      ar: w.ar,
      _targetKey: `W:${w.plain}`,
      opts: optsW.map(o => o.pt),
      ans: optsW.findIndex(o => o.plain === w.plain),
      hint: w.spoken || `Começa com o som “${(w.tr || '').slice(0, 2)}”.`,
      explain: `${w.ar} (${w.tr}) = ${w.pt}.`
    });
  }

  // Reserva o último slot (Passo 10) para `pairs` quando houver >= 3 itens
  const pairsStep = _makePairsStep(unitLetters, unitWords, allLetters, allWords, rand);
  const fillTarget = pairsStep ? TARGET_LESSON_STEPS - 1 : TARGET_LESSON_STEPS;
  const usedTargetKeys = new Set();
  for (const s of base) {
    if ((s.type === 'audio_mc' || s.type === 'mc') && s.ar && s.ar !== '؟') {
      usedTargetKeys.add(`L:${_stripHarak(s.ar)}`);
      usedTargetKeys.add(`W:${_stripHarak(s.ar)}`);
    }
  }

  const tryAdd = (st, allowDupTarget = false) => {
    if (!st || base.length >= fillTarget) return false;
    const k = _stepKey(st);
    if (seen.has(k)) return false;
    if (!allowDupTarget && st._targetKey && usedTargetKeys.has(st._targetKey)) return false;
    seen.add(k);
    if (st._targetKey) usedTargetKeys.add(st._targetKey);
    base.push(st);
    return true;
  };

  // Ato 2: alternância estrita entre audio, spot, blank e mc (evita repetir o mesmo tipo seguido!)
  const ring = [act2Pool.audio, act2Pool.spot, act2Pool.blank, act2Pool.audio, act2Pool.mc, act2Pool.spot];
  let rIdx = 0, stuck = 0;
  while (base.length < Math.min(fillTarget, 7) && stuck < 18) {
    const lastType = base[base.length - 1]?.type;
    const bucket = ring[rIdx % ring.length];
    rIdx++;
    const cand = bucket.find(c => !seen.has(_stepKey(c)) && c.type !== lastType && (!c._targetKey || !usedTargetKeys.has(c._targetKey)));
    if (cand && tryAdd(cand)) { stuck = 0; } else { stuck++; }
  }

  // Ato 3: produção ativa (word_bank / input / tile)
  for (const p of act3Pool.prod) {
    if (base.length >= fillTarget) break;
    tryAdd(p);
  }

  // Completa qualquer slot restante alternando os pools restantes + revisão espiral
  const leftovers = _seededShuffle([
    ...act2Pool.audio, ...act2Pool.spot, ...act2Pool.blank, ...act2Pool.mc, ...priorSteps
  ], rand);
  for (const c of leftovers) {
    if (base.length >= fillTarget) break;
    if (c.type !== base[base.length - 1]?.type) tryAdd(c);
  }
  for (const c of leftovers) {
    if (base.length >= fillTarget) break;
    tryAdd(c, true);
  }

  // Passo 10: fechamento dinâmico com `pairs`!
  if (pairsStep) base.push(pairsStep);

  return base.slice(0, TARGET_LESSON_STEPS);
}
