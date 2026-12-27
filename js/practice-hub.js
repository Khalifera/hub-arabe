// Hub de Letras & Central de Prática fora da Trilha (estilo Duolingo Practice Hub + Stories)
const AR_MISTAKES_KEY = 'hub_ar_mistakes_v3';
const AR_LETTERS_MAST_KEY = 'hub_ar_letters_v3';
const AR_STORIES_DONE_KEY = 'hub_ar_stories_done_v1';

function loadStoriesDone() {
  try { return JSON.parse(localStorage.getItem(AR_STORIES_DONE_KEY) || '{}'); }
  catch (e) { return {}; }
}
function markStoryDone(id) {
  if (!id) return;
  const d = loadStoriesDone();
  d[id] = true;
  try { localStorage.setItem(AR_STORIES_DONE_KEY, JSON.stringify(d)); } catch (e) {}
}

// Descobre letras e vocabulário já desbloqueados pelo progresso do aluno na trilha (com piso amigável para iniciantes)
function getUnlockedPracticePool() {
  const doneMap = typeof loadDoneLessons === 'function' ? loadDoneLessons() : {};
  let maxUnitId = 1;
  if (typeof UNITS !== 'undefined' && Array.isArray(UNITS)) {
    for (const u of UNITS) {
      if (u.lessons.some(l => doneMap[l.id])) maxUnitId = Math.max(maxUnitId, u.id);
      if (u.lessons.every(l => doneMap[l.id])) maxUnitId = Math.max(maxUnitId, u.id + 1);
    }
  }
  const lettersSet = new Set();
  const wordsPlainSet = new Set();
  if (typeof UNITS !== 'undefined' && Array.isArray(UNITS)) {
    for (const u of UNITS) {
      if (u.id > maxUnitId) break;
      for (const l of u.lessons) {
        if (l.emblem && LETTER_MAP.has(l.emblem)) lettersSet.add(l.emblem);
        for (const s of (l.steps || [])) {
          if (s.type === 'teach' && s.ar) {
            for (const ch of s.ar) if (LETTER_MAP.has(ch)) lettersSet.add(ch);
          }
          if (s.ar && typeof stripHarakat === 'function') {
            const p = stripHarakat(s.ar);
            if (p.length >= 2) wordsPlainSet.add(p);
          }
        }
      }
    }
  }
  if (maxUnitId >= 5) AR_LETTERS.forEach(l => lettersSet.add(l.ar));
  const letters = AR_LETTERS.filter(l => lettersSet.has(l.ar));
  const cleanVocab = AR_VOCAB.filter(v => !v.ar.includes('/') && !v.ar.includes('('));
  let vocab = cleanVocab.filter(v => {
    const vp = typeof stripHarakat === 'function' ? stripHarakat(v.plain || v.ar) : v.plain;
    if (wordsPlainSet.has(vp)) return true;
    return maxUnitId >= 5 ? Number(v.level || 1) <= (maxUnitId >= 12 ? 3 : 2) : [...vp].every(c => !LETTER_MAP.has(c) || lettersSet.has(c));
  });
  if (vocab.length < 6) {
    const lvl1 = cleanVocab.filter(v => Number(v.level || 1) === 1);
    vocab = [...new Map([...vocab, ...lvl1].map(v => [v.plain, v])).values()].slice(0, Math.max(8, vocab.length));
  }
  return {
    maxUnitId,
    letters: letters.length >= 4 ? letters : AR_LETTERS.slice(0, 6),
    vocab: vocab.length >= 6 ? vocab : cleanVocab.slice(0, 8)
  };
}

function loadMistakes() {
  try { return JSON.parse(localStorage.getItem(AR_MISTAKES_KEY) || '[]'); }
  catch (e) { return []; }
}
function saveMistakes(list) {
  try { localStorage.setItem(AR_MISTAKES_KEY, JSON.stringify(list.slice(-30))); } catch (e) {}
}
function recordMistake(step) {
  if (!step || !step.prompt) return;
  const list = loadMistakes();
  const key = `${step.type}|${step.prompt}|${step.ar || ''}`;
  if (!list.some(x => x._k === key)) {
    list.push({ ...step, _k: key });
    saveMistakes(list);
  }
}
function clearMistake(step) {
  if (!step || !step._k) return;
  const list = loadMistakes().filter(x => x._k !== step._k);
  saveMistakes(list);
}

function loadLetterMastery() {
  try { return JSON.parse(localStorage.getItem(AR_LETTERS_MAST_KEY) || '{}'); }
  catch (e) { return {}; }
}
function bumpLetterMastery(ch, delta = 1) {
  const m = loadLetterMastery();
  m[ch] = Math.max(0, Math.min(5, (m[ch] || 0) + delta));
  try { localStorage.setItem(AR_LETTERS_MAST_KEY, JSON.stringify(m)); } catch (e) {}
}

