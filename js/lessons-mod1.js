// Módulo 1 — O Alfabeto e as 4 Formas (6 lições)
window.MODS = window.MODS || [];
MODS.push({
  id: 1,
  tag: 'MÓDULO 1',
  title: 'O Alfabeto e as 4 Formas',
  desc: '28 letras, RTL, famílias e as 6 teimosas',
  lessons: [
    {
      t: '1. Direção RTL, as 4 Formas e as 6 "Teimosas"',
      visual: () => renderLetterStrip(['ا','د','ذ','ر','ز','و'], 'As 6 letras teimosas (só conectam à direita)'),
      b: `<p>O árabe é escrito e lido da <b>direita para a esquerda (RTL)</b>. As letras funcionam como uma escrita cursiva natural: quase todas dão as mãos para a letra da direita e para a letra da esquerda.</p>
      <div class="concept-box"><b>As 4 posições de cada letra:</b><br>• <b>Isolada:</b> sozinha ou entre uma "teimosa" e o fim da palavra.<br>• <b>Inicial:</b> começa a palavra (ou vem logo após uma teimosa) e liga para a esquerda.<br>• <b>Medial:</b> ligada nos dois lados.<br>• <b>Final:</b> fecha a palavra, ligada só pela direita.</div>
      <p>Guarde primeiro a regra de ouro: existem exatamente <b>6 letras "teimosas"</b> (<span class="ar ar-inline">ا د ذ ر ز و</span>). Elas aceitam ligação pela <b>direita</b>, mas <b>nunca se ligam à esquerda</b> — obrigando a letra seguinte a recomeçar como inicial ou isolada.</p>`,
      spoken: 'Em qualquer país árabe — lendo o jornal no MSA ou placas na rua — a regra das 6 teimosas e do RTL é 100% idêntica.',
      tr: 'Achar que o alfabeto tem 28×4 = 112 letras diferentes. Na verdade, cada letra preserva a "cabeça" e os pontos — só muda o rabinho para se conectar!',
      f: [
        'Direção de leitura: Direita → Esquerda (RTL) | Números ocidentais/orientais: Esquerda → Direita',
        '6 Teimosas (não ligam à esquerda): ا · د · ذ · ر · ز · و',
        'As outras 22 letras ligam dos dois lados (4 formas completas)'
      ],
      s: [
        'Decore primeiro as 6 letras teimosas: ا د ذ ر ز و.',
        'Ao ver uma palavra nova, procure os "cortes" invisíveis — eles quase sempre ficam logo depois de uma teimosa.',
        'Use a aba Laboratório → Construtor de Palavras para testar como as letras se unem em tempo real.'
      ],
      en: 'Observe como a palavra <span class="ar ar-inline">دَرْسٌ</span> (dars = lição) tem 3 letras, mas <b>nenhuma delas se encosta</b>!',
      exVisual: () => renderWordShowcase('دَرْسٌ', 'dars(un)', 'lição / aula', 'Por que nenhuma letra se uniu?'),
      exSteps: [
        { hd: 'Identificar a 1ª letra (à direita)', why: 'Sempre começamos pela extrema direita.', eq: '<span class="ar ar-md">د</span> = <b>Dāl</b> — é uma das 6 teimosas! Ela <b>não</b> se liga à esquerda.', phys: 'Por isso a próxima letra não pode dar a mão a ela.' },
        { hd: 'Identificar a 2ª letra (meio)', why: 'Sem ligação vinda da direita, ela se comporta como inicial.', eq: '<span class="ar ar-md">ر</span> = <b>Rāʾ</b> — outra teimosa! Também <b>não</b> se liga à esquerda.', phys: 'Mesmo estando no meio da palavra, ela fica isolada!' },
        { hd: 'Identificar a 3ª letra (final)', why: 'Sobrou apenas a última letra à esquerda.', eq: '<span class="ar ar-md">س</span> = <b>Sīn</b> — fica <b>isolada</b> com o tanwīn ٌ (-un) no MSA.', phys: 'Lendo tudo junto: da-r-s → dars (lição).' }
      ]
    },
    {
      t: '2. Família dos Barcos (ب ت ث ن ي)',
      visual: () => renderLetterStrip(['ب','ت','ث','ن','ي'], 'Família dos barcos: mesmo corpo, pontos diferentes'),
      b: `<p>Cinco das letras mais comuns do árabe compartilham <b>exatamente o mesmo "barquinho"</b> no início e no meio da palavra — a única diferença está no <b>número e na posição dos pontos</b>.</p>
      <div class="concept-box"><b>Truque de memória visual:</b><br>• <span class="ar ar-inline">ب</span> (Bāʾ) — <b>1 ponto embaixo</b> (<u>b</u>aixo = <b>b</b>).<br>• <span class="ar ar-inline">ن</span> (Nūn) — <b>1 ponto em cima</b> (<u>n</u>a <u>n</u>uvem = <b>n</b>).<br>• <span class="ar ar-inline">ت</span> (Tāʾ) — <b>2 pontos em cima</b> (<u>t</u>eto duplo = <b>t</b>).<br>• <span class="ar ar-inline">ي</span> (Yāʾ) — <b>2 pontos embaixo</b> (y / ī).<br>• <span class="ar ar-inline">ث</span> (Thāʾ) — <b>3 pontos em cima</b> (th de "think").</div>`,
      spoken: 'Na conversação (Egito e Levante), <span class="ar ar-inline">ث</span> costuma virar "t" ou "s": <span class="ar ar-inline">ثَلَاثَة</span> (thalātha) vira <b>talāta</b> (3).',
      tr: 'No meio da palavra, ن e ب só se diferenciam por um único ponto (acima vs. abaixo). Ler com calma evita trocar "b" por "n"!',
      f: [
        '1 ponto embaixo: ب (b) | 1 ponto em cima: ن (n)',
        '2 pontos em cima: ت (t) | 2 pontos embaixo: ي (y / ī)',
        '3 pontos em cima: ث (th, como em "think")'
      ],
      s: [
        'Compare as formas iniciais/mediais: todas têm apenas um "dentinho".',
        'Repare que no FINAL ou ISOLADA, ن e ي ficam mais fundas abaixo da linha, enquanto ب ت ث ficam rasas.',
        'Pratique escrevendo بَيْت (casa) e بِنْت (menina) no Caderno de Caligrafia.'
      ],
      en: 'Separe as 3 letras de <span class="ar ar-inline">بِنْتٌ</span> (bint = menina / filha) contando os dentinhos e pontos.',
      exVisual: () => renderWordShowcase('بِنْتٌ', 'bint(un)', 'menina / filha', 'Três barcos seguidos!'),
      exSteps: [
        { hd: '1º dente (direita)', why: '1 ponto EMBAIXO + kasra (ِ) = bi.', eq: '<span class="ar ar-md">بِـ</span> (Bāʾ inicial) → som <b>bi</b>', phys: 'Liga para a esquerda com o próximo barco.' },
        { hd: '2º dente (meio)', why: '1 ponto EM CIMA + sukūn (ْ) = n.', eq: '<span class="ar ar-md">ـنْـ</span> (Nūn medial) → som <b>n</b>', phys: 'Fecha a sílaba: bin-.' },
        { hd: '3º dente (esquerda)', why: 'Barco raso final com 2 pontos em cima.', eq: '<span class="ar ar-md">ـتٌ</span> (Tāʾ final) → som <b>t</b>', phys: 'Resultado completo: <b>bint</b> (menina).' }
      ]
    },
    {
      t: '3. Ganchos e Ângulos (ج ح خ د ذ ر ز)',
      visual: () => renderLetterStrip(['ج','ح','خ'], 'Os 3 irmãos do gancho (Jīm, Ḥāʾ, Khāʾ)'),
      b: `<p>O trio <span class="ar ar-inline">ج ح خ</span> tem exatamente o mesmo desenho curvo — só muda onde fica o ponto: na barriga (<span class="ar ar-inline">ج</span>), nenhum (<span class="ar ar-inline">ح</span>), ou em cima (<span class="ar ar-inline">خ</span>).</p>
      <p>Já as duas duplas seguintes são <b>4 das 6 teimosas</b>: <span class="ar ar-inline">د / ذ</span> (ângulos agudos sobre a linha) e <span class="ar ar-inline">ر / ز</span> (curvas suaves que mergulham abaixo da linha).</p>`,
      spoken: 'No Egito, <span class="ar ar-inline">ج</span> se pronuncia como <b>"g" duro</b> (جميل → <b>gamīl</b>). No Levante (Líbano/Síria/Jordânia), soa como "j" suave (jamīl). Já <span class="ar ar-inline">ذ</span> costuma virar "d" ou "z" na fala.',
      tr: 'Confundir <span class="ar ar-inline">د</span> (Dāl) com <span class="ar ar-inline">ر</span> (Rāʾ): <span class="ar ar-inline">د</span> fica <b>sentado em cima da linha</b> com ângulo reto; <span class="ar ar-inline">ر</span> <b>escorrega para baixo da linha</b>.',
      f: [
        'ج (ponto dentro = j/dj/g) · ح (sem ponto = ḥ sopro quente) · خ (ponto acima = kh arranhado)',
        'د (d) / ذ (dh) — sentam NA linha, não ligam à esquerda',
        'ر (r vibrado) / ز (z) — descem ABAIXO da linha, não ligam à esquerda'
      ],
      s: [
        'Para treinar ح (ḥ), sopre ar quente como quem embaça um vidro — sem raspar a garganta.',
        'Para خ (kh), faça o "r" bem forte de "rato/carro" ou o "j" espanhol.',
        'Compare جَ (ja), حَ (ḥa) e خَ (kha) ouvindo no botão de áudio do Alfabeto.'
      ],
      en: 'Analise a saudação <span class="ar ar-inline">حُبٌّ</span> e a palavra <span class="ar ar-inline">خُبْزٌ</span> (khubz = pão).',
      exVisual: () => renderWordShowcase('خُبْزٌ', 'khubz(un)', 'pão', 'Gancho + Barco + Teimosa'),
      exSteps: [
        { hd: '1ª letra: خُـ', why: 'Gancho com ponto EM CIMA e ḍamma.', eq: '<span class="ar ar-md">خُـ</span> (Khāʾ inicial) → <b>khu</b>', phys: 'Conecta para a esquerda com Bāʾ.' },
        { hd: '2ª letra: ـبْـ', why: 'Barco com 1 ponto embaixo e sukūn.', eq: '<span class="ar ar-md">ـبْـ</span> (Bāʾ medial) → <b>b</b>', phys: 'Conecta dos dois lados → khub-.' },
        { hd: '3ª letra: ـزٌ', why: 'Teimosa curva abaixo da linha com ponto em cima.', eq: '<span class="ar ar-md">ـزٌ</span> (Zāy final) → <b>z</b>', phys: 'Lê-se <b>khubz</b>. No Egito o pão comum é chamado عِيش (ʿēsh).' }
      ]
    },
    {
      t: '4. Dentes e Enfáticas (س ش ص ض ط ظ)',
      visual: () => renderLetterStrip(['س','ش','ص','ض','ط','ظ'], 'Dentes leves × Enfáticas pesadas'),
      b: `<p>O árabe possui pares de sons "leves" e "pesados" (enfáticos). Nas <b>4 letras enfáticas</b> (<span class="ar ar-inline">ص ض ط ظ</span>), você recua a parte de trás da língua em direção à garganta — isso faz a vogal <b>"a"</b> soar mais fechada e grave (próximo de "ó/â").</p>
      <div class="concept-box"><b>Compare o par leve × enfático:</b><br>• <span class="ar ar-inline">س</span> (s leve, "sapo") × <span class="ar ar-inline">ص</span> (ṣ pesado, língua baixa)<br>• <span class="ar ar-inline">ت</span> (t leve) × <span class="ar ar-inline">ط</span> (ṭ pesado)<br>• <span class="ar ar-inline">د</span> (d leve) × <span class="ar ar-inline">ض</span> (ḍ pesado)<br>• <span class="ar ar-inline">ذ</span> (dh leve) × <span class="ar ar-inline">ظ</span> (ẓ pesado)</div>`,
      spoken: 'Em palavras do dia a dia como <span class="ar ar-inline">صَبَاح</span> (ṣabāḥ = manhã) e <span class="ar ar-inline">طَيِّب</span> (ṭayyib = ótimo), o peso das enfáticas dá o sotaque autêntico árabe.',
      tr: 'Esquecer o pequeno "dentinho" logo após o laço de <span class="ar ar-inline">ص</span> e <span class="ar ar-inline">ض</span> no meio da palavra, ou achar que a haste de <span class="ar ar-inline">ط</span> faz parte de um Lām.',
      f: [
        'س (3 dentes, sem ponto = s) | ش (3 dentes, 3 pontos = sh/ch)',
        'ص (s enfático) · ض (d enfático) — laço oval + dente',
        'ط (t enfático) · ظ (dh/z enfático) — laço + haste vertical'
      ],
      s: [
        'Leia سَبَاح vs. صَبَاح em voz alta para sentir a língua descendo.',
        'Note que todas as 6 letras desta lição são letras SOLARES (assimilam o ل de الـ).',
        'Treine no Quiz do Laboratório usando o filtro "Enfáticas".'
      ],
      en: 'Observe como as enfáticas colorem a vogal em <span class="ar ar-inline">صَبَاحُ الْخَيْرِ</span> (bom dia).',
      exVisual: () => renderWordShowcase('صَبَاحٌ', 'ṣabāḥ(un)', 'manhã', 'Laço enfático + alongamento'),
      exSteps: [
        { hd: '1ª letra: صَـ', why: 'Laço ovalado + dentinho, som pesado.', eq: '<span class="ar ar-md">صَـ</span> (Ṣād inicial) → <b>ṣa</b> (vogal grave)', phys: 'Mesmo sendo fatḥa, soa quase "ṣâ".' },
        { hd: '2ª–3ª letras: ـبَا', why: 'Barco com 1 ponto embaixo + Alif alongando.', eq: '<span class="ar ar-md">ـبَا</span> → <b>bā</b> (longo)', phys: 'Alif é teimosa — corta a palavra aqui!' },
        { hd: '4ª letra: حٌ', why: 'Por causa do Alif anterior, Ḥāʾ fica isolada.', eq: '<span class="ar ar-md">حٌ</span> → <b>ḥ</b> (sopro quente)', phys: 'Tudo junto: <b>ṣabāḥ</b> (manhã).' }
      ]
    },
    {
      t: '5. Garganta e Guturais (ع غ ف ق ك)',
      visual: () => renderLetterStrip(['ع','غ','ف','ق','ك'], 'Guturais e posteriores'),
      b: `<p>Este grupo reúne os sons mais característicos do árabe: <span class="ar ar-inline">ع</span> (ʿAyn, faringe tensa) e <span class="ar ar-inline">غ</span> (Ghayn, "r" francês/gargarejo suave), além do trio <span class="ar ar-inline">ف</span> (f), <span class="ar ar-inline">ق</span> (q gutural) e <span class="ar ar-inline">ك</span> (k).</p>
      <div class="concept-box"><b>Como não confundir ف e ق:</b><br>• <span class="ar ar-inline">ف</span> (Fāʾ): <b>1 ponto</b> em cima, corpo raso sobre a linha.<br>• <span class="ar ar-inline">ق</span> (Qāf): <b>2 pontos</b> em cima, tigela funda abaixo da linha no final.<br><b>Como não confundir ك:</b> isolada/final tem um pequeno símbolo parecido com um "s" dentro (ـك); no início/meio parece um gancho inclinado (كـ / ـكـ).</div>`,
      spoken: 'Dica de ouro de conversação: no Egito e no Levante urbano, o <span class="ar ar-inline">ق</span> vira uma <b>pausa glotal (ʾ)</b>! Ex.: <span class="ar ar-inline">قَهْوَة</span> (MSA: <b>qahwa</b>) vira <b>ʾahwa</b>. No Golfo e em alguns sotaques rurais vira "g".',
      tr: 'Pronunciar <span class="ar ar-inline">ع</span> como uma vogal simples: no árabe, <span class="ar ar-inline">ع</span> é uma <b>consoante de verdade</b> que muda o significado da palavra!',
      f: [
        'ع (ʿAyn, sem ponto) — faringe comprimida | غ (Ghayn, 1 ponto) — r francês',
        'ف (1 ponto = f) | ق (2 pontos = q / ʾ na fala urbana)',
        'ك (k) — muda bastante de formato: ك (iso) · كـ (ini) · ـكـ (med) · ـك (fin)'
      ],
      s: [
        'Pratique ق vs. ك: em ك a língua toca o céu da boca; em ق toca bem atrás (úvula).',
        'Ouça palavras com ع como عَرَبِيّ e نَعَمْ no áudio para treinar o ouvido.',
        'Escreva كِتَاب no Construtor para ver a transformação de كـ.'
      ],
      en: 'Compare MSA × fala urbana na palavra mais útil do mundo árabe: <span class="ar ar-inline">قَهْوَةٌ</span> (café).',
      exVisual: () => renderWordShowcase('قَهْوَةٌ', 'qahwa / ʾahwa', 'café', 'O Qāf revela o sotaque!'),
      exSteps: [
        { hd: '1ª letra: قَـ', why: 'Cabeça redonda com 2 pontos em cima.', eq: '<span class="ar ar-md">قَـ</span> → MSA: <b>qa</b> | Egito/Levante: <b>ʾa</b>', phys: 'Se você disser qahwa todos entendem; ʾahwa soa local.' },
        { hd: '2ª letra: ـهْـ', why: 'Hāʾ medial em formato de "laço duplo/8" com sukūn.', eq: '<span class="ar ar-md">ـهْـ</span> → <b>h</b> (sopro leve)', phys: 'Juntando: qah- / ʾah-.' },
        { hd: '3ª–4ª letras: وَةٌ', why: 'Wāw é teimosa, então Tāʾ marbūṭa (ة) fecha isolada.', eq: '<span class="ar ar-md">وَةٌ</span> → <b>wa</b>', phys: 'Resultado: <b>qahwa</b> (MSA) / <b>ʾahwa</b> (fala).' }
      ]
    },
    {
      t: '6. Finais e Sinais Especiais (ل م ه و ة ء ى لا)',
      visual: () => renderLetterStrip(['ل','م','ه','و'], 'Lām, Mīm, Hāʾ, Wāw e formas especiais'),
      b: `<p>As últimas quatro letras do alfabeto são super frequentes: <span class="ar ar-inline">ل</span> (l), <span class="ar ar-inline">م</span> (m), <span class="ar ar-inline">ه</span> (h suave) e <span class="ar ar-inline">و</span> (w / ū).</p>
      <div class="concept-box"><b>4 sinais extras obrigatórios para ler árabe real:</b><br>• <span class="ar ar-inline">لا</span> (<b>Lām-Alif</b>): ligadura obrigatória de ل + ا. Sozinha significa "não".<br>• <span class="ar ar-inline">ة</span> (<b>Tāʾ Marbūṭa</b>): só aparece no FIM; marca feminino e soa "-a" na pausa.<br>• <span class="ar ar-inline">ى</span> (<b>Alif Maqṣūra</b>): parece ي sem pontos no fim; soa "-ā" longo.<br>• <span class="ar ar-inline">ء</span> (<b>Hamza</b>): pausa glotal. Pode ficar sozinha ou sentada em <span class="ar ar-inline">أ إ ؤ ئ</span>.</div>`,
      spoken: 'Na fala cotidiana, o som de "-t" da <span class="ar ar-inline">ة</span> só aparece quando a palavra está ligada à próxima (posse), ex.: <span class="ar ar-inline">قَهْوَة</span> (ʾahwa) → <span class="ar ar-inline">قَهْوِتِي</span> (ʾahwitī = meu café).',
      tr: 'Confundir <span class="ar ar-inline">ا</span> (Alif) com <span class="ar ar-inline">ل</span> (Lām): ambos são traços verticais, mas <b>Alif nunca liga à esquerda</b>; <b>Lām sempre liga à esquerda</b>!',
      f: [
        'ل + ا = لا (sempre ligadas!)',
        'ه muda em cada posição: ه (iso) · هـ (ini) · ـهـ (med) · ـه (fin)',
        'ة (feminino, só no fim) · ى (ā final) · ء (pausa glotal)'
      ],
      s: [
        'Repare no detalhe: <span class="ar ar-inline">ـه</span> (Hāʾ final) não tem pontos; <span class="ar ar-inline">ـة</span> (Tāʾ marbūṭa) tem 2 pontos em cima.',
        'Revise todas as 28 letras em Ferramentas → Alfabeto 28.',
        'Faça um Quiz de todas as 28 letras no Laboratório antes de avançar ao Módulo 2.'
      ],
      en: 'Identifique a ligadura <span class="ar ar-inline">لا</span> na palavra <span class="ar ar-inline">سَلَامٌ</span> (salām = paz).',
      exVisual: () => renderWordShowcase('سَلَامٌ', 'salām(un)', 'paz', 'Ligadura Lām-Alif em ação'),
      exSteps: [
        { hd: '1ª letra: سَـ', why: 'Três dentinhos sem ponto com fatḥa.', eq: '<span class="ar ar-md">سَـ</span> → <b>sa</b>', phys: 'Conecta para a esquerda.' },
        { hd: '2ª–3ª letras: ـلَا', why: 'ل + ا se fundem na ligadura inclinada.', eq: '<span class="ar ar-md">ـلَا</span> → <b>lā</b> (longo)', phys: 'Como termina em Alif (teimosa), corta aqui!' },
        { hd: '4ª letra: مٌ', why: 'Mīm fica isolada no fim.', eq: '<span class="ar ar-md">مٌ</span> → <b>m</b>', phys: 'Lendo: <b>salām</b> (paz).' }
      ]
    }
  ]
});
