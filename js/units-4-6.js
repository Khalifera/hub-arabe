// Unidades 4 a 6 — 21 Lições Interativas (Conversa, Cidade/Números/Compras, Raízes & Verbos)
window.UNITS.push(
  {
    id: 4,
    cls: 'unit-3',
    tag: 'Unidade 4',
    title: 'Conversa & Hospitalidade',
    ar: 'ضِيَافَة',
    sub: 'Cumprimentos, apresentação, pronomes, posse, frase nominal e café.',
    cultureNote: 'Oferecer café com cardamomo ou chá com hortelã (شَاي بِالنَّعْنَاع) é tradição de hospitalidade (ضِيَافَة) em todo o mundo árabe.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Cumprimentos em par:</b><br>• <span class="ar ar-inline">السَّلَامُ عَلَيْكُمْ</span> → <span class="ar ar-inline">وَعَلَيْكُمُ السَّلَامُ</span><br>• <span class="ar ar-inline">صَبَاحُ الْخَيْرِ</span> → <span class="ar ar-inline">صَبَاحُ النُّورِ</span><br>• <span class="ar ar-inline">شُكْرًا</span> → <span class="ar ar-inline">عَفْوًا</span></div>
      <div class="concept-box"><b>Sufixos possessivos:</b> <span class="ar ar-inline">ـِي</span> (meu), <span class="ar ar-inline">ـكَ/ـكِ</span> (seu), <span class="ar ar-inline">ـهُ</span> (dele), <span class="ar ar-inline">ـهَا</span> (dela), <span class="ar ar-inline">ـنَا</span> (nosso). Sem <span class="ar ar-inline">الـ</span> antes!</div>
      <div class="concept-box"><b>Frase nominal (sem verbo “ser”):</b> <span class="ar ar-inline">الْبَيْتُ كَبِيرٌ</span> = “A casa é grande.” (Definido + Indefinido).</div>
    </div>`,
    lessons: [
      {
        id: 'u4-l1', emblem: 'ص', emblemIcon: 'sun', title: 'Cumprimentos em Par',
        intro: { ar: 'صَبَاحُ الْخَيْرِ', tr: 'ṣabāḥ al-khayr', pt: 'Bom dia', tip: 'No árabe, cada cumprimento tem uma resposta poética: khayr (bem) é respondido com nūr (luz)!', spoken: 'مَرْحَبَا (marḥaba) é o “oi” mais universal do Oriente Médio.' },
        steps: [
          { type: 'mc', prompt: 'Qual é a resposta tradicional para صَبَاحُ الْخَيْرِ?', ar: 'صَبَاحُ الْخَيْرِ', opts: ['صَبَاحُ النُّورِ', 'عَفْوًا', 'لَا أَفْهَمُ', 'مَعَ السَّلَامَةِ'], ans: 0, explain: '“Manhã de bem” → “Manhã de luz!”' },
          { type: 'tile', prompt: 'Monte: “A paz esteja com você”', ar: 'السَّلَامُ عَلَيْكُمْ', tiles: ['السَّلَامُ', 'عَلَيْكُمْ', 'شُكْرًا', 'الْخَيْرِ'], answer: ['السَّلَامُ', 'عَلَيْكُمْ'], explain: 'as-salāmu ʿalaykum.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a saudação:', ar: 'مَسَاءُ الْخَيْرِ', opts: ['Bom dia', 'Boa tarde / noite', 'Obrigado', 'Tchau'], ans: 1, explain: 'مَسَاءُ الْخَيْرِ (masāʾ al-khayr) = boa tarde / boa noite.' },
          { type: 'audio_mc', prompt: 'Ouça a despedida:', ar: 'مَعَ السَّلَامَةِ', opts: ['Tchau (vá com paz)', 'Por favor', 'Sim', 'Bom dia'], ans: 0, explain: 'مَعَ السَّلَامَةِ (maʿa s-salāma) = tchau!' }
        ]
      },
      {
        id: 'u4-l2', emblem: 'ب', title: 'Apresentação & Brasil',
        intro: { ar: 'أَنَا مِنَ الْبَرَازِيلِ', tr: 'anā mina l-barāzīl', pt: 'Eu sou do Brasil', tip: 'Use اِسْمِي (“meu nome é”) seguido do seu nome. Não há verbo “sou” no presente!', spoken: 'تَشَرَّفْنَا (tasharrafnā) = muito prazer!' },
        steps: [
          { type: 'tile', prompt: 'Monte em árabe: “Eu sou do Brasil”', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tiles: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ', 'شُكْرًا'], answer: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ'], explain: 'anā mina l-barāzīl.' },
          { type: 'mc', prompt: 'O que significa اِسْمِي?', ar: 'اِسْمِي', opts: ['Meu nome é', 'Onde fica?', 'Eu quero', 'Tudo bem'], ans: 0, explain: 'اِسْم (nome) + ـِي (meu).' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'مَرْحَبًا', opts: ['Olá / bem-vindo', 'Adeus', 'Não', 'Quanto?'], ans: 0, explain: 'مَرْحَبًا (marḥaban / marḥaba) = olá!' },
          { type: 'mc', prompt: 'Como se diz “Como você está?” no Levante?', ar: 'كَيْفَ حَالُكَ؟', opts: ['kīfak?', 'shukran', 'baddī', 'wēn?'], ans: 0, explain: 'MSA: kayfa ḥāluka · Levante: kīfak? · Egito: izzayyak?' }
        ]
      },
      {
        id: 'u4-l3', emblem: 'أ', title: 'Pronomes Pessoais',
        intro: { ar: 'أَنَا · أَنْتَ · هُوَ · هِيَ', tr: 'anā · anta · huwa · hiya', pt: 'Eu · você (m.) · ele · ela', tip: 'O pronome “você” muda por gênero: أَنْتَ (m.) e أَنْتِ (f.).', spoken: 'Na fala: inta (m.), inti (f.), huwwa (ele), hiyya (ela), iḥnā/niḥnā (nós).' },
        steps: [
          { type: 'mc', prompt: 'Qual pronome significa “nós” no MSA?', ar: 'نَحْنُ', opts: ['أَنَا', 'نَحْنُ', 'هُوَ', 'هِيَ'], ans: 1, explain: 'نَحْنُ (naḥnu) = nós.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o pronome:', ar: 'أَنَا', opts: ['Eu', 'Você', 'Ele', 'Ela'], ans: 0, explain: 'أَنَا (anā) = eu.' },
          { type: 'mc', prompt: 'Qual é a forma feminina de “você” (أَنْتَ)?', ar: 'أَنْتِ', opts: ['أَنْتِ (anti)', 'هُوَ (huwa)', 'نَحْنُ', 'مَنْ'], ans: 0, explain: 'Troca-se a fatḥa por kasra: أَنْتِ (anti / inti).' },
          { type: 'mc', prompt: 'O que significa هِيَ?', ar: 'هِيَ', opts: ['Ele', 'Ela', 'Eu', 'Nós'], ans: 1, explain: 'هُوَ = ele · هِيَ = ela.' }
        ]
      },
      {
        id: 'u4-l4', emblem: 'ـِي', title: 'Sufixos Possessivos',
        intro: { ar: 'بَيْتِي', tr: 'baytī', pt: 'Minha casa', tip: 'Cole o sufixo direto no fim da palavra — nunca coloque الـ antes!', spoken: 'ـكَ / ـكِ vira -ak (m.) / -ik (f.) na fala: بَيْتَك (baytak = sua casa).' },
        steps: [
          { type: 'mc', prompt: 'Como dizer “minha casa”?', ar: 'بَيْت + ـِي', opts: ['الْبَيْتِي', 'بَيْتِي', 'بَيْتُكَ', 'بَيْتُنَا'], ans: 1, explain: 'Sem artigo الـ: بَيْتِي (baytī).' },
          { type: 'mc', prompt: 'O que significa كِتَابُنَا?', ar: 'كِتَابُنَا', opts: ['Meu livro', 'Nosso livro', 'Livro dele', 'Livro dela'], ans: 1, explain: 'ـنَا (-nā) = nosso(a).' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'اِسْمِي', opts: ['Seu nome', 'Meu nome', 'Nome dele', 'Casa dele'], ans: 1, explain: 'اِسْمِي (ismī) = meu nome.' },
          { type: 'mc', prompt: 'Qual sufixo significa “dele”?', ar: 'ـهُ', opts: ['ـِي', 'ـهُ', 'ـهَا', 'ـنَا'], ans: 1, explain: 'ـهُ (-hu) = dele · ـهَا (-hā) = dela.' }
        ]
      },
      {
        id: 'u4-l5', emblem: 'ب', emblemIcon: 'home', title: 'Frase Nominal (sem “ser”)',
        intro: { ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-bayt kabīr', pt: 'A casa é grande', tip: 'Substantivo COM الـ + adjetivo SEM الـ = frase completa com “é” implícito!', spoken: 'Funciona do mesmo jeito no Egito e Levante: il-bēt kbīr.' },
        steps: [
          { type: 'tile', prompt: 'Monte: “A casa é grande”', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['الْبَيْتُ', 'كَبِيرٌ', 'الْكَبِيرُ', 'قَهْوَةٌ'], answer: ['الْبَيْتُ', 'كَبِيرٌ'], explain: 'Definido + indefinido = frase completa.' },
          { type: 'mc', prompt: 'O que significa الْبَيْتُ الْكَبِيرُ (ambos com الـ)?', ar: 'الْبَيْتُ الْكَبِيرُ', opts: ['A casa é grande.', 'A casa grande (sem verbo)', 'Uma casa pequena', 'Onde está a casa?'], ans: 1, explain: 'Quando os dois têm الـ, vira apenas um grupo nominal.' },
          { type: 'audio_mc', prompt: 'Ouça a frase e escolha:', ar: 'الْقَهْوَةُ جَيِّدَةٌ', opts: ['O café é bom', 'O livro é grande', 'A escola é nova', 'Onde está a água?'], ans: 0, explain: 'O café (fem.) + boa (fem.) = O café é bom.' },
          { type: 'mc', prompt: 'Qual adjetivo é o oposto de كَبِيرٌ (grande)?', ar: 'صَغِيرٌ', opts: ['جَمِيلٌ', 'صَغِيرٌ', 'جَيِّدٌ', 'طَالِبٌ'], ans: 1, explain: 'صَغِيرٌ (ṣaghīr) = pequeno.' }
        ]
      },
      {
        id: 'u4-l6', emblem: 'ق', emblemIcon: 'cup', title: 'Café & Restaurante',
        intro: { ar: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', tr: 'urīdu qahwatan min faḍlik', pt: 'Eu quero um café, por favor', tip: 'بِدُون = sem · مَعَ = com · الْحِسَاب = a conta.', spoken: 'Na fala: بَدِّي (baddī, Levante) ou عَايِز (ʿāyiz, Egito) + لَوْ سَمَحْت (por favor).' },
        steps: [
          { type: 'tile', prompt: 'Monte: “Eu quero um café”', ar: 'أُرِيدُ قَهْوَةً', tiles: ['أُرِيدُ', 'قَهْوَةً', 'شَايٌ', 'أَيْنَ'], answer: ['أُرِيدُ', 'قَهْوَةً'], explain: 'urīdu qahwatan.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a bebida:', ar: 'شَايٌ', opts: ['Café', 'Chá', 'Água', 'Pão'], ans: 1, explain: 'شَايٌ (shāy) = chá.' },
          { type: 'mc', prompt: 'O que você pede com الْحِسَابُ لَوْ سَمَحْتَ?', ar: 'الْحِسَابُ لَوْ سَمَحْتَ', opts: ['A conta, por favor', 'Um pão', 'Mais açúcar', 'A senha do Wi-Fi'], ans: 0, explain: 'الْحِسَاب (al-ḥisāb) = a conta.' },
          { type: 'mc', prompt: 'Como se diz “eu quero” no Egito?', ar: 'عَايِز', opts: ['ʿāyiz (m.) / ʿāyza (f.)', 'shukran', 'naʿam', 'ahlan'], ans: 0, explain: 'Levante usa baddī; Egito usa ʿāyiz.' }
        ]
      },
      {
        id: 'u4-l7', emblem: '★', emblemIcon: 'star', title: 'Diálogo no Café',
        intro: { ar: 'شُكْرًا وَمَعَ السَّلَامَةِ', tr: 'shukran wa maʿa s-salāma', pt: 'Revisão de Conversa', tip: 'Experimente a Mini-História “Um Café em Beirute” na aba Praticar!', spoken: 'تَفَضَّل (tafaḍḍal) = “fique à vontade / aqui está”.' },
        steps: [
          { type: 'mc', prompt: 'Como dizer “sem açúcar” em árabe?', ar: 'بِدُونِ سُكَّرٍ', opts: ['بِدُونِ سُكَّرٍ', 'مَعَ الْبَرَازِيلِ', 'صَبَاحُ النُّورِ', 'أَيْنَ السُّوقُ'], ans: 0, explain: 'بِدُون = sem · سُكَّر = açúcar.' },
          { type: 'mc', prompt: 'Qual par corresponde a “Sim / Não” no MSA?', ar: 'نَعَمْ / لَا', opts: ['نَعَمْ / لَا', 'شُكْرًا / عَفْوًا', 'هُوَ / هِيَ', 'مَا / مَنْ'], ans: 0, explain: 'MSA: naʿam / lā · Fala: aywa / laʾ.' },
          { type: 'audio_mc', prompt: 'Ouça o pedido completo:', ar: 'أُرِيدُ مَاءً مِنْ فَضْلِكَ', opts: ['Quero água, por favor', 'Quero café sem açúcar', 'A conta, por favor', 'Onde fica o mercado?'], ans: 0, explain: 'مَاء (māʾ) = água.' },
          { type: 'tile', prompt: 'Monte: “A conta, por favor”', ar: 'الْحِسَابُ مِنْ فَضْلِكَ', tiles: ['الْحِسَابُ', 'مِنْ', 'فَضْلِكَ', 'لَا'], answer: ['الْحِسَابُ', 'مِنْ', 'فَضْلِكَ'], explain: 'al-ḥisāb min faḍlik.' }
        ]
      }
    ]
  },
  {
    id: 5,
    cls: 'unit-2',
    tag: 'Unidade 5',
    title: 'Cidade, Números & Compras',
    ar: 'السُّوق',
    sub: 'Perguntas, dígitos ٠–٩, preços, lugares, família, dias e compras.',
    cultureNote: 'No souq (mercado tradicional), conversar e negociar com sorriso faz parte da experiência — comece sempre cumprimentando!',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Perguntas:</b> MSA <span class="ar ar-inline">مَاذَا</span> (o quê) · <span class="ar ar-inline">أَيْنَ</span> (onde) · <span class="ar ar-inline">مَنْ</span> (quem) · <span class="ar ar-inline">كَمْ</span> (quanto).<br>Fala: <b>shū? / ēh?</b> (o quê) · <b>wēn? / fēn?</b> (onde) · <b>bi-kām?</b> (quanto custa?).</div>
      <div class="concept-box"><b>Dígitos orientais (da esquerda para a direita):</b> <span class="ar ar-inline">٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩</span> (note que <span class="ar ar-inline">٥</span> = 5 e <span class="ar ar-inline">٠</span> = 0!).</div>
    </div>`,
    lessons: [
      {
        id: 'u5-l1', emblem: '؟', title: 'Perguntas (MSA × Fala)',
        intro: { ar: 'أَيْنَ؟ · مَا؟ · كَمْ؟', tr: 'ayna · mā · kam', pt: 'Onde? · O quê? · Quanto?', tip: 'Em árabe o ponto de interrogação aponta para o outro lado: ؟', spoken: 'Levante: wēn? (onde), shū? (o quê). Egito: fēn? (onde), ēh? (o quê).' },
        steps: [
          { type: 'audio_mc', prompt: 'Ouça a pergunta e escolha o significado:', ar: 'أَيْنَ؟', opts: ['Onde?', 'Quem?', 'Quando?', 'Quanto?'], ans: 0, explain: 'أَيْنَ (ayna) = onde?' },
          { type: 'mc', prompt: 'O que significa بِكَمْ هٰذَا؟?', ar: 'بِكَمْ هٰذَا؟', opts: ['Quanto custa isto?', 'Como você está?', 'Quem é você?', 'De onde você é?'], ans: 0, explain: 'Pergunta de ouro em qualquer loja ou mercado!' },
          { type: 'mc', prompt: 'Como se diz “Onde?” na fala do Egito?', ar: 'أَيْنَ؟', opts: ['fēn?', 'shū?', 'kam?', 'naʿam'], ans: 0, explain: 'Egito: fēn? · Levante: wēn?' },
          { type: 'audio_mc', prompt: 'Ouça a pergunta:', ar: 'أَيْنَ الْمَطْعَمُ؟', opts: ['Onde fica o restaurante?', 'Quanto custa o café?', 'Qual o seu nome?', 'A casa é grande?'], ans: 0, explain: 'مَطْعَم (maṭʿam) = restaurante.' }
        ]
      },
      {
        id: 'u5-l2', emblem: '٥', title: 'Números 0–10 (٠–٩)',
        intro: { ar: '١ ٢ ٣ ٤ ٥', tr: 'wāḥid · ithnān · thalātha · arbaʿa · khamsa', pt: 'Os dígitos árabes orientais', tip: 'Atenção: ٠ é ZERO (ponto) e ٥ é CINCO (círculo).', spoken: '٢ (ithnān) vira “tnēn” na fala; ٣ (thalātha) vira “talāta”.' },
        steps: [
          { type: 'input', prompt: 'Que número é ٣٥ (leia da esquerda para a direita)?', ar: '٣٥', accept: ['35'], placeholder: 'Ex: 35', explain: '٣ = 3 e ٥ = 5 → 35!' },
          { type: 'audio_mc', prompt: 'Ouça o número:', ar: 'خَمْسَةٌ', opts: ['3', '5', '7', '10'], ans: 1, explain: 'خَمْسَةٌ (khamsa) = 5.' },
          { type: 'audio_mc', prompt: 'Ouça o número:', ar: 'عَشَرَةٌ', opts: ['1', '4', '8', '10'], ans: 3, explain: 'عَشَرَةٌ (ʿashara) = 10.' },
          { type: 'input', prompt: 'Que número é ٢٠?', ar: '٢٠', accept: ['20'], placeholder: 'Ex: 20', explain: '٢ = 2 e ٠ = 0 → 20.' }
        ]
      },
      {
        id: 'u5-l3', emblem: '٪', title: 'Dezenas & Preços',
        intro: { ar: 'عِشْرُونَ · خَمْسُونَ', tr: 'ʿishrūn · khamsūn', pt: '20 · 50', tip: 'As dezenas usam a terminação ـُونَ (-ūn / -īn na fala): 30 = thalāthūn, 40 = arbaʿūn, 50 = khamsūn.', spoken: 'Para pagar rápido: ʿishrīn (20), khamsīn (50), miyya (100)!' },
        steps: [
          { type: 'mc', prompt: 'Qual número é مِائَة (miʾa / miyya)?', ar: '١٠٠', opts: ['20', '50', '100', '1000'], ans: 2, explain: 'مِائَة = 100.' },
          { type: 'mc', prompt: 'O que significa غَالِي (ghālī) ao negociar preço?', ar: 'غَالِي', opts: ['Barato', 'Caro', 'Grátis', 'Fechado'], ans: 1, explain: 'غَالِي = caro! (oposto: رَخِيص rakhīṣ = barato).' },
          { type: 'input', prompt: 'Converta ١٥٠ para algarismos comuns:', ar: '١٥٠', accept: ['150'], placeholder: 'Ex: 150', explain: '١ (1) + ٥ (5) + ٠ (0) = 150.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique o valor:', ar: 'مِائَةٌ', opts: ['10', '50', '100', '20'], ans: 2, explain: 'مِائَةٌ (miʾa) = 100.' }
        ]
      },
      {
        id: 'u5-l4', emblem: 'م', emblemIcon: 'arch', title: 'Lugares na Cidade',
        intro: { ar: 'السُّوقُ · الْمَطَارُ', tr: 'as-sūq · al-maṭār', pt: 'O mercado · O aeroporto', tip: 'Muitos lugares começam com مَـ (ma-): مَطْعَم (restaurante), مَطَار (aeroporto), مَكْتَب (escritório), مَدْرَسَة (escola).', spoken: 'Repare no som solar em السُّوقُ (as-sūq).' },
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e escolha o lugar:', ar: 'مَطَارٌ', opts: ['Mercado', 'Aeroporto', 'Escola', 'Restaurante'], ans: 1, explain: 'مَطَارٌ (maṭār) = aeroporto.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o lugar:', ar: 'سُوقٌ', opts: ['Mercado', 'Casa', 'Cidade', 'Biblioteca'], ans: 0, explain: 'سُوقٌ (sūq) = mercado.' },
          { type: 'mc', prompt: 'Que prefixo costuma indicar “LUGAR” em árabe?', ar: 'مَطْعَم · مَكْتَب', opts: ['مَـ (ma-)', 'الـ (al-)', 'ـة (-a)', 'لَا (lā)'], ans: 0, explain: 'Molde maCCaC(a) = lugar onde a ação acontece!' },
          { type: 'tile', prompt: 'Monte: “Onde fica o mercado?”', ar: 'أَيْنَ السُّوقُ؟', tiles: ['أَيْنَ', 'السُّوقُ؟', 'قَهْوَةٌ', 'أَنَا'], answer: ['أَيْنَ', 'السُّوقُ؟'], explain: 'ayna s-sūq?' }
        ]
      },
      {
        id: 'u5-l5', emblem: 'أ', emblemIcon: 'user', title: 'Família & Pessoas',
        intro: { ar: 'أُسْرَةٌ · صَدِيقٌ', tr: 'usra · ṣadīq', pt: 'Família · Amigo', tip: 'أَب (pai), أُمّ (mãe), أَخ (irmão), أُخْت (irmã) + sufixo ـِي para dizer “meu/minha”.', spoken: 'Na fala: ʿēla (família) e ṣāḥib (amigo/companheiro).' },
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'صَدِيقٌ', opts: ['Amigo', 'Casa', 'Café', 'Professor'], ans: 0, explain: 'صَدِيقٌ (ṣadīq) = amigo.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'عَائِلَةٌ', opts: ['Família', 'Escola', 'Cidade', 'Manhã'], ans: 0, explain: 'عَائِلَةٌ (ʿāʾila) = família.' },
          { type: 'mc', prompt: 'Como dizer “minha mãe” usando أُمّ?', ar: 'أُمِّي', opts: ['أُمِّي (ummī)', 'أَبِي (abī)', 'أُخْتِي', 'بَيْتِي'], ans: 0, explain: 'أُمّ + ـِي = أُمِّي (ummī = minha mãe).' },
          { type: 'mc', prompt: 'O que significa أَبِي?', ar: 'أَبِي', opts: ['Meu irmão', 'Meu pai', 'Meu livro', 'Meu café'], ans: 1, explain: 'أَب + ـِي = أَبِي (abī = meu pai).' }
        ]
      },
      {
        id: 'u5-l6', emblem: 'ي', emblemIcon: 'clock', title: 'Dias & Tempo',
        intro: { ar: 'الْيَوْمَ · غَدًا', tr: 'al-yawm · ghadan', pt: 'Hoje · Amanhã', tip: 'Em países árabes, a semana de trabalho costuma começar no domingo (الأَحَد) e o fim de semana é sexta/sábado.', spoken: 'Na fala, “amanhã” quase sempre é بُكْرَا (bukrā)!' },
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'الْيَوْمَ', opts: ['Ontem', 'Hoje', 'Amanhã', 'Noite'], ans: 1, explain: 'الْيَوْمَ (al-yawm) = hoje.' },
          { type: 'mc', prompt: 'Como se diz “amanhã” na fala cotidiana?', ar: 'غَدًا / بُكْرَا', opts: ['bukrā', 'al-yawm', 'ams', 'layl'], ans: 0, explain: 'MSA: ghadan · Fala (quase todos os países): bukrā.' },
          { type: 'audio_mc', prompt: 'Ouça o período do dia:', ar: 'لَيْلٌ', opts: ['Manhã', 'Noite', 'Tarde', 'Hoje'], ans: 1, explain: 'لَيْلٌ (layl) = noite.' },
          { type: 'mc', prompt: 'O que significa إِنْ شَاءَ الله?', ar: 'إِنْ شَاءَ الله', opts: ['Se Deus quiser', 'Obrigado', 'Bom dia', 'Quanto custa?'], ans: 0, explain: 'Usado sempre que falamos do futuro — origem do português “oxalá”.' }
        ]
      },
      {
        id: 'u5-l7', emblem: '★', emblemIcon: 'star', title: 'Compras no Souq',
        intro: { ar: 'كَمِ السِّعْرُ؟', tr: 'kam is-siʿr?', pt: 'Qual é o preço?', tip: 'Depois desta lição, jogue a Mini-História “No Souq do Cairo” na aba Praticar!', spoken: 'تَعَالَ! (taʿāla = venha cá!) é o chamado clássico dos vendedores no mercado.' },
        steps: [
          { type: 'mc', prompt: 'Qual é a forma educada de achar algo caro?', ar: 'غَالِي شُوَيَّة', opts: ['Está um pouco caro', 'Eu quero dois', 'Muito obrigado', 'Onde fica?'], ans: 0, explain: 'شُوَيَّة (shuwayya) = um pouco.' },
          { type: 'tile', prompt: 'Monte: “Quanto custa isto?”', ar: 'بِكَمْ هٰذَا؟', tiles: ['بِكَمْ', 'هٰذَا؟', 'شُكْرًا', 'الْيَوْمَ'], answer: ['بِكَمْ', 'هٰذَا؟'], explain: 'bi-kam hādhā?' },
          { type: 'mc', prompt: 'O que significa رَخِيص?', ar: 'رَخِيص', opts: ['Barato', 'Caro', 'Grande', 'Novo'], ans: 0, explain: 'رَخِيص (rakhīṣ) = barato (oposto de غَالِي).' },
          { type: 'audio_mc', prompt: 'Ouça a frase:', ar: 'هٰذَا جَمِيلٌ جِدًّا', opts: ['Isto é muito bonito', 'Isto é caro', 'Eu quero café', 'Meu amigo está aqui'], ans: 0, explain: 'جِدًّا (jiddan) = muito!' }
        ]
      }
    ]
  },
  {
    id: 6,
    cls: 'unit-4',
    tag: 'Unidade 6',
    title: 'Raízes, Plurais & Verbos',
    ar: 'جُذُور',
    sub: 'Gênero, dual, plural não humano, raízes de 3 letras, verbos e negação.',
    cultureNote: 'Quase todo o vocabulário árabe nasce de raízes de 3 consoantes combinadas em moldes — entender isso multiplica sua memória por 5×.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Plural não humano:</b> coisas e objetos no plural concordam como <b>feminino singular</b> (<span class="ar ar-inline">كُتُبٌ جَدِيدَةٌ</span> = livros novos).</div>
      <div class="concept-box"><b>Raízes de 3 letras:</b> ك-ت-ب gera <span class="ar ar-inline">كَتَبَ</span> (escreveu), <span class="ar ar-inline">كِتَاب</span> (livro), <span class="ar ar-inline">كَاتِب</span> (escritor), <span class="ar ar-inline">مَكْتَب</span> (escritório), <span class="ar ar-inline">مَكْتَبَة</span> (biblioteca).</div>
      <div class="concept-box"><b>Verbos &amp; Negação:</b> Presente MSA usa <span class="ar ar-inline">أَ نَ يَ تَ</span> (na fala adicione <b>بـ</b>!). Negação: <span class="ar ar-inline">لَا</span> (presente), <span class="ar ar-inline">مَا</span> (passado), <span class="ar ar-inline">مِش</span> (fala diária).</div>
    </div>`,
    lessons: [
      {
        id: 'u6-l1', emblem: 'ة', title: 'Gênero & Concordância',
        intro: { ar: 'طَالِبٌ · طَالِبَةٌ', tr: 'ṭālib · ṭāliba', pt: 'Estudante (m. / f.)', tip: 'O adjetivo vem SEMPRE depois do substantivo e copia o gênero (ـة).', spoken: 'Na fala, ـة final soa “-a” ou “-e” suave.' },
        steps: [
          { type: 'mc', prompt: 'Qual adjetivo concorda com مَدِينَةٌ (cidade — fem.)?', ar: 'مَدِينَةٌ …', opts: ['جَمِيلٌ', 'جَمِيلَةٌ', 'كَبِيرٌ', 'جَدِيدٌ'], ans: 1, explain: 'Feminino + adjetivo feminino (com ـة).' },
          { type: 'tile', prompt: 'Monte: “uma escola nova”', ar: 'مَدْرَسَةٌ جَدِيدَةٌ', tiles: ['مَدْرَسَةٌ', 'جَدِيدَةٌ', 'كَبِيرٌ', 'الْبَيْتُ'], answer: ['مَدْرَسَةٌ', 'جَدِيدَةٌ'], explain: 'madrasa jadīda.' },
          { type: 'mc', prompt: 'Em árabe, onde fica o adjetivo?', ar: 'بَيْتٌ كَبِيرٌ', opts: ['Antes do substantivo', 'Depois do substantivo'], ans: 1, explain: 'Sempre depois: بَيْتٌ كَبِيرٌ (casa grande).' },
          { type: 'mc', prompt: 'Qual destas palavras é feminina mesmo sem ة?', ar: 'شَمْس', opts: ['شَمْس (sol)', 'كِتَاب (livro)', 'بَيْت (casa)', 'قَلَم (caneta)'], ans: 0, explain: 'شَمْس (sol) é um dos femininos naturais sem ة.' }
        ]
      },
      {
        id: 'u6-l2', emblem: '٢', title: 'Dual & Plural Regular',
        intro: { ar: 'كِتَابَانِ · مُعَلِّمُونَ', tr: 'kitābāni · muʿallimūn', pt: 'Dois livros · Professores', tip: 'O árabe tem uma forma própria para EXATAMENTE dois: ـَانِ (-āni no MSA / -ēn na fala).', spoken: 'Na fala cotidiana, o dual quase sempre termina em -ēn (kitābēn = 2 livros).' },
        steps: [
          { type: 'mc', prompt: 'Quantos livros significa كِتَابَانِ?', ar: 'كِتَابَانِ', opts: ['1', '2', '3 ou mais', 'Nenhum'], ans: 1, explain: 'A terminação ـَانِ marca o dual (exatamente 2).' },
          { type: 'mc', prompt: 'Qual é o plural regular feminino de طَالِبَة?', ar: 'طَالِبَاتٌ', opts: ['طَالِبَاتٌ', 'طَالِبَانِ', 'طَالِبُونَ', 'طَالِبٌ'], ans: 0, explain: 'Troca-se ـة por ـَاتٌ (ṭālibāt).' },
          { type: 'mc', prompt: 'Como fica “dois dias” na fala cotidiana?', ar: 'يَوْمَيْنِ', opts: ['yōmēn', 'yōmāt', 'yōmun', 'yōma'], ans: 0, explain: 'يَوْم + -ēn = yōmēn!' },
          { type: 'audio_mc', prompt: 'Ouça o plural:', ar: 'مُعَلِّمُونَ', opts: ['Um professor', 'Professores', 'Uma escola', 'Dois livros'], ans: 1, explain: 'ـُونَ marca plural masculino regular.' }
        ]
      },
      {
        id: 'u6-l3', emblem: 'ك', title: 'Plural Quebrado & Não Humano',
        intro: { ar: 'كُتُبٌ جَدِيدَةٌ', tr: 'kutub jadīda', pt: 'Livros novos', tip: 'Super regra: plural de objetos NÃO humanos concorda como FEMININO SINGULAR!', spoken: 'Sempre aprenda o plural quebrado junto: bayt/buyūt, kitāb/kutub.' },
        steps: [
          { type: 'mc', prompt: 'Qual frase significa “livros novos” corretamente?', ar: 'كُتُبٌ …', opts: ['كُتُبٌ جَدِيدُونَ', 'كُتُبٌ جَدِيدَةٌ', 'كُتُبٌ جَدِيدٌ', 'كُتُبٌ جَدِيدَانِ'], ans: 1, explain: 'Objetos no plural → adjetivo no feminino singular!' },
          { type: 'mc', prompt: 'Qual é o plural quebrado de بَيْت (casa)?', ar: 'بَيْت → ؟', opts: ['بُيُوتٌ (buyūt)', 'بَيْتُونَ', 'بَيْتَانِ', 'مَبْيَتٌ'], ans: 0, explain: 'بُيُوت (buyūt) = casas.' },
          { type: 'tile', prompt: 'Monte: “Os livros são novos”', ar: 'الْكُتُبُ جَدِيدَةٌ', tiles: ['الْكُتُبُ', 'جَدِيدَةٌ', 'كَبِيرٌ', 'أَنَا'], answer: ['الْكُتُبُ', 'جَدِيدَةٌ'], explain: 'Plural não humano + fem. sing.!' },
          { type: 'mc', prompt: 'A regra de fem. sing. se aplica a plural de pessoas (ex.: professores)?', ar: '؟', opts: ['Sim, sempre', 'Não, só a não humanos'], ans: 1, explain: 'Para humanos usamos concordância plural normal.' }
        ]
      },
      {
        id: 'u6-l4', emblem: 'ج', emblemIcon: 'root', title: 'Raízes Triconsonantais',
        intro: { ar: 'ك - ت - ب', tr: 'k - t - b', pt: 'Escrever / registrar', tip: 'Retire prefixos como مَـ ou مُـ para descobrir a raiz de 3 letras escondida na palavra.', spoken: 'Explore as 6 famílias completas em Praticar → Raízes & Leitura!' },
        steps: [
          { type: 'mc', prompt: 'Qual é a raiz de 3 letras de مَكْتَبَة (biblioteca)?', ar: 'مَكْتَبَةٌ', opts: ['م-ك-ت', 'ك-ت-ب', 'د-ر-س', 'س-ل-م'], ans: 1, explain: 'ك-ت-ب (escrever).' },
          { type: 'mc', prompt: 'Qual é a raiz de مَدْرَسَة (escola)?', ar: 'مَدْرَسَةٌ', opts: ['د-ر-س', 'م-د-ر', 'ع-ل-م', 'ط-ع-م'], ans: 0, explain: 'د-ر-س (estudar).' },
          { type: 'mc', prompt: 'Qual palavra pertence à raiz س-ل-م (paz)?', ar: 'س - ل - م', opts: ['سَلَامٌ', 'كِتَابٌ', 'شَارِبٌ', 'مَطْعَمٌ'], ans: 0, explain: 'سَلَامٌ (paz) e سَلَامَة (segurança) vêm de س-ل-م.' },
          { type: 'mc', prompt: 'O que significa o molde CāCiC (como كَاتِب e طَالِب)?', ar: 'كَاتِبٌ', opts: ['Lugar da ação', 'Quem pratica a ação', 'Plural', 'Negação'], ans: 1, explain: 'CāCiC é o particípio ativo (escritor, estudante, cientista).' }
        ]
      },
      {
        id: 'u6-l5', emblem: '←', title: 'Verbos no Passado',
        intro: { ar: 'كَتَبْتُ · دَرَسْتُ', tr: 'katabtu · darastu', pt: 'Eu escrevi · Eu estudei', tip: 'No passado, a pessoa vai no FIM (sufixo): ـتُ (eu), ـتَ (você m.), ـتِ (você f.), ـَ (ele), ـَتْ (ela).', spoken: 'Na fala, “eu escrevi” e “você (m.) escreveu” viram ambos katabt.' },
        steps: [
          { type: 'mc', prompt: 'O que significa دَرَسْتُ?', ar: 'دَرَسْتُ', opts: ['Eu estudei', 'Ele estudou', 'Nós estudamos', 'Eles estudaram'], ans: 0, explain: 'Sufixo ـتُ (-tu) = eu (no passado).' },
          { type: 'mc', prompt: 'Qual forma é usada nos dicionários árabes?', ar: 'كَتَبَ', opts: ['Ele escreveu (3ª m. passado)', 'Eu escrevo', 'Escrevendo', 'Infinitivo'], ans: 0, explain: 'O verbo base é sempre “ele [fez]” no passado.' },
          { type: 'mc', prompt: 'Como se diz “eu bebi” usando شَرِبَ?', ar: 'شَرِبْتُ', opts: ['شَرِبْتُ (sharibtu)', 'يَشْرَبُ', 'أَشْرَبُ', 'شَرَابٌ'], ans: 0, explain: 'شَرِبْ + تُ = sharibtu (eu bebi).' },
          { type: 'audio_mc', prompt: 'Ouça o verbo no passado:', ar: 'كَتَبَ', opts: ['Ele escreveu', 'Eu estudo', 'Eu bebo', 'Ela saiu'], ans: 0, explain: 'كَتَبَ (kataba) = ele escreveu.' }
        ]
      },
      {
        id: 'u6-l6', emblem: '→', title: 'Verbos no Presente (+ بـ)',
        intro: { ar: 'أَدْرُسُ  ·  بَدْرُس', tr: 'adrusu · badrus', pt: 'Eu estudo (MSA × Fala)', tip: 'Prefixos do presente no MSA: أَ (eu), تَ (você m./ela), يَ (ele), نَ (nós).', spoken: 'Na fala (Levante e Egito), basta colocar بـ (b-) antes do presente!' },
        steps: [
          { type: 'mc', prompt: 'Qual prefixo marca “eu” no presente (MSA)?', ar: 'أَدْرُسُ', opts: ['أَ (a-)', 'يَ (ya-)', 'نَ (na-)', 'تَ (ta-)'], ans: 0, explain: 'Acrônimo: أَ نَ يَ تَ.' },
          { type: 'mc', prompt: 'Como se diz “eu estudo” na fala cotidiana?', ar: 'أَدْرُسُ → ؟', opts: ['بَدْرُس (badrus)', 'يَدْرُسُ', 'دَرَسْتُ', 'مَدْرَسَة'], ans: 0, explain: 'Adicione بـ na frente: adrusu → badrus!' },
          { type: 'audio_mc', prompt: 'Ouça a frase:', ar: 'أَشْرَبُ قَهْوَةً', opts: ['Eu bebo café', 'Eu escrevo um livro', 'Eu vou à escola', 'Ele bebe chá'], ans: 0, explain: 'أَشْرَبُ قَهْوَةً (ashrabu qahwa) = eu bebo café.' },
          { type: 'mc', prompt: 'O que significa نَدْرُسُ?', ar: 'نَدْرُسُ', opts: ['Eu estudo', 'Nós estudamos', 'Ele estuda', 'Você estuda'], ans: 1, explain: 'Prefixo نَ (na-) = nós.' }
        ]
      },
      {
        id: 'u6-l7', emblem: '★', emblemIcon: 'star', title: 'Negação & Conversa Real',
        intro: { ar: 'لَا أَفْهَمُ  /  مِش فَاهِم', tr: 'lā afhamu / mish fāhim', pt: 'Eu não entendo', tip: 'MSA: لَا + presente · مَا + passado · لَيْسَ + frase nominal.', spoken: 'Na fala: مِش (mish) nega adjetivos e particípios — مِش كَبِير (não é grande), مِش فَاهِم (não estou entendendo).' },
        steps: [
          { type: 'mc', prompt: 'Como negar um verbo no PRESENTE no MSA?', ar: 'لَا أَفْهَمُ', opts: ['لَا + presente', 'مَا + futuro', 'أَيْنَ', 'كَمْ'], ans: 0, explain: 'لَا أَفْهَمُ = eu não entendo.' },
          { type: 'mc', prompt: 'O que significa مِش فَاهِم na conversa do dia a dia?', ar: 'مِش فَاهِم', opts: ['Entendi tudo', 'Não estou entendendo', 'Estou chegando', 'Tudo ótimo'], ans: 1, explain: 'مِش (mish) é a negação mais comum do Egito/Levante.' },
          { type: 'audio_mc', prompt: 'Ouça esta frase essencial:', ar: 'لَا أَفْهَمُ', opts: ['Eu não entendo', 'Eu quero água', 'Onde fica o café?', 'Meu nome é...'], ans: 0, explain: 'لَا أَفْهَمُ (lā afhamu) = eu não entendo.' },
          { type: 'tile', prompt: 'Monte: “Eu não entendo” (MSA)', ar: 'أَنَا لَا أَفْهَمُ', tiles: ['أَنَا', 'لَا', 'أَفْهَمُ', 'شُكْرًا'], answer: ['أَنَا', 'لَا', 'أَفْهَمُ'], explain: 'Parabéns! Você concluiu as 6 unidades (42 lições) do Hub de Árabe!' }
        ]
      }
    ]
  }
);