// ==================== 3 MINI-HISTÓRIAS INTERATIVAS (DUOLINGO STORIES) ====================
const AR_STORIES = [
  {
    id: 'cafe',
    title: 'Um Café em Beirute',
    ar: 'فِي الْمَقْهَى',
    level: 'Nível 1',
    desc: 'Peça seu café, responda ao cumprimento e peça a conta.',
    lines: [
      { who: 'Garçom', ar: 'صَبَاحُ الْخَيْرِ! مَرْحَبًا بِكَ.', tr: 'ṣabāḥ al-khayr! marḥaban bik.', pt: 'Bom dia! Seja bem-vindo.' },
      { who: 'Você', ar: 'صَبَاحُ النُّورِ! شُكْرًا.', tr: 'ṣabāḥ an-nūr! shukran.', pt: 'Bom dia (manhã de luz)! Obrigado.' },
      { q: { prompt: 'Por que você respondeu com النُّورِ (a luz)?', opts: ['Porque é resposta tradicional a صَبَاحُ الْخَيْرِ', 'Porque pediu café', 'Porque vai embora'], ans: 0, explain: 'No mundo árabe, “bom dia” é sempre respondido poeticamente com “manhã de luz!”' } },
      { who: 'Garçom', ar: 'مَاذَا تُرِيدُ؟ قَهْوَةً أَمْ شَايًا؟', tr: 'mādhā turīdu? qahwatan am shāyan?', pt: 'O que você quer? Café ou chá?' },
      { who: 'Você', ar: 'أُرِيدُ قَهْوَةً بِدُونِ سُكَّرٍ، مِنْ فَضْلِكَ.', tr: 'urīdu qahwatan bidūn sukkar, min faḍlik.', pt: 'Quero um café sem açúcar, por favor.' },
      { who: 'Garçom', ar: 'تَفَضَّلْ! الْقَهْوَةُ جَيِّدَةٌ جِدًّا.', tr: 'tafaḍḍal! al-qahwa jayyida jiddan.', pt: 'Aqui está! O café está muito bom.' },
      { who: 'Você', ar: 'مُمْتَازٌ! الْحِسَابُ لَوْ سَمَحْتَ.', tr: 'mumtāz! al-ḥisāb law samaḥt.', pt: 'Excelente! A conta, por favor.' },
      { q: { prompt: 'O que o cliente pediu no final?', opts: ['Mais açúcar', 'A conta', 'Um livro'], ans: 1, explain: 'الْحِسَاب (al-ḥisāb) = a conta.' } }
    ]
  },
  {
    id: 'souq',
    title: 'No Souq do Cairo',
    ar: 'فِي السُّوقِ',
    level: 'Nível 2',
    desc: 'Pergunte preços, descubra um desconto e pratique números orientais.',
    lines: [
      { who: 'Vendedor', ar: 'أَهْلًا وَسَهْلًا! مَاذَا تُرِيدُ؟', tr: 'ahlan wa sahlan! mādhā turīdu?', pt: 'Bem-vindo! O que procura?' },
      { who: 'Você', ar: 'هٰذَا جَمِيلٌ جِدًّا. بِكَمْ هٰذَا؟', tr: 'hādhā jamīl jiddan. bi-kam hādhā?', pt: 'Isto é muito bonito. Quanto custa isto?' },
      { who: 'Vendedor', ar: 'بِمِائَةٍ وَخَمْسِينَ.', tr: 'bi-miʾa wa khamsīn.', pt: 'Por cento e cinquenta (١٥٠).' },
      { q: { prompt: 'Qual valor o vendedor disse?', opts: ['50 (٥٠)', '100 (١٠٠)', '150 (١٥٠)'], ans: 2, explain: 'مِائَة (100) + خَمْسِينَ (50) = 150!' } },
      { who: 'Você', ar: 'غَالِي شُوَيَّة!', tr: 'ghālī shuwayya!', pt: 'Está um pouco caro!' },
      { who: 'Vendedor', ar: 'طَيِّبْ! بِمِائَةٍ لَكَ.', tr: 'ṭayyib! bi-miʾa lak.', pt: 'Tudo bem! Por cem (١٠٠) para você.' },
      { who: 'Você', ar: 'شُكْرًا! مَعَ السَّلَامَةِ.', tr: 'shukran! maʿa s-salāma.', pt: 'Obrigado! Tchau.' },
      { q: { prompt: 'O vendedor aceitou baixar o preço para quanto?', opts: ['20', '100', '200'], ans: 1, explain: 'مِائَة (miʾa / miyya) = 100.' } }
    ]
  },
  {
    id: 'friend',
    title: 'O Novo Amigo',
    ar: 'صَدِيقٌ جَدِيدٌ',
    level: 'Nível 1',
    desc: 'Apresente-se, diga de onde é e combine de estudar árabe.',
    lines: [
      { who: 'Karim', ar: 'مَرْحَبًا! أَنَا كَرِيم. مَا اسْمُكَ؟', tr: 'marḥaban! anā Karīm. mā ismuka?', pt: 'Olá! Eu sou Karim. Qual o seu nome?' },
      { who: 'Você', ar: 'أَنَا مِنَ الْبَرَازِيلِ. تَشَرَّفْنَا!', tr: 'anā mina l-barāzīl. tasharrafnā!', pt: 'Eu sou do Brasil. Muito prazer!' },
      { who: 'Karim', ar: 'هَلْ تَدْرُسُ الْعَرَبِيَّةَ؟', tr: 'hal tadrusu l-ʿarabiyya?', pt: 'Você estuda árabe?' },
      { q: { prompt: 'O que Karim perguntou?', opts: ['Se você bebe café', 'Se você estuda árabe', 'Onde fica o mercado'], ans: 1, explain: 'تَدْرُسُ (tadrusu) vem da raiz د-ر-س (estudar).' } },
      { who: 'Você', ar: 'نَعَمْ! أَنَا أَدْرُسُ الْيَوْمَ.', tr: 'naʿam! anā adrusu l-yawm.', pt: 'Sim! Eu estou estudando hoje.' },
      { who: 'Karim', ar: 'مُمْتَازٌ! إِنْ شَاءَ اللهُ غَدًا نَشْرَبُ شَايًا.', tr: 'mumtāz! in shāʾa llāh ghadan nashrabu shāyan.', pt: 'Excelente! Se Deus quiser, amanhã bebemos chá.' },
      { q: { prompt: 'Quando eles vão beber chá?', opts: ['Hoje', 'Amanhã', 'Ontem'], ans: 1, explain: 'غَدًا (ghadan / na fala: bukrā) = amanhã.' } }
    ]
  },
  {
    id: 'hotel',
    title: 'Check-in no Hotel',
    ar: 'فِي الْفُنْدُقِ',
    level: 'Nível 2',
    desc: 'Peça um quarto, pergunte se é grande e combine o preço.',
    lines: [
      { who: 'Recepção', ar: 'مَسَاءُ الْخَيْرِ! أَهْلًا وَسَهْلًا.', tr: 'masāʾu l-khayr! ahlan wa sahlan.', pt: 'Boa noite! Seja bem-vindo.' },
      { who: 'Você', ar: 'مَسَاءُ النُّورِ! أُرِيدُ غُرْفَةً مِنْ فَضْلِكَ.', tr: 'masāʾu n-nūr! urīdu ghurfatan min faḍlik.', pt: 'Boa noite! Quero um quarto, por favor.' },
      { q: { prompt: 'O que você pediu na recepção?', opts: ['Um quarto', 'A conta', 'Um táxi'], ans: 0, explain: 'غُرْفَةٌ (ghurfa) = quarto.' } },
      { who: 'Recepção', ar: 'عِنْدَنَا غُرْفَةٌ كَبِيرَةٌ وَجَمِيلَةٌ.', tr: 'ʿindanā ghurfatun kabīratun wa jamīla.', pt: 'Temos um quarto grande e bonito.' },
      { who: 'Você', ar: 'مُمْتَازٌ! بِكَمِ الْغُرْفَةُ؟', tr: 'mumtāz! bi-kami l-ghurfa?', pt: 'Excelente! Quanto custa o quarto?' },
      { who: 'Recepção', ar: 'بِمِائَةٍ.', tr: 'bi-miʾa.', pt: 'Por cem (١٠٠).' },
      { q: { prompt: 'Qual é o valor do quarto?', opts: ['50', '100', '20'], ans: 1, explain: 'مِائَة (miʾa / miyya) = 100.' } }
    ]
  },
  {
    id: 'taxi',
    title: 'A Caminho do Aeroporto',
    ar: 'إِلَى الْمَطَارِ',
    level: 'Nível 2',
    desc: 'Pergunte direções, confirme o destino e agradeça ao motorista.',
    lines: [
      { who: 'Você', ar: 'مِنْ فَضْلِكَ، أُرِيدُ الذَّهَابَ إِلَى الْمَطَارِ.', tr: 'min faḍlik, urīdu dh-dhahāba ilā l-maṭār.', pt: 'Por favor, quero ir para o aeroporto.' },
      { who: 'Motorista', ar: 'طَيِّبْ! هَلْ أَنْتَ مِنَ الْبَرَازِيلِ؟', tr: 'ṭayyib! hal anta mina l-barāzīl?', pt: 'Tudo bem! Você é do Brasil?' },
      { q: { prompt: 'Para onde você pediu para ir?', opts: ['Ao hotel', 'Ao aeroporto', 'À escola'], ans: 1, explain: 'الْمَطَار (al-maṭār) = o aeroporto.' } },
      { who: 'Você', ar: 'نَعَمْ! أَنَا مِنَ الْبَرَازِيلِ.', tr: 'naʿam! anā mina l-barāzīl.', pt: 'Sim! Eu sou do Brasil.' },
      { who: 'Motorista', ar: 'مَرْحَبًا بِكَ فِي مِصْرَ!', tr: 'marḥaban bika fī miṣr!', pt: 'Bem-vindo ao Egito!' },
      { who: 'Você', ar: 'شُكْرًا! مَعَ السَّلَامَةِ.', tr: 'shukran! maʿa s-salāma.', pt: 'Obrigado! Tchau.' },
      { q: { prompt: 'Em qual país essa conversa acontece?', opts: ['Marrocos', 'Líbano', 'Egito'], ans: 2, explain: 'مِصْر (miṣr / maṣr) = Egito.' } }
    ]
  },
  {
    id: 'family',
    title: 'Almoço em Família',
    ar: 'عَلَى الْمَائِدَةِ',
    level: 'Nível 2',
    desc: 'Apresente sua família e pratique expressões calorosas à mesa.',
    lines: [
      { who: 'Hóspede', ar: 'السَّلَامُ عَلَيْكُمْ! كَيْفَ حَالُكَ؟', tr: 'as-salāmu ʿalaykum! kayfa ḥāluka?', pt: 'A paz esteja com você! Como vai?' },
      { who: 'Você', ar: 'وَعَلَيْكُمُ السَّلَامُ! هٰذَا أَبِي وَهٰذِهِ أُمِّي.', tr: 'wa ʿalaykumu s-salām! hādhā abī wa hādhihi ummī.', pt: 'E com você a paz! Este é meu pai e esta é minha mãe.' },
      { q: { prompt: 'Quem foi apresentado?', opts: ['Pai e mãe', 'Irmão e irmã', 'Professor e amigo'], ans: 0, explain: 'أَبِي = meu pai · أُمِّي = minha mãe.' } },
      { who: 'Mãe', ar: 'تَفَضَّلْ! هُنَا خُبْزٌ وَشَايٌ بِالنَّعْنَاعِ.', tr: 'tafaḍḍal! hunā khubzun wa shāyun bi-n-naʿnāʿ.', pt: 'Fique à vontade! Aqui há pão e chá com hortelã.' },
      { who: 'Hóspede', ar: 'شُكْرًا! الطَّعَامُ جَيِّدٌ جِدًّا.', tr: 'shukran! aṭ-ṭaʿāmu jayyidun jiddan.', pt: 'Obrigado! A comida está muito boa.' },
      { q: { prompt: 'Qual bebida foi oferecida?', opts: ['Café', 'Água', 'Chá com hortelã'], ans: 2, explain: 'شَاي بِالنَّعْنَاع = chá com hortelã.' } }
    ]
  },
  {
    id: 'bookshop',
    title: 'Na Livraria de Amã',
    ar: 'فِي الْمَكْتَبَةِ',
    level: 'Nível 3',
    desc: 'Fale sobre estudar árabe, livros novos e pratique o plural quebrado.',
    lines: [
      { who: 'Livreiro', ar: 'أَهْلًا! مَاذَا تُرِيدُ الْيَوْمَ؟', tr: 'ahlan! mādhā turīdu l-yawm?', pt: 'Olá! O que você procura hoje?' },
      { who: 'Você', ar: 'أَدْرُسُ الْعَرَبِيَّةَ وَأُرِيدُ كِتَابًا جَدِيدًا.', tr: 'adrusu l-ʿarabiyyata wa urīdu kitāban jadīdan.', pt: 'Estudo árabe e quero um livro novo.' },
      { q: { prompt: 'O que você está procurando?', opts: ['Um livro novo', 'Um quarto', 'Uma xícara'], ans: 0, explain: 'كِتَابٌ جَدِيدٌ = um livro novo.' } },
      { who: 'Livreiro', ar: 'هُنَا كُتُبٌ جَدِيدَةٌ وَمُمْتَازَةٌ.', tr: 'hunā kutubun jadīdatun wa mumtāza.', pt: 'Aqui há livros novos e excelentes.' },
      { who: 'Você', ar: 'هٰذَا رَخِيصٌ وَجَمِيلٌ! شُكْرًا.', tr: 'hādhā rakhīṣun wa jamīl! shukran.', pt: 'Este é barato e bonito! Obrigado.' },
      { q: { prompt: 'Por que o adjetivo está no feminino em كُتُبٌ جَدِيدَةٌ?', opts: ['Plural de objetos usa feminino singular', 'Porque livro é feminino'], ans: 0, explain: 'Regra de ouro: plurais não humanos concordam no feminino singular!' } }
    ]
  }
];

