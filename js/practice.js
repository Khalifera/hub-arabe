// Prática por Lição — 21 Exercícios Interativos (Múltipla Escolha & Digitação)
const PRACTICE_BANK = {
  // ==================== MÓDULO 1 (6 lições) ====================
  '1-0': {
    type: 'mc', src: 'Mód. 1 • Lição 1 (RTL & Teimosas)',
    prompt: 'Qual grupo contém APENAS letras "teimosas" (que nunca se ligam à esquerda)?',
    ar: '؟', opts: ['ا · د · ر · و', 'ب · ت · ث · ن', 'س · ش · ص · ض', 'ك · ل · م · ه'], ans: 0,
    h1: 'As 6 teimosas são: ا د ذ ر ز و.', h2: 'Todas as outras 22 letras ligam dos dois lados.',
    so: '<b>ا · د · ر · و</b> são 4 das 6 teimosas (junto com ذ e ز). Por isso <span class="ar ar-inline">دَرْس</span> não liga nenhuma letra!',
    labMode: 'builder'
  },
  '1-1': {
    type: 'mc', src: 'Mód. 1 • Lição 2 (Família dos Barcos)',
    prompt: 'Qual destas letras tem 1 ponto EM CIMA no início/meio da palavra (som de "n")?',
    ar: 'نـ', opts: ['بـ (Bāʾ)', 'نـ (Nūn)', 'تـ (Tāʾ)', 'يـ (Yāʾ)'], ans: 1,
    h1: 'Memorize: "n" na nuvem (ponto acima); "b" embaixo.', h2: 'ت tem 2 pontos em cima; ي tem 2 embaixo.',
    so: '<b>نـ (Nūn)</b> tem 1 ponto em cima — em <span class="ar ar-inline">بِنْت</span> é a letra do meio.',
    labMode: 'quiz'
  },
  '1-2': {
    type: 'mc', src: 'Mód. 1 • Lição 3 (Ganchos e Ângulos)',
    prompt: 'Qual letra faz o som de "sopro quente" vindo da garganta (sem nenhum ponto)?',
    ar: 'ح', opts: ['ج (Jīm)', 'ح (Ḥāʾ)', 'خ (Khāʾ)', 'د (Dāl)'], ans: 1,
    h1: 'No trio ج ح خ, quem NÃO tem ponto é o sopro quente.', h2: 'ج tem ponto na barriga; خ tem ponto acima.',
    so: '<b>ح (Ḥāʾ)</b> não tem ponto — como em <span class="ar ar-inline">حُبّ</span> (ḥubb) e <span class="ar ar-inline">صَبَاح</span> (ṣabāḥ).',
    labMode: 'draw'
  },
  '1-3': {
    type: 'mc', src: 'Mód. 1 • Lição 4 (Dentes e Enfáticas)',
    prompt: 'Qual par mostra a versão LEVE seguida da versão ENFÁTICA (pesada) do som "s"?',
    ar: 'س / ص', opts: ['س / ص', 'ت / ث', 'د / ر', 'س / ش'], ans: 0,
    h1: 'Procure a letra de 3 dentinhos e a letra de laço ovalado.', h2: 'ش é "sh", não é enfática.',
    so: '<b>س (Sīn)</b> é o "s" leve; <b>ص (Ṣād)</b> é o "ṣ" enfático, como em <span class="ar ar-inline">صَبَاح</span>.',
    labMode: 'quiz'
  },
  '1-4': {
    type: 'mc', src: 'Mód. 1 • Lição 5 (Guturais)',
    prompt: 'Como o Qāf (ق) em قَهْوَة (café) costuma soar na fala urbana do Egito e do Levante?',
    ar: 'قَهْوَةٌ', opts: ['Como "f" (fahwa)', 'Como pausa glotal ʾ (ʾahwa)', 'Como "sh" (shahwa)', 'Como "m" (mahwa)'], ans: 1,
    h1: 'Na rua no Cairo e em Beirute, o som de "q" suaviza bastante.', h2: 'MSA: qahwa → Fala urbana: ʾahwa.',
    so: '<b>ʾahwa</b>! Na fala urbana do Egito e Levante, <span class="ar ar-inline">ق</span> vira uma pausa glotal (ʾ).',
    labMode: 'quiz'
  },
  '1-5': {
    type: 'mc', src: 'Mód. 1 • Lição 6 (Finais e Especiais)',
    prompt: 'Qual sinal aparece SOMENTE no fim da palavra e indica gênero feminino (-a)?',
    ar: 'ـة', opts: ['لا (Lām-Alif)', 'ـة (Tāʾ Marbūṭa)', 'ى (Alif Maqṣūra)', 'ء (Hamza)'], ans: 1,
    h1: 'Parece um Hāʾ final, mas com 2 pontos em cima.', h2: 'Exemplo: مَدِينَة (madīna = cidade).',
    so: '<b>ـة (Tāʾ Marbūṭa)</b> fecha substantivos e adjetivos femininos, lida como "-a" na pausa.',
    labMode: 'builder'
  },

  // ==================== MÓDULO 2 (5 lições) ====================
  '2-0': {
    type: 'input', src: 'Mód. 2 • Lição 1 (Vogais Curtas)',
    prompt: 'Como se lê a palavra abaixo em transliteração?',
    ar: 'كَتَبَ', accept: ['kataba'], placeholder: 'Ex: kataba',
    h1: 'Todas as 3 consoantes (k · t · b) têm Fatḥa acima.', h2: 'Fatḥa = "a" curto → ka-ta-ba.',
    so: '<b>kataba</b> (ele escreveu). São 3 sílabas curtas: <span class="ar ar-inline">كَـ · ـتَـ · ـبَ</span>.',
    labMode: 'reading'
  },
  '2-1': {
    type: 'input', src: 'Mód. 2 • Lição 2 (Vogais Longas)',
    prompt: 'Digite a transliteração da palavra (aceita com ou sem acento de longa):',
    ar: 'كَبِيرٌ', accept: ['kabir', 'kabiir', 'kabīr', 'kabirun'], placeholder: 'Ex: kabir',
    h1: 'ك = k (fatḥa) · ب = b (kasra + ي longa) · ر = r.', h2: 'Ignora-se o -un final na leitura cotidiana.',
    so: '<b>kabīr</b> (grande). O <span class="ar ar-inline">ي</span> estica o som "i" por dois tempos.',
    labMode: 'reading'
  },
  '2-2': {
    type: 'mc', src: 'Mód. 2 • Lição 3 (Sukūn e Shadda)',
    prompt: 'O que a Shadda (ـّ) faz em دَرَّسَ (darrasa) comparado a دَرَسَ (darasa)?',
    ar: 'دَرَسَ  ×  دَرَّسَ', opts: ['Deixa a letra muda', 'Dobra a consoante ("rr") e muda o sentido', 'Alonga a vogal para "ū"', 'Indica plural'], ans: 1,
    h1: 'Shadda parece um mini "w" acima da consoante.', h2: 'darasa = estudou · darrasa = ensinou.',
    so: 'A <b>Shadda dobra a consoante</b>: <span class="ar ar-inline">دَرَسَ</span> (estudou) vira <span class="ar ar-inline">دَرَّسَ</span> (ensinou)!',
    labMode: 'builder'
  },
  '2-3': {
    type: 'mc', src: 'Mód. 2 • Lição 4 (Solares × Lunares)',
    prompt: 'Como se pronuncia corretamente الشَّمْس (o sol)?',
    ar: 'الشَّمْسُ', opts: ['al-shams', 'ash-shams', 'a-shams', 'il-kams'], ans: 1,
    h1: 'ش (Shīn) é uma das 14 letras solares.', h2: 'Nas solares, o ل de الـ é engolido pela consoante seguinte.',
    so: '<b>ash-shams</b>! O Lām não é pronunciado e o Shīn é dobrado.',
    labMode: 'reading'
  },
  '2-4': {
    type: 'mc', src: 'Mód. 2 • Lição 5 (Sem Harakat)',
    prompt: 'Sem vogais curtas, qual palavra significa "livro" (esqueleto k-t-ā-b)?',
    ar: 'كتاب', opts: ['مكتب (maktab)', 'كتاب (kitāb)', 'كاتب (kātib)', 'مدرسة (madrasa)'], ans: 1,
    h1: 'Observe a posição do Alif (ا) entre ت e ب.', h2: 'CiCāC = objeto (ki-tāb).',
    so: '<b><span class="ar ar-inline">كِتَاب</span> (kitāb)</b> — livro. O Alif após ت é sua pista fixa!',
    labMode: 'reading'
  },

  // ==================== MÓDULO 3 (5 lições) ====================
  '3-0': {
    type: 'mc', src: 'Mód. 3 • Lição 1 (Cumprimentos)',
    prompt: 'Qual é a resposta clássica e educada para صَبَاحُ الْخَيْرِ (Bom dia)?',
    ar: 'صَبَاحُ الْخَيْرِ', opts: ['عَفْوًا (ʿafwan)', 'صَبَاحُ النُّورِ (ṣabāḥ an-nūr)', 'لَا أَفْهَمُ (lā afhamu)', 'بِكَمْ هٰذَا؟ (bi-kam hādhā?)'], ans: 1,
    h1: 'Significa literalmente "manhã de luz!".', h2: 'Khayr (bem) é respondido com Nūr (luz).',
    so: '<b><span class="ar ar-inline">صَبَاحُ النُّورِ</span> (ṣabāḥ an-nūr)</b> — resposta universal em todo o mundo árabe.',
    labMode: 'reading'
  },
  '3-1': {
    type: 'mc', src: 'Mód. 3 • Lição 2 (Sufixos Possessivos)',
    prompt: 'Como se diz "minha casa" usando بَيْت (casa)?',
    ar: 'بَيْت + ـِي', opts: ['الْبَيْتِي', 'بَيْتِي', 'بَيْتُكَ', 'بَيْتُنَا'], ans: 1,
    h1: 'O sufixo "meu/minha" é ـِي (-ī).', h2: 'Nunca use الـ junto com sufixo possessivo!',
    so: '<b><span class="ar ar-inline">بَيْتِي</span> (baytī)</b>. Em <span class="ar ar-inline">بَيْتُكَ</span> = sua casa; <span class="ar ar-inline">بَيْتُنَا</span> = nossa casa.',
    labMode: 'builder'
  },
  '3-2': {
    type: 'mc', src: 'Mód. 3 • Lição 3 (Frase Nominal)',
    prompt: 'Qual frase significa "A casa é grande." (e não apenas "a casa grande")?',
    ar: 'الْبَيْتُ …', opts: ['الْبَيْتُ الْكَبِيرُ', 'الْبَيْتُ كَبِيرٌ', 'بَيْتٌ كَبِيرٌ', 'كَبِيرُ الْبَيْتِ'], ans: 1,
    h1: 'Substantivo DEFINIDO (com الـ) + adjetivo INDEFINIDO (sem الـ).', h2: 'O "é" está implícito entre os dois.',
    so: '<b><span class="ar ar-inline">الْبَيْتُ كَبِيرٌ</span></b> (A casa é grande). Se ambos tiverem الـ vira apenas "a casa grande".',
    labMode: 'reading'
  },
  '3-3': {
    type: 'input', src: 'Mód. 3 • Lição 4 (Perguntas & Números)',
    prompt: 'Que número representam os dígitos árabes orientais abaixo?',
    ar: '٣٥', accept: ['35'], placeholder: 'Ex: 35',
    h1: 'Números são lidos da ESQUERDA para a DIREITA.', h2: '٣ = 3 e ٥ = 5.',
    so: '<b>35</b>! Guarde bem: <span class="ar ar-inline">٥</span> é 5 (não 0), e <span class="ar ar-inline">٠</span> é 0.',
    labMode: 'reading'
  },
  '3-4': {
    type: 'mc', src: 'Mód. 3 • Lição 5 (Café & Pedidos)',
    prompt: 'O que você pede quando diz الْحِسَابُ لَوْ سَمَحْتَ?',
    ar: 'الْحِسَابُ لَوْ سَمَحْتَ', opts: ['Mais um café', 'A conta, por favor', 'Onde fica o banheiro?', 'Água sem gás'], ans: 1,
    h1: 'حِسَاب vem da raiz ح-س-ب (calcular / contar).', h2: 'لَوْ سَمَحْتَ = por favor / com licença.',
    so: '<b>A conta, por favor!</b> Expressão universal em restaurantes do Cairo a Beirute.',
    labMode: 'reading'
  },

  // ==================== MÓDULO 4 (5 lições) ====================
  '4-0': {
    type: 'mc', src: 'Mód. 4 • Lição 1 (Gênero)',
    prompt: 'Qual adjetivo concorda corretamente com مَدِينَةٌ (cidade — feminino)?',
    ar: 'مَدِينَةٌ …', opts: ['جَمِيلٌ (jamīl)', 'جَمِيلَةٌ (jamīla)', 'جَمِيلَانِ', 'جَمِيلُونَ'], ans: 1,
    h1: 'مَدِينَة termina em ة (feminino singular).', h2: 'O adjetivo precisa ganhar ـة também.',
    so: '<b><span class="ar ar-inline">مَدِينَةٌ جَمِيلَةٌ</span></b> (uma cidade bonita).',
    labMode: 'reading'
  },
  '4-1': {
    type: 'mc', src: 'Mód. 4 • Lição 2 (Dual & Plural)',
    prompt: 'Qual é a forma correta de "livros novos" (plural não humano)?',
    ar: 'كُتُبٌ …', opts: ['كُتُبٌ جَدِيدُونَ', 'كُتُبٌ جَدِيدَةٌ', 'كِتَابَانِ جَدِيدَةٌ', 'كُتُبٌ جَدِيدٌ'], ans: 1,
    h1: 'Lembre da super regra do plural não humano!', h2: 'Plural de objetos concorda como FEMININO SINGULAR.',
    so: '<b><span class="ar ar-inline">كُتُبٌ جَدِيدَةٌ</span></b>! Mesmo sendo plural, o adjetivo fica no feminino singular.',
    labMode: 'roots'
  },
  '4-2': {
    type: 'mc', src: 'Mód. 4 • Lição 3 (Raízes Triconsonantais)',
    prompt: 'Qual é a raiz de 3 letras da palavra مَطْعَم (restaurante)?',
    ar: 'مَطْعَمٌ', opts: ['م - ط - ع', 'ط - ع - م', 'ع - م - ل', 'ك - ت - ب'], ans: 1,
    h1: 'Retire o prefixo مَـ (molde de lugar).', h2: 'Sobra a ideia de comida (طَعَام).',
    so: '<b>ط - ع - م (ṭ-ʿ-m)</b>! Prefixo مَـ indica o lugar onde se come → restaurante.',
    labMode: 'roots'
  },
  '4-3': {
    type: 'mc', src: 'Mód. 4 • Lição 4 (Verbos + بـ)',
    prompt: 'Qual é a forma falada (Levante/Egito) equivalente ao MSA أَدْرُسُ (eu estudo)?',
    ar: 'أَدْرُسُ  →  ؟', opts: ['نَدْرُسُ (nadrusu)', 'بَدْرُس (badrus)', 'يَدْرُسُ (yadrusu)', 'دَرَسَ (darasa)'], ans: 1,
    h1: 'Na conversação, basta colocar o prefixo بـ antes do presente.', h2: 'أَدْرُسُ → بَدْرُس.',
    so: '<b><span class="ar ar-inline">بَدْرُس</span> (badrus)</b>! O mesmo vale para بَشْرَب (eu bebo) e بَكْتِب (eu escrevo).',
    labMode: 'roots'
  },
  '4-4': {
    type: 'mc', src: 'Mód. 4 • Lição 5 (Negação)',
    prompt: 'Como dizer "não estou entendendo / não é grande" de forma natural na conversa?',
    ar: 'مِش …', opts: ['مِش فَاهِم / مِش كَبِير', 'لَا كَبِير', 'مَا أَنْتَ', 'كَمْ فَاهِم'], ans: 0,
    h1: 'No Egito e Levante, uma palavra única nega adjetivos e particípios.', h2: 'MSA: لَا أَفْهَمُ → Fala: مِش فَاهِم.',
    so: '<b><span class="ar ar-inline">مِش فَاهِم</span> (mish fāhim)</b> / <span class="ar ar-inline">مِش كَبِير</span> (mish kabīr). Super útil no dia a dia!',
    labMode: 'reading'
  }
};

