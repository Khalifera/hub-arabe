// Seção 2 — Fundamentos A1: Frases, Pessoas & Cotidiano (Unidades 7–12 · 36 lições)
window.UNITS.push(
  // ==================== UNIDADE 7 ====================
  {
    id: 7, section: 2, cls: 'unit-3', tag: 'Unidade 7',
    title: 'Masculino × Feminino (ة)',
    ar: 'تَأْنِيث',
    sub: 'Concordância de adjetivos com palavras femininas usando tāʾ marbūṭa (ة).',
    cultureNote: 'Quase toda palavra terminada em ة é feminina — e o adjetivo ganha a mesma terminação como um espelho sonoro.',
    guideHtml: `<div class="concept-box"><b>Fórmula simples:</b> masc. <span class="ar ar-inline">كَبِير</span> → fem. <span class="ar ar-inline">كَبِيرَة</span> · <span class="ar ar-inline">جَمِيل</span> → <span class="ar ar-inline">جَمِيلَة</span> · <span class="ar ar-inline">طَالِب</span> → <span class="ar ar-inline">طَالِبَة</span>.</div>`,
    lessons: [
      { id: 'u7-l1', emblem: 'ة', title: 'Adjetivos com ة', steps: [
        { type: 'teach', tag: 'Espelho sonoro', title: 'Transformando em feminino', ar: 'جَمِيلَةٌ', tr: 'jamīla', pt: 'Bonita', mnemonic: 'Adicione ة no fim do adjetivo: جَمِيل (bonito) → جَمِيلَة (bonita)!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual é o feminino de كَبِيرٌ (grande)?', ar: 'كَبِيرٌ', opts: ['كَبِيرَةٌ', 'كَبِيرُو'], ans: 0, hint: 'Basta fechar com ة.', explain: 'كَبِيرَةٌ (kabīra) = grande (fem.).' },
        { type: 'mc', prompt: 'Por que dizemos الْغُرْفَةُ كَبِيرَةٌ?', ar: 'الْغُرْفَةُ', opts: ['Porque غُرْفَةٌ é feminina (ة)', 'Porque é plural'], ans: 0, hint: 'Olhe a última letra de غُرْفَةٌ.', explain: 'O adjetivo concorda com o ة de غُرْفَةٌ.' }
      ]},
      { id: 'u7-l2', emblem: 'ط', title: 'Estudante: طَالِبٌ × طَالِبَةٌ', steps: [
        { type: 'teach', tag: 'Pessoas', title: 'Estudante (m. e f.)', ar: 'طَالِبٌ', tr: 'ṭālib', pt: 'Estudante (masc.)', mnemonic: 'Feminino: طَالِبَةٌ (ṭāliba). O mesmo padrão serve para profissões!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'طَالِبٌ', opts: ['Estudante', 'Professor'], ans: 0, hint: 'Começa com ṭ enfático.', explain: 'طَالِبٌ = estudante.' },
        { type: 'mc', prompt: 'Qual opção descreve uma estudante (mulher)?', ar: 'طَالِبَةٌ', opts: ['طَالِبَةٌ جَدِيدَةٌ', 'طَالِبٌ جَدِيدٌ'], ans: 0, hint: 'Ambos terminam com ة.', explain: 'طَالِبَةٌ جَدِيدَةٌ = nova estudante.' }
      ]},
      { id: 'u7-l3', emblem: 'م', title: 'Professor(a): مُعَلِّمٌ', steps: [
        { type: 'teach', tag: 'Pessoas', title: 'Professor', ar: 'مُعَلِّمٌ', tr: 'muʿallim', pt: 'Professor', mnemonic: 'Da raiz ع-ل-م (saber). Feminino: مُعَلِّمَةٌ (muʿallima).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'مُعَلِّمٌ', opts: ['Professor', 'Estudante'], ans: 0, hint: 'Note a shadda no “ll”.', explain: 'مُعَلِّمٌ = professor.' },
        { type: 'mc', prompt: 'Qual forma é feminina?', ar: '؟', opts: ['مُعَلِّمَةٌ', 'مُعَلِّمٌ'], ans: 0, hint: 'Procure ة no fim.', explain: 'مُعَلِّمَةٌ = professora.' }
      ]},
      { id: 'u7-l4', emblem: 'ج', title: 'Descrevendo cidades e escolas', steps: [
        { type: 'teach', tag: 'Praticando concordância', title: 'A escola é nova', ar: 'الْمَدْرَسَةُ جَدِيدَةٌ', tr: 'al-madrasatu jadīda', pt: 'A escola é nova', mnemonic: 'Ambos terminam com ة: madrasa… jadīda.', cta: 'Montar' },
        { type: 'tile', prompt: 'Monte “A cidade é bonita”:', ar: 'الْمَدِينَةُ', tiles: ['الْمَدِينَةُ', 'جَمِيلَةٌ', 'جَمِيلٌ'], answer: ['الْمَدِينَةُ', 'جَمِيلَةٌ'], hint: 'مَدِينَةٌ é feminina!', explain: 'الْمَدِينَةُ جَمِيلَةٌ = a cidade é bonita.' },
        { type: 'mc', prompt: 'Qual frase está correta?', ar: '؟', opts: ['الْكِتَابُ جَدِيدٌ', 'الْكِتَابُ جَدِيدَةٌ'], ans: 0, hint: 'كِتَابٌ não tem ة (é masculino).', explain: 'الْكِتَابُ جَدِيدٌ.' }
      ]},
      { id: 'u7-l5', emblem: 'ب', title: 'Qualidade: جَيِّدٌ', steps: [
        { type: 'teach', tag: 'Adjetivo essencial', title: 'Bom / Boa', ar: 'جَيِّدٌ', tr: 'jayyid', pt: 'Bom (fem.: جَيِّدَةٌ)', spoken: 'Levante: مْنِيح (mnīḥ) · Egito: كُوَيِّس (kuwayyis).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'جَيِّدٌ', opts: ['Bom', 'Caro'], ans: 0, hint: 'Muito usado em avaliações.', explain: 'جَيِّدٌ (jayyid) = bom.' },
        { type: 'mc', prompt: 'Para descrever قَهْوَةٌ (café, fem.) como boa:', ar: 'قَهْوَةٌ', opts: ['جَيِّدَةٌ', 'جَيِّدٌ'], ans: 0, hint: 'قَهْوَةٌ termina com ة.', explain: 'الْقَهْوَةُ جَيِّدَةٌ = o café é bom.' }
      ]},
      { id: 'u7-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão de Concordância', steps: [
        { type: 'mc', prompt: 'Escolha a frase correta para “A casa é grande”:', ar: 'الْبَيْتُ', opts: ['الْبَيْتُ كَبِيرٌ', 'الْبَيْتُ كَبِيرَةٌ'], ans: 0, hint: 'بَيْتٌ é masculino!', explain: 'الْبَيْتُ كَبِيرٌ.' },
        { type: 'mc', prompt: 'E para “O quarto é pequeno”:', ar: 'الْغُرْفَةُ', opts: ['الْغُرْفَةُ صَغِيرَةٌ', 'الْغُرْفَةُ صَغِيرٌ'], ans: 0, hint: 'غُرْفَةٌ termina com ة.', explain: 'الْغُرْفَةُ صَغِيرَةٌ.' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'صَغِيرٌ', opts: ['Pequeno', 'Grande'], ans: 0, hint: 'ṣaghīr.', explain: 'صَغِيرٌ = pequeno.' }
      ]}
    ]
  },

  // ==================== UNIDADE 8 ====================
  {
    id: 8, section: 2, cls: 'unit-4', tag: 'Unidade 8',
    title: 'Países, Origem & Pronomes',
    ar: 'أَنَا مِنْ',
    sub: 'Dizer quem você é, de onde vem (Brasil, Egito, Líbano, Marrocos) e pronomes.',
    cultureNote: 'Dizer أَنَا مِنَ الْبَرَازِيل (sou do Brasil) quase sempre arranca um sorriso caloroso no mundo árabe!',
    guideHtml: `<div class="concept-box"><b>Pronomes:</b> <span class="ar ar-inline">أَنَا</span> (eu) · <span class="ar ar-inline">أَنْتَ / أَنْتِ</span> (você m./f.) · <span class="ar ar-inline">هُوَ / هِيَ</span> (ele/ela) · <span class="ar ar-inline">نَحْنُ</span> (nós).</div>`,
    lessons: [
      { id: 'u8-l1', emblem: 'أ', title: 'Pronomes: أَنَا, أَنْتَ, أَنْتِ', steps: [
        { type: 'teach', tag: 'Quem fala', title: 'Eu e você', ar: 'أَنَا', tr: 'anā', pt: 'Eu', mnemonic: 'أَنَا (anā) = eu. Para “você”: أَنْتَ (anta, homem) com fatḥa acima · أَنْتِ (anti, mulher) com kasra abaixo.', spoken: 'Na fala: inta (m.) / inti (f.).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'أَنَا', opts: ['Eu', 'Ele'], ans: 0, hint: 'anā.', explain: 'أَنَا = eu.' },
        { type: 'mc', prompt: 'Como diferenciar “você” (m.) e “você” (f.) na escrita?', ar: 'أَنْتَ · أَنْتِ', opts: ['Fatḥa acima (m.) × Kasra abaixo (f.)', 'São iguais em tudo'], ans: 0, hint: 'A vogal final muda.', explain: 'أَنْتَ (anta) × أَنْتِ (anti).' }
      ]},
      { id: 'u8-l2', emblem: 'ه', title: 'هُوَ, هِيَ e نَحْنُ', steps: [
        { type: 'teach', tag: 'Terceira pessoa e nós', title: 'Ele, ela e nós', ar: 'هُوَ', tr: 'huwa', pt: 'Ele', mnemonic: 'هُوَ (ele) · هِيَ (ela) · نَحْنُ (nós).', spoken: 'Na fala: huwwa / hiyya / iḥnā (Egito) ou niḥnā (Levante).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'نَحْنُ', opts: ['Nós', 'Eu'], ans: 0, hint: 'naḥnu.', explain: 'نَحْنُ = nós.' },
        { type: 'mc', prompt: 'Qual pronome significa “ela”?', ar: 'هُوَ · هِيَ', opts: ['هِيَ', 'هُوَ'], ans: 0, hint: 'Termina com يَ (som i/ya).', explain: 'هِيَ (hiya) = ela.' }
      ]},
      { id: 'u8-l3', emblem: 'ب', title: 'De onde você é? (Brasil)', steps: [
        { type: 'teach', tag: 'Apresentação', title: 'Eu sou do Brasil', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tr: 'anā mina l-barāzīl', pt: 'Eu sou do Brasil', mnemonic: 'مِنْ significa “de / vindo de”. Antes de الـ, vira مِنَ para fluir suavemente!', cta: 'Montar frase' },
        { type: 'audio_mc', prompt: 'Ouça a frase:', ar: 'أَنَا مِنَ الْبَرَازِيلِ', opts: ['Eu sou do Brasil', 'Meu nome é Brasil'], ans: 0, hint: 'مِنْ = de.', explain: 'أَنَا مِنَ الْبَرَازِيلِ.' },
        { type: 'tile', prompt: 'Monte “Eu sou do Brasil”:', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tiles: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ', 'فِي'], answer: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ'], hint: 'Comece com أَنَا (eu).', explain: 'أَنَا مِنَ الْبَرَازِيلِ.' }
      ]},
      { id: 'u8-l4', emblem: 'م', title: 'Egito & Líbano', steps: [
        { type: 'teach', tag: 'Países árabes', title: 'Egito e Líbano', ar: 'مِصْرُ', tr: 'miṣr', pt: 'Egito', spoken: 'No Egito falam “maṣr”. Líbano = لُبْنَانُ (lubnān).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça o país:', ar: 'مِصْرُ', opts: ['Egito', 'Líbano'], ans: 0, hint: 'Começa com m.', explain: 'مِصْرُ (miṣr) = Egito.' },
        { type: 'audio_mc', prompt: 'E este?', ar: 'لُبْنَانُ', opts: ['Líbano', 'Egito'], ans: 0, hint: 'Começa com l.', explain: 'لُبْنَانُ (lubnān) = Líbano.' }
      ]},
      { id: 'u8-l5', emblem: 'غ', title: 'Marrocos (الْمَغْرِبُ)', steps: [
        { type: 'teach', tag: 'Etimologia linda', title: 'A terra do pôr do sol', ar: 'الْمَغْرِبُ', tr: 'al-maghrib', pt: 'Marrocos', mnemonic: 'Significa literalmente “o oeste / pôr do sol” — é o país mais ocidental do mundo árabe!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça o país:', ar: 'الْمَغْرِبُ', opts: ['Marrocos', 'Egito'], ans: 0, hint: 'Tem o som غ (gh).', explain: 'الْمَغْرِبُ (al-maghrib) = Marrocos.' },
        { type: 'mc', prompt: 'O que significa هُوَ مِنَ الْمَغْرِبِ?', ar: 'الْمَغْرِبُ', opts: ['Ele é do Marrocos', 'Ela é do Egito'], ans: 0, hint: 'هُوَ = ele.', explain: 'Ele é do Marrocos.' }
      ]},
      { id: 'u8-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Quem é Você?', steps: [
        { type: 'mc', prompt: 'Traduza: أَنَا طَالِبٌ مِنَ الْبَرَازِيلِ', ar: 'طَالِبٌ', opts: ['Sou estudante do Brasil', 'Sou professor do Egito'], ans: 0, hint: 'طَالِبٌ = estudante.', explain: 'Muito bem! Você já se apresenta em árabe.' },
        { type: 'mc', prompt: 'Qual significa “nós”?', ar: '؟', opts: ['نَحْنُ', 'أَنَا', 'هِيَ'], ans: 0, hint: 'naḥnu.', explain: 'نَحْنُ = nós.' },
        { type: 'audio_mc', prompt: 'Ouça e confirme:', ar: 'لُبْنَانُ', opts: ['Líbano', 'Marrocos'], ans: 0, hint: 'lubnān.', explain: 'لُبْنَانُ = Líbano.' }
      ]}
    ]
  },

  // ==================== UNIDADE 9 ====================
  {
    id: 9, section: 2, cls: 'unit-1', tag: 'Unidade 9',
    title: 'Posses & Sua Família',
    ar: 'عَائِلَة',
    sub: 'Sufixos possessivos (ـِي meu, ـَكَ teu, ـَكِ tua) e palavras da família.',
    cultureNote: 'Em árabe, “meu/teu” não é uma palavra separada: ele gruda no final do substantivo!',
    guideHtml: `<div class="concept-box"><b>Sufixos:</b> <span class="ar ar-inline">بَيْتِي</span> (minha casa) · <span class="ar ar-inline">بَيْتُكَ</span> (tua casa, m.) · <span class="ar ar-inline">بَيْتُكِ</span> (tua casa, f.) · <span class="ar ar-inline">اسْمِي</span> (meu nome).</div>`,
    lessons: [
      { id: 'u9-l1', emblem: 'ـِي', title: '“Meu / Minha” (ـِي)', steps: [
        { type: 'teach', tag: 'Grudando no fim', title: 'Sufixo ـِي', ar: 'اسْمِي', tr: 'ismī', pt: 'Meu nome', mnemonic: 'اسْم (nome) + ـِي (meu) = اسْمِي (meu nome)! O mesmo funciona com بَيْتِي (minha casa) e كِتَابِي (meu livro).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa كِتَابِي?', ar: 'كِتَابِي', opts: ['Meu livro', 'Teu livro'], ans: 0, hint: 'ـِي no fim = meu/minha.', explain: 'كِتَابِي = meu livro.' },
        { type: 'mc', prompt: 'Como dizer “minha casa”?', ar: 'بَيْت', opts: ['بَيْتِي', 'بَيْتُكَ'], ans: 0, hint: 'Adicione ـِي no final.', explain: 'بَيْتِي (baytī) = minha casa.' }
      ]},
      { id: 'u9-l2', emblem: 'أ', title: 'Pai e Mãe (أَب / أُمّ)', steps: [
        { type: 'teach', tag: 'Família', title: 'Pai e mãe', ar: 'أَبِي', tr: 'abī', pt: 'Meu pai', mnemonic: 'أَبٌ = pai (أَبِي = meu pai). أُمٌّ = mãe (أُمِّي = minha mãe).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa أُمِّي?', ar: 'أُمِّي', opts: ['Minha mãe', 'Meu pai'], ans: 0, hint: 'أُمّ = mãe.', explain: 'أُمِّي (ummī) = minha mãe.' },
        { type: 'mc', prompt: 'E أَبِي?', ar: 'أَبِي', opts: ['Meu pai', 'Meu amigo'], ans: 0, hint: 'أَب = pai.', explain: 'أَبِي (abī) = meu pai.' }
      ]},
      { id: 'u9-l3', emblem: 'خ', title: 'Irmão e Irmã (أَخ / أُخْت)', steps: [
        { type: 'teach', tag: 'Família', title: 'Irmão e irmã', ar: 'أُخْتٌ', tr: 'ukht', pt: 'Irmã', mnemonic: 'أَخٌ = irmão · أُخْتٌ = irmã (repare no ت no fim!).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual palavra significa “irmã”?', ar: '؟', opts: ['أُخْتٌ', 'أَخٌ'], ans: 0, hint: 'Termina com ت.', explain: 'أُخْتٌ (ukht) = irmã.' },
        { type: 'mc', prompt: 'O que significa أَخِي?', ar: 'أَخِي', opts: ['Meu irmão', 'Minha irmã'], ans: 0, hint: 'Sem ت antes de ـِي.', explain: 'أَخِي (akhī) = meu irmão.' }
      ]},
      { id: 'u9-l4', emblem: 'ص', title: 'Amigo e Família', steps: [
        { type: 'teach', tag: 'Círculo próximo', title: 'Amigo', ar: 'صَدِيقٌ', tr: 'ṣadīq', pt: 'Amigo', spoken: 'Feminino: صَدِيقَة (ṣadīqa). Família: عَائِلَةٌ (ʿāʾila).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'صَدِيقٌ', opts: ['Amigo', 'Família'], ans: 0, hint: 'ṣadīq.', explain: 'صَدِيقٌ = amigo.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'عَائِلَةٌ', opts: ['Família', 'Amigo'], ans: 0, hint: 'ʿāʾila.', explain: 'عَائِلَةٌ = família.' }
      ]},
      { id: 'u9-l5', emblem: 'ك', title: '“Teu / Tua” (ـَكَ / ـَكِ)', steps: [
        { type: 'teach', tag: 'Falando com alguém', title: 'Qual é o seu nome?', ar: 'مَا اسْمُكَ؟', tr: 'mā ismuka?', pt: 'Qual é o seu nome? (para homem)', mnemonic: 'Para mulher, troque só a vogal: مَا اسْمُكِ؟ (mā ismuki?).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa بَيْتُكَ?', ar: 'بَيْتُكَ', opts: ['Sua casa (m.)', 'Minha casa'], ans: 0, hint: 'Termina com كَ.', explain: 'بَيْتُكَ = sua casa.' },
        { type: 'mc', prompt: 'Para perguntar o nome de uma mulher:', ar: '؟', opts: ['مَا اسْمُكِ؟', 'مَا اسْمُكَ؟'], ans: 0, hint: 'Kasra embaixo de كِ.', explain: 'اسْمُكِ (ismuki).' }
      ]},
      { id: 'u9-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Família & Posses', steps: [
        { type: 'mc', prompt: 'Traduza: هٰذَا صَدِيقِي كَرِيم', ar: 'صَدِيقِي', opts: ['Este é meu amigo Karim', 'Esta é minha irmã'], ans: 0, hint: 'صَدِيق + ـِي.', explain: 'Este é meu amigo Karim!' },
        { type: 'mc', prompt: 'Qual sufixo significa “meu/minha”?', ar: '؟', opts: ['ـِي', 'ـَكَ'], ans: 0, hint: 'Como em بَيْتِي e اسْمِي.', explain: 'ـِي marca 1ª pessoa do singular.' },
        { type: 'mc', prompt: 'Traduza: عَائِلَتِي كَبِيرَةٌ', ar: 'عَائِلَتِي', opts: ['Minha família é grande', 'Meu irmão é grande'], ans: 0, hint: 'عَائِلَة + ـِي.', explain: 'Minha família é grande.' }
      ]}
    ]
  },

  // ==================== UNIDADE 10 ====================
  {
    id: 10, section: 2, cls: 'unit-2', tag: 'Unidade 10',
    title: 'Cumprimentos & Frases Essenciais',
    ar: 'تَحِيَّة',
    sub: 'Cumprimentos em par poético, agradecimentos, pedidos educados e despedidas.',
    cultureNote: 'No mundo árabe, cumprimentos sempre têm uma resposta poética — “bom dia” recebe “manhã de luz”!',
    guideHtml: `<div class="concept-box"><b>Pares essenciais:</b><br>• <span class="ar ar-inline">صَبَاحُ الْخَيْرِ</span> → <span class="ar ar-inline">صَبَاحُ النُّورِ</span><br>• <span class="ar ar-inline">شُكْرًا</span> → <span class="ar ar-inline">عَفْوًا</span><br>• <span class="ar ar-inline">السَّلَامُ عَلَيْكُمْ</span> → <span class="ar ar-inline">وَعَلَيْكُمُ السَّلَامُ</span></div>`,
    lessons: [
      { id: 'u10-l1', emblemIcon: 'sun', emblem: 'ص', title: 'Bom dia & Manhã de luz', steps: [
        { type: 'teach', tag: 'Par poético', title: 'Bom dia', ar: 'صَبَاحُ الْخَيْرِ', tr: 'ṣabāḥ al-khayr', pt: 'Bom dia (manhã do bem)', mnemonic: 'Quando alguém diz isso, responda sempre com صَبَاحُ النُّورِ (manhã de luz)!', cta: 'Ouvir e praticar' },
        { type: 'audio_mc', prompt: 'Ouça o cumprimento e escolha o significado:', ar: 'صَبَاحُ الْخَيْرِ', opts: ['Bom dia', 'Boa tarde / noite'], ans: 0, hint: 'صَبَاح = manhã.', explain: 'صَبَاحُ الْخَيْرِ = bom dia.' },
        { type: 'mc', prompt: 'Qual é a resposta tradicional para صَبَاحُ الْخَيْرِ?', ar: '؟', opts: ['صَبَاحُ النُّورِ', 'مَعَ السَّلَامَةِ'], ans: 0, hint: 'Significa “manhã de luz”.', explain: 'صَبَاحُ النُّورِ!' }
      ]},
      { id: 'u10-l2', emblem: 'م', title: 'Boa tarde & Olá', steps: [
        { type: 'teach', tag: 'A qualquer hora', title: 'Olá / bem-vindo', ar: 'مَرْحَبًا', tr: 'marḥaban', pt: 'Olá', spoken: 'Na fala: marḥaba (sem o -n). Boa tarde/noite: مَسَاءُ الْخَيْرِ.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَسَاءُ الْخَيْرِ', opts: ['Boa tarde / boa noite', 'Bom dia'], ans: 0, hint: 'مَسَاء = entardecer / noite.', explain: 'مَسَاءُ الْخَيْرِ = boa tarde / boa noite.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'مَرْحَبًا', opts: ['Olá', 'Tchau'], ans: 0, hint: 'marḥaban.', explain: 'مَرْحَبًا = olá.' }
      ]},
      { id: 'u10-l3', emblem: 'س', title: 'السَّلَامُ عَلَيْكُمْ', steps: [
        { type: 'teach', tag: 'Universal', title: 'A paz esteja com você', ar: 'السَّلَامُ عَلَيْكُمْ', tr: 'as-salāmu ʿalaykum', pt: 'Olá formal (a paz esteja com você)', mnemonic: 'Reconhece السَّلَامُ (a paz) da Unidade 6? É usado nos 22 países árabes!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'السَّلَامُ عَلَيْكُمْ', opts: ['A paz esteja com você', 'Quanto custa?'], ans: 0, hint: 'Tem a raiz س-ل-م (paz).', explain: 'Resposta: wa ʿalaykum as-salām.' },
        { type: 'mc', prompt: 'Em quais países se usa السَّلَامُ عَلَيْكُمْ?', ar: '؟', opts: ['Nos 22 países árabes', 'Apenas no Egito'], ans: 0, hint: 'É o cumprimento mais universal.', explain: 'Universal em todo o mundo árabe.' }
      ]},
      { id: 'u10-l4', emblem: 'ف', title: 'Por favor & Como vai?', steps: [
        { type: 'teach', tag: 'Educação', title: 'Por favor', ar: 'مِنْ فَضْلِكَ', tr: 'min faḍlik(a)', pt: 'Por favor', spoken: 'No Egito/Levante, muito comum usar لَوْ سَمَحْت (law samaḥt).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مِنْ فَضْلِكَ', opts: ['Por favor', 'De nada'], ans: 0, hint: 'min faḍlik.', explain: 'مِنْ فَضْلِكَ = por favor.' },
        { type: 'audio_mc', prompt: 'E esta pergunta?', ar: 'كَيْفَ حَالُكَ؟', opts: ['Como você está?', 'Onde fica?'], ans: 0, hint: 'kayfa ḥāluka?', explain: 'Levante: kīfak? · Egito: izzayyak?' }
      ]},
      { id: 'u10-l5', emblem: 'ل', title: 'Sim, Não & Tchau', steps: [
        { type: 'teach', tag: 'Respostas rápidas', title: 'Despedida com paz', ar: 'مَعَ السَّلَامَةِ', tr: 'maʿa s-salāma', pt: 'Tchau (vá com paz)', mnemonic: 'Sim = نَعَمْ (naʿam) · Não = لَا (lā). E tchau = مَعَ السَّلَامَةِ!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَعَ السَّلَامَةِ', opts: ['Tchau', 'Bom dia'], ans: 0, hint: 'Literalmente “com a paz/segurança”.', explain: 'مَعَ السَّلَامَةِ = tchau.' },
        { type: 'mc', prompt: 'Como dizer “não” com uma única ligadura?', ar: 'لا', opts: ['لَا (lā)', 'نَعَمْ (naʿam)'], ans: 0, hint: 'Ligadura Lām + Alif.', explain: 'لَا = não · نَعَمْ = sim.' }
      ]},
      { id: 'u10-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Hospitalidade', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'عَفْوًا', opts: ['De nada', 'Por favor'], ans: 0, hint: 'Resposta a شُكْرًا.', explain: 'عَفْوًا = de nada.' },
        { type: 'mc', prompt: 'Qual par está correto?', ar: '؟', opts: ['شُكْرًا → عَفْوًا', 'شُكْرًا → مَعَ السَّلَامَةِ'], ans: 0, hint: 'Obrigado → de nada.', explain: 'شُكْرًا → عَفْوًا!' },
        { type: 'mc', prompt: 'Qual expressão significa “se Deus quiser / tomara”?', ar: 'إِنْ شَاءَ اللهُ', opts: ['in shāʾa llāh (origem de “oxalá”)', 'ṣabāḥ an-nūr'], ans: 0, hint: 'O português herdou esta palavra do árabe!', explain: 'إِنْ شَاءَ اللهُ deu origem ao nosso “oxalá”!' }
      ]}
    ]
  },

  // ==================== UNIDADE 11 ====================
  {
    id: 11, section: 2, cls: 'unit-3', tag: 'Unidade 11',
    title: 'Perguntas, Preposições & Cidade',
    ar: 'أَيْنَ؟',
    sub: 'Onde, o quê, quanto, em/sobre/para e lugares da cidade (mercado, restaurante, aeroporto).',
    cultureNote: 'Repare que o ponto de interrogação árabe (؟) é espelhado — vira para o lado da leitura RTL!',
    guideHtml: `<div class="concept-box"><b>Perguntas:</b> <span class="ar ar-inline">أَيْنَ؟</span> (onde) · <span class="ar ar-inline">مَاذَا؟</span> (o quê) · <span class="ar ar-inline">كَمْ؟</span> (quanto).<br><b>Lugares:</b> <span class="ar ar-inline">سُوق</span> (mercado) · <span class="ar ar-inline">مَطْعَم</span> (restaurante) · <span class="ar ar-inline">مَطَار</span> (aeroporto).</div>`,
    lessons: [
      { id: 'u11-l1', emblem: '؟', title: 'Onde? (أَيْنَ؟)', steps: [
        { type: 'teach', tag: 'Pergunta de lugar', title: 'Onde fica?', ar: 'أَيْنَ؟', tr: 'ayna?', pt: 'Onde?', spoken: 'Levante: وَيْن؟ (wēn?) · Egito: فَيْن؟ (fēn?).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'أَيْنَ؟', opts: ['Onde?', 'Quanto?'], ans: 0, hint: 'ayna?', explain: 'أَيْنَ؟ = onde?' },
        { type: 'mc', prompt: 'O que significa أَيْنَ الْمَطَارُ؟', ar: 'مَطَارٌ', opts: ['Onde fica o aeroporto?', 'Onde fica a casa?'], ans: 0, hint: 'مَطَار = aeroporto.', explain: 'Onde fica o aeroporto?' }
      ]},
      { id: 'u11-l2', emblem: 'ك', title: 'O quê? e Quanto? (مَاذَا / كَمْ)', steps: [
        { type: 'teach', tag: 'Perguntas úteis', title: 'Quanto?', ar: 'كَمْ؟', tr: 'kam?', pt: 'Quanto(s)?', spoken: 'Para preço: بِكَمْ هٰذَا؟ (quanto custa isso?).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'كَمْ؟', opts: ['Quanto?', 'Onde?'], ans: 0, hint: 'kam?', explain: 'كَمْ؟ = quanto(s)?' },
        { type: 'mc', prompt: 'Qual pergunta significa “o quê?”', ar: 'مَاذَا؟', opts: ['مَاذَا؟', 'أَيْنَ؟'], ans: 0, hint: 'mādhā?', explain: 'Na fala: shū? (Levante) / ēh? (Egito).' }
      ]},
      { id: 'u11-l3', emblem: 'ف', title: 'Preposição فِي (em / dentro)', steps: [
        { type: 'teach', tag: 'Conectando lugares', title: 'Em / dentro de', ar: 'فِي', tr: 'fī', pt: 'Em / dentro de', mnemonic: 'Ex.: أَنَا فِي الْبَيْتِ (estou em casa) · فِي الْمَدِينَةِ (na cidade).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Traduza: أَنَا فِي الْمَدِينَةِ', ar: 'فِي', opts: ['Estou na cidade', 'Sou da cidade'], ans: 0, hint: 'فِي = em.', explain: 'Estou na cidade!' },
        { type: 'mc', prompt: 'Qual preposição indica “de / vindo de”?', ar: '؟', opts: ['مِنْ', 'فِي'], ans: 0, hint: 'Você usou em أَنَا مِنَ الْبَرَازِيلِ.', explain: 'مِنْ = de · فِي = em.' }
      ]},
      { id: 'u11-l4', emblemIcon: 'arch', emblem: 'م', title: 'Restaurante & Aeroporto', steps: [
        { type: 'teach', tag: 'Prefixo مَـ de lugar', title: 'Mais lugares com مَـ', ar: 'مَطْعَمٌ', tr: 'maṭʿam', pt: 'Restaurante', mnemonic: 'طَعَام (comida) → مَطْعَم (restaurante). E aeroporto = مَطَارٌ (maṭār)!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'مَطْعَمٌ', opts: ['Restaurante', 'Aeroporto'], ans: 0, hint: 'maṭʿam.', explain: 'مَطْعَمٌ = restaurante.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'مَطَارٌ', opts: ['Aeroporto', 'Restaurante'], ans: 0, hint: 'maṭār.', explain: 'مَطَارٌ = aeroporto.' }
      ]},
      { id: 'u11-l5', emblem: 'س', title: 'Mercado (سُوقٌ)', steps: [
        { type: 'teach', tag: 'Coração da cidade', title: 'O Souq', ar: 'سُوقٌ', tr: 'sūq', pt: 'Mercado / bazar', mnemonic: 'Palavra curtíssima: س + و + ق = sūq!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'سُوقٌ', opts: ['Mercado', 'Escola'], ans: 0, hint: 'sūq.', explain: 'سُوقٌ = mercado.' },
        { type: 'mc', prompt: 'Traduza: أَيْنَ السُّوقُ؟', ar: 'السُّوقُ', opts: ['Onde fica o mercado?', 'O mercado é grande'], ans: 0, hint: 'أَيْنَ = onde.', explain: 'Onde fica o mercado?' }
      ]},
      { id: 'u11-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Pela Cidade', steps: [
        { type: 'tile', prompt: 'Monte “Estou no restaurante”:', ar: 'مَطْعَمٌ', tiles: ['أَنَا', 'فِي', 'الْمَطْعَمِ', 'مِنَ'], answer: ['أَنَا', 'فِي', 'الْمَطْعَمِ'], hint: 'Comece com أَنَا فِي.', explain: 'أَنَا فِي الْمَطْعَمِ!' },
        { type: 'mc', prompt: 'Qual pergunta serve para saber o preço?', ar: '؟', opts: ['بِكَمْ هٰذَا؟', 'أَيْنَ هٰذَا؟'], ans: 0, hint: 'Usa كَمْ (quanto).', explain: 'بِكَمْ هٰذَا؟ = quanto custa isto?' }
      ]}
    ]
  },

  // ==================== UNIDADE 12 ====================
  {
    id: 12, section: 2, cls: 'unit-4', tag: 'Unidade 12',
    title: 'Números, Tempo & Café',
    ar: 'قَهْوَة',
    sub: 'Dígitos orientais (٠–٩), dezenas, hoje/amanhã/ontem e pedidos reais no café.',
    cultureNote: 'Curiosidade: mesmo em texto RTL, os números em árabe são lidos da esquerda para a direita (١٢٣ = 123)!',
    guideHtml: `<div class="concept-box"><b>Números:</b> ٠ (0) · ١ (1) · ٢ (2) · ٣ (3) · ٤ (4) · ٥ (5) · ٦ (6) · ٧ (7) · ٨ (8) · ٩ (9) · ١٠ (10).<br><b>Tempo:</b> <span class="ar ar-inline">الْيَوْمَ</span> (hoje) · <span class="ar ar-inline">غَدًا</span> (amanhã) · <span class="ar ar-inline">أَمْسِ</span> (ontem).</div>`,
    lessons: [
      { id: 'u12-l1', emblem: '٥', title: 'Números 1 a 5 (١–٥)', steps: [
        { type: 'teach', tag: 'Dígitos orientais', title: 'Um, dois, três, quatro, cinco', ar: 'وَاحِدٌ', tr: 'wāḥid', pt: '1 (١)', mnemonic: '١ (um) · ٢ (dois) · ٣ (três) · ٤ (quatro) · ٥ (cinco — parece o zero ocidental!).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Que número representa o dígito ٥?', ar: '٥', opts: ['5', '0'], ans: 0, hint: 'O zero em árabe é só um pontinho (٠).', explain: '٥ = 5 · ٠ = 0.' },
        { type: 'audio_mc', prompt: 'Ouça o número:', ar: 'ثَلَاثَةٌ', opts: ['3 (três)', '5 (cinco)'], ans: 0, hint: 'Na fala: talāta.', explain: 'ثَلَاثَةٌ = 3.' }
      ]},
      { id: 'u12-l2', emblem: '٪', title: 'Dezenas & 100 (٢٠ / ٥٠ / ١٠٠)', steps: [
        { type: 'teach', tag: 'Para preços', title: 'Cem', ar: 'مِائَةٌ', tr: 'miʾa', pt: '100 (١٠٠)', spoken: 'Na fala: miyya. Vinte = عِشْرُونَ (ʿishrūn) · cinquenta = خَمْسُونَ (khamsūn).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مِائَةٌ', opts: ['100', '50'], ans: 0, hint: 'miʾa.', explain: 'مِائَةٌ = 100.' },
        { type: 'audio_mc', prompt: 'E este?', ar: 'خَمْسُونَ', opts: ['50', '20'], ans: 0, hint: 'Vem de خَمْسَة (5).', explain: 'خَمْسُونَ = 50.' }
      ]},
      { id: 'u12-l3', emblemIcon: 'clock', emblem: 'ي', title: 'Hoje, Amanhã & Ontem', steps: [
        { type: 'teach', tag: 'Tempo', title: 'Localizando no dia', ar: 'الْيَوْمَ', tr: 'al-yawm', pt: 'Hoje', spoken: 'Amanhã: غَدًا (na fala: بُكْرَا bukrā). Ontem: أَمْسِ (mbāriḥ).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'غَدًا', opts: ['Amanhã', 'Ontem'], ans: 0, hint: 'ghadan.', explain: 'غَدًا = amanhã.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'أَمْسِ', opts: ['Ontem', 'Hoje'], ans: 0, hint: 'amsi.', explain: 'أَمْسِ = ontem.' }
      ]},
      { id: 'u12-l4', emblemIcon: 'cup', emblem: 'ق', title: 'Café, Chá e Água', steps: [
        { type: 'teach', tag: 'No café árabe', title: 'Bebidas clássicas', ar: 'شَايٌ', tr: 'shāy', pt: 'Chá', mnemonic: 'قَهْوَةٌ (café) · شَايٌ (chá) · مَاءٌ (água).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'قَهْوَةٌ', opts: ['Café', 'Chá'], ans: 0, hint: 'qahwa / ʾahwa.', explain: 'قَهْوَةٌ = café.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'شَايٌ', opts: ['Chá', 'Água'], ans: 0, hint: 'shāy.', explain: 'شَايٌ = chá.' }
      ]},
      { id: 'u12-l5', emblem: 'ر', title: '“Eu quero” & A conta', steps: [
        { type: 'teach', tag: 'Pedido real', title: 'Pedindo com educação', ar: 'أُرِيدُ', tr: 'urīdu', pt: 'Eu quero', spoken: 'Levante: بَدِّي (baddī) · Egito: عَايِز (ʿāyiz). A conta: الْحِسَابُ.', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'الْحِسَابُ', opts: ['A conta', 'A água'], ans: 0, hint: 'al-ḥisāb.', explain: 'الْحِسَابُ مِنْ فَضْلِكَ = a conta, por favor.' },
        { type: 'mc', prompt: 'Traduza: أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', ar: 'أُرِيدُ', opts: ['Quero um café, por favor', 'Quero a conta, por favor'], ans: 0, hint: 'قَهْوَة = café.', explain: 'Pronto para pedir no café! Vamos para a Seção 3!' }
      ]},
      { id: 'u12-l6', emblemIcon: 'star', emblem: '★', title: 'Fechamento da Seção 2', steps: [
        { type: 'tile', prompt: 'Monte “Quero chá, por favor”:', ar: 'شَايٌ', tiles: ['أُرِيدُ', 'شَايًا', 'مِنْ فَضْلِكَ', 'الْيَوْمَ'], answer: ['أُرِيدُ', 'شَايًا', 'مِنْ فَضْلِكَ'], hint: 'Comece com أُرِيدُ (eu quero).', explain: 'أُرِيدُ شَايًا مِنْ فَضْلِكَ!' },
        { type: 'mc', prompt: 'Que número representa ١٠٠?', ar: '١٠٠', opts: ['100', '10'], ans: 0, hint: 'Um seguido de dois pontos (zeros).', explain: '١٠٠ = 100 (مِائَةٌ). Agora você está pronto para a Seção 3!' }
      ]}
    ]
  }
);