// ==================== ABA LETRAS (SCRIPT HUB ESTILO DUOLINGO) ====================
let SELECTED_LETTER_IDX = 0;

function renderLettersHub() {
  const box = $('lettersContent');
  if (!box) return;
  const mast = loadLetterMastery();
  const sel = AR_LETTERS[SELECTED_LETTER_IDX] || AR_LETTERS[0];
  const mastered = AR_LETTERS.filter(l => (mast[l.ar] || 0) >= 3).length;

  const tiles = AR_LETTERS.map((l, i) => {
    const lv = mast[l.ar] || 0;
    const pct = Math.round((lv / 5) * 100);
    return `<button type="button" class="script-tile${i === SELECTED_LETTER_IDX ? ' on' : ''}${l.nonConn ? ' stub' : ''}" onclick="selectScriptLetter(${i})" aria-label="${l.name} (${l.sound})">
      <span class="ar">${l.ar}</span>
      <span class="st-name">${l.name}</span>
      <span class="st-bar"><span style="width:${pct}%"></span></span>
    </button>`;
  }).join('');

  box.innerHTML = `
    <div class="hub-head">
      <div>
        <h2>Letras do Árabe</h2>
        <p class="muted-txt">Toque em qualquer letra para ouvir o som real, ver as 4 formas e treinar o traçado. ${mastered}/28 dominadas.</p>
      </div>
      <button type="button" class="bp" onclick="startLettersDrill()">Treinar Letras (+15 XP)</button>
    </div>

    <div class="script-inspector">
      <div class="si-main">
        <div class="ar ar-xl">${sel.ar}</div>
        <div>
          <div class="row" style="gap:6px">
            <h3>${sel.name}</h3>
            ${sel.nonConn ? '<span class="badge-stub">Teimosa</span>' : ''}
            <span class="badge-stub ${sel.sun ? 'badge-sun' : 'badge-moon'}">${sel.sun ? 'Solar' : 'Lunar'}</span>
          </div>
          <div class="tr">${sel.sound} · ${sel.ipa}</div>
          <p class="muted-txt" style="margin-top:4px;font-size:13px">${sel.tip}</p>
        </div>
        <div class="row" style="margin-left:auto">
          <span class="audio-pair">${audioBtn(sel.soundAr || sel.ar, 'Som (' + (sel.soundTr || sel.name) + ')', false)}${audioBtn(sel.soundAr || sel.ar, '0.7×', true)}</span>
          <button type="button" class="ba" onclick="openPracticeTool('draw', ${SELECTED_LETTER_IDX})">Traçar</button>
        </div>
      </div>
      <div class="si-forms" dir="rtl">
        <div><span class="ar ar-lg">${sel.ar}</span><span class="fl">Isolada</span></div>
        <div><span class="ar ar-lg">${sel.init}</span><span class="fl">Inicial</span></div>
        <div><span class="ar ar-lg">${sel.med}</span><span class="fl">Medial</span></div>
        <div><span class="ar ar-lg">${sel.fin}</span><span class="fl">Final</span></div>
      </div>
      <div class="spoke-box">
        <div class="card-hd"><span class="spoke-hd">Exemplo (${sel.ex.pt}) &amp; Fala</span>${audioBtn(sel.ex.ar, 'Exemplo')}</div>
        <span><span class="ar ar-inline">${sel.ex.ar}</span> <span class="tr">${sel.ex.tr}</span> — ${sel.spoken}</span>
      </div>
    </div>

    <div class="script-grid" dir="rtl">${tiles}</div>

    <div class="doc-block" style="margin-top:8px">
      <div class="card-hd"><h3>5 Formas da Hamza (pausa glotal)</h3><span class="pill">Categoria 2/6</span></div>
      <div class="char-sec-grid" dir="rtl">${[
        { ch: 'ء', tr: 'ʾ (solta)', ex: 'مَاءٌ' },
        { ch: 'أ', tr: 'ʾa / ʾu', ex: 'أَبٌ' },
        { ch: 'إ', tr: 'ʾi', ex: 'إِلَى' },
        { ch: 'ؤ', tr: 'ʾ sobre و', ex: 'سُؤَالٌ' },
        { ch: 'ئ', tr: 'ʾ sobre ي', ex: 'عَائِلَةٌ' }
      ].map(x => `<button type="button" class="char-sec-tile" onclick="speakAr('${escAttr(x.ex)}')" aria-label="Hamza ${x.ch}"><span class="ar ar-lg">${x.ch}</span><span class="st-name">${x.tr}</span></button>`).join('')}</div>
    </div>

    <div class="doc-block">
      <div class="card-hd"><h3>Ligaduras &amp; Sinais Finais</h3><span class="pill">Categoria 3/6</span></div>
      <div class="char-sec-grid" dir="rtl">${[
        { ch: 'لا', tr: 'lā (não)', ex: 'لا' },
        { ch: 'ة', tr: '-a / -at', ex: 'مَدِينَةٌ' },
        { ch: 'ى', tr: 'ā final', ex: 'عَلَى' }
      ].map(x => `<button type="button" class="char-sec-tile" onclick="speakAr('${escAttr(x.ex)}')"><span class="ar ar-lg">${x.ch}</span><span class="st-name">${x.tr}</span></button>`).join('')}</div>
    </div>

    <div class="doc-block">
      <div class="card-hd"><h3>Vogais Curtas (Harakat)</h3><span class="pill">Categoria 4/6</span></div>
      <div class="char-sec-grid" dir="rtl">${[
        { ch: 'بَ', tr: 'Fatḥa (a curto)', ex: 'بَ' },
        { ch: 'بِ', tr: 'Kasra (i curto)', ex: 'بِ' },
        { ch: 'بُ', tr: 'Ḍamma (u curto)', ex: 'بُ' }
      ].map(x => `<button type="button" class="char-sec-tile" onclick="speakAr('${escAttr(x.ex)}')"><span class="ar ar-lg">${x.ch}</span><span class="st-name">${x.tr}</span></button>`).join('')}</div>
    </div>

    <div class="doc-block">
      <div class="card-hd"><h3>Sinais Extras</h3><span class="pill">Categoria 5/6</span></div>
      <div class="char-sec-grid" dir="rtl">${[
        { ch: 'بْ', tr: 'Sukūn (pausa)', ex: 'مَكْتَبٌ' },
        { ch: 'بّ', tr: 'Shadda (dobra)', ex: 'مُعَلِّمٌ' },
        { ch: 'بًا', tr: '-an', ex: 'شُكْرًا' },
        { ch: 'بٍ', tr: '-in', ex: 'بَيْتٍ' },
        { ch: 'بٌ', tr: '-un', ex: 'كِتَابٌ' },
        { ch: 'آ', tr: 'Madda (ā)', ex: 'آ' }
      ].map(x => `<button type="button" class="char-sec-tile" onclick="speakAr('${escAttr(x.ex)}')"><span class="ar ar-lg">${x.ch}</span><span class="st-name">${x.tr}</span></button>`).join('')}</div>
    </div>

    <div class="doc-block">
      <div class="card-hd"><h3>Dígitos Orientais (٠–٩)</h3><span class="pill">Categoria 6/6</span></div>
      <div class="char-sec-grid" dir="ltr">${[
        ['٠', '0', 'صِفْرٌ'], ['١', '1', 'وَاحِدٌ'], ['٢', '2', 'اِثْنَانِ'], ['٣', '3', 'ثَلَاثَةٌ'], ['٤', '4', 'أَرْبَعَةٌ'],
        ['٥', '5', 'خَمْسَةٌ'], ['٦', '6', 'سِتَّةٌ'], ['٧', '7', 'سَبْعَةٌ'], ['٨', '8', 'ثَمَانِيَةٌ'], ['٩', '9', 'تِسْعَةٌ']
      ].map(([d, n, w]) => `<button type="button" class="char-sec-tile" onclick="speakAr('${w}')"><span class="ar ar-lg">${d}</span><span class="st-name">${n}</span></button>`).join('')}</div>
    </div>`;
}

