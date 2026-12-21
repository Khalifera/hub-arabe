// Seção 2 — Fundamentos A1: Frases, Pessoas & Cotidiano (Unidades 7–12 · 72 lições)
window.UNITS.push(
  // ==================== UNIDADE 7 (12 lições) ====================
  {
    id: 7, section: 2, cls: 'unit-3', tag: 'Unidade 7',
    title: 'Masculino × Feminino (ة)',
    ar: 'تَأْنِيث',
    sub: 'Concordância de adjetivos com palavras femininas usando tāʾ marbūṭa (ة).',
    cultureNote: 'Quase toda palavra terminada em ة é feminina — e o adjetivo ganha a mesma terminação como um espelho sonoro.',
    guideHtml: `<div class="concept-box"><b>Fórmula simples:</b> masc. <span class="ar ar-inline">كَبِير</span> → fem. <span class="ar ar-inline">كَبِيرَة</span> · <span class="ar ar-inline">جَمِيل</span> → <span class="ar ar-inline">جَمِيلَة</span> · <span class="ar ar-inline">طَالِب</span> → <span class="ar ar-inline">طَالِبَة</span>.</div>`,
    lessons: [
      { id: 'u7-l1', emblem: 'ة', title: 'Adjetivo جَمِيلَةٌ (bonita)', steps: [
        { type: 'teach', tag: 'Espelho sonoro', title: 'Transformando em feminino', ar: 'جَمِيلَةٌ', tr: 'jamīla (tāʾ marbūṭa)', pt: 'Bonita', mnemonic: 'Adicione ة no fim: جَمِيل (bonito) → جَمِيلَة (bonita)!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual é o feminino de جَمِيلٌ?', ar: 'جَمِيلٌ', opts: ['جَمِيلَةٌ', 'جَمِيلُ'], ans: 0, hint: 'Basta fechar com ة.', explain: 'جَمِيلَةٌ = bonita.' }
      ]},
      { id: 'u7-l2', emblem: 'ة', title: 'كَبِيرَةٌ e صَغِيرَةٌ', steps: [
        { type: 'mc', prompt: 'Qual é o feminino de كَبِيرٌ (grande)?', ar: 'كَبِيرٌ', opts: ['كَبِيرَةٌ', 'كَبِيرُو'], ans: 0, hint: 'Adicione ة.', explain: 'كَبِيرَةٌ (kabīra).' },
        { type: 'mc', prompt: 'Qual é o feminino de صَغِيرٌ (pequeno)?', ar: 'صَغِيرٌ', opts: ['صَغِيرَةٌ', 'صَغِيرٌ'], ans: 0, hint: 'Procure o ة final.', explain: 'صَغِيرَةٌ (ṣaghīra).' }
      ]},
      { id: 'u7-l3', emblem: 'ج', title: 'Adjetivo جَدِيدَةٌ (nova)', steps: [
        { type: 'mc', prompt: 'Para um livro (كِتَابٌ, masc.), dizemos:', ar: 'كِتَابٌ', opts: ['كِتَابٌ جَدِيدٌ', 'كِتَابٌ جَدِيدَةٌ'], ans: 0, hint: 'كِتَابٌ não tem ة.', explain: 'كِتَابٌ جَدِيدٌ.' },
        { type: 'mc', prompt: 'Para uma escola (مَدْرَسَةٌ, fem.), dizemos:', ar: 'مَدْرَسَةٌ', opts: ['مَدْرَسَةٌ جَدِيدَةٌ', 'مَدْرَسَةٌ جَدِيدٌ'], ans: 0, hint: 'مَدْرَسَةٌ termina com ة.', explain: 'مَدْرَسَةٌ جَدِيدَةٌ.' }
      ]},
      { id: 'u7-l4', emblem: 'ط', title: 'Estudante: طَالِبٌ × طَالِبَةٌ', steps: [
        { type: 'teach', tag: 'Pessoas', title: 'Estudante (m. e f.)', ar: 'طَالِبٌ', tr: 'ṭālib', pt: 'Estudante (masc.)', mnemonic: 'Feminino: طَالِبَةٌ (ṭāliba).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'طَالِبٌ', opts: ['Estudante', 'Professor'], ans: 0, hint: 'ṭālib.', explain: 'طَالِبٌ = estudante.' }
      ]},
      { id: 'u7-l5', emblem: 'م', title: 'Professor: مُعَلِّمٌ × مُعَلِّمَةٌ', steps: [
        { type: 'teach', tag: 'Pessoas', title: 'Professor(a)', ar: 'مُعَلِّمٌ', tr: 'muʿallim', pt: 'Professor', mnemonic: 'Feminino: مُعَلِّمَةٌ (muʿallima).', cta: 'Ouvir' },
        { type: 'mc', prompt: 'Qual forma é feminina?', ar: '؟', opts: ['مُعَلِّمَةٌ', 'مُعَلِّمٌ'], ans: 0, hint: 'Termina com ة.', explain: 'مُعَلِّمَةٌ = professora.' }
      ]},
      { id: 'u7-l6', emblem: 'م', title: 'Descrevendo a escola', steps: [
        { type: 'teach', tag: 'Frase completa', title: 'A escola é nova', ar: 'الْمَدْرَسَةُ جَدِيدَةٌ', tr: 'al-madrasatu jadīda', pt: 'A escola é nova', mnemonic: 'Ambos terminam com ة.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Traduza: الْمَدْرَسَةُ جَدِيدَةٌ', ar: 'الْمَدْرَسَةُ', opts: ['A escola é nova', 'O quarto é novo'], ans: 0, hint: 'مَدْرَسَة = escola.', explain: 'A escola é nova.' }
      ]},
      { id: 'u7-l7', emblem: 'م', title: 'Descrevendo a cidade', steps: [
        { type: 'tile', prompt: 'Monte “A cidade é bonita”:', ar: 'الْمَدِينَةُ', tiles: ['الْمَدِينَةُ', 'جَمِيلَةٌ', 'جَمِيلٌ'], answer: ['الْمَدِينَةُ', 'جَمِيلَةٌ'], hint: 'مَدِينَةٌ é feminina!', explain: 'الْمَدِينَةُ جَمِيلَةٌ.' }
      ]},
      { id: 'u7-l8', emblem: 'غ', title: 'Descrevendo o quarto', steps: [
        { type: 'mc', prompt: 'Escolha a frase correta para “O quarto é pequeno”:', ar: 'الْغُرْفَةُ', opts: ['الْغُرْفَةُ صَغِيرَةٌ', 'الْغُرْفَةُ صَغِيرٌ'], ans: 0, hint: 'غُرْفَةٌ termina com ة.', explain: 'الْغُرْفَةُ صَغِيرَةٌ.' }
      ]},
      { id: 'u7-l9', emblem: 'ج', title: 'Qualidade: جَيِّدٌ × جَيِّدَةٌ', steps: [
        { type: 'teach', tag: 'Adjetivo essencial', title: 'Bom / Boa', ar: 'جَيِّدٌ', tr: 'jayyid', pt: 'Bom (fem.: جَيِّدَةٌ)', spoken: 'Levante: مْنِيح · Egito: كُوَيِّس.', cta: 'Ouvir' },
        { type: 'mc', prompt: 'Para قَهْوَةٌ (café, fem.):', ar: 'قَهْوَةٌ', opts: ['جَيِّدَةٌ', 'جَيِّدٌ'], ans: 0, hint: 'قَهْوَةٌ termina com ة.', explain: 'الْقَهْوَةُ جَيِّدَةٌ.' }
      ]},
      { id: 'u7-l10', emblem: 'ة', title: 'Contraste rápido m. × f.', steps: [
        { type: 'mc', prompt: 'Escolha a opção correta para “O livro é novo”:', ar: 'الْكِتَابُ', opts: ['الْكِتَابُ جَدِيدٌ', 'الْكِتَابُ جَدِيدَةٌ'], ans: 0, hint: 'كِتَابٌ é masculino.', explain: 'الْكِتَابُ جَدِيدٌ.' },
        { type: 'mc', prompt: 'E para “A casa é grande”:', ar: 'الْبَيْتُ', opts: ['الْبَيْتُ كَبِيرٌ', 'الْبَيْتُ كَبِيرَةٌ'], ans: 0, hint: 'بَيْتٌ é masculino!', explain: 'الْبَيْتُ كَبِيرٌ.' }
      ]},
      { id: 'u7-l11', emblem: 'ط', title: 'Montando descrição', steps: [
        { type: 'tile', prompt: 'Monte “A casa é grande”:', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['الْبَيْتُ', 'كَبِيرٌ', 'كَبِيرَةٌ'], answer: ['الْبَيْتُ', 'كَبِيرٌ'], hint: 'بَيْت é masculino.', explain: 'الْبَيْتُ كَبِيرٌ.' }
      ]},
      { id: 'u7-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 7', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'جَيِّدٌ', opts: ['Bom', 'Pequeno'], ans: 0, hint: 'jayyid.', explain: 'جَيِّدٌ = bom.' },
        { type: 'mc', prompt: 'Qual letra marca a maioria das palavras femininas?', ar: '؟', opts: ['ة', 'ر'], ans: 0, hint: 'Ex.: مَدِينَة, غُرْفَة, قَهْوَة.', explain: 'ة (tāʾ marbūṭa) marca feminino — Unidade 7 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 8 (12 lições) ====================
  {
    id: 8, section: 2, cls: 'unit-4', tag: 'Unidade 8',
    title: 'Países, Origem & Pronomes',
    ar: 'أَنَا مِنْ',
    sub: 'Dizer quem você é, de onde vem (Brasil, Egito, Líbano, Marrocos) e pronomes.',
    cultureNote: 'Dizer أَنَا مِنَ الْبَرَازِيل (sou do Brasil) quase sempre arranca um sorriso caloroso no mundo árabe!',
    guideHtml: `<div class="concept-box"><b>Pronomes:</b> <span class="ar ar-inline">أَنَا</span> (eu) · <span class="ar ar-inline">أَنْتَ / أَنْتِ</span> (você m./f.) · <span class="ar ar-inline">هُوَ / هِيَ</span> (ele/ela) · <span class="ar ar-inline">نَحْنُ</span> (nós).</div>`,
    lessons: [
      { id: 'u8-l1', emblem: 'أ', title: 'Pronome أَنَا (eu)', steps: [
        { type: 'teach', tag: '1ª pessoa', title: 'Eu', ar: 'أَنَا', tr: 'anā', pt: 'Eu', mnemonic: 'Ex.: أَنَا طَالِبٌ = eu sou estudante.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'أَنَا', opts: ['Eu', 'Nós'], ans: 0, hint: 'anā.', explain: 'أَنَا = eu.' }
      ]},
      { id: 'u8-l2', emblem: 'أ', title: 'أَنْتَ (m.) × أَنْتِ (f.)', steps: [
        { type: 'teach', tag: 'Falando com você', title: 'Você (homem × mulher)', ar: 'أَنْتَ', tr: 'anta', pt: 'Você (masc.)', spoken: 'Na fala: inta (m.) / inti (f.).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual forma se dirige a uma mulher?', ar: 'أَنْتَ · أَنْتِ', opts: ['أَنْتِ', 'أَنْتَ'], ans: 0, hint: 'Kasra abaixo do تِ.', explain: 'أَنْتِ (anti) = você (f.).' }
      ]},
      { id: 'u8-l3', emblem: 'ه', title: 'هُوَ (ele) × هِيَ (ela)', steps: [
        { type: 'mc', prompt: 'Qual pronome significa “ela”?', ar: 'هُوَ · هِيَ', opts: ['هِيَ', 'هُوَ'], ans: 0, hint: 'Termina com يَ.', explain: 'هِيَ = ela · هُوَ = ele.' }
      ]},
      { id: 'u8-l4', emblem: 'ن', title: 'نَحْنُ (nós)', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'نَحْنُ', opts: ['Nós', 'Eu'], ans: 0, hint: 'naḥnu.', explain: 'نَحْنُ = nós.' }
      ]},
      { id: 'u8-l5', emblem: 'أ', title: 'Revisão dos Pronomes', steps: [
        { type: 'mc', prompt: 'Qual significa “ele”?', ar: '؟', opts: ['هُوَ', 'أَنَا', 'نَحْنُ'], ans: 0, hint: 'huwa.', explain: 'هُوَ = ele.' },
        { type: 'mc', prompt: 'Qual significa “eu”?', ar: '؟', opts: ['أَنَا', 'هِيَ'], ans: 0, hint: 'anā.', explain: 'أَنَا = eu.' }
      ]},
      { id: 'u8-l6', emblem: 'ب', title: 'أَنَا مِنَ الْبَرَازِيلِ', steps: [
        { type: 'teach', tag: 'Sua origem', title: 'Eu sou do Brasil', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tr: 'anā mina l-barāzīl', pt: 'Eu sou do Brasil', mnemonic: 'مِنْ significa “de / vindo de”.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'أَنَا مِنَ الْبَرَازِيلِ', opts: ['Eu sou do Brasil', 'Estou no Egito'], ans: 0, hint: 'barāzīl!', explain: 'أَنَا مِنَ الْبَرَازِيلِ.' }
      ]},
      { id: 'u8-l7', emblem: 'ب', title: 'Montando apresentação', steps: [
        { type: 'tile', prompt: 'Monte “Eu sou do Brasil”:', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tiles: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ', 'فِي'], answer: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ'], hint: 'Comece com أَنَا.', explain: 'أَنَا مِنَ الْبَرَازِيلِ.' }
      ]},
      { id: 'u8-l8', emblem: 'م', title: 'Egito (مِصْرُ)', steps: [
        { type: 'teach', tag: 'País árabe', title: 'Egito', ar: 'مِصْرُ', tr: 'miṣr', pt: 'Egito', spoken: 'Na fala: maṣr.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مِصْرُ', opts: ['Egito', 'Líbano'], ans: 0, hint: 'miṣr.', explain: 'مِصْرُ = Egito.' }
      ]},
      { id: 'u8-l9', emblem: 'ل', title: 'Líbano (لُبْنَانُ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'لُبْنَانُ', opts: ['Líbano', 'Egito'], ans: 0, hint: 'lubnān.', explain: 'لُبْنَانُ = Líbano.' }
      ]},
      { id: 'u8-l10', emblem: 'غ', title: 'Marrocos (الْمَغْرِبُ)', steps: [
        { type: 'teach', tag: 'Pôr do sol', title: 'Marrocos', ar: 'الْمَغْرِبُ', tr: 'al-maghrib', pt: 'Marrocos', mnemonic: 'Literalmente “o oeste / pôr do sol”.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'الْمَغْرِبُ', opts: ['Marrocos', 'Líbano'], ans: 0, hint: 'Tem som غ.', explain: 'الْمَغْرِبُ = Marrocos.' }
      ]},
      { id: 'u8-l11', emblem: 'ط', title: 'Pessoa + País', steps: [
        { type: 'mc', prompt: 'Traduza: أَنَا طَالِبٌ مِنَ الْبَرَازِيلِ', ar: 'طَالِبٌ', opts: ['Sou estudante do Brasil', 'Sou professor do Egito'], ans: 0, hint: 'طَالِب = estudante.', explain: 'Sou estudante do Brasil!' }
      ]},
      { id: 'u8-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 8', steps: [
        { type: 'mc', prompt: 'O que significa هُوَ مِنَ الْمَغْرِبِ?', ar: 'الْمَغْرِبُ', opts: ['Ele é do Marrocos', 'Ela é do Líbano'], ans: 0, hint: 'هُوَ = ele.', explain: 'Ele é do Marrocos.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'لُبْنَانُ', opts: ['Líbano', 'Egito'], ans: 0, hint: 'lubnān.', explain: 'Unidade 8 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 9 (12 lições) ====================
  {
    id: 9, section: 2, cls: 'unit-1', tag: 'Unidade 9',
    title: 'Posses & Sua Família',
    ar: 'عَائِلَة',
    sub: 'Sufixos possessivos (ـِي meu, ـَكَ teu, ـَكِ tua) e palavras da família.',
    cultureNote: 'Em árabe, “meu/teu” não é uma palavra separada: ele gruda no final do substantivo!',
    guideHtml: `<div class="concept-box"><b>Sufixos:</b> <span class="ar ar-inline">بَيْتِي</span> (minha casa) · <span class="ar ar-inline">بَيْتُكَ</span> (tua casa, m.) · <span class="ar ar-inline">بَيْتُكِ</span> (tua casa, f.) · <span class="ar ar-inline">اسْمِي</span> (meu nome).</div>`,
    lessons: [
      { id: 'u9-l1', emblem: 'ـِي', title: '“Meu nome” (اسْمِي)', steps: [
        { type: 'teach', tag: 'Sufixo ـِي', title: 'Grudando “meu” no fim', ar: 'اسْمِي', tr: 'ismī', pt: 'Meu nome', mnemonic: 'اسْم (nome) + ـِي (meu) = اسْمِي!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual sufixo significa “meu/minha”?', ar: 'اسْمِي', opts: ['ـِي', 'ـَكَ'], ans: 0, hint: 'Olhe o final à esquerda.', explain: 'ـِي = meu/minha.' }
      ]},
      { id: 'u9-l2', emblem: 'ب', title: 'بَيْتِي e كِتَابِي', steps: [
        { type: 'mc', prompt: 'O que significa كِتَابِي?', ar: 'كِتَابِي', opts: ['Meu livro', 'Teu livro'], ans: 0, hint: 'كِتَاب + ـِي.', explain: 'كِتَابِي = meu livro.' },
        { type: 'mc', prompt: 'Como dizer “minha casa”?', ar: 'بَيْت', opts: ['بَيْتِي', 'بَيْتُكَ'], ans: 0, hint: 'Adicione ـِي.', explain: 'بَيْتِي = minha casa.' }
      ]},
      { id: 'u9-l3', emblem: 'أ', title: 'Pai e Mãe (أَبِي / أُمِّي)', steps: [
        { type: 'teach', tag: 'Família', title: 'Meu pai e minha mãe', ar: 'أَبِي', tr: 'abī', pt: 'Meu pai', mnemonic: 'أَبٌ = pai (أَبِي) · أُمٌّ = mãe (أُمِّي).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa أُمِّي?', ar: 'أُمِّي', opts: ['Minha mãe', 'Meu pai'], ans: 0, hint: 'أُمّ = mãe.', explain: 'أُمِّي = minha mãe.' }
      ]},
      { id: 'u9-l4', emblem: 'خ', title: 'Irmão e Irmã (أَخِي / أُخْتِي)', steps: [
        { type: 'teach', tag: 'Família', title: 'Irmão e irmã', ar: 'أُخْتٌ', tr: 'ukht', pt: 'Irmã', mnemonic: 'أَخٌ (irmão) · أُخْتٌ (irmã — com ت).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa أَخِي?', ar: 'أَخِي', opts: ['Meu irmão', 'Minha irmã'], ans: 0, hint: 'Sem ت antes de ـِي.', explain: 'أَخِي = meu irmão.' }
      ]},
      { id: 'u9-l5', emblem: 'ص', title: 'Amigo (صَدِيقٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'صَدِيقٌ', opts: ['Amigo', 'Família'], ans: 0, hint: 'ṣadīq.', explain: 'صَدِيقٌ = amigo.' }
      ]},
      { id: 'u9-l6', emblem: 'ع', title: 'Família (عَائِلَةٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'عَائِلَةٌ', opts: ['Família', 'Amigo'], ans: 0, hint: 'ʿāʾila.', explain: 'عَائِلَةٌ = família.' }
      ]},
      { id: 'u9-l7', emblem: 'ك', title: 'Sufixo ـَكَ (teu/tua, m.)', steps: [
        { type: 'mc', prompt: 'O que significa بَيْتُكَ?', ar: 'بَيْتُكَ', opts: ['Sua casa (m.)', 'Minha casa'], ans: 0, hint: 'Termina com كَ.', explain: 'بَيْتُكَ = sua casa (homem).' }
      ]},
      { id: 'u9-l8', emblem: 'ك', title: 'Sufixo ـَكِ (teu/tua, f.)', steps: [
        { type: 'mc', prompt: 'Para perguntar o nome de uma mulher:', ar: '؟', opts: ['مَا اسْمُكِ؟', 'مَا اسْمُكَ؟'], ans: 0, hint: 'Kasra abaixo de كِ.', explain: 'مَا اسْمُكِ؟' }
      ]},
      { id: 'u9-l9', emblem: 'ك', title: 'Perguntando nomes', steps: [
        { type: 'teach', tag: 'Pergunta clássica', title: 'Qual é o seu nome?', ar: 'مَا اسْمُكَ؟', tr: 'mā ismuka?', pt: 'Qual é o seu nome? (m.)', mnemonic: 'Responda com اسْمِي... (Meu nome é...).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Como responder “Meu nome é Karim”?', ar: 'كَرِيم', opts: ['اسْمِي كَرِيم', 'بَيْتِي كَرِيم'], ans: 0, hint: 'اسْمِي = meu nome.', explain: 'اسْمِي كَرِيم!' }
      ]},
      { id: 'u9-l10', emblem: 'ه', title: 'Apresentando pessoas', steps: [
        { type: 'mc', prompt: 'Traduza: هٰذَا صَدِيقِي كَرِيم', ar: 'صَدِيقِي', opts: ['Este é meu amigo Karim', 'Esta é minha irmã'], ans: 0, hint: 'صَدِيق + ـِي.', explain: 'Este é meu amigo Karim!' }
      ]},
      { id: 'u9-l11', emblem: 'ع', title: 'Descrevendo sua família', steps: [
        { type: 'mc', prompt: 'Traduza: عَائِلَتِي كَبِيرَةٌ', ar: 'عَائِلَتِي', opts: ['Minha família é grande', 'Meu pai é grande'], ans: 0, hint: 'عَائِلَة + ـِي.', explain: 'Minha família é grande.' }
      ]},
      { id: 'u9-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 9', steps: [
        { type: 'mc', prompt: 'Qual significa “minha mãe”?', ar: '؟', opts: ['أُمِّي', 'أَبِي'], ans: 0, hint: 'أُمّ.', explain: 'أُمِّي = minha mãe.' },
        { type: 'mc', prompt: 'Qual significa “meu irmão”?', ar: '؟', opts: ['أَخِي', 'أُخْتِي'], ans: 0, hint: 'أَخ.', explain: 'Unidade 9 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 10 (12 lições) ====================
  {
    id: 10, section: 2, cls: 'unit-2', tag: 'Unidade 10',
    title: 'Cumprimentos & Frases Essenciais',
    ar: 'تَحِيَّة',
    sub: 'Cumprimentos em par poético, agradecimentos, pedidos educados e despedidas.',
    cultureNote: 'No mundo árabe, cumprimentos sempre têm uma resposta poética — “bom dia” recebe “manhã de luz”!',
    guideHtml: `<div class="concept-box"><b>Pares essenciais:</b> <span class="ar ar-inline">صَبَاحُ الْخَيْرِ</span> → <span class="ar ar-inline">صَبَاحُ النُّورِ</span> · <span class="ar ar-inline">شُكْرًا</span> → <span class="ar ar-inline">عَفْوًا</span>.</div>`,
    lessons: [
      { id: 'u10-l1', emblemIcon: 'sun', emblem: 'ص', title: 'صَبَاحُ الْخَيْرِ (bom dia)', steps: [
        { type: 'teach', tag: 'Par poético', title: 'Bom dia', ar: 'صَبَاحُ الْخَيْرِ', tr: 'ṣabāḥ al-khayr', pt: 'Bom dia (manhã do bem)', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'صَبَاحُ الْخَيْرِ', opts: ['Bom dia', 'Boa tarde / noite'], ans: 0, hint: 'صَبَاح = manhã.', explain: 'صَبَاحُ الْخَيْرِ.' }
      ]},
      { id: 'u10-l2', emblem: 'ن', title: 'Resposta: صَبَاحُ النُّورِ', steps: [
        { type: 'mc', prompt: 'Como responder a صَبَاحُ الْخَيْرِ?', ar: '؟', opts: ['صَبَاحُ النُّورِ', 'مَعَ السَّلَامَةِ'], ans: 0, hint: 'Manhã de luz!', explain: 'صَبَاحُ النُّورِ!' }
      ]},
      { id: 'u10-l3', emblem: 'م', title: 'مَسَاءُ الْخَيْرِ (boa noite)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَسَاءُ الْخَيْرِ', opts: ['Boa tarde / boa noite', 'Bom dia'], ans: 0, hint: 'مَسَاء.', explain: 'Resposta: مَسَاءُ النُّورِ.' }
      ]},
      { id: 'u10-l4', emblem: 'م', title: 'مَرْحَبًا (olá)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَرْحَبًا', opts: ['Olá', 'Tchau'], ans: 0, hint: 'Na fala: marḥaba.', explain: 'مَرْحَبًا = olá.' }
      ]},
      { id: 'u10-l5', emblem: 'س', title: 'السَّلَامُ عَلَيْكُمْ', steps: [
        { type: 'audio_mc', prompt: 'Ouça o cumprimento universal:', ar: 'السَّلَامُ عَلَيْكُمْ', opts: ['A paz esteja com você', 'Quanto custa?'], ans: 0, hint: 'Raiz س-ل-م.', explain: 'Usado nos 22 países árabes.' }
      ]},
      { id: 'u10-l6', emblem: 'ش', title: 'شُكْرًا e عَفْوًا', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'عَفْوًا', opts: ['De nada', 'Por favor'], ans: 0, hint: 'Resposta a شُكْرًا.', explain: 'عَفْوًا = de nada.' },
        { type: 'mc', prompt: 'Qual par está certo?', ar: '؟', opts: ['شُكْرًا → عَفْوًا', 'شُكْرًا → لا'], ans: 0, hint: 'Obrigado → de nada.', explain: 'شُكْرًا → عَفْوًا.' }
      ]},
      { id: 'u10-l7', emblem: 'ف', title: 'مِنْ فَضْلِكَ (por favor)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مِنْ فَضْلِكَ', opts: ['Por favor', 'De nada'], ans: 0, hint: 'min faḍlik.', explain: 'Na fala também: لَوْ سَمَحْت.' }
      ]},
      { id: 'u10-l8', emblem: 'ك', title: 'كَيْفَ حَالُكَ؟ (como vai?)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'كَيْفَ حَالُكَ؟', opts: ['Como você está?', 'Onde fica?'], ans: 0, hint: 'kayfa ḥāluka?', explain: 'Levante: kīfak? · Egito: izzayyak?' }
      ]},
      { id: 'u10-l9', emblem: 'لا', title: 'نَعَمْ (sim) e لَا (não)', steps: [
        { type: 'mc', prompt: 'Qual palavra significa “não”?', ar: '؟', opts: ['لَا', 'نَعَمْ'], ans: 0, hint: 'Ligadura Lām + Alif.', explain: 'لَا (lā) = não · نَعَمْ (naʿam) = sim.' }
      ]},
      { id: 'u10-l10', emblem: 'س', title: 'مَعَ السَّلَامَةِ (tchau)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَعَ السَّلَامَةِ', opts: ['Tchau', 'Bom dia'], ans: 0, hint: '“Vá com paz”.', explain: 'مَعَ السَّلَامَةِ = tchau.' }
      ]},
      { id: 'u10-l11', emblem: 'ا', title: 'إِنْ شَاءَ اللهُ (oxalá)', steps: [
        { type: 'mc', prompt: 'Qual palavra portuguesa nasceu de إِنْ شَاءَ اللهُ?', ar: 'إِنْ شَاءَ اللهُ', opts: ['Oxalá', 'Café'], ans: 0, hint: '“Se Deus quiser”.', explain: 'إِنْ شَاءَ اللهُ → Oxalá!' }
      ]},
      { id: 'u10-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 10', steps: [
        { type: 'mc', prompt: 'Em quais países se usa السَّلَامُ عَلَيْكُمْ?', ar: '؟', opts: ['Nos 22 países árabes', 'Só no Egito'], ans: 0, hint: 'É universal.', explain: 'Unidade 10 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 11 (12 lições) ====================
  {
    id: 11, section: 2, cls: 'unit-3', tag: 'Unidade 11',
    title: 'Perguntas, Preposições & Cidade',
    ar: 'أَيْنَ؟',
    sub: 'Onde, o quê, quanto, em/de e lugares da cidade (mercado, restaurante, aeroporto).',
    cultureNote: 'Repare que o ponto de interrogação árabe (؟) é espelhado — vira para o lado da leitura RTL!',
    guideHtml: `<div class="concept-box"><b>Perguntas:</b> <span class="ar ar-inline">أَيْنَ؟</span> (onde) · <span class="ar ar-inline">مَاذَا؟</span> (o quê) · <span class="ar ar-inline">كَمْ؟</span> (quanto).<br><b>Lugares:</b> <span class="ar ar-inline">سُوق</span> · <span class="ar ar-inline">مَطْعَم</span> · <span class="ar ar-inline">مَطَار</span>.</div>`,
    lessons: [
      { id: 'u11-l1', emblem: '؟', title: 'Onde? (أَيْنَ؟)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'أَيْنَ؟', opts: ['Onde?', 'Quanto?'], ans: 0, hint: 'ayna?', explain: 'Levante: wēn? · Egito: fēn?' }
      ]},
      { id: 'u11-l2', emblem: '؟', title: 'O quê? (مَاذَا؟)', steps: [
        { type: 'mc', prompt: 'Qual pergunta significa “o quê?”', ar: 'مَاذَا؟', opts: ['مَاذَا؟', 'أَيْنَ؟'], ans: 0, hint: 'mādhā?', explain: 'Fala: shū? (Levante) / ēh? (Egito).' }
      ]},
      { id: 'u11-l3', emblem: 'ك', title: 'Quanto? (كَمْ؟)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'كَمْ؟', opts: ['Quanto?', 'Onde?'], ans: 0, hint: 'kam?', explain: 'كَمْ؟ = quanto(s)?' }
      ]},
      { id: 'u11-l4', emblem: '؟', title: 'Contraste de perguntas', steps: [
        { type: 'mc', prompt: 'Qual pergunta serve para saber o preço?', ar: '؟', opts: ['بِكَمْ هٰذَا؟', 'أَيْنَ هٰذَا؟'], ans: 0, hint: 'Usa كَمْ.', explain: 'بِكَمْ هٰذَا؟ = quanto custa?' }
      ]},
      { id: 'u11-l5', emblem: 'ف', title: 'Preposição فِي (em)', steps: [
        { type: 'mc', prompt: 'Traduza: أَنَا فِي الْمَدِينَةِ', ar: 'فِي', opts: ['Estou na cidade', 'Sou da cidade'], ans: 0, hint: 'فِي = em.', explain: 'Estou na cidade!' }
      ]},
      { id: 'u11-l6', emblem: 'م', title: 'Preposição مِنْ (de)', steps: [
        { type: 'mc', prompt: 'Qual preposição significa “de / vindo de”?', ar: '؟', opts: ['مِنْ', 'فِي'], ans: 0, hint: 'Como em أَنَا مِنَ الْبَرَازِيلِ.', explain: 'مِنْ = de · فِي = em.' }
      ]},
      { id: 'u11-l7', emblemIcon: 'arch', emblem: 'م', title: 'Restaurante (مَطْعَمٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَطْعَمٌ', opts: ['Restaurante', 'Aeroporto'], ans: 0, hint: 'maṭʿam.', explain: 'مَطْعَمٌ = restaurante.' }
      ]},
      { id: 'u11-l8', emblem: 'م', title: 'Aeroporto (مَطَارٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَطَارٌ', opts: ['Aeroporto', 'Restaurante'], ans: 0, hint: 'maṭār.', explain: 'مَطَارٌ = aeroporto.' }
      ]},
      { id: 'u11-l9', emblem: 'س', title: 'Mercado (سُوقٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'سُوقٌ', opts: ['Mercado', 'Escola'], ans: 0, hint: 'sūq.', explain: 'سُوقٌ = mercado.' }
      ]},
      { id: 'u11-l10', emblem: '؟', title: 'Perguntando lugares', steps: [
        { type: 'mc', prompt: 'Traduza: أَيْنَ الْمَطَارُ؟', ar: 'مَطَارٌ', opts: ['Onde fica o aeroporto?', 'Onde fica o mercado?'], ans: 0, hint: 'مَطَارٌ = aeroporto.', explain: 'Onde fica o aeroporto?' }
      ]},
      { id: 'u11-l11', emblem: 'ف', title: 'Montagem: estou no restaurante', steps: [
        { type: 'tile', prompt: 'Monte “Estou no restaurante”:', ar: 'مَطْعَمٌ', tiles: ['أَنَا', 'فِي', 'الْمَطْعَمِ', 'مِنَ'], answer: ['أَنَا', 'فِي', 'الْمَطْعَمِ'], hint: 'Comece com أَنَا فِي.', explain: 'أَنَا فِي الْمَطْعَمِ!' }
      ]},
      { id: 'u11-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 11', steps: [
        { type: 'mc', prompt: 'Traduza: أَيْنَ السُّوقُ؟', ar: 'السُّوقُ', opts: ['Onde fica o mercado?', 'O mercado é grande'], ans: 0, hint: 'أَيْنَ = onde.', explain: 'Unidade 11 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 12 (12 lições) ====================
  {
    id: 12, section: 2, cls: 'unit-4', tag: 'Unidade 12',
    title: 'Números, Tempo & Café',
    ar: 'قَهْوَة',
    sub: 'Dígitos orientais (٠–١٠), dezenas, hoje/amanhã/ontem e pedidos no café.',
    cultureNote: 'Curiosidade: mesmo em texto RTL, os números em árabe são lidos da esquerda para a direita (١٢٣ = 123)!',
    guideHtml: `<div class="concept-box"><b>Números:</b> ٠ (0) · ١ (1) · ٢ (2) · ٣ (3) · ٤ (4) · ٥ (5) · ٦ (6) · ٧ (7) · ٨ (8) · ٩ (9) · ١٠ (10).</div>`,
    lessons: [
      { id: 'u12-l1', emblem: '١', title: 'Números 0 a 3', steps: [
        { type: 'teach', tag: 'Dígitos orientais', title: '0, 1, 2 e 3', ar: 'وَاحِدٌ', tr: 'wāḥid', pt: '1 (١)', mnemonic: '٠ = 0 · ١ = 1 · ٢ = 2 · ٣ = 3.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça o número:', ar: 'ثَلَاثَةٌ', opts: ['3 (três)', '1 (um)'], ans: 0, hint: 'talāta.', explain: 'ثَلَاثَةٌ = 3.' }
      ]},
      { id: 'u12-l2', emblem: '٥', title: 'Números 4 e 5', steps: [
        { type: 'mc', prompt: 'Que número representa o dígito ٥?', ar: '٥', opts: ['5', '0'], ans: 0, hint: 'O zero árabe é só um ponto (٠).', explain: '٥ = 5 · ٠ = 0.' }
      ]},
      { id: 'u12-l3', emblem: '٧', title: 'Números 6 a 10', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'عَشَرَةٌ', opts: ['10 (dez)', '5 (cinco)'], ans: 0, hint: 'ʿashara.', explain: 'عَشَرَةٌ = 10.' }
      ]},
      { id: 'u12-l4', emblem: '٪', title: 'Dezenas: ٢٠ e ٥٠', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'خَمْسُونَ', opts: ['50', '20'], ans: 0, hint: 'Vem de خَمْسَة (5).', explain: 'خَمْسُونَ = 50.' }
      ]},
      { id: 'u12-l5', emblem: '١', title: 'Cem: مِائَةٌ (١٠٠)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مِائَةٌ', opts: ['100', '50'], ans: 0, hint: 'miʾa / miyya.', explain: 'مِائَةٌ = 100.' }
      ]},
      { id: 'u12-l6', emblemIcon: 'clock', emblem: 'ي', title: 'Hoje e Amanhã', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'الْيَوْمَ', opts: ['Hoje', 'Amanhã'], ans: 0, hint: 'al-yawm.', explain: 'الْيَوْمَ = hoje.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'غَدًا', opts: ['Amanhã', 'Ontem'], ans: 0, hint: 'ghadan / bukrā.', explain: 'غَدًا = amanhã.' }
      ]},
      { id: 'u12-l7', emblemIcon: 'clock', emblem: 'أ', title: 'Ontem (أَمْسِ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'أَمْسِ', opts: ['Ontem', 'Hoje'], ans: 0, hint: 'amsi.', explain: 'أَمْسِ = ontem.' }
      ]},
      { id: 'u12-l8', emblemIcon: 'cup', emblem: 'ق', title: 'Café e Chá', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'قَهْوَةٌ', opts: ['Café', 'Chá'], ans: 0, hint: 'qahwa.', explain: 'قَهْوَةٌ = café.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'شَايٌ', opts: ['Chá', 'Café'], ans: 0, hint: 'shāy.', explain: 'شَايٌ = chá.' }
      ]},
      { id: 'u12-l9', emblem: 'خ', title: 'Água e Pão', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَاءٌ', opts: ['Água', 'Pão'], ans: 0, hint: 'māʾ.', explain: 'مَاءٌ = água.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'خُبْزٌ', opts: ['Pão', 'Água'], ans: 0, hint: 'khubz.', explain: 'خُبْزٌ = pão.' }
      ]},
      { id: 'u12-l10', emblem: 'أ', title: '“Eu quero” (أُرِيدُ)', steps: [
        { type: 'teach', tag: 'Pedido real', title: 'Eu quero', ar: 'أُرِيدُ', tr: 'urīdu', pt: 'Eu quero', spoken: 'Levante: بَدِّي · Egito: عَايِز.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Traduza: أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', ar: 'أُرِيدُ', opts: ['Quero um café, por favor', 'Quero a conta'], ans: 0, hint: 'قَهْوَة = café.', explain: 'Pedido educado perfeito!' }
      ]},
      { id: 'u12-l11', emblem: 'ح', title: 'A conta (الْحِسَابُ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'الْحِسَابُ', opts: ['A conta', 'A água'], ans: 0, hint: 'al-ḥisāb.', explain: 'الْحِسَابُ مِنْ فَضْلِكَ = a conta, por favor.' }
      ]},
      { id: 'u12-l12', emblemIcon: 'star', emblem: '★', title: 'Fechamento da Seção 2', steps: [
        { type: 'tile', prompt: 'Monte “Quero chá, por favor”:', ar: 'شَايٌ', tiles: ['أُرِيدُ', 'شَايًا', 'مِنْ فَضْلِكَ', 'الْيَوْمَ'], answer: ['أُرِيدُ', 'شَايًا', 'مِنْ فَضْلِكَ'], hint: 'Comece com أُرِيدُ.', explain: 'Seção 2 concluída! Vamos para verbos e conversas reais!' }
      ]}
    ]
  }
);
