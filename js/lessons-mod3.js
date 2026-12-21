// Módulo 3 — Sobrevivência e Frases do Dia a Dia (5 lições)
MODS.push({
  id: 3,
  tag: 'MÓDULO 3',
  title: 'Sobrevivência e Frases do Dia a Dia',
  desc: 'Cumprimentos, pronomes, perguntas e café',
  lessons: [
    {
      t: '1. Cumprimentos, Apresentação e Cortesia',
      visual: () => renderWordShowcase('السَّلَامُ عَلَيْكُمْ', 'as-salāmu ʿalaykum', 'A paz esteja com você', 'Cumprimento universal'),
      b: `<p>Cumprimentar bem abre todas as portas na cultura árabe. Quase todo cumprimento funciona em <b>par (pergunta + resposta elevada)</b>:</p>
      <div class="concept-box">• <span class="ar ar-inline">السَّلَامُ عَلَيْكُمْ</span> → Resp.: <span class="ar ar-inline">وَعَلَيْكُمُ السَّلَامُ</span> (wa ʿalaykum as-salām).<br>• <span class="ar ar-inline">صَبَاحُ الْخَيْرِ</span> (bom dia) → Resp.: <span class="ar ar-inline">صَبَاحُ النُّورِ</span> (manhã de luz!).<br>• <span class="ar ar-inline">شُكْرًا</span> (obrigado) → Resp.: <span class="ar ar-inline">عَفْوًا</span> (de nada).<br>• Para se apresentar: <span class="ar ar-inline">اِسْمِي …</span> (ismī… = meu nome é…).</div>`,
      spoken: 'No dia a dia, <span class="ar ar-inline">مَرْحَبَا</span> (marḥaba) é o "oi" mais neutro em todo o mundo árabe. Para "tudo bem?": no <b>Levante</b> diga <b>kīfak?</b> (m.) / <b>kīfik?</b> (f.); no <b>Egito</b> diga <b>izzayyak?</b> / <b>izzayyik?</b>.',
      tr: 'Responder apenas "sabah al-khayr" de volta funciona, mas responder com "an-nūr" (a luz) soa muito mais natural e educado!',
      f: [
        'اِسْمِي + nome = Meu nome é…',
        'أَنَا مِنَ الْبَرَازِيلِ = Eu sou do Brasil',
        'تَشَرَّفْنَا (tasharrafnā) = Muito prazer!'
      ],
      s: [
        'Pratique dizer uma apresentação de 2 frases em voz alta.',
        'Decore os pares de resposta: khayr → nūr | shukran → ʿafwan.'
      ],
      en: 'Monte uma apresentação curta dizendo seu nome e de onde você é.',
      exVisual: () => renderWordShowcase('مَرْحَبًا، أَنَا مِنَ الْبَرَازِيلِ', 'marḥaban, anā mina l-barāzīl', 'Olá, eu sou do Brasil', 'Apresentação completa'),
      exSteps: [
        { hd: 'Saudação inicial', why: 'Comece educado e simples.', eq: '<span class="ar ar-md">مَرْحَبًا</span> (marḥaba) = Olá', phys: 'Serve em situações formais e informais.' },
        { hd: 'Seu nome', why: 'اِسْم (nome) + ـِي (meu).', eq: '<span class="ar ar-md">اِسْمِي …</span> (ismī …)', phys: 'Mesma forma no MSA e em todos os dialetos!' },
        { hd: 'Origem', why: 'مِن (de) + الْبَرَازِيل (o Brasil).', eq: '<span class="ar ar-md">أَنَا مِنَ الْبَرَازِيلِ</span>', phys: 'Na fala: <b>anā min il-barāzīl</b>.' }
      ]
    },
    {
      t: '2. Pronomes Pessoais e Sufixos Possessivos',
      visual: () => renderWordShowcase('كِتَابِي · كِتَابُكَ · كِتَابُهُ', 'kitābī · kitābuka · kitābuhu', 'meu livro · teu livro · livro dele', 'Posse colada no fim da palavra'),
      b: `<p>Em árabe não existe uma palavra separada para "meu / seu / dele". Você simplesmente <b>cola um sufixo no final do substantivo</b>!</p>
      <div class="concept-box"><b>Os 5 principais sufixos possessivos:</b><br>• <span class="ar ar-inline">ـِي</span> (-ī) = <b>meu/minha</b> (ex.: بَيْتِي = minha casa)<br>• <span class="ar ar-inline">ـكَ</span> (-ka) = <b>teu/seu (m.)</b> · <span class="ar ar-inline">ـكِ</span> (-ki) = <b>seu (f.)</b><br>• <span class="ar ar-inline">ـهُ</span> (-hu) = <b>dele</b><br>• <span class="ar ar-inline">ـهَا</span> (-hā) = <b>dela</b><br>• <span class="ar ar-inline">ـنَا</span> (-nā) = <b>nosso(a)</b></div>`,
      spoken: 'Na fala cotidiana, <span class="ar ar-inline">ـكَ / ـكِ</span> vira <b>-ak (m.) / -ik (f.)</b>: بَيْتَك (baytak = sua casa, m.) e بَيْتِك (baytik = sua casa, f.). E <span class="ar ar-inline">ـهُ</span> vira apenas <b>-o / -u</b> (bayto = casa dele).',
      tr: 'Nunca coloque o artigo <span class="ar ar-inline">الـ</span> antes de uma palavra com sufixo possessivo! Diga <span class="ar ar-inline">بَيْتِي</span> (minha casa), nunca "al-baytī".',
      f: [
        'أَنَا (anā) ↔ ـِي (-ī) | نَحْنُ (naḥnu) ↔ ـنَا (-nā)',
        'أَنْتَ (anta) ↔ ـكَ (-ka) | أَنْتِ (anti) ↔ ـكِ (-ki)',
        'هُوَ (huwa) ↔ ـهُ (-hu) | هِيَ (hiya) ↔ ـهَا (-hā)'
      ],
      s: [
        'Pegue a palavra اِسْم (nome) e forme: اِسْمِي, اِسْمُكَ, اِسْمُكِ, اِسْمُهُ, اِسْمُهَا.',
        'Faça o mesmo com بَيْت (casa) no Construtor de Palavras do Lab.'
      ],
      en: 'Diga "meu nome" e "seu nome (falando com uma mulher)".',
      exVisual: () => renderWordShowcase('اِسْمِي · مَا اِسْمُكِ؟', 'ismī · mā ismuki?', 'Meu nome · Qual o seu nome? (f.)', 'Sufixos aplicados em اسم'),
      exSteps: [
        { hd: 'Base: اِسْم', why: 'Significa "nome".', eq: '<span class="ar ar-md">اِسْم</span> (ism)', phys: 'Sem artigo.' },
        { hd: 'Colar "meu" (ـِي)', why: 'Sempre universal.', eq: '<span class="ar ar-md">اِسْمِي</span> (ismī)', phys: 'Meu nome.' },
        { hd: 'Colar "seu (f.)" (ـكِ)', why: 'No MSA usa kasra; na fala vira -ik.', eq: '<span class="ar ar-md">اِسْمُكِ</span> → fala: <b>ismik</b>', phys: 'Para homem: <b>ismak</b>.' }
      ]
    },
    {
      t: '3. Frase Nominal (Sem Verbo "Ser" no Presente)',
      visual: () => renderWordShowcase('الْبَيْتُ كَبِيرٌ', 'al-bayt(u) kabīr(un)', 'A casa [é] grande', 'Definido + Indefinido = frase completa!'),
      b: `<p>Ótima notícia: no tempo presente, o árabe <b>não usa o verbo "ser/estar"</b>! Você apenas coloca o sujeito <b>definido</b> (com <span class="ar ar-inline">الـ</span>) seguido do adjetivo <b>indefinido</b> (sem <span class="ar ar-inline">الـ</span>).</p>
      <div class="concept-box"><b>Compare o poder do artigo <span class="ar ar-inline">الـ</span>:</b><br>• <span class="ar ar-inline">الْبَيْتُ كَبِيرٌ</span> = <b>A casa é grande.</b> (frase completa!)<br>• <span class="ar ar-inline">الْبَيْتُ الْكَبِيرُ</span> = <b>a casa grande</b> (apenas um grupo nominal, sem verbo!).</div>`,
      spoken: 'No Egito e no Levante essa regra é idêntica: <b>il-bēt kbīr</b> ("a casa é grande") e <b>il-qahwa ṭayyiba</b> ("o café é bom").',
      tr: 'Colocar <span class="ar ar-inline">الـ</span> nas duas palavras sem querer — isso vira "o livro novo" em vez de "o livro é novo".',
      f: [
        'Subst. c/ الـ + Adjetivo s/ الـ = "O X é Y"',
        'Subst. c/ الـ + Adjetivo c/ الـ = "o X Y"',
        'Pronome + Substantivo/Adj. s/ الـ = "Eu sou / Ele é…"'
      ],
      s: [
        'Crie 3 frases mentais com: أَنَا طَالِبٌ (eu sou estudante), الْقَهْوَةُ جَيِّدَةٌ (o café é bom).',
        'Repare na concordância de gênero: se o sujeito termina em ة, o adjetivo ganha ة.'
      ],
      en: 'Monte "O café é gostoso / bom" em árabe.',
      exVisual: () => renderWordShowcase('الْقَهْوَةُ جَيِّدَةٌ', 'al-qahwa jayyida', 'O café é bom', 'Definido (fem.) + Indefinido (fem.)'),
      exSteps: [
        { hd: 'Sujeito definido', why: 'Colocamos الـ em قَهْوَة (que é feminina por terminar em ة).', eq: '<span class="ar ar-md">الْقَهْوَةُ</span> (al-qahwa)', phys: 'ق é lunar → mantemos "al-".' },
        { hd: 'Predicado indefinido feminino', why: 'Sem الـ e com ة para concordar.', eq: '<span class="ar ar-md">جَيِّدَةٌ</span> (jayyida)', phys: 'Na fala: <b>il-ʾahwa mnīḥa / kuwayyisa</b>.' },
        { hd: 'Pronto!', why: 'O "é" já está implícito.', eq: '<span class="ar ar-md">الْقَهْوَةُ جَيِّدَةٌ</span> = O café é bom.', phys: 'Zero verbo necessário.' }
      ]
    },
    {
      t: '4. Perguntas Essenciais e Números (0–10)',
      visual: () => renderWordShowcase('بِكَمْ هٰذَا؟', 'bi-kam hādhā?', 'Quanto custa isto?', 'Sobrevivência em qualquer mercado'),
      b: `<p>Com apenas <b>5 palavras interrogativas</b> você resolve 90% das conversas de viagem e estudo:</p>
      <div class="concept-box">• <span class="ar ar-inline">مَا / مَاذَا؟</span> (mā / mādhā?) = <b>O quê?</b><br>• <span class="ar ar-inline">مَنْ؟</span> (man?) = <b>Quem?</b><br>• <span class="ar ar-inline">أَيْنَ؟</span> (ayna?) = <b>Onde?</b><br>• <span class="ar ar-inline">كَيْفَ؟</span> (kayfa?) = <b>Como?</b><br>• <span class="ar ar-inline">كَمْ؟</span> (kam?) = <b>Quanto(s)?</b></div>`,
      spoken: 'Na fala, as perguntas mudam bastante — vale memorizar as equivalentes:<br>• "O quê?": Levante <b>shū?</b> · Egito <b>ēh?</b><br>• "Onde?": Levante <b>wēn?</b> · Egito <b>fēn?</b><br>• "Quanto?": <b>bi-kām?</b> (colocado no fim no Egito!).',
      tr: 'Atenção aos <b>dígitos árabes orientais</b> usados no Egito e Oriente Médio: <span class="ar ar-inline">٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩</span> (note que <b>٥</b> = 5 e <b>٠</b> = 0, não zero e ponto!). Os números se escrevem da <b>esquerda para a direita</b>.',
      f: [
        '٠ (0) · ١ (1) · ٢ (2) · ٣ (3) · ٤ (4) · ٥ (5) · ٦ (6) · ٧ (7) · ٨ (8) · ٩ (9)',
        'Interrogação árabe é invertida: ؟'
      ],
      s: [
        'Treine reconhecer os dígitos orientais especialmente ٢ (2), ٣ (3), ٤ (4), ٥ (5) e ٦ (6).',
        'Abra Ferramentas → Vocabulário → categoria "Números" e ouça do 0 ao 10.'
      ],
      en: 'Pergunte "Onde fica o café / restaurante?" em MSA e na fala.',
      exVisual: () => renderWordShowcase('أَيْنَ الْمَطْعَمُ؟', 'ayna l-maṭʿam?', 'Onde fica o restaurante?', 'Sem verbo "fica" no presente!'),
      exSteps: [
        { hd: 'Interrogativo no início (MSA)', why: 'Sempre abre a pergunta.', eq: '<span class="ar ar-md">أَيْنَ</span> (ayna = onde)', phys: 'Levante: wēn | Egito: fēn.' },
        { hd: 'Lugar definido com الـ', why: 'Restaurante = مَطْعَم (da raiz ط-ع-م).', eq: '<span class="ar ar-md">الْمَطْعَمُ</span> (al-maṭʿam)', phys: 'م é lunar → pronuncia "al-".' },
        { hd: 'Frase completa', why: 'Sem verbo estar/ficar.', eq: '<span class="ar ar-md">أَيْنَ الْمَطْعَمُ؟</span>', phys: 'Egito: <b>il-maṭʿam fēn?</b>' }
      ]
    },
    {
      t: '5. Café, Restaurante e Pedidos Polidos',
      visual: () => renderWordShowcase('أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', 'urīdu qahwatan min faḍlik', 'Eu quero um café, por favor', 'Pedido clássico educado'),
      b: `<p>Para pedir comida, café ou ajuda de forma natural, combine a expressão <b>"eu quero"</b> + item + <b>"por favor"</b>. E ao terminar, peça a conta com <span class="ar ar-inline">الْحِسَاب</span>.</p>
      <div class="concept-box"><b>Itens essenciais:</b><br>• <span class="ar ar-inline">مَاء</span> (água) · <span class="ar ar-inline">قَهْوَة</span> (café) · <span class="ar ar-inline">شَاي</span> (chá) · <span class="ar ar-inline">خُبْز</span> (pão)<br>• <span class="ar ar-inline">بِدُونِ سُكَّر</span> (bidūn sukkar = sem açúcar)<br>• <span class="ar ar-inline">الْحِسَابُ مِنْ فَضْلِكَ</span> (a conta, por favor)</div>`,
      spoken: 'No dia a dia você raramente ouvirá <span class="ar ar-inline">أُرِيدُ</span> (urīdu). Use:<br>• <b>Levante:</b> <span class="ar ar-inline">بَدِّي</span> (<b>baddī</b> = eu quero) + <span class="ar ar-inline">لَوْ سَمَحْت</span> (law samaḥt = por favor).<br>• <b>Egito:</b> <span class="ar ar-inline">عَايِز</span> (<b>ʿāyiz</b> m. / <b>ʿāyza</b> f.) + <span class="ar ar-inline">مَيَّة</span> (mayya = água).',
      tr: 'No Egito, pão é chamado <span class="ar ar-inline">عِيش</span> (<b>ʿēsh</b> = literalmente "vida"!), enquanto em outros países é <span class="ar ar-inline">خُبْز</span> (khubz).',
      f: [
        'MSA: أُرِيدُ … مِنْ فَضْلِكَ | Levante: بَدِّي … | Egito: عَايِز …',
        'بِدُون (bidūn) = sem | مَعَ (maʿa) = com'
      ],
      s: [
        'Pratique pedir "um chá sem açúcar, por favor" em voz alta.',
        'Revise a categoria "Café & Comida" em Ferramentas → Vocabulário.'
      ],
      en: 'Monte o pedido "Um café sem açúcar, por favor".',
      exVisual: () => renderWordShowcase('قَهْوَةً بِدُونِ سُكَّرٍ، لَوْ سَمَحْتَ', 'qahwa bidūn sukkar, law samaḥt', 'Um café sem açúcar, por favor', 'Combinando MSA e polidez diária'),
      exSteps: [
        { hd: 'Item pedido', why: 'Sem artigo (um café).', eq: '<span class="ar ar-md">قَهْوَة</span> (qahwa / ʾahwa)', phys: 'Você também pode dizer <b>wāḥid qahwa</b>.' },
        { hd: 'Modificador', why: 'بِدُون = sem.', eq: '<span class="ar ar-md">بِدُونِ سُكَّر</span> (bidūn sukkar)', phys: 'Note a origem portuguesa/árabe de <b>açúcar ← السُّكَّر (as-sukkar)</b>!' },
        { hd: 'Polidez', why: 'Universal em todo o mundo árabe.', eq: '<span class="ar ar-md">لَوْ سَمَحْتَ</span> (law samaḥt)', phys: 'Funciona tanto para pedir licença quanto "por favor".' }
      ]
    }
  ]
});