let PRAC_CUR = null;

function getPracDone() {
  try { return JSON.parse(localStorage.getItem('hub_ar_prac_v1') || '{}'); }
  catch (e) { return {}; }
}

function normTr(s) {
  return String(s || '').toLowerCase().trim()
    .replace(/[āàáâã]/g, 'a').replace(/[īìíî]/g, 'i').replace(/[ūùúû]/g, 'u')
    .replace(/[ḥ]/g, 'h').replace(/[ṣ]/g, 's').replace(/[ḍ]/g, 'd').replace(/[ṭ]/g, 't').replace(/[ẓ]/g, 'z')
    .replace(/[ʿʾ'`\-.\s]/g, '');
}

function markPracDone(key) {
  const d = getPracDone();
  const isNew = !d[key];
  d[key] = true;
  try { localStorage.setItem('hub_ar_prac_v1', JSON.stringify(d)); } catch (e) {}
  const bd = $('pracBadge');
  if (bd) bd.textContent = '✓ Concluído';
  if (isNew && typeof awardXp === 'function') awardXp(15);
  return isNew;
}

function renderPractice(mId, lIdx) {
  const box = $('sp_practice');
  if (!box) return;
  const key = `${mId}-${lIdx}`;
  const ex = PRACTICE_BANK[key];
  PRAC_CUR = ex ? { key, ...ex } : null;
  if (!ex) { box.innerHTML = ''; return; }
  const isDone = !!getPracDone()[key];

  const body = ex.type === 'mc'
    ? `<div class="choice-grid" id="pracChoices">${ex.opts.map((opt, i) => `
        <button type="button" class="choice-btn" onclick="checkPracMC(${i}, this)">
          <span class="${/[\u0600-\u06FF]/.test(opt) ? 'ar ar-md' : ''}">${opt}</span>
        </button>`).join('')}</div>`
    : `<div class="sim-grid" id="pracFields">
        <div class="sim-item">
          <label><span>Sua resposta</span><input id="pracInput" type="text" placeholder="${ex.placeholder || ''}" onkeydown="if(event.key==='Enter'){event.preventDefault();checkPracInput();}"/></label>
        </div>
      </div>
      <div class="row"><button class="bp" type="button" onclick="checkPracInput()">Validar</button><button class="bs" type="button" onclick="if($('pracInput')){$('pracInput').value='';$('pracInput').className='';}$('pracMsg').textContent=''">Limpar</button></div>`;

  box.innerHTML = `<div class="doc-block">
    <div class="card-hd">
      <div><h3>Exercício de Fixação</h3><span class="q-src">${ex.src}</span></div>
      <span id="pracBadge" class="pill">${isDone ? '✓ Concluído' : 'Pendente'}</span>
    </div>
    <div class="word-stage">
      <div class="stage-hd"><span>Prompt</span>${/[\u0600-\u06FF]/.test(ex.ar) && ex.ar !== '؟' ? audioBtn(ex.ar, 'Ouvir') : ''}</div>
      <div class="stage-hero"><div class="ar ar-lg">${ex.ar}</div></div>
    </div>
    <p class="ex-en">${ex.prompt}</p>
    ${body}
    <div id="pracMsg" class="sim-msg" role="status" aria-live="polite"></div>
    <div class="row">
      <button class="bs" type="button" aria-expanded="false" aria-controls="pracH1" onclick="togQ(this,'pracH1')">Dica 1</button>
      <button class="bs" type="button" aria-expanded="false" aria-controls="pracH2" onclick="togQ(this,'pracH2')">Dica 2</button>
      <button class="bs" type="button" aria-expanded="false" aria-controls="pracSo" onclick="togQ(this,'pracSo')">Solução</button>
      ${ex.labMode ? `<button class="ba ml-auto" type="button" onclick="openLab('${ex.labMode}')">Treinar no Laboratório</button>` : ''}
    </div>
    <div id="pracH1" class="q-hint"><b>Estratégia:</b> ${ex.h1}</div>
    <div id="pracH2" class="q-hint"><b>Regra-chave:</b> ${ex.h2}</div>
    <div id="pracSo" class="q-sol">${ex.so}</div>
  </div>`;
}

function checkPracMC(idx, btn) {
  if (!PRAC_CUR) return;
  const btns = document.querySelectorAll('#pracChoices .choice-btn');
  btns.forEach(b => b.classList.remove('ok', 'er'));
  const msg = $('pracMsg');
  if (idx === PRAC_CUR.ans) {
    btn.classList.add('ok');
    const isNew = markPracDone(PRAC_CUR.key);
    if (typeof playChime === 'function') playChime(true);
    if (msg) { msg.className = 'sim-msg ok'; msg.textContent = isNew ? '✓ مُمْتَاز! (Mumtāz!) Resposta correta • +15 XP!' : '✓ مُمْتَاز! (Mumtāz!) Resposta correta.'; }
  } else {
    btn.classList.add('er');
    if (typeof playChime === 'function') playChime(false);
    if (msg) { msg.className = 'sim-msg er'; msg.textContent = '✗ Quase! Confira as dicas ou tente outra opção.'; }
  }
}

function checkPracInput() {
  if (!PRAC_CUR) return;
  const inp = $('pracInput'), msg = $('pracMsg');
  if (!inp || !msg) return;
  const val = normTr(inp.value);
  if (!val) { inp.className = 'sim-er'; msg.className = 'sim-msg er'; msg.textContent = 'Digite uma resposta antes de validar.'; return; }
  const ok = PRAC_CUR.accept.some(a => normTr(a) === val);
  if (ok) {
    inp.className = 'sim-ok';
    const isNew = markPracDone(PRAC_CUR.key);
    if (typeof playChime === 'function') playChime(true);
    msg.className = 'sim-msg ok';
    msg.textContent = isNew ? '✓ أَحْسَنْتَ! (Aḥsanta!) Leitura correta • +15 XP!' : '✓ أَحْسَنْتَ! (Aḥsanta!) Leitura correta.';
  } else {
    inp.className = 'sim-er';
    if (typeof playChime === 'function') playChime(false);
    msg.className = 'sim-msg er';
    msg.textContent = '✗ Não bateu. Revise a dica 1 ou clique em "Solução".';
  }
}
