// Motor de Lições v6.0 — Curva em 3 Atos, 4 novos formatos (pairs, blank, word_bank, spot_letter),
// 70% foco no tema atual + 30% revisão espiral/SRS, zero spoilers e exatamente 10 tarefas por lição.
const TARGET_LESSON_STEPS = 10;

// Frases reais para completar lacuna (desbloqueadas por unidade e lição mínima — v7.1)
const BLANK_BANK = [
  // U1
  { minUnit: 1, minLesson: 2, pre: '', post: 'ا ر', opts: ['دَ', 'رَ', 'ا'], ans: 0, pt: 'lar / casa (dār)', explain: 'دَار (dār) = lar / casa.', hint: 'Qual letra abre a palavra “dār”?' },
  { minUnit: 1, minLesson: 3, pre: 'دُ', post: 'ر', opts: ['و', 'ا', 'د', 'ر'], ans: 0, pt: 'lares / casas (dūr)', explain: 'دُور (dūr) = lares / casas.', hint: 'Vogal longa “ū”.' },
  { minUnit: 1, minLesson: 3, pre: '', post: 'رْ دٌ', opts: ['وَ', 'دَ', 'رَ', 'ا'], ans: 0, pt: 'rosas / flores (ward)', explain: 'وَرْدٌ (ward) = rosas / flores.', hint: 'Começa com som de “w”.' },
  { minUnit: 1, minLesson: 4, pre: '', post: 'ا رَ', opts: ['زَ', 'ذَ', 'دَ', 'رَ'], ans: 0, pt: 'ele visitou (zāra)', explain: 'زَارَ (zāra) = ele visitou.', hint: 'Escorregador com 1 ponto em cima (som de “z”).' },
  { minUnit: 1, minLesson: 5, pre: 'بَ', post: 'ب', opts: ['ا', 'و', 'ر', 'د'], ans: 0, pt: 'porta (bāb)', explain: 'بَاب (bāb) = porta.', hint: 'Vogal longa “ā” entre os dois ب.' },
  { minUnit: 1, minLesson: 6, pre: '', post: 'و تٌ', opts: ['تُ', 'بُ', 'دُ', 'رُ'], ans: 0, pt: 'amora (tūt)', explain: 'تُوتٌ (tūt) começa com ت (2 pontos em cima).', hint: '2 pontos no teto = T.' },
  { minUnit: 1, minLesson: 7, pre: 'نُ', post: 'رٌ', opts: ['و', 'ا', 'د', 'ر'], ans: 0, pt: 'luz (nūr)', explain: 'نُورٌ (nūr) = luz.', hint: 'Vogal longa arredondada “ū”.' },
  { minUnit: 1, minLesson: 8, pre: 'بَ', post: 'تٌ', opts: ['يْ', 'نْ', 'ا', 'و'], ans: 0, pt: 'casa (bayt)', explain: 'بَيْتٌ (bayt) = casa.', hint: '2 pontos embaixo no meio.' },
  { minUnit: 1, minLesson: 9, pre: 'بِ', post: 'تٌ', opts: ['نْ', 'يْ', 'رْ', 'بْ'], ans: 0, pt: 'menina / filha (bint)', explain: 'بِنْتٌ (bint) = menina / filha.', hint: '1 ponto em cima no meio.' },
  { minUnit: 1, minLesson: 9, pre: '', post: 'ي نٌ', opts: ['تِ', 'بِ', 'نِ', 'دِ'], ans: 0, pt: 'figo (tīn)', explain: 'تِينٌ (tīn) = figo.', hint: '2 pontos no teto = T.' },
  // U2
  { minUnit: 2, minLesson: 1, pre: 'دَ', post: 'سٌ', opts: ['رْ', 'يْ', 'نْ', 'و'], ans: 0, pt: 'lição / aula (dars)', explain: 'دَرْسٌ (dars) = lição / aula.', hint: 'A letra “r” teimosa.' },
  { minUnit: 2, minLesson: 2, pre: '', post: 'ا يٌ', opts: ['شَ', 'سَ', 'بَ', 'تَ'], ans: 0, pt: 'chá (shāy)', explain: 'شَايٌ (shāy) = chá.', hint: '3 dentinhos com 3 pontos (chuveiro = sh).' },
  { minUnit: 2, minLesson: 3, pre: 'بَـ', post: 'ـرٌ', opts: ['ـحْـ', 'ـبْـ', 'ـسْـ', 'ـنْـ'], ans: 0, pt: 'mar (baḥr)', explain: 'بَحْرٌ (baḥr) = mar.', hint: 'Gancho sem ponto (sopro quente).' },
  { minUnit: 2, minLesson: 4, pre: '', post: 'بْزٌ', opts: ['خُ', 'حُ', 'بُ', 'سُ'], ans: 0, pt: 'pão (khubz)', explain: 'خُبْزٌ (khubz) = pão.', hint: 'Gancho com 1 ponto em cima (kh).' },
  { minUnit: 2, minLesson: 5, pre: 'تَ', post: 'جٌ', opts: ['ا', 'و', 'ي', 'ر'], ans: 0, pt: 'coroa (tāj)', explain: 'تَاجٌ (tāj) = coroa.', hint: 'Vogal longa “ā”.' },
  { minUnit: 2, minLesson: 7, pre: '', post: 'يْلٌ', opts: ['لَ', 'بَ', 'نَ', 'يَ'], ans: 0, pt: 'noite (layl)', explain: 'لَيْلٌ (layl) = noite.', hint: 'Haste alta que liga à esquerda (l).' },
  { minUnit: 2, minLesson: 9, pre: 'سَ', post: 'مٌ', opts: ['لَا', 'بَا', 'دَا', 'رَا'], ans: 0, pt: 'paz (salām)', explain: 'سَلَامٌ (salām) = paz.', hint: 'Ligadura Lām + Alif.' },
  { minUnit: 2, minLesson: 9, pre: 'شَـ', post: 'ـسٌ', opts: ['ـمْـ', 'ـلْـ', 'ـنْـ', 'ـبْـ'], ans: 0, pt: 'sol (shams)', explain: 'شَمْسٌ (shams) = sol.', hint: 'Som de “m” no meio.' },
  { minUnit: 2, minLesson: 10, pre: 'مِـ', post: 'ـحٌ', opts: ['ـلْـ', 'ـبْـ', 'ـنْـ', 'ـسْـ'], ans: 0, pt: 'sal (milḥ)', explain: 'مِلْحٌ (milḥ) = sal.', hint: 'Haste alta que liga dos dois lados (l).' },
  // U3
  { minUnit: 3, minLesson: 1, pre: 'صَ', post: 'حٌ', opts: ['بَا', 'نَا', 'تَا', 'دَا'], ans: 0, pt: 'manhã (ṣabāḥ)', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.', hint: 'Começa com Bāʾ + Alif.' },
  { minUnit: 3, minLesson: 3, pre: 'بَـ', post: 'ـضٌ', opts: ['ـيْـ', 'ـنْـ', 'ـتْـ', 'ـسْـ'], ans: 0, pt: 'ovos (bayḍ)', explain: 'بَيْضٌ (bayḍ) = ovos.', hint: '2 pontos embaixo no meio.' },
  { minUnit: 3, minLesson: 4, pre: '', post: 'الِبٌ', opts: ['طَ', 'ضَ', 'صَ', 'سَ'], ans: 0, pt: 'estudante (ṭālib)', explain: 'طَالِبٌ (ṭālib) = estudante.', hint: 'Laço com haste vertical, sem ponto.' },
  { minUnit: 3, minLesson: 7, pre: '', post: 'رَبِيٌّ', opts: ['عَ', 'حَ', 'صَ', 'طَ'], ans: 0, pt: 'árabe (ʿarabī)', explain: 'عَرَبِيٌّ (ʿarabī) = árabe.', hint: 'Letra gutural ʿAyn (sem ponto).' },
  { minUnit: 3, minLesson: 10, pre: '', post: 'يْفٌ', opts: ['ضَ', 'صَ', 'دَ', 'سَ'], ans: 0, pt: 'hóspede (ḍayf)', explain: 'ضَيْفٌ (ḍayf) = hóspede.', hint: 'Enfática com 1 ponto em cima (ḍ).' },
  { minUnit: 3, minLesson: 11, pre: '', post: 'لَمٌ', opts: ['قَ', 'فَ', 'كَ', 'بَ'], ans: 0, pt: 'caneta (qalam)', explain: 'قَلَمٌ (qalam) = caneta.', hint: 'Cabeça redonda com 2 pontos (q).' },
  { minUnit: 3, minLesson: 11, pre: 'كِ', post: 'بٌ', opts: ['تَا', 'بَا', 'سَا', 'نَا'], ans: 0, pt: 'livro (kitāb)', explain: 'كِتَابٌ (kitāb) = livro.', hint: 'Sílaba “tā”.' },
  // U4
  { minUnit: 4, minLesson: 1, pre: 'نَـ', post: 'ـرٌ', opts: ['ـهْـ', 'ـحْـ', 'ـبْـ', 'ـسْـ'], ans: 0, pt: 'rio (nahr)', explain: 'نَهْرٌ (nahr) = rio.', hint: 'Sopro leve (Hāʾ).' },
  { minUnit: 4, minLesson: 3, pre: 'قَـ', post: 'ـوَةٌ', opts: ['ـهْـ', 'ـحْـ', 'ـلْـ', 'ـمَـ'], ans: 0, pt: 'café (qahwa)', explain: 'قَهْوَةٌ (qahwa) = café.', hint: 'Sopro leve antes de و.' },
  { minUnit: 4, minLesson: 3, pre: 'مَدِيـ', post: '', opts: ['ـنَةٌ', 'ـبَةٌ', 'ـتَةٌ', 'ـسَةٌ'], ans: 0, pt: 'cidade (madīna)', explain: 'مَدِينَةٌ (madīna) = cidade.', hint: 'Som nasal “n” + ة.' },
  { minUnit: 4, minLesson: 7, pre: 'كَ', post: 'يم', opts: ['رِ', 'بِ', 'دِ', 'مِ'], ans: 0, pt: 'Karim (nome próprio)', explain: 'كَرِيم (Karīm) — nome próprio.', hint: 'Som de “r” vibrante com kasra.' },
  { minUnit: 4, minLesson: 10, pre: 'سُـ', post: 'ـرٌ', opts: ['ـكَّـ', 'ـقَـ', 'ـفَـ', 'ـبَـ'], ans: 0, pt: 'açúcar (sukkar)', explain: 'سُكَّرٌ (sukkar) = açúcar.', hint: 'Letra Kāf dobrada com Shadda.' },
  // U5
  { minUnit: 5, minLesson: 1, pre: 'كَـ', post: 'ـبَ', opts: ['ـتَـ', 'ـبَـ', 'ـنَـ', 'ـيَـ'], ans: 0, pt: 'ele escreveu (kataba)', explain: 'كَتَبَ (kataba) = ele escreveu.', hint: 'ka + ta + ba (2 pontos em cima).' },
  { minUnit: 5, minLesson: 6, pre: 'كَـ', post: 'ـرٌ', opts: ['ـبِيـ', 'ـبُو', 'ـبَا', 'ـتَا'], ans: 0, pt: 'grande (kabīr)', explain: 'كَبِيرٌ (kabīr) = grande.', hint: 'Vogal longa “ī” após o ب.' },
  { minUnit: 5, minLesson: 8, pre: 'مَـ', post: 'ـتَبٌ', opts: ['ـكْـ', 'ـبْـ', 'ـسْـ', 'ـنْـ'], ans: 0, pt: 'escritório / mesa (maktab)', explain: 'مَكْتَبٌ (maktab) = escritório.', hint: 'Sukūn sobre ك (mak-tab).' },
  { minUnit: 5, minLesson: 10, pre: 'شُكْـ', post: '', opts: ['ـرًا', 'ـرٌ', 'ـرٍ', 'ـبًا'], ans: 0, pt: 'obrigado(a) (shukran)', explain: 'شُكْرًا (shukran) leva tanwīn -an no fim.', hint: 'Termina com som “-ran”.' },
  // U6
  { minUnit: 6, minLesson: 1, pre: '', post: 'قَمَرُ', opts: ['الْـ', 'الشَّـ', 'مِنْ', 'لَا'], ans: 0, pt: 'a lua (al-qamar)', explain: 'الْقَمَرُ = a lua (ق é letra lunar).', hint: 'Artigo definido lunar.' },
  { minUnit: 6, minLesson: 2, pre: 'الـ', post: 'ـمْسُ', opts: ['ـشَّـ', 'ـسَـ', 'ـقَـ', 'ـبَـ'], ans: 0, pt: 'o sol (ash-shams)', explain: 'الشَّمْسُ = o sol (ش é solar e leva Shadda).', hint: 'Letra solar com Shadda.' },
  { minUnit: 6, minLesson: 7, pre: 'الْبَيْتُ', post: '', opts: ['كَبِيرٌ', 'كَبِيرَةٌ', 'مَدِينَةٌ'], ans: 0, pt: 'A casa é grande.', explain: 'الْبَيْتُ كَبِيرٌ = a casa é grande (masc.).', hint: 'بَيْتٌ é masculino!' },
  { minUnit: 6, minLesson: 9, pre: 'الْبَابُ', post: '', opts: ['صَغِيرٌ', 'صَغِيرَةٌ', 'غُرْفَةٌ'], ans: 0, pt: 'A porta é pequena.', explain: 'الْبَابُ صَغِيرٌ = a porta é pequena (بَاب é masc. em árabe!).', hint: 'بَابٌ não tem ة → adjetivo masculino.' },
  { minUnit: 6, minLesson: 10, pre: 'الْكِتَابُ', post: '', opts: ['جَدِيدٌ', 'جَدِيدَةٌ', 'مَدْرَسَةٌ'], ans: 0, pt: 'O livro é novo.', explain: 'الْكِتَابُ جَدِيدٌ = o livro é novo.', hint: 'كِتَابٌ não termina com ة.' },
  // U7
  { minUnit: 7, minLesson: 1, pre: 'السَّيَّارَةُ', post: '', opts: ['جَمِيلَةٌ', 'جَمِيلٌ', 'كَبِيرٌ'], ans: 0, pt: 'O carro é bonito.', explain: 'سَيَّارَةٌ termina com ة → adjetivo feminino جَمِيلَةٌ.', hint: 'Concordância feminina com ة.' },
  { minUnit: 7, minLesson: 4, pre: 'سَارَة', post: '', opts: ['طَالِبَةٌ', 'طَالِبٌ', 'مُعَلِّمٌ'], ans: 0, pt: 'Sara é estudante.', explain: 'سَارَة طَالِبَةٌ = Sara é estudante (fem.).', hint: 'Profissão/papel no feminino leva ة.' },
  { minUnit: 7, minLesson: 6, pre: 'الْمَدْرَسَةُ', post: '', opts: ['جَدِيدَةٌ', 'جَدِيدٌ', 'صَغِيرٌ'], ans: 0, pt: 'A escola é nova.', explain: 'الْمَدْرَسَةُ جَدِيدَةٌ = a escola é nova.', hint: 'مَدْرَسَةٌ termina em ة.' },
  { minUnit: 7, minLesson: 7, pre: 'الْمَدِينَةُ', post: '', opts: ['جَمِيلَةٌ', 'جَمِيلٌ', 'أَنَا'], ans: 0, pt: 'A cidade é bonita.', explain: 'الْمَدِينَةُ جَمِيلَةٌ = a cidade é bonita (fem.).', hint: 'Observe o ة no fim de مَدِينَةٌ.' },
  { minUnit: 7, minLesson: 8, pre: 'الْغُرْفَةُ', post: '', opts: ['صَغِيرَةٌ', 'صَغِيرٌ', 'كَبِيرٌ'], ans: 0, pt: 'O quarto é pequeno.', explain: 'الْغُرْفَةُ صَغِيرَةٌ = o quarto é pequeno.', hint: 'غُرْفَةٌ é feminina.' },
  // U8
  { minUnit: 8, minLesson: 1, pre: '', post: 'طَالِبٌ', opts: ['أَنَا', 'هِيَ', 'أَنْتِ'], ans: 0, pt: 'Eu sou estudante (masc.).', explain: 'أَنَا طَالِبٌ = eu sou estudante.', hint: 'Pronome “eu”.' },
  { minUnit: 8, minLesson: 3, pre: '', post: 'مُعَلِّمَةٌ', opts: ['هِيَ', 'هُوَ', 'أَنْتَ'], ans: 0, pt: 'Ela é professora.', explain: 'هِيَ مُعَلِّمَةٌ = ela é professora.', hint: 'Pronome feminino “ela”.' },
  { minUnit: 8, minLesson: 6, pre: 'أَنَا', post: 'الْبَرَازِيلِ', opts: ['مِنَ', 'فِي', 'لَا', 'هُوَ'], ans: 0, pt: 'Eu sou do Brasil.', explain: 'أَنَا مِنَ الْبَرَازِيلِ = eu sou do Brasil.', hint: 'Preposição “de / vindo de”.' },
  { minUnit: 8, minLesson: 8, pre: 'هُوَ مِنْ', post: '', opts: ['مِصْرَ', 'كَبِيرٌ', 'أَنَا'], ans: 0, pt: 'Ele é do Egito.', explain: 'هُوَ مِنْ مِصْرَ = ele é do Egito.', hint: 'Nome do país Egito.' },
  // U9
  { minUnit: 9, minLesson: 1, pre: '', post: 'كَرِيم', opts: ['اسْمِي', 'بَيْتِي', 'مِنْ'], ans: 0, pt: 'Meu nome é Karim.', explain: 'اسْمِي كَرِيم = meu nome é Karim.', hint: 'اسْم + ـِي (meu nome).' },
  { minUnit: 9, minLesson: 3, pre: 'هٰذَا', post: 'وَهٰذِهِ أُمِّي', opts: ['أَبِي', 'أُخْتِي', 'بِنْتٌ'], ans: 0, pt: 'Este é meu pai e esta é minha mãe.', explain: 'هٰذَا أَبِي = este é meu pai.', hint: 'هٰذَا é masculino (“este”).' },
  { minUnit: 9, minLesson: 6, pre: '', post: 'كَبِيرَةٌ', opts: ['عَائِلَتِي', 'بَيْتِي', 'كِتَابِي'], ans: 0, pt: 'Minha família é grande.', explain: 'عَائِلَتِي كَبِيرَةٌ = minha família é grande (fem.).', hint: 'Substantivo feminino com sufixo “minha”.' },
  { minUnit: 9, minLesson: 9, pre: 'مَا', post: '؟', opts: ['اسْمُكَ', 'بَيْتِي', 'مِنْ'], ans: 0, pt: 'Qual é o seu nome?', explain: 'مَا اسْمُكَ؟ = qual é o seu nome?', hint: 'Pergunta de apresentação.' },
  // U10
  { minUnit: 10, minLesson: 2, pre: 'صَبَاحُ الْخَيْرِ ← صَبَاحُ', post: '', opts: ['النُّورِ', 'السُّوقِ', 'الْبَيْتِ'], ans: 0, pt: 'Bom dia! ← Manhã de luz!', explain: 'صَبَاحُ النُّورِ = manhã de luz!', hint: 'Resposta poética a bom dia.' },
  { minUnit: 10, minLesson: 5, pre: 'السَّلَامُ', post: '', opts: ['عَلَيْكُمْ', 'الْخَيْرِ', 'فَضْلِكَ'], ans: 0, pt: 'A paz esteja com vocês.', explain: 'السَّلَامُ عَلَيْكُمْ = saudação universal de paz.', hint: 'Significa “sobre vocês”.' },
  { minUnit: 10, minLesson: 7, pre: 'قَهْوَةً مِنْ', post: '', opts: ['فَضْلِكَ', 'السَّلَامَةِ', 'الْخَيْرِ'], ans: 0, pt: 'Um café, por favor.', explain: 'مِنْ فَضْلِكَ = por favor (“da sua bondade”).', hint: 'Expressão clássica de cortesia.' },
  { minUnit: 10, minLesson: 8, pre: 'كَيْفَ', post: '؟', opts: ['حَالُكَ', 'اسْمِي', 'صَبَاحُ'], ans: 0, pt: 'Como você está?', explain: 'كَيْفَ حَالُكَ؟ = como vai você?', hint: 'Literalmente “como está seu estado?”.' },
  // U11
  { minUnit: 11, minLesson: 1, pre: '', post: 'الْمَطَارُ؟', opts: ['أَيْنَ', 'مَاذَا', 'كَمْ', 'مِنْ'], ans: 0, pt: 'Onde fica o aeroporto?', explain: 'أَيْنَ الْمَطَارُ؟ = onde fica o aeroporto?', hint: 'Pergunta de lugar (“onde?”).' },
  { minUnit: 11, minLesson: 5, pre: 'أَنَا', post: 'الْمَطْعَمِ', opts: ['فِي', 'مِنَ', 'لَا', 'كَمْ'], ans: 0, pt: 'Estou no restaurante.', explain: 'أَنَا فِي الْمَطْعَمِ = estou no restaurante.', hint: 'Preposição “em / dentro”.' },
  { minUnit: 11, minLesson: 9, pre: 'أُمِّي فِي', post: '', opts: ['السُّوقِ', 'أَيْنَ', 'مَاذَا'], ans: 0, pt: 'Minha mãe está no mercado.', explain: 'فِي السُّوقِ = no mercado (souq).', hint: 'Lugar de compras tradicional.' },
  // U12
  { minUnit: 12, minLesson: 6, pre: 'أَدْرُسُ', post: '', opts: ['الْيَوْمَ', 'مِائَةٌ', 'أَيْنَ'], ans: 0, pt: 'Estudo hoje.', explain: 'الْيَوْمَ (al-yawma) = hoje.', hint: 'Advérbio de tempo (“hoje”).' },
  { minUnit: 12, minLesson: 10, pre: '', post: 'قَهْوَةً مِنْ فَضْلِكَ', opts: ['أُرِيدُ', 'أَنَا', 'مَا', 'أَيْنَ'], ans: 0, pt: 'Quero um café, por favor.', explain: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ = quero um café, por favor.', hint: 'Verbo “eu quero”.' },
  { minUnit: 12, minLesson: 11, pre: '', post: 'مِنْ فَضْلِكَ', opts: ['الْحِسَابُ', 'غَدًا', 'أَمْسِ'], ans: 0, pt: 'A conta, por favor.', explain: 'الْحِسَابُ مِنْ فَضْلِكَ = a conta, por favor.', hint: 'O que pedimos no fim do café.' },
  // U13
  { minUnit: 13, minLesson: 1, pre: 'أَنَا', post: 'الْعَرَبِيَّةَ', opts: ['أَدْرُسُ', 'أَشْرَبُ', 'مِصْرُ'], ans: 0, pt: 'Eu estudo árabe.', explain: 'أَدْرُسُ الْعَرَبِيَّةَ = eu estudo árabe.', hint: 'Raiz د-ر-س (estudar) com prefixo أَ.' },
  { minUnit: 13, minLesson: 3, pre: 'نَحْنُ', post: 'الْعَرَبِيَّةَ', opts: ['نَدْرُسُ', 'أَدْرُسُ', 'يَدْرُسُ'], ans: 0, pt: 'Nós estudamos árabe.', explain: 'نَحْنُ pede o prefixo نَـ → نَدْرُسُ!', hint: 'نَحْنُ (nós) = prefixo نَـ.' },
  { minUnit: 13, minLesson: 6, pre: 'أَنَا', post: 'قَهْوَةً', opts: ['أَشْرَبُ', 'أَكْتُبُ', 'أَفْهَمُ'], ans: 0, pt: 'Eu bebo café.', explain: 'أَشْرَبُ قَهْوَةً = eu bebo café.', hint: 'Verbo “beber” (ش-ر-ب).' },
  // U14
  { minUnit: 14, minLesson: 2, pre: 'هُوَ', post: 'مُمْتَازٌ', opts: ['كَاتِبٌ', 'مَكْتَبَةٌ', 'كِتَابَةٌ'], ans: 0, pt: 'Ele é um excelente escritor.', explain: 'Molde CāCiC (كَاتِبٌ) indica quem faz a ação (escritor).', hint: 'Agente masculino da raiz ك-ت-ب.' },
  { minUnit: 14, minLesson: 4, pre: 'أَنَا فِي', post: '', opts: ['الْمَكْتَبَةِ', 'كَاتِبٌ', 'يَكْتُبُ'], ans: 0, pt: 'Estou na biblioteca / livraria.', explain: 'مَكْتَبَةٌ (prefixo مَـ) = lugar dos livros (livraria/biblioteca).', hint: 'Lugar com prefixo مَـ.' },
  { minUnit: 14, minLesson: 7, pre: 'هٰذَا', post: 'جَدِيدٌ', opts: ['مُعَلِّمٌ', 'مَعْلُومَاتٌ', 'دِرَاسَةٌ'], ans: 0, pt: 'Este é um professor novo.', explain: 'مُعَلِّمٌ (da raiz ع-ل-م) = professor.', hint: 'Pessoa masculina (concorda com هٰذَا e جَدِيدٌ).' },
  // U15
  { minUnit: 15, minLesson: 1, pre: 'عِنْدِي', post: '', opts: ['كِتَابَانِ', 'كَبِيرَةٌ', 'فِي'], ans: 0, pt: 'Eu tenho dois livros.', explain: 'كِتَابَانِ (sufixo ـَانِ) = exatamente dois livros (dual)!', hint: 'Sufixo dual ـَانِ.' },
  { minUnit: 15, minLesson: 5, pre: 'كُتُبٌ', post: '', opts: ['جَدِيدَةٌ', 'جَدِيدٌ', 'بَيْتٌ'], ans: 0, pt: 'Livros novos.', explain: 'Plural de coisas usa adjetivo feminino singular!', hint: 'كُتُبٌ é plural não humano.' },
  { minUnit: 15, minLesson: 6, pre: 'الْبُيُوتُ', post: '', opts: ['كَبِيرَةٌ', 'كَبِيرٌ', 'طَالِبٌ'], ans: 0, pt: 'As casas são grandes.', explain: 'الْبُيُوتُ (plural de coisas) concorda com feminino singular كَبِيرَةٌ!', hint: 'Plural não humano → feminino singular.' },
  // U16
  { minUnit: 16, minLesson: 1, pre: 'أَمْسِ', post: 'دَرْسًا', opts: ['كَتَبْتُ', 'أَكْتُبُ', 'غَدًا'], ans: 0, pt: 'Ontem escrevi uma lição.', explain: 'أَمْسِ كَتَبْتُ = ontem eu escrevi (sufixo ـتُ).', hint: 'Passado 1ª pessoa termina em ـتُ.' },
  { minUnit: 16, minLesson: 3, pre: 'أَمْسِ', post: 'شَايًا', opts: ['شَرِبْتُ', 'أَشْرَبُ', 'مِائَةٌ'], ans: 0, pt: 'Ontem bebi chá.', explain: 'أَمْسِ شَرِبْتُ شَايًا = ontem bebi chá.', hint: 'أَمْسِ pede passado (sufixo ـتُ).' },
  { minUnit: 16, minLesson: 7, pre: '', post: 'فَهِمْتَ الدَّرْسَ؟', opts: ['هَلْ', 'فِي', 'غَدًا'], ans: 0, pt: 'Você entendeu a lição?', explain: 'هَلْ abre perguntas de sim/não.', hint: 'Partícula de pergunta sim/não.' },
  // U17
  { minUnit: 17, minLesson: 3, pre: 'أَيْنَ', post: '؟', opts: ['الْفُنْدُقُ', 'غَالِي', 'نَعَمْ'], ans: 0, pt: 'Onde fica o hotel?', explain: 'أَيْنَ الْفُنْدُقُ؟ = onde fica o hotel?', hint: 'Substantivo de lugar.' },
  { minUnit: 17, minLesson: 6, pre: '', post: 'هٰذَا؟', opts: ['بِكَمْ', 'أَمْسِ', 'نَعَمْ'], ans: 0, pt: 'Quanto custa isto?', explain: 'بِكَمْ هٰذَا؟ = quanto custa isto?', hint: 'Pergunta de preço no souq.' },
  { minUnit: 17, minLesson: 5, pre: 'هٰذَا لَيْسَ غَالِيًا، هُوَ', post: '', opts: ['رَخِيصٌ', 'فُنْدُقٌ', 'مَطَارٌ'], ans: 0, pt: 'Isto não é caro, é barato.', explain: 'رَخِيصٌ (rakhīṣ) = barato (oposto de غَالِي).', hint: 'Oposto de caro.' },
  // U18
  { minUnit: 18, minLesson: 1, pre: 'عَفْوًا،', post: 'أَفْهَمُ', opts: ['لَا', 'مَا', 'فِي'], ans: 0, pt: 'Desculpe, não entendo.', explain: 'لَا nega verbos no presente: لَا أَفْهَمُ.', hint: 'Negação do presente.' },
  { minUnit: 18, minLesson: 3, pre: '', post: 'فَهِمْتُ', opts: ['مَا', 'لَا', 'فِي'], ans: 0, pt: 'Não entendi.', explain: 'مَا فَهِمْتُ = não entendi (passado usa مَا).', hint: 'Qual partícula nega o passado?' },
  { minUnit: 18, minLesson: 4, pre: 'أَمْسِ', post: 'إِلَى السُّوقِ', opts: ['مَا ذَهَبْتُ', 'لَا أَذْهَبُ', 'غَدًا'], ans: 0, pt: 'Ontem não fui ao mercado.', explain: 'أَمْسِ مَا ذَهَبْتُ = ontem não fui.', hint: 'Ontem + negação no passado.' }
];

// Frases para Word Bank — Árabe → PT (dir:'ltr') e PT → Árabe RTL (dir:'rtl')!
const WORD_BANK_DATA = [
  // U1–U5: construção RTL inicial de palavras e expressões
  { minUnit: 1, minLesson: 5, dir: 'rtl', prompt: 'Monte em árabe (← da direita para a esquerda):', ptSrc: 'lar e porta', ar: 'دَار وَ بَاب', tiles: ['دَار', 'وَ', 'بَاب', 'دُور'], answer: ['دَار', 'وَ', 'بَاب'], explain: 'دَار وَ بَاب (dār wa bāb) = lar e porta.' },
  { minUnit: 1, minLesson: 7, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'نُورٌ وَ نَارٌ', tiles: ['Luz', 'e', 'fogo', 'porta', 'amora'], answer: ['Luz', 'e', 'fogo'], explain: 'نُورٌ وَ نَارٌ (nūr wa nār) = Luz e fogo.' },
  { minUnit: 1, minLesson: 9, dir: 'rtl', prompt: 'Monte em árabe (← RTL):', ptSrc: 'casa e menina', ar: 'بَيْتٌ وَ بِنْتٌ', tiles: ['بَيْتٌ', 'وَ', 'بِنْتٌ', 'تِينٌ'], answer: ['بَيْتٌ', 'وَ', 'بِنْتٌ'], explain: 'بَيْتٌ وَ بِنْتٌ = casa e menina.' },
  { minUnit: 2, minLesson: 2, dir: 'rtl', prompt: 'Monte em árabe (← RTL):', ptSrc: 'lição e chá', ar: 'دَرْسٌ وَ شَايٌ', tiles: ['دَرْسٌ', 'وَ', 'شَايٌ', 'بَيْتٌ'], answer: ['دَرْسٌ', 'وَ', 'شَايٌ'], explain: 'دَرْسٌ وَ شَايٌ = lição e chá.' },
  { minUnit: 2, minLesson: 9, dir: 'rtl', prompt: 'Monte em árabe (← RTL):', ptSrc: 'uma casa bonita', ar: 'بَيْتٌ جَمِيلٌ', tiles: ['بَيْتٌ', 'جَمِيلٌ', 'دَرْسٌ', 'شَمْسٌ'], answer: ['بَيْتٌ', 'جَمِيلٌ'], explain: 'بَيْتٌ جَمِيلٌ = uma casa bonita.' },
  { minUnit: 3, minLesson: 11, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'قَلَمٌ وَ كِتَابٌ', tiles: ['Caneta', 'e', 'livro', 'xícara', 'pão'], answer: ['Caneta', 'e', 'livro'], explain: 'قَلَمٌ وَ كِتَابٌ = Caneta e livro.' },
  { minUnit: 4, minLesson: 3, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'قَهْوَةٌ وَ كِتَابٌ', tiles: ['Café', 'e', 'livro', 'quarto', 'pão'], answer: ['Café', 'e', 'livro'], explain: 'قَهْوَةٌ وَ كِتَابٌ = Café e livro.' },
  { minUnit: 4, minLesson: 4, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'هُنَا مَاءٌ', tiles: ['Aqui', 'há', 'água', 'noite', 'não'], answer: ['Aqui', 'há', 'água'], explain: 'هُنَا مَاءٌ (hunā māʾ) = Aqui há água.' },
  { minUnit: 5, minLesson: 10, dir: 'rtl', prompt: 'Monte em árabe (← RTL):', ptSrc: 'um professor excelente', ar: 'مُعَلِّمٌ مُمْتَازٌ', tiles: ['مُعَلِّمٌ', 'مُمْتَازٌ', 'مَكْتَبٌ', 'شُكْرًا'], answer: ['مُعَلِّمٌ', 'مُمْتَازٌ'], explain: 'مُعَلِّمٌ مُمْتَازٌ = um professor excelente.' },
  // U6
  { minUnit: 6, minLesson: 7, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['A', 'casa', 'é', 'grande', 'porta', 'pequena'], answer: ['A', 'casa', 'é', 'grande'], explain: 'الْبَيْتُ كَبِيرٌ = A casa é grande.' },
  { minUnit: 6, minLesson: 8, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'A casa é grande.', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['الْبَيْتُ', 'كَبِيرٌ', 'صَغِيرٌ', 'الْبَابُ'], answer: ['الْبَيْتُ', 'كَبِيرٌ'], explain: 'الْبَيْتُ (a casa) + كَبِيرٌ (grande) = A casa é grande.' },
  { minUnit: 6, minLesson: 10, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْكِتَابُ جَدِيدٌ', tiles: ['O', 'livro', 'é', 'novo', 'bonito', 'casa'], answer: ['O', 'livro', 'é', 'novo'], explain: 'الْكِتَابُ جَدِيدٌ = O livro é novo.' },
  { minUnit: 6, minLesson: 11, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'O livro é novo.', ar: 'الْكِتَابُ جَدِيدٌ', tiles: ['الْكِتَابُ', 'جَدِيدٌ', 'صَغِيرٌ', 'الْقَمَرُ'], answer: ['الْكِتَابُ', 'جَدِيدٌ'], explain: 'الْكِتَابُ جَدِيدٌ = O livro é novo.' },
  // U7
  { minUnit: 7, minLesson: 6, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْمَدْرَسَةُ جَدِيدَةٌ', tiles: ['A', 'escola', 'é', 'nova', 'cidade', 'velha'], answer: ['A', 'escola', 'é', 'nova'], explain: 'الْمَدْرَسَةُ جَدِيدَةٌ = A escola é nova.' },
  { minUnit: 7, minLesson: 7, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'A cidade é bonita.', ar: 'الْمَدِينَةُ جَمِيلَةٌ', tiles: ['الْمَدِينَةُ', 'جَمِيلَةٌ', 'جَمِيلٌ', 'الْبَيْتُ'], answer: ['الْمَدِينَةُ', 'جَمِيلَةٌ'], explain: 'الْمَدِينَةُ جَمِيلَةٌ (concordância feminina com ة).' },
  { minUnit: 7, minLesson: 8, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'O quarto é pequeno.', ar: 'الْغُرْفَةُ صَغِيرَةٌ', tiles: ['الْغُرْفَةُ', 'صَغِيرَةٌ', 'كَبِيرٌ', 'الْمَكْتَبُ'], answer: ['الْغُرْفَةُ', 'صَغِيرَةٌ'], explain: 'الْغُرْفَةُ صَغِيرَةٌ = O quarto é pequeno.' },
  // U8
  { minUnit: 8, minLesson: 6, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tiles: ['Eu', 'sou', 'do', 'Brasil', 'Egito', 'no'], answer: ['Eu', 'sou', 'do', 'Brasil'], explain: 'أَنَا مِنَ الْبَرَازِيلِ = Eu sou do Brasil.' },
  { minUnit: 8, minLesson: 7, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Eu sou do Brasil.', ar: 'أَنَا مِنَ الْبَرَازِيلِ', tiles: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ', 'مِصْرَ', 'هُوَ'], answer: ['أَنَا', 'مِنَ', 'الْبَرَازِيلِ'], explain: 'أَنَا مِنَ الْبَرَازِيلِ = Eu sou do Brasil.' },
  { minUnit: 8, minLesson: 8, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Ela é do Egito.', ar: 'هِيَ مِنْ مِصْرَ', tiles: ['هِيَ', 'مِنْ', 'مِصْرَ', 'هُوَ', 'لُبْنَانَ'], answer: ['هِيَ', 'مِنْ', 'مِصْرَ'], explain: 'هِيَ مِنْ مِصْرَ = Ela é do Egito.' },
  // U9
  { minUnit: 9, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'عَائِلَتِي كَبِيرَةٌ', tiles: ['Minha', 'família', 'é', 'grande', 'casa', 'pequena'], answer: ['Minha', 'família', 'é', 'grande'], explain: 'عَائِلَتِي كَبِيرَةٌ = Minha família é grande.' },
  { minUnit: 9, minLesson: 3, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Este é meu pai.', ar: 'هٰذَا أَبِي', tiles: ['هٰذَا', 'أَبِي', 'هٰذِهِ', 'أُمِّي'], answer: ['هٰذَا', 'أَبِي'], explain: 'هٰذَا أَبِي = Este é meu pai.' },
  { minUnit: 9, minLesson: 9, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Qual é o seu nome?', ar: 'مَا اسْمُكَ؟', tiles: ['مَا', 'اسْمُكَ؟', 'اسْمِي', 'أَيْنَ'], answer: ['مَا', 'اسْمُكَ؟'], explain: 'مَا اسْمُكَ؟ = Qual é o seu nome?' },
  // U10
  { minUnit: 10, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'صَبَاحُ الْخَيْرِ', tiles: ['Bom', 'dia', 'Boa', 'noite', 'Obrigado'], answer: ['Bom', 'dia'], explain: 'صَبَاحُ الْخَيْرِ = Bom dia.' },
  { minUnit: 10, minLesson: 7, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Obrigado, por favor.', ar: 'شُكْرًا، مِنْ فَضْلِكَ', tiles: ['شُكْرًا،', 'مِنْ', 'فَضْلِكَ', 'عَفْوًا'], answer: ['شُكْرًا،', 'مِنْ', 'فَضْلِكَ'], explain: 'شُكْرًا، مِنْ فَضْلِكَ.' },
  { minUnit: 10, minLesson: 8, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Como você está?', ar: 'كَيْفَ حَالُكَ؟', tiles: ['كَيْفَ', 'حَالُكَ؟', 'مَا', 'السَّلَامَةِ'], answer: ['كَيْفَ', 'حَالُكَ؟'], explain: 'كَيْفَ حَالُكَ؟ = Como você está?' },
  // U11
  { minUnit: 11, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَنَا فِي الْمَطْعَمِ', tiles: ['Estou', 'no', 'restaurante', 'do', 'mercado'], answer: ['Estou', 'no', 'restaurante'], explain: 'أَنَا فِي الْمَطْعَمِ = Estou no restaurante.' },
  { minUnit: 11, minLesson: 7, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Estou no restaurante.', ar: 'أَنَا فِي الْمَطْعَمِ', tiles: ['أَنَا', 'فِي', 'الْمَطْعَمِ', 'مِنَ', 'السُّوقِ'], answer: ['أَنَا', 'فِي', 'الْمَطْعَمِ'], explain: 'أَنَا فِي الْمَطْعَمِ = Estou no restaurante.' },
  { minUnit: 11, minLesson: 10, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Onde fica o mercado?', ar: 'أَيْنَ السُّوقُ؟', tiles: ['أَيْنَ', 'السُّوقُ؟', 'كَمْ', 'الْمَطَارُ؟'], answer: ['أَيْنَ', 'السُّوقُ؟'], explain: 'أَيْنَ السُّوقُ؟ = Onde fica o mercado?' },
  // U12
  { minUnit: 12, minLesson: 10, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', tiles: ['Quero', 'um', 'café,', 'por', 'favor', 'chá,'], answer: ['Quero', 'um', 'café,', 'por', 'favor'], explain: 'أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ = Quero um café, por favor.' },
  { minUnit: 12, minLesson: 10, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Quero chá, por favor.', ar: 'أُرِيدُ شَايًا مِنْ فَضْلِكَ', tiles: ['أُرِيدُ', 'شَايًا', 'مِنْ', 'فَضْلِكَ', 'قَهْوَةً'], answer: ['أُرِيدُ', 'شَايًا', 'مِنْ', 'فَضْلِكَ'], explain: 'أُرِيدُ شَايًا مِنْ فَضْلِكَ = Quero chá, por favor.' },
  { minUnit: 12, minLesson: 11, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'A conta, por favor.', ar: 'الْحِسَابُ مِنْ فَضْلِكَ', tiles: ['الْحِسَابُ', 'مِنْ', 'فَضْلِكَ', 'الْيَوْمَ'], answer: ['الْحِسَابُ', 'مِنْ', 'فَضْلِكَ'], explain: 'الْحِسَابُ مِنْ فَضْلِكَ = A conta, por favor.' },
  // U13
  { minUnit: 13, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَدْرُسُ الْعَرَبِيَّةَ', tiles: ['Eu', 'estudo', 'árabe', 'bebo', 'café'], answer: ['Eu', 'estudo', 'árabe'], explain: 'أَدْرُسُ الْعَرَبِيَّةَ = Eu estudo árabe.' },
  { minUnit: 13, minLesson: 3, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Nós estudamos árabe hoje.', ar: 'نَدْرُسُ الْعَرَبِيَّةَ الْيَوْمَ', tiles: ['نَدْرُسُ', 'الْعَرَبِيَّةَ', 'الْيَوْمَ', 'أَشْرَبُ', 'أَمْسِ'], answer: ['نَدْرُسُ', 'الْعَرَبِيَّةَ', 'الْيَوْمَ'], explain: 'نَدْرُسُ الْعَرَبِيَّةَ الْيَوْمَ = Nós estudamos árabe hoje.' },
  { minUnit: 13, minLesson: 6, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Eu bebo café.', ar: 'أَنَا أَشْرَبُ قَهْوَةً', tiles: ['أَنَا', 'أَشْرَبُ', 'قَهْوَةً', 'أَكْتُبُ', 'كِتَابًا'], answer: ['أَنَا', 'أَشْرَبُ', 'قَهْوَةً'], explain: 'أَنَا أَشْرَبُ قَهْوَةً = Eu bebo café.' },
  // U14
  { minUnit: 14, minLesson: 2, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْكَاتِبُ فِي الْمَكْتَبَةِ', tiles: ['O', 'escritor', 'está', 'na', 'livraria', 'escola'], answer: ['O', 'escritor', 'está', 'na', 'livraria'], explain: 'الْكَاتِبُ فِي الْمَكْتَبَةِ = O escritor está na livraria.' },
  { minUnit: 14, minLesson: 4, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'O professor está na escola.', ar: 'الْمُدَرِّسُ فِي الْمَدْرَسَةِ', tiles: ['الْمُدَرِّسُ', 'فِي', 'الْمَدْرَسَةِ', 'الْمَكْتَبَةِ', 'مِنَ'], answer: ['الْمُدَرِّسُ', 'فِي', 'الْمَدْرَسَةِ'], explain: 'الْمُدَرِّسُ فِي الْمَدْرَسَةِ (mesma raiz د-ر-س!).' },
  // U15
  { minUnit: 15, minLesson: 5, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Livros novos.', ar: 'كُتُبٌ جَدِيدَةٌ', tiles: ['كُتُبٌ', 'جَدِيدَةٌ', 'جَدِيدٌ', 'بُيُوتٌ'], answer: ['كُتُبٌ', 'جَدِيدَةٌ'], explain: 'كُتُبٌ جَدِيدَةٌ (plural de objetos usa feminino singular!).' },
  { minUnit: 15, minLesson: 6, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'الْبُيُوتُ كَبِيرَةٌ', tiles: ['As', 'casas', 'são', 'grandes', 'pequenas', 'livros'], answer: ['As', 'casas', 'são', 'grandes'], explain: 'الْبُيُوتُ كَبِيرَةٌ = As casas são grandes.' },
  // U16
  { minUnit: 16, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'أَمْسِ دَرَسْتُ', tiles: ['Ontem', 'eu', 'estudei', 'amanhã', 'fui'], answer: ['Ontem', 'eu', 'estudei'], explain: 'أَمْسِ دَرَسْتُ = Ontem eu estudei.' },
  { minUnit: 16, minLesson: 4, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Ontem fui ao mercado.', ar: 'أَمْسِ ذَهَبْتُ إِلَى السُّوقِ', tiles: ['أَمْسِ', 'ذَهَبْتُ', 'إِلَى', 'السُّوقِ', 'غَدًا'], answer: ['أَمْسِ', 'ذَهَبْتُ', 'إِلَى', 'السُّوقِ'], explain: 'أَمْسِ ذَهَبْتُ إِلَى السُّوقِ = Ontem fui ao mercado.' },
  // U17
  { minUnit: 17, minLesson: 2, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Quero um quarto grande.', ar: 'أُرِيدُ غُرْفَةً كَبِيرَةً', tiles: ['أُرِيدُ', 'غُرْفَةً', 'كَبِيرَةً', 'فُنْدُقٌ', 'غَالِي'], answer: ['أُرِيدُ', 'غُرْفَةً', 'كَبِيرَةً'], explain: 'أُرِيدُ غُرْفَةً كَبِيرَةً = Quero um quarto grande.' },
  { minUnit: 17, minLesson: 6, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'بِكَمْ هٰذَا الْكِتَابُ؟', tiles: ['Quanto', 'custa', 'este', 'livro?', 'quarto?', 'onde'], answer: ['Quanto', 'custa', 'este', 'livro?'], explain: 'بِكَمْ هٰذَا الْكِتَابُ؟ = Quanto custa este livro?' },
  // U18
  { minUnit: 18, minLesson: 1, dir: 'ltr', prompt: 'Monte a tradução em português:', ar: 'لَا أَفْهَمُ', tiles: ['Eu', 'não', 'entendo', 'quero', 'sim'], answer: ['Eu', 'não', 'entendo'], explain: 'لَا أَفْهَمُ = Eu não entendo.' },
  { minUnit: 18, minLesson: 3, dir: 'rtl', prompt: 'Traduza montando em árabe (← RTL):', ptSrc: 'Eu não entendi.', ar: 'أَنَا مَا فَهِمْتُ', tiles: ['أَنَا', 'مَا', 'فَهِمْتُ', 'لَا', 'أَفْهَمُ'], answer: ['أَنَا', 'مَا', 'فَهِمْتُ'], explain: 'أَنَا مَا فَهِمْتُ (passado é negado com مَا).' }
];

// Palavras reais ricas para o exercício spot_letter (caça à letra na forma cursiva — v7.1)
const SPOT_WORDS = [
  { minUnit: 1, minLesson: 2, word: 'دَار', plain: 'دار', tr: 'dār' },
  { minUnit: 1, minLesson: 3, word: 'دُور', plain: 'دور', tr: 'dūr' },
  { minUnit: 1, minLesson: 3, word: 'وَرْدٌ', plain: 'ورد', tr: 'ward' },
  { minUnit: 1, minLesson: 4, word: 'زَارَ', plain: 'زار', tr: 'zāra' },
  { minUnit: 1, minLesson: 5, word: 'بَاب', plain: 'باب', tr: 'bāb' },
  { minUnit: 1, minLesson: 6, word: 'تُوتٌ', plain: 'توت', tr: 'tūt' },
  { minUnit: 1, minLesson: 7, word: 'نُورٌ', plain: 'نور', tr: 'nūr' },
  { minUnit: 1, minLesson: 8, word: 'بَيْتٌ', plain: 'بيت', tr: 'bayt' },
  { minUnit: 1, minLesson: 9, word: 'بِنْتٌ', plain: 'بنت', tr: 'bint' },
  { minUnit: 1, minLesson: 9, word: 'تِينٌ', plain: 'تين', tr: 'tīn' },
  { minUnit: 2, minLesson: 1, word: 'دَرْسٌ', plain: 'درس', tr: 'dars' },
  { minUnit: 2, minLesson: 2, word: 'شَايٌ', plain: 'شاي', tr: 'shāy' },
  { minUnit: 2, minLesson: 3, word: 'بَحْرٌ', plain: 'بحر', tr: 'baḥr' },
  { minUnit: 2, minLesson: 4, word: 'خُبْزٌ', plain: 'خبز', tr: 'khubz' },
  { minUnit: 2, minLesson: 7, word: 'لَيْلٌ', plain: 'ليل', tr: 'layl' },
  { minUnit: 2, minLesson: 9, word: 'سَلَامٌ', plain: 'سلام', tr: 'salām' },
  { minUnit: 2, minLesson: 9, word: 'شَمْسٌ', plain: 'شمس', tr: 'shams' },
  { minUnit: 2, minLesson: 9, word: 'جَمِيلٌ', plain: 'جميل', tr: 'jamīl' },
  { minUnit: 3, minLesson: 1, word: 'صَبَاحٌ', plain: 'صباح', tr: 'ṣabāḥ' },
  { minUnit: 3, minLesson: 4, word: 'طَالِبٌ', plain: 'طالب', tr: 'ṭālib' },
  { minUnit: 3, minLesson: 7, word: 'عَرَبِيٌّ', plain: 'عربي', tr: 'ʿarabī' },
  { minUnit: 3, minLesson: 10, word: 'فِنْجَانٌ', plain: 'فنجان', tr: 'finjān' },
  { minUnit: 3, minLesson: 10, word: 'ضَيْفٌ', plain: 'ضيف', tr: 'ḍayf' },
  { minUnit: 3, minLesson: 11, word: 'قَلَمٌ', plain: 'قلم', tr: 'qalam' },
  { minUnit: 3, minLesson: 11, word: 'طَرِيقٌ', plain: 'طريق', tr: 'ṭarīq' },
  { minUnit: 3, minLesson: 11, word: 'كِتَابٌ', plain: 'كتاب', tr: 'kitāb' },
  { minUnit: 4, minLesson: 2, word: 'ظُهْرٌ', plain: 'ظهر', tr: 'ẓuhr' },
  { minUnit: 4, minLesson: 3, word: 'قَهْوَةٌ', plain: 'قهوة', tr: 'qahwa' },
  { minUnit: 4, minLesson: 3, word: 'مَدِينَةٌ', plain: 'مدينة', tr: 'madīna' },
  { minUnit: 4, minLesson: 3, word: 'غُرْفَةٌ', plain: 'غرفة', tr: 'ghurfa' },
  { minUnit: 4, minLesson: 7, word: 'كَرِيم', plain: 'كريم', tr: 'Karīm' },
  { minUnit: 5, minLesson: 1, word: 'كَتَبَ', plain: 'كتب', tr: 'kataba' },
  { minUnit: 5, minLesson: 6, word: 'كَبِيرٌ', plain: 'كبير', tr: 'kabīr' },
  { minUnit: 5, minLesson: 8, word: 'مَكْتَبٌ', plain: 'مكتب', tr: 'maktab' },
  { minUnit: 5, minLesson: 9, word: 'مُعَلِّمٌ', plain: 'معلم', tr: 'muʿallim' },
  { minUnit: 6, minLesson: 1, word: 'قَمَرٌ', plain: 'قمر', tr: 'qamar' },
  { minUnit: 6, minLesson: 6, word: 'مَدْرَسَةٌ', plain: 'مدرسة', tr: 'madrasa' },
  { minUnit: 6, minLesson: 9, word: 'صَغِيرٌ', plain: 'صغير', tr: 'ṣaghīr' },
  { minUnit: 6, minLesson: 10, word: 'جَدِيدٌ', plain: 'جديد', tr: 'jadīd' },
  { minUnit: 7, minLesson: 4, word: 'طَالِبَةٌ', plain: 'طالبة', tr: 'ṭāliba' },
  { minUnit: 8, minLesson: 8, word: 'مِصْرُ', plain: 'مصر', tr: 'Miṣr' },
  { minUnit: 8, minLesson: 9, word: 'لُبْنَانُ', plain: 'لبنان', tr: 'Lubnān' },
  { minUnit: 8, minLesson: 10, word: 'الْمَغْرِبُ', plain: 'المغرب', tr: 'al-Maghrib' },
  { minUnit: 9, minLesson: 5, word: 'صَدِيقٌ', plain: 'صديق', tr: 'ṣadīq' },
  { minUnit: 11, minLesson: 7, word: 'مَطْعَمٌ', plain: 'مطعم', tr: 'maṭʿam' },
  { minUnit: 11, minLesson: 8, word: 'مَطَارٌ', plain: 'مطار', tr: 'maṭār' },
  { minUnit: 11, minLesson: 9, word: 'سُوقٌ', plain: 'سوق', tr: 'sūq' },
  { minUnit: 12, minLesson: 11, word: 'الْحِسَابُ', plain: 'الحساب', tr: 'al-ḥisāb' },
  { minUnit: 14, minLesson: 4, word: 'مَكْتَبَةٌ', plain: 'مكتبة', tr: 'maktaba' },
  { minUnit: 17, minLesson: 1, word: 'فُنْدُقٌ', plain: 'فندق', tr: 'funduq' },
  { minUnit: 17, minLesson: 5, word: 'رَخِيصٌ', plain: 'رخيص', tr: 'rakhīṣ' }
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
  if (s.type === 'word_bank') return `wb|${String(s.ar || '').trim()}`;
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

function _rotateArr(arr, offset) {
  if (!arr.length) return [];
  const k = ((offset % arr.length) + arr.length) % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}

function _makePairsStep(unitLetters, unitWords, allLetters, allWords, rand, unitId = 1) {
  const pairs = [];
  const usedAr = new Set();
  const pushPair = (ar, label, audioAr) => {
    if (!ar || usedAr.has(ar) || pairs.length >= 4) return;
    if (audioAr && !_hasAudio(audioAr)) return;
    usedAr.add(ar);
    pairs.push({ ar, label, audioAr: audioAr || ar });
  };
  if (unitId >= 5) {
    // Nas Unidades 5–18, prioriza palavras/expressões (evita letras isoladas básicas)
    for (const w of _seededShuffle(unitWords, rand)) {
      if (pairs.length >= 4) break;
      pushPair(w.ar, w.pt, w.ar);
    }
    for (const w of _seededShuffle(allWords, rand)) {
      if (pairs.length >= 4) break;
      pushPair(w.ar, w.pt, w.ar);
    }
    for (const l of _seededShuffle(unitLetters, rand)) {
      if (pairs.length >= 4) break;
      pushPair(l.ar, l.soundTr || l.name, l.soundAr || l.ar);
    }
  } else {
    // Nas Unidades 1–4, mistura palavras e letras da unidade atual
    for (const w of _seededShuffle(unitWords, rand)) {
      if (pairs.length >= 3) break;
      pushPair(w.ar, w.pt, w.ar);
    }
    for (const l of _seededShuffle(unitLetters, rand)) {
      if (pairs.length >= 4) break;
      pushPair(l.ar, l.soundTr || l.name, l.soundAr || l.ar);
    }
    for (const w of _seededShuffle(allWords, rand)) {
      if (pairs.length >= 4) break;
      pushPair(w.ar, w.pt, w.ar);
    }
    for (const l of _seededShuffle(allLetters, rand)) {
      if (pairs.length >= 4) break;
      pushPair(l.ar, l.soundTr || l.name, l.soundAr || l.ar);
    }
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

  // Coleta letras/palavras da LIÇÃO, da UNIDADE atual e cumulativas (revisão espiral)
  const lessonLettersMap = new Map();
  const lessonWordsMap = new Map();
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
      const isCurLesson = u.id === unit.id && i === lIdx;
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
          if (isCurLesson) lessonLettersMap.set(ch, LETTER_MAP.get(ch));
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
            if (isCurLesson) lessonWordsMap.set(vp, v);
          }
        }
      }
      // Extrai vocabulário/expressões diretamente dos cartões `teach` da lição e da unidade
      for (const s of (l.steps || [])) {
        if (s.type === 'teach' && s.ar && s.pt && !s.ar.includes('·') && !s.ar.includes('/')) {
          const vp = _stripHarak(s.ar);
          const allCharsTaught = unit.id >= 5 || [...vp].every(c => !LETTER_MAP.has(c) || allLettersMap.has(c));
          if (vp.length >= 2 && allCharsTaught && _hasAudio(s.ar) && !allWordsMap.has(vp)) {
            const entry = { ar: s.ar, plain: vp, tr: s.tr || '', pt: s.pt, spoken: s.spoken || '' };
            allWordsMap.set(vp, entry);
            if (u.id === unit.id) unitWordsMap.set(vp, entry);
            if (isCurLesson) lessonWordsMap.set(vp, entry);
          }
        }
      }
      // priorSteps: evita perguntas conceituais ('؟') e inputs de 1-2 letras, e limita à unidade atual ou imediatamente anterior
      if (!isCurLesson && u.id >= unit.id - 1) {
        for (const s of (l.steps || [])) {
          if (s.type === 'mc' || s.type === 'audio_mc' || s.type === 'input' || s.type === 'tile') {
            if (!s.ar || s.ar === '؟') continue;
            if (s.type === 'input' && _stripHarak(s.ar).length <= 2) continue;
            const optsAr = (s.opts || []).join(' ');
            const okLetters = unit.id >= 5 || [..._stripHarak(optsAr)].every(c => !LETTER_MAP.has(c) || allLettersMap.has(c));
            if (okLetters) priorSteps.push({ ...s });
          }
        }
      }
    }
  }

  const lessonLetters = [...lessonLettersMap.values()];
  const lessonWords = [...lessonWordsMap.values()];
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

  // Rotação determinística por lIdx: prioriza itens desta lição, depois rotaciona os demais da unidade, depois revisão espiral
  const prioritizeUnit = arr => {
    const exactLesson = arr.filter(x => x.minUnit === unit.id && x.minLesson === lIdx + 1);
    const otherInUnit = _rotateArr(arr.filter(x => x.minUnit === unit.id && x.minLesson !== lIdx + 1), lIdx * 2);
    const earlierUnits = _seededShuffle(arr.filter(x => x.minUnit < unit.id), rand);
    return [...exactLesson, ...otherInUnit, ...earlierUnits];
  };

  // 1) spot_letter (caça à letra em palavra real — somente palavras cujas letras já foram ensinadas)
  const availSpots = prioritizeUnit(SPOT_WORDS.filter(sw => isUnlocked(sw) && usesOnlyTaughtLetters(sw.word)));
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

  // 2) blank (completar lacuna em frase real — prioriza unidade atual e garante letras ensinadas)
  const availBlanks = prioritizeUnit(BLANK_BANK.filter(b => isUnlocked(b) && usesOnlyTaughtLetters(`${b.pre}${b.post}${b.opts.join('')}`)));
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

  // 3) word_bank (LTR e RTL!) + input + tile (produção ativa — Ato 3)
  const availWB = prioritizeUnit(WORD_BANK_DATA.filter(w => isUnlocked(w) && _hasAudio(w.ar) && usesOnlyTaughtLetters(`${w.ar} ${(w.tiles || []).join(' ')}`)));
  for (const wb of availWB.slice(0, 2)) {
    act3Pool.prod.push({
      type: 'word_bank',
      dir: wb.dir || 'ltr',
      prompt: wb.prompt,
      ptSrc: wb.ptSrc || '',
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

  // 4) audio_mc + mc (adequado ao estágio: U1–U4 mistura palavras + letras; U5–U18 apenas palavras/frases!)
  const wordCandidates = [
    ...lessonWords,
    ..._rotateArr(unitWords.filter(w => !lessonWordsMap.has(w.plain)), lIdx),
    ..._seededShuffle(allWords.filter(w => !unitWordsMap.has(w.plain)), rand).slice(0, 4)
  ];
  const wPool = allWords.length >= 4 ? allWords : (typeof AR_VOCAB !== 'undefined' ? AR_VOCAB.filter(v => !v.ar.includes('/') && !v.ar.includes('(')) : []);
  const seenFocusWords = new Set();
  const focusWords = [];
  for (const w of wordCandidates) {
    if (!w || seenFocusWords.has(w.plain)) continue;
    seenFocusWords.add(w.plain);
    focusWords.push(w);
  }
  const addWordDrills = w => {
    if (wPool.length < 3) return;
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
  };
  const addLetterDrills = target => {
    if (distractorLetters.length < 2) return;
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
  };

  if (unit.id <= 4) {
    // Nas Unidades 1–4, palavras da lição primeiro quando já houver >= 3 palavras desbloqueadas, intercalando com letras
    const letterCandidates = [
      ...lessonLetters,
      ..._rotateArr(unitLetters.filter(l => !lessonLettersMap.has(l.ar)), lIdx),
      ..._seededShuffle(allLetters.filter(l => !unitLettersMap.has(l.ar)), rand).slice(0, 2)
    ];
    const seenFocusLetters = new Set();
    const focusLetters = [];
    for (const lt of letterCandidates) {
      if (!lt || seenFocusLetters.has(lt.ar)) continue;
      seenFocusLetters.add(lt.ar);
      focusLetters.push(lt);
    }
    const maxW = Math.min(4, focusWords.length);
    const maxL = Math.min(4, focusLetters.length);
    if (allWords.length >= 3) {
      for (let i = 0; i < Math.max(maxW, maxL); i++) {
        if (i < maxW) addWordDrills(focusWords[i]);
        if (i < maxL) addLetterDrills(focusLetters[i]);
      }
    } else {
      for (let i = 0; i < Math.max(maxW, maxL); i++) {
        if (i < maxL) addLetterDrills(focusLetters[i]);
        if (i < maxW) addWordDrills(focusWords[i]);
      }
    }
  } else {
    // Nas Unidades 5–18: apenas palavras e expressões em áudio/significado (sem letras básicas isoladas!)
    for (const w of focusWords.slice(0, 6)) addWordDrills(w);
  }

  // 5) Transição gradual para leitura real SEM harakat (Seção 3 — Unidades 15 a 18)
  if (unit.id >= 15) {
    const unvocPool = _seededShuffle(allWords.length >= 6 ? allWords : (typeof AR_VOCAB !== 'undefined' ? AR_VOCAB.filter(v => !v.ar.includes('/') && !v.ar.includes('(')) : []), rand);
    for (const uw of unvocPool.slice(0, 2)) {
      const plainForm = _stripHarak(uw.plain || uw.ar);
      if (plainForm.length < 3) continue;
      const dist = _seededShuffle(unvocPool.filter(x => x.plain !== uw.plain), rand).slice(0, 3);
      if (dist.length < 2) continue;
      const optsU = _seededShuffle([uw, ...dist], rand);
      act2Pool.mc.unshift({
        type: 'mc',
        tag: 'Sem harakat',
        prompt: 'Leitura do mundo real (sem vogais curtas) — o que significa?',
        ar: plainForm,
        hideAudio: true,
        _targetKey: `UV:${uw.plain}`,
        opts: optsU.map(o => o.pt),
        ans: optsU.findIndex(o => o.plain === uw.plain),
        hint: `Pelas consoantes e vogais longas, lembra “${(uw.tr || '').slice(0, 3)}…”.`,
        explain: `Escrita real: ${plainForm} ← com vogais: ${uw.ar} (${uw.tr}) = ${uw.pt}.`
      });
    }
  }

  // Reserva o último slot (Passo 10) para `pairs` quando houver >= 3 itens
  const pairsStep = _makePairsStep(unitLetters, unitWords, allLetters, allWords, rand, unit.id);
  const fillTarget = pairsStep ? TARGET_LESSON_STEPS - 1 : TARGET_LESSON_STEPS;
  const usedTargetKeys = new Set();
  for (const s of base) {
    if ((s.type === 'audio_mc' || s.type === 'mc') && s.ar && s.ar !== '؟') {
      usedTargetKeys.add(`L:${_stripHarak(s.ar)}`);
      usedTargetKeys.add(`W:${_stripHarak(s.ar)}`);
    }
    if ((s.type === 'mc' || s.type === 'audio_mc') && Array.isArray(s.opts) && LETTER_MAP.has(_stripHarak(s.opts[s.ans] || ''))) {
      usedTargetKeys.add('L:' + _stripHarak(s.opts[s.ans]));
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

  // Ato 2: alternância estrita entre tipos (U7–U18 priorizam frases/gramática, máx. 1 spot_letter)
  const ring = unit.id >= 7
    ? [act2Pool.audio, act2Pool.blank, act2Pool.mc, act2Pool.audio, act2Pool.blank, act2Pool.spot]
    : [act2Pool.audio, act2Pool.spot, act2Pool.blank, act2Pool.audio, act2Pool.mc, act2Pool.spot];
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