function selectScriptLetter(i) {
  SELECTED_LETTER_IDX = i;
  const l = AR_LETTERS[i];
  renderLettersHub();
  if (l) {
    bumpLetterMastery(l.ar, 0);
    speakAr(l.soundAr || l.ar);
  }
}

function startLettersDrill() {
  const unlocked = getUnlockedPracticePool().letters;
  const pool = shuffle(unlocked).slice(0, 6);
  const steps = pool.map(target => {
    const dist = shuffle(unlocked.filter(x => x.id !== target.id)).slice(0, 3);
    const opts = shuffle([target, ...dist]);
    const form = pick(['init', 'med', 'fin']);
    const useAudio = Math.random() < 0.45;
    if (useAudio) {
      return {
        type: 'audio_mc',
        prompt: 'Ouça o som da letra e escolha qual é:',
        ar: target.soundAr || target.ar,
        opts: opts.map(o => `${o.ar} · ${o.name}`),
        ans: opts.findIndex(o => o.id === target.id),
        explain: `${target.name} (${target.ar}) — som: ${target.soundTr || target.sound} (ex.: ${target.ex.ar} = ${target.ex.pt}).`,
        _letter: target.ar
      };
    }
    const fLbl = form === 'init' ? 'inicial' : (form === 'med' ? 'medial' : 'final');
    return {
      type: 'mc',
      prompt: `Que letra aparece nesta forma ${fLbl}?`,
      ar: target[form],
      hideAudio: true,
      opts: opts.map(o => `${o.name} (${o.sound})`),
      ans: opts.findIndex(o => o.id === target.id),
      explain: `${target.name} (${target.ar}) — ${target.tip}`,
      _letter: target.ar
    };
  });
  launchPlayer({ title: 'Treino de Letras', reward: 15, steps, isDrill: true });
}

function showPracticeSubStage() {
  const gw = $('practiceGridWrap');
  if (gw) gw.classList.add('is-hidden');
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function closePracticeSubView() {
  stopMatchTimer();
  STORY_CUR = null;
  const sub = $('practiceSubStage');
  if (sub) sub.innerHTML = '';
  const gw = $('practiceGridWrap');
  if (gw) gw.classList.remove('is-hidden');
  renderPracticeHub();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

// ==================== CENTRAL DE PRÁTICA (FORA DA TRILHA) ====================
function renderPracticeHub() {
  const box = $('practiceHubContent');
  if (!box) return;
  const mistakes = loadMistakes().length;

  box.innerHTML = `
    <div id="practiceGridWrap" class="col" style="gap:18px">
    <div class="hub-head">
      <div>
        <h2>Central de Prática</h2>
        <p class="muted-txt">Treinos focados fora da trilha principal — reforce seus pontos fracos, ouvido e leitura real.</p>
      </div>
    </div>
    <div class="phub-grid">
      <button type="button" class="phub-card" onclick="startMistakesReview()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('target')}</span>${mistakes ? `<span class="badge-stub">${mistakes} pendentes</span>` : '<span class="pill">Em dia</span>'}</div>
        <h3>Revisão de Erros</h3>
        <p>Refaça exatamente as questões que você errou até zerar a fila.</p>
      </button>
      <button type="button" class="phub-card" onclick="startListeningDrill()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('headphones')}</span><span class="pill">Áudio real</span></div>
        <h3>Treino Auditivo</h3>
        <p>Ouça palavras e frases em velocidade normal e devagar (0.7×).</p>
      </button>
      <button type="button" class="phub-card" onclick="startMatchMadness()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('bolt')}</span><span class="pill">60s · +20 XP</span></div>
        <h3>Pares Relâmpago</h3>
        <p>Combine palavras árabes com suas traduções antes do tempo acabar.</p>
      </button>
      <button type="button" class="phub-card" onclick="openStoriesList()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('book')}</span><span class="pill">${AR_STORIES.length} histórias</span></div>
        <h3>Mini-Histórias</h3>
        <p>Diálogos interativos com áudio linha a linha e perguntas no meio.</p>
      </button>
      <button type="button" class="phub-card" onclick="startMinimalPairsDrill()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('wave')}</span><span class="pill">8 pares · +20 XP</span></div>
        <h3>Contraste de Sons</h3>
        <p>Afine o ouvido com pares difíceis (enfáticas, garganta e vogais).</p>
      </button>
      <button type="button" class="phub-card" onclick="startDictationDrill()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('keyboard')}</span><span class="pill">6 ditados · +20 XP</span></div>
        <h3>Ditado &amp; Escrita</h3>
        <p>Escute a palavra (normal ou 0.7×) e digite a transliteração.</p>
      </button>
      <button type="button" class="phub-card" onclick="startDialectQuiz()">
        <div class="phub-top"><span class="phub-ico">${iconSvg('globe')}</span><span class="pill">MSA × Rua</span></div>
        <h3>Desafio dos Dialetos</h3>
        <p>Compare o árabe formal com a fala real do Egito, Levante e Golfo.</p>
      </button>
      <button type="button" class="phub-card" onclick="openPracticeTool('draw')">
        <div class="phub-top"><span class="phub-ico">${iconSvg('pen')}</span><span class="pill">RTL</span></div>
        <h3>Caligrafia &amp; Construtor</h3>
        <p>Desenhe as 28 letras sobre o guia ou monte palavras com 4 formas.</p>
      </button>
      <button type="button" class="phub-card" onclick="openPracticeTool('roots')">
        <div class="phub-top"><span class="phub-ico">${iconSvg('root')}</span><span class="pill">6 raízes</span></div>
        <h3>Raízes &amp; Sem Harakat</h3>
        <p>Explore famílias de 3 letras e treine leitura sem vogais curtas.</p>
      </button>
    </div>
    </div>
    <div id="practiceSubStage" class="col"></div>`;
}

function startMistakesReview() {
  const list = loadMistakes();
  if (!list.length) {
    const sub = $('practiceSubStage');
    showPracticeSubStage();
    if (sub) sub.innerHTML = `<div class="empty-box"><span class="phub-ico">${iconSvg('spark')}</span><b>Zero erros pendentes!</b><p class="muted-txt">Quando você errar uma questão nas lições ou treinos, ela aparece automaticamente aqui.</p><div class="row" style="justify-content:center"><button type="button" class="ba" onclick="startListeningDrill()">Fazer Treino Auditivo</button><button type="button" class="bs" onclick="closePracticeSubView()">← Voltar para Praticar</button></div></div>`;
    return;
  }
  launchPlayer({ title: 'Revisão de Erros', reward: 15, steps: shuffle(list).slice(0, 6), isMistakeReview: true, isDrill: true });
}

function startListeningDrill() {
  const unlockedVocab = getUnlockedPracticePool().vocab;
  const pool = shuffle(unlockedVocab).slice(0, 6);
  const steps = pool.map(item => {
    const dist = shuffle(unlockedVocab.filter(v => v.plain !== item.plain)).slice(0, 3);
    const opts = shuffle([item, ...dist]);
    return {
      type: 'audio_mc',
      prompt: 'Ouça o áudio (normal ou devagar) e escolha a tradução:',
      ar: item.ar,
      opts: opts.map(o => o.pt),
      ans: opts.findIndex(o => o.plain === item.plain),
      explain: `${item.ar} (${item.tr}) = ${item.pt}. ${item.spoken}`
    };
  });
  launchPlayer({ title: 'Treino Auditivo', reward: 20, steps, isDrill: true });
}

function startMinimalPairsDrill() {
  const pairs = [
    { ar: 'سَا', opts: ['سَا', 'صَا'], ans: 0, explain: 'سَا (sā leve) × صَا (ṣā enfático).' },
    { ar: 'صَا', opts: ['سَا', 'صَا'], ans: 1, explain: 'صَا (ṣā enfático, língua recuada).' },
    { ar: 'دَا', opts: ['دَا', 'ضَا'], ans: 0, explain: 'دَا (dā leve) × ضَا (ḍā enfático).' },
    { ar: 'طَا', opts: ['تَا', 'طَا'], ans: 1, explain: 'طَا (ṭā enfático) × تَا (tā leve).' },
    { ar: 'حَا', opts: ['حَا', 'هَا'], ans: 0, explain: 'حَا (sopro da garganta) × هَا (sopro leve).' },
    { ar: 'غَا', opts: ['عَا', 'غَا'], ans: 1, explain: 'غَا (r francês) × عَا (faringe tensa).' },
    { ar: 'دُور', opts: ['دَار', 'دُور'], ans: 1, explain: 'دُور (dūr — lares) × دَار (dār — lar).' },
    { ar: 'بِنْتٌ', opts: ['بَيْتٌ', 'بِنْتٌ'], ans: 1, explain: 'بِنْتٌ (bint — menina) × بَيْتٌ (bayt — casa).' }
  ];
  const steps = shuffle(pairs).map(p => ({
    type: 'audio_mc',
    prompt: 'Ouça com atenção (use 0.7× se quiser) e escolha o som exato:',
    ar: p.ar,
    opts: p.opts,
    ans: p.ans,
    explain: p.explain
  }));
  launchPlayer({ title: 'Contraste de Sons', shortTitle: 'Contraste de Sons', reward: 20, steps, isDrill: true });
}

function startDictationDrill() {
  const bank = [
    { minUnit: 1, ar: 'دَار', accept: ['dar', 'daar'], hint: 'Significa “lar / casa”.', explain: 'دَار (dār) = lar / casa.' },
    { minUnit: 1, ar: 'دُور', accept: ['dur', 'duur'], hint: 'Significa “lares / casas”.', explain: 'دُور (dūr) = lares / casas.' },
    { minUnit: 1, ar: 'بَاب', accept: ['bab', 'baab'], hint: 'Significa “porta”.', explain: 'بَاب (bāb) = porta.' },
    { minUnit: 2, ar: 'بَيْتٌ', accept: ['bayt', 'bet', 'baytun'], hint: 'Significa “casa”.', explain: 'بَيْتٌ (bayt / bēt) = casa.' },
    { minUnit: 2, ar: 'بِنْتٌ', accept: ['bint', 'bintun'], hint: 'Significa “menina / filha”.', explain: 'بِنْتٌ (bint) = menina / filha.' },
    { minUnit: 2, ar: 'دَرْسٌ', accept: ['dars', 'darsun'], hint: 'Significa “lição”.', explain: 'دَرْسٌ (dars) = lição.' },
    { minUnit: 2, ar: 'خُبْزٌ', accept: ['khubz', 'khubzun'], hint: 'Significa “pão”.', explain: 'خُبْزٌ (khubz) = pão.' },
    { minUnit: 3, ar: 'كِتَابٌ', accept: ['kitab', 'kitaab', 'kitabun'], hint: 'Significa “livro”.', explain: 'كِتَابٌ (kitāb) = livro.' },
    { minUnit: 3, ar: 'قَهْوَةٌ', accept: ['qahwa', 'ahwa', 'gahwa'], hint: 'Bebida famosa vinda do Iêmen.', explain: 'قَهْوَةٌ (qahwa / ʾahwa) = café.' },
    { minUnit: 4, ar: 'سَلَامٌ', accept: ['salam', 'salaam', 'salamun'], hint: 'Significa “paz”.', explain: 'سَلَامٌ (salām) = paz.' },
    { minUnit: 5, ar: 'شُكْرًا', accept: ['shukran', 'xukran'], hint: 'Expressão de gratidão.', explain: 'شُكْرًا (shukran) = obrigado(a).' },
    { minUnit: 5, ar: 'مَكْتَبٌ', accept: ['maktab', 'maktabun'], hint: 'Escritório / mesa.', explain: 'مَكْتَبٌ (maktab) = escritório.' },
    { minUnit: 6, ar: 'شَمْسٌ', accept: ['shams', 'xams', 'shamsun'], hint: 'Significa “sol”.', explain: 'شَمْسٌ (shams) = sol.' },
    { minUnit: 6, ar: 'مَدْرَسَةٌ', accept: ['madrasa', 'madrasah'], hint: 'Lugar das lições (escola).', explain: 'مَدْرَسَةٌ (madrasa) = escola.' },
    { minUnit: 11, ar: 'سُوقٌ', accept: ['suq', 'souq', 'sook'], hint: 'Mercado tradicional.', explain: 'سُوقٌ (sūq) = mercado.' },
    { minUnit: 17, ar: 'فُنْدُقٌ', accept: ['funduq', 'fundu'], hint: 'Onde você faz check-in.', explain: 'فُنْدُقٌ (funduq) = hotel.' }
  ];
  const maxU = getUnlockedPracticePool().maxUnitId;
  const avail = bank.filter(b => b.minUnit <= Math.max(2, maxU));
  const steps = shuffle(avail.length >= 6 ? avail : bank.slice(0, 6)).slice(0, 6).map(item => ({
    type: 'input',
    prompt: 'Ouça e digite a transliteração simples da palavra:',
    ar: item.ar,
    accept: item.accept,
    placeholder: 'Ex: salam',
    hint: item.hint,
    explain: item.explain
  }));
  launchPlayer({ title: 'Ditado & Escrita', shortTitle: 'Ditado & Escrita', reward: 20, steps, isDrill: true });
}

function startDialectQuiz() {
  const bank = [
    { prompt: 'No Egito, como as pessoas costumam perguntar “Como você está?”', ar: 'كَيْفَ حَالُكَ؟', opts: ['izzayyak?', 'shū?', 'baddī'], ans: 0, explain: 'MSA: كَيْفَ حَالُكَ؟ · Egito: izzayyak? · Levante: kīfak?' },
    { prompt: 'No Levante (Líbano/Síria/Jordânia), o que significa “baddī”?', ar: 'أُرِيدُ', opts: ['Eu quero', 'Onde?', 'Bom dia'], ans: 0, explain: 'MSA: أُرِيدُ · Levante: baddī · Egito: ʿāyiz.' },
    { prompt: 'No Egito e Levante urbano, como costuma soar قَهْوَةٌ?', ar: 'قَهْوَةٌ', opts: ['ʾahwa', 'sahwa', 'lahwa'], ans: 0, explain: 'O ق vira pausa glotal urbana: ʾahwa!' },
    { prompt: 'No Golfo, qual palavra equivale a “bom / ótimo”?', ar: 'جَيِّدٌ', opts: ['zēn', 'bukrā', 'wēn'], ans: 0, explain: 'Egito: kuwayyis · Levante: mnīḥ · Golfo: zēn.' },
    { prompt: 'Tanto no Egito quanto no Levante, o que significa “bukrā”?', ar: 'غَدًا', opts: ['Amanhã', 'Ontem', 'Hoje'], ans: 0, explain: 'MSA: غَدًا (ghadan) · Fala cotidiana: بُكْرَا (bukrā).' },
    { prompt: 'No Levante, como se pergunta “O quê?”', ar: 'مَاذَا؟', opts: ['shū?', 'fēn?', 'māy'], ans: 0, explain: 'Levante: shū? · Egito: ēh?' },
    { prompt: 'Em quase todo o Egito e Levante, “fēn?” / “wēn?” significa:', ar: 'أَيْنَ؟', opts: ['Onde?', 'Quanto?', 'Quem?'], ans: 0, explain: 'MSA: أَيْنَ؟ (ayna?) · Egito: fēn? · Levante: wēn?' }
  ];
  const steps = shuffle(bank).slice(0, 6).map(item => ({
    type: 'mc',
    prompt: item.prompt,
    ar: item.ar,
    opts: item.opts,
    ans: item.ans,
    explain: item.explain
  }));
  launchPlayer({ title: 'Desafio dos Dialetos', shortTitle: 'MSA × Rua', reward: 20, steps, isDrill: true });
}

// ==================== PARES RELÂMPAGO (MATCH MADNESS 60s) ====================
let MATCH_TIMER = null;
let MATCH_STATE = null;

function stopMatchTimer() {
  if (MATCH_TIMER) { clearInterval(MATCH_TIMER); MATCH_TIMER = null; }
}

function startMatchMadness() {
  stopMatchTimer();
  const unlockedVocab = getUnlockedPracticePool().vocab.filter(v => v.ar.length <= 24);
  const basePool = unlockedVocab.length >= 5 ? unlockedVocab : AR_VOCAB.filter(v => !v.ar.includes('/') && !v.ar.includes('(') && v.ar.length <= 24);
  const pairs = shuffle(basePool).slice(0, 5);
  const arList = shuffle(pairs);
  let ptList = shuffle(pairs);
  if (pairs.length >= 2) {
    for (let tries = 0; tries < 12; tries++) {
      if (ptList.every((p, r) => p.plain !== arList[r].plain)) break;
      ptList = shuffle(pairs);
    }
    if (ptList.some((p, r) => p.plain === arList[r].plain)) {
      ptList = arList.slice(1).concat(arList[0]);
    }
  }
  MATCH_STATE = {
    pairs,
    arList,
    ptList,
    selAr: null,
    selPt: null,
    missAr: null,
    missPt: null,
    matched: new Set(),
    secs: 60,
    combo: 0
  };
  renderMatchBoard();
  MATCH_TIMER = setInterval(() => {
    if (!MATCH_STATE) return stopMatchTimer();
    MATCH_STATE.secs--;
    const t = $('mmTime');
    if (t) t.textContent = `${MATCH_STATE.secs}s`;
    if (MATCH_STATE.secs <= 0) {
      stopMatchTimer();
      renderMatchEnd(false);
    }
  }, 1000);
}

function renderMatchBoard() {
  const sub = $('practiceSubStage');
  if (!sub || !MATCH_STATE) return;
  showPracticeSubStage();
  const st = MATCH_STATE;
  sub.innerHTML = `<div class="sprint-box">
    <div class="card-hd">
      <div><h3 class="row" style="gap:6px">${iconSvg('bolt', 'ico ico-sm')}<span>Pares Relâmpago</span></h3><span class="muted-txt" style="font-size:12.5px">Clique em uma palavra árabe e no seu significado.</span></div>
      <div class="row">
        <span class="hud-pill xp" id="mmTime">${st.secs}s</span>
        <span class="pill">${st.matched.size}/${st.pairs.length}</span>
        <button type="button" class="bs" onclick="closePracticeSubView()">← Voltar para Praticar</button>
      </div>
    </div>
    <div class="match-grid">
      <div class="col" style="gap:8px">${st.arList.map(p => {
        const isM = st.matched.has(p.plain), isS = st.selAr === p.plain, isMiss = st.missAr === p.plain;
        return `<button type="button" class="choice-btn match-btn${isM ? ' ok' : ''}${isS ? ' sel' : ''}${isMiss ? ' miss' : ''}" ${isM ? 'disabled' : ''} onclick="pickMatch('ar','${escAttr(p.plain)}','${escAttr(p.ar)}')"><span class="ar ar-md">${p.ar}</span></button>`;
      }).join('')}</div>
      <div class="col" style="gap:8px">${st.ptList.map(p => {
        const isM = st.matched.has(p.plain), isS = st.selPt === p.plain, isMiss = st.missPt === p.plain;
        return `<button type="button" class="choice-btn match-btn${isM ? ' ok' : ''}${isS ? ' sel' : ''}${isMiss ? ' miss' : ''}" ${isM ? 'disabled' : ''} onclick="pickMatch('pt','${escAttr(p.plain)}','')"><b>${p.pt}</b></button>`;
      }).join('')}</div>
    </div>
  </div>`;
}

function pickMatch(side, id, arText) {
  if (!MATCH_STATE) return;
  MATCH_STATE.missAr = null;
  MATCH_STATE.missPt = null;
  if (side === 'ar') {
    MATCH_STATE.selAr = id;
    if (arText) speakAr(arText);
  } else {
    MATCH_STATE.selPt = id;
  }
  if (MATCH_STATE.selAr && MATCH_STATE.selPt) {
    if (MATCH_STATE.selAr === MATCH_STATE.selPt) {
      MATCH_STATE.matched.add(MATCH_STATE.selAr);
      MATCH_STATE.combo++;
      playChime(true);
      MATCH_STATE.selAr = null;
      MATCH_STATE.selPt = null;
      if (MATCH_STATE.matched.size >= MATCH_STATE.pairs.length) {
        stopMatchTimer();
        renderMatchEnd(true);
        return;
      }
    } else {
      MATCH_STATE.combo = 0;
      playChime(false);
      MATCH_STATE.missAr = MATCH_STATE.selAr;
      MATCH_STATE.missPt = MATCH_STATE.selPt;
      MATCH_STATE.selAr = null;
      MATCH_STATE.selPt = null;
    }
  }
  renderMatchBoard();
}

function renderMatchEnd(won) {
  const sub = $('practiceSubStage');
  if (!sub) return;
  showPracticeSubStage();
  if (won) {
    awardXp(20);
    if (typeof bumpQuestProgress === 'function') bumpQuestProgress({ drills: 1 });
  }
  sub.innerHTML = `<div class="sprint-box sprint-done">
    <div class="ar ar-xl" style="color:var(--gold)">${won ? 'مُمْتَاز!' : 'حَاوِلْ مَرَّةً أُخْرَى'}</div>
    <h3>${won ? 'Todos os pares em tempo recorde! +20 XP' : 'Tempo esgotado — tente novamente!'}</h3>
    <div class="row">
      <button type="button" class="bp" onclick="startMatchMadness()">Jogar de novo</button>
      <button type="button" class="bs" onclick="closePracticeSubView()">← Voltar para Praticar</button>
    </div>
  </div>`;
}

// ==================== MINI-HISTÓRIAS (DUOLINGO STORIES) ====================
let STORY_CUR = null;

function openStoriesList() {
  stopMatchTimer();
  const sub = $('practiceSubStage');
  if (!sub) return;
  showPracticeSubStage();
  const doneStories = loadStoriesDone();
  sub.innerHTML = `<div class="col" style="gap:12px">
    <div class="card-hd"><h3>Mini-Histórias Interativas</h3><button type="button" class="bs" onclick="closePracticeSubView()">← Voltar para Praticar</button></div>
    <div class="cult-grid">${AR_STORIES.map(s => {
      const isDone = !!doneStories[s.id];
      return `
      <div class="cognate-card">
        <div class="card-hd"><span class="ar ar-md" style="color:var(--gold-tx)">${s.ar}</span><div class="row" style="gap:5px">${isDone ? `<span class="badge-stub">${iconSvg('check', 'ico ico-xs')}<span>Concluída</span></span>` : ''}<span class="pill">${s.level}</span></div></div>
        <h4>${s.title}</h4>
        <p class="muted-txt" style="font-size:13px">${s.desc}</p>
        <button type="button" class="${isDone ? 'ba' : 'bp'}" onclick="startStory('${s.id}')">${isDone ? 'Reler história' : 'Ler e ouvir'}</button>
      </div>`;
    }).join('')}</div>
  </div>`;
}

function startStory(id) {
  const s = AR_STORIES.find(x => x.id === id);
  if (!s) return;
  STORY_CUR = { story: s, step: 0, waitingQ: false, answeredQ: false, lastOk: false, wrongIdxs: [], showAllPt: false, revealedLines: {}, _rewarded: false };
  renderStoryStep();
}

function toggleStoryLinePt(lineIdx) {
  if (!STORY_CUR) return;
  if (!STORY_CUR.revealedLines) STORY_CUR.revealedLines = {};
  STORY_CUR.revealedLines[lineIdx] = !STORY_CUR.revealedLines[lineIdx];
  renderStoryStep(true);
}

function toggleStoryAllPt() {
  if (!STORY_CUR) return;
  STORY_CUR.showAllPt = !STORY_CUR.showAllPt;
  renderStoryStep(true);
}

function renderStoryStep(skipSpeak = false) {
  const sub = $('practiceSubStage');
  if (!sub || !STORY_CUR) return;
  showPracticeSubStage();
  const { story, step } = STORY_CUR;
  const shown = story.lines.slice(0, step + 1);
  const cur = story.lines[step];
  const isDone = step >= story.lines.length;

  const linesHtml = shown.map((item, idx) => {
    if (item.q) {
      if (item === cur && !STORY_CUR.answeredQ) {
        const wrongSet = new Set(STORY_CUR.wrongIdxs || []);
        return `<div class="story-q">
          <b>${item.q.prompt}</b>
          <div class="col" style="gap:6px;margin-top:8px">${item.q.opts.map((o, i) => `<button type="button" class="choice-btn${wrongSet.has(i) ? ' er' : ''}" ${wrongSet.has(i) ? 'disabled' : ''} style="min-height:46px;padding:10px" onclick="answerStoryQ(${i})">${o}</button>`).join('')}</div>
          ${wrongSet.size ? '<div class="story-err-msg">Quase! Releia a fala anterior e escolha outra alternativa.</div>' : ''}
        </div>`;
      }
      return `<div class="spoke-box"><span class="spoke-hd">Compreensão</span><span class="row" style="gap:6px">${iconSvg('check', 'ico ico-sm')}<span>${item.q.explain}</span></span></div>`;
    }
    const isYou = item.who === 'Você';
    const isShownPt = !!(STORY_CUR.showAllPt || (STORY_CUR.revealedLines && STORY_CUR.revealedLines[idx]));
    return `<div class="story-line${isYou ? ' me' : ''}">
      <div class="card-hd"><span class="sl-who">${item.who}</span>${audioPair(item.ar)}</div>
      <div class="ar ar-md">${item.ar}</div>
      ${isShownPt
        ? `<div class="tr">${item.tr}</div><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div class="muted-txt" style="font-size:12.5px">${item.pt}</div>${!STORY_CUR.showAllPt ? `<button type="button" class="story-tr-btn" onclick="toggleStoryLinePt(${idx})">Ocultar</button>` : ''}</div>`
        : `<div><button type="button" class="story-tr-btn" onclick="toggleStoryLinePt(${idx})">Ver tradução</button></div>`}
    </div>`;
  }).join('');

  if (isDone) {
    if (!STORY_CUR._rewarded) {
      STORY_CUR._rewarded = true;
      markStoryDone(story.id);
      awardXp(20);
      if (typeof bumpQuestProgress === 'function') bumpQuestProgress({ drills: 1 });
      playChime(true);
    }
    sub.innerHTML = `<div class="sprint-box sprint-done">
      <div class="ar ar-xl" style="color:var(--gold)">أَحْسَنْتَ!</div>
      <h3>História “${story.title}” concluída • +20 XP</h3>
      <div class="row"><button type="button" class="bp" onclick="openStoriesList()">Outras histórias</button></div>
    </div>`;
    return;
  }

  const blockNext = cur && cur.q && !STORY_CUR.answeredQ;
  sub.innerHTML = `<div class="sprint-box">
    <div class="card-hd">
      <div><h3>${story.title}</h3><span class="ar ar-md" style="color:var(--gold-tx)">${story.ar}</span></div>
      <div class="row" style="gap:6px">
        <button type="button" class="bs" onclick="toggleStoryAllPt()">${STORY_CUR.showAllPt ? 'Ocultar traduções' : 'Mostrar traduções'}</button>
        <button type="button" class="bs" onclick="openStoriesList()">Voltar</button>
      </div>
    </div>
    <div class="col" style="gap:10px">${linesHtml}</div>
    ${!blockNext ? `<div class="row" style="justify-content:flex-end"><button type="button" class="bp" onclick="advanceStory()">Continuar</button></div>` : ''}
  </div>`;
  if (!skipSpeak && cur && cur.ar && (!STORY_CUR.wrongIdxs || !STORY_CUR.wrongIdxs.length)) speakAr(cur.ar);
}

function advanceStory() {
  if (!STORY_CUR) return;
  STORY_CUR.step++;
  STORY_CUR.answeredQ = false;
  STORY_CUR.wrongIdxs = [];
  renderStoryStep();
}

function answerStoryQ(idx) {
  if (!STORY_CUR) return;
  const cur = STORY_CUR.story.lines[STORY_CUR.step];
  if (!cur || !cur.q) return;
  if (idx === cur.q.ans) {
    playChime(true);
    STORY_CUR.answeredQ = true;
    STORY_CUR.wrongIdxs = [];
    STORY_CUR.step++;
    renderStoryStep();
  } else {
    playChime(false);
    if (!STORY_CUR.wrongIdxs) STORY_CUR.wrongIdxs = [];
    if (!STORY_CUR.wrongIdxs.includes(idx)) STORY_CUR.wrongIdxs.push(idx);
    renderStoryStep();
  }
}

function openPracticeTool(mode, letterIdx) {
  stopMatchTimer();
  setTab('practice');
  const sub = $('practiceSubStage');
  if (!sub) return;
  showPracticeSubStage();
  if (typeof letterIdx === 'number') LAB_STATE.drawLetterIdx = letterIdx;
  sub.innerHTML = `<div class="sprint-box">
    <div class="card-hd">
      <div class="row">
        <button type="button" class="bs${mode === 'draw' ? ' on' : ''}" onclick="openPracticeTool('draw')">Caligrafia</button>
        <button type="button" class="bs${mode === 'builder' ? ' on' : ''}" onclick="openPracticeTool('builder')">Construtor RTL</button>
        <button type="button" class="bs${mode === 'roots' ? ' on' : ''}" onclick="openPracticeTool('roots')">Raízes</button>
        <button type="button" class="bs${mode === 'reading' ? ' on' : ''}" onclick="openPracticeTool('reading')">Sem Harakat</button>
      </div>
      <button type="button" class="bs" onclick="closePracticeSubView()">← Voltar para Praticar</button>
    </div>
    <div class="wb inline-wb">
      <aside class="wb-side inline-side"><div id="labCtrls" class="ctrls"></div></aside>
      <div class="wb-main inline-main">
        <div id="labBanner" class="val-banner ok"></div>
        <div id="labStage" class="col"></div>
        <div id="labCrit"></div>
      </div>
    </div>
  </div>`;
  setLabMode(mode);
}
