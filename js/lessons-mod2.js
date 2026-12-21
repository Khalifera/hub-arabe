// Módulo 2 — Harakat, Vogais Longas e Leitura (5 lições)
MODS.push({
  id: 2,
  tag: 'MÓDULO 2',
  title: 'Harakat, Vogais Longas e Leitura',
  desc: 'Vogais curtas, longas, sukūn, shadda e الـ',
  lessons: [
    {
      t: '1. As 3 Vogais Curtas (Fatḥa, Kasra, Ḍamma)',
      visual: () => `<div class="stage-hd"><span>Os 3 sinais de vogal curta no Bāʾ</span>${audioBtn('بَ بِ بُ', 'Ouvir')}</div>
        <div class="letter-strip">
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Fatḥa</span><span>acima</span></div><div class="ar ar-xl">بَ</div><div class="tr">ba ("a" curto)</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Kasra</span><span>abaixo</span></div><div class="ar ar-xl">بِ</div><div class="tr">bi ("i" curto)</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Ḍamma</span><span>acima</span></div><div class="ar ar-xl">بُ</div><div class="tr">bu ("u" curto)</div></div>
        </div>`,
      b: `<p>No árabe padrão existem apenas <b>3 vogais curtas</b> — e elas não são letras! Elas são pequenos sinais chamados <b>ḥarakāt</b> colocados acima ou abaixo das consoantes.</p>
      <div class="concept-box">• <b>Fatḥa</b> (<span class="ar ar-inline">بَ</span>): traço inclinado <b>em cima</b> → som de "a" curto.<br>• <b>Kasra</b> (<span class="ar ar-inline">بِ</span>): traço inclinado <b>embaixo</b> → som de "i" curto.<br>• <b>Ḍamma</b> (<span class="ar ar-inline">بُ</span>): mini "و" <b>em cima</b> → som de "u" curto.</div>
      <p>Ao ler uma sílaba, diga sempre a <b>consoante primeiro</b> e a <b>vogal logo depois</b> (ba, bi, bu).</p>`,
      spoken: 'Nos dialetos falados, as vogais curtas "i" e "u" podem relaxar para um "e" ou "o" suave (ex.: بَيْت = bēt, خُبْز = khobz), mas o sistema base continua sendo a / i / u.',
      tr: 'Confundir a Kasra com o ponto da letra ou esquecer que a Fatḥa é SEMPRE um traço acima — a letra sozinha não tem vogal fixa!',
      f: [
        'Fatḥa (ـَ) = a curto | Kasra (ـِ) = i curto | Ḍamma (ـُ) = u curto',
        'Ordem de leitura em cada bloco: Consoante → Vogal'
      ],
      s: [
        'Leia em voz alta com as mesmas 3 letras: كَتَبَ (ka-ta-ba) × كُتِبَ (ku-ti-ba).',
        'Note como só mudar as vogais curtas transforma "ele escreveu" em "foi escrito"!',
        'Use o Laboratório → Leitura com/sem Harakat para treinar reconhecimento.'
      ],
      en: 'Leia a palavra <span class="ar ar-inline">كَتَبَ</span> (ele escreveu) vogal por vogal.',
      exVisual: () => renderWordShowcase('كَتَبَ', 'ka · ta · ba', 'ele escreveu', 'Três fatḥas seguidas'),
      exSteps: [
        { hd: '1ª sílaba: كَـ', why: 'Kāf inicial + fatḥa acima.', eq: '<span class="ar ar-md">كَـ</span> → <b>ka</b>', phys: 'Consoante + vogal curta "a".' },
        { hd: '2ª sílaba: ـتَـ', why: 'Tāʾ medial (2 pontos em cima) + fatḥa.', eq: '<span class="ar ar-md">ـتَـ</span> → <b>ta</b>', phys: 'Lendo: ka-ta.' },
        { hd: '3ª sílaba: ـبَ', why: 'Bāʾ final (1 ponto embaixo) + fatḥa.', eq: '<span class="ar ar-md">ـبَ</span> → <b>ba</b>', phys: 'Palavra completa: <b>kataba</b> (ele escreveu).' }
      ]
    },
    {
      t: '2. Vogais Longas (ا · و · ي)',
      visual: () => `<div class="stage-hd"><span>Cada vogal curta tem sua irmã longa</span>${audioBtn('بَا بِي بُو', 'Ouvir')}</div>
        <div class="letter-strip">
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Fatḥa + ا</span><span>×2</span></div><div class="ar ar-xl">بَا</div><div class="tr">bā ("a" longo)</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Kasra + ي</span><span>×2</span></div><div class="ar ar-xl">بِي</div><div class="tr">bī ("i" longo)</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Ḍamma + و</span><span>×2</span></div><div class="ar ar-xl">بُو</div><div class="tr">bū ("u" longo)</div></div>
        </div>`,
      b: `<p>As 3 letras <span class="ar ar-inline">ا و ي</span> fazem papel duplo: podem ser consoantes, ou podem <b>esticar a vogal curta anterior</b> pelo dobro do tempo!</p>
      <p>Ao contrário das harakat (que somem nos textos reais), as <b>vogais longas SEMPRE ficam escritas</b> — são elas a sua bússola quando o texto não tem acentos.</p>`,
      spoken: 'Respeitar o tempo longo evita mal-entendidos: no Egito/Levante, a sílaba tônica da palavra quase sempre cai na vogal longa.',
      tr: 'Achar que <span class="ar ar-inline">ا</span> sempre faz som de "a" longo — quando está no <b>início</b> da palavra (<span class="ar ar-inline">أَنَا</span>), ela é apenas suporte da hamza.',
      f: [
        'ـَ + ا = ā longo (duração 2×)',
        'ـِ + ي = ī longo (duração 2×)',
        'ـُ + و = ū longo (duração 2×)'
      ],
      s: [
        'Segure o som por dois tempos em: كِتَاب (ki-TĀB), كَبِير (ka-BĪR), نُور (NŪR).',
        'Repare que uma vogal longa nunca leva haraka em cima dela.'
      ],
      en: 'Compare a duração de cada sílaba em <span class="ar ar-inline">كَبِيرٌ</span> (kabīr = grande).',
      exVisual: () => renderWordShowcase('كَبِيرٌ', 'ka · bīr', 'grande', 'Kasra + Yāʾ = ī longo'),
      exSteps: [
        { hd: '1ª sílaba: كَـ', why: 'Fatḥa sozinha = vogal curta.', eq: '<span class="ar ar-md">كَـ</span> → <b>ka</b> (1 tempo)', phys: 'Sílaba leve e rápida.' },
        { hd: '2ª sílaba: ـبِيـ', why: 'Kasra seguida de ي sem vogal = ī longo!', eq: '<span class="ar ar-md">ـبِيـ</span> → <b>bī</b> (2 tempos)', phys: 'Estique o "i": ka-BĪ-.' },
        { hd: '3ª letra: ـرٌ', why: 'Rāʾ final.', eq: '<span class="ar ar-md">ـرٌ</span> → <b>r</b>', phys: 'Total: <b>kabīr</b> (grande).' }
      ]
    },
    {
      t: '3. Sukūn (ْ) e Shadda (ّ)',
      visual: () => `<div class="stage-hd"><span>Pausa silábica e consoante dobrada</span>${audioBtn('مَدْرَسَة مُعَلِّم', 'Ouvir')}</div>
        <div class="letter-strip">
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Sukūn</span><span>sem vogal</span></div><div class="ar ar-xl">بْ</div><div class="tr">b (fecha sílaba)</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Shadda</span><span>dobra som</span></div><div class="ar ar-xl">بّ</div><div class="tr">bb (2 tempos)</div></div>
        </div>`,
      b: `<p>O <b>Sukūn</b> (<span class="ar ar-inline">ْ</span>) é uma bolinha vazia que significa <b>"zero vogal"</b>: ela trava a consoante e fecha a sílaba.</p>
      <p>A <b>Shadda</b> (<span class="ar ar-inline">ّ</span>) parece um mini "w" e significa que a consoante está <b>escrita uma vez, mas pronunciada duas</b> (como o "rr" no italiano <i>carro</i> ou parar rapidamente no meio da consoante).</p>`,
      spoken: 'Em árabe, a Shadda muda totalmente o sentido! Ex.: <span class="ar ar-inline">دَرَسَ</span> (<b>darasa</b> = ele estudou) × <span class="ar ar-inline">دَرَّسَ</span> (<b>darrasa</b> = ele ensinou).',
      tr: 'Atenção à posição da Kasra com Shadda: frequentemente a Kasra fica <b>embaixo da Shadda</b> (acima da letra, como em <span class="ar ar-inline">مُعَلِّم</span>) e NÃO embaixo da letra!',
      f: [
        'Sukūn (ـْ): consoante seca, sem vogal — fecha a sílaba',
        'Shadda (ـّ): consoante dobrada = Sukūn + vogal (C + C)',
        'Shadda + Kasra embaixo do mini-w = ـِّ (-i dobrado)'
      ],
      s: [
        'Bata palma duas vezes em mu-ʿal-lim (<span class="ar ar-inline">مُعَلِّم</span>) segurando o "l".',
        'Pratique diferenciar darasa (estudou) × darrasa (ensinou).'
      ],
      en: 'Separe as sílabas de <span class="ar ar-inline">مُعَلِّمٌ</span> (muʿallim = professor).',
      exVisual: () => renderWordShowcase('مُعَلِّمٌ', 'mu · ʿal · lim', 'professor', 'Shadda com Kasra abaixo dela'),
      exSteps: [
        { hd: '1ª sílaba: مُـ', why: 'Mīm + ḍamma.', eq: '<span class="ar ar-md">مُـ</span> → <b>mu</b>', phys: 'Início curto.' },
        { hd: '2ª–3ª sílabas: ـعَلِّـ', why: 'Lām com shadda = fecha a sílaba anterior (ʿal) e abre a próxima (li)!', eq: '<span class="ar ar-md">ـعَلِّـ</span> → <b>ʿal · li</b>', phys: 'Note a kasra desenhada logo abaixo da shadda!' },
        { hd: 'Final: ـمٌ', why: 'Mīm fecha a palavra.', eq: '<span class="ar ar-md">ـمٌ</span> → <b>m</b>', phys: 'Total: <b>muʿallim</b>.' }
      ]
    },
    {
      t: '4. Tanwīn e Artigo "الـ" (Solares vs. Lunares)',
      visual: () => `<div class="stage-hd"><span>Artigo definido: a letra manda no som do Lām!</span>${audioBtn('الشَّمْس الْقَمَر', 'Ouvir')}</div>
        <div class="letter-strip">
          <div class="letter-tile stub"><div class="tile-top"><span class="tile-name">Solar</span><span class="badge-stub badge-sun">14</span></div><div class="ar ar-lg">الشَّمْس</div><div class="tr">ash-shams (o sol)</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Lunar</span><span class="badge-stub badge-moon">14</span></div><div class="ar ar-lg">الْقَمَر</div><div class="tr">al-qamar (a lua)</div></div>
        </div>`,
      b: `<p>O artigo definido em árabe é sempre <span class="ar ar-inline">الـ</span> (escrito colado à palavra). Mas metade do alfabeto (<b>14 letras solares</b>) "engole" o som do <span class="ar ar-inline">ل</span> e dobra a próxima consoante com shadda!</p>
      <div class="concept-box"><b>Tanwīn (indefinido no MSA):</b><br>Dobrar a vogal curta no fim (<span class="ar ar-inline">ـً ـٍ ـٌ</span>) adiciona um som de <b>"-n"</b> (-an, -in, -un). Exemplo clássico: <span class="ar ar-inline">شُكْرًا</span> (shukran = obrigado).</div>`,
      spoken: 'Na conversação do dia a dia, o <b>tanwīn -un e -in some</b> (كِتَابٌ vira só <b>kitāb</b>). Só sobrevive o <b>-an</b> em advérbios como <span class="ar ar-inline">شُكْرًا</span> (shukran) e <span class="ar ar-inline">طَبْعًا</span> (ṭabʿan = claro!).',
      tr: 'Ler "al-shams" ou "al-salām". O correto é <b>ash-shams</b> e <b>as-salām</b> — nunca pronuncie o Lām antes de uma letra solar!',
      f: [
        '14 Solares (assimila الـ): ت ث د ذ ر ز س ش ص ض ط ظ ل ن',
        '14 Lunares (mantém "al-"): ا ب ج ح خ ع غ ف ق ك م ه و ي',
        'Tanwīn: ـً (-an) · ـٍ (-in) · ـٌ (-un)'
      ],
      s: [
        'Dica prática: as solares são as letras que tocam a ponta da língua nos dentes!',
        'Filtre "14 Solares" em Ferramentas → Alfabeto 28 para conferir todas.',
        'Lembre-se de sempre ler السَّلَامُ como "as-salām".'
      ],
      en: 'Decida se o Lām soa ou some em <span class="ar ar-inline">السَّلَامُ</span> e <span class="ar ar-inline">الْكِتَابُ</span>.',
      exVisual: () => renderWordShowcase('السَّلَامُ · الْكِتَابُ', 'as-salām · al-kitāb', 'a paz · o livro', 'Solar × Lunar lado a lado'),
      exSteps: [
        { hd: 'Analisar السَّلَامُ', why: 'Olhe a letra logo depois de الـ: é س (Sīn).', eq: '<span class="ar ar-md">س</span> é <b>Solar</b> → o ل some e س ganha shadda!', phys: 'Lê-se <b>as-salām</b>.' },
        { hd: 'Analisar الْكِتَابُ', why: 'Olhe a letra logo depois de الـ: é ك (Kāf).', eq: '<span class="ar ar-md">ك</span> é <b>Lunar</b> → o ل tem sukūn e é lido!', phys: 'Lê-se <b>al-kitāb</b>.' },
        { hd: 'Regra de bolso', why: 'Nunca confie só na escrita.', eq: 'No árabe sem harakat, a escrita continua <span class="ar ar-md">السلام</span> — quem decide a pronúncia é a letra seguinte.', phys: 'Com poucos dias de treino o ouvido automatiza!' }
      ]
    },
    {
      t: '5. Lendo com e sem Harakat (Árabe Real)',
      visual: () => `<div class="stage-hd"><span>A mesma palavra: com estudo × na vida real</span>${audioBtn('مَدْرَسَة', 'Ouvir')}</div>
        <div class="letter-strip">
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Didático</span><span>com harakat</span></div><div class="ar ar-xl">مَدْرَسَةٌ</div><div class="tr">madrasatun</div></div>
          <div class="letter-tile"><div class="tile-top"><span class="tile-name">Real (jornais/apps)</span><span>sem harakat</span></div><div class="ar ar-xl">مدرسة</div><div class="tr">madrasa</div></div>
        </div>`,
      b: `<p>No dia a dia (livros, placas, WhatsApp, notícias), o árabe é escrito <b>sem as vogais curtas</b>. Parece assustador no começo, mas você já faz algo parecido em português quando lê <b>"Dr."</b>, <b>"pq"</b> ou <b>"vc"</b>.</p>
      <div class="concept-box"><b>Como seu cérebro preenche as vogais:</b><br>1. Reconhece as <b>vogais longas</b> (ا و ي) e prefixos (مَـ، الـ، بـ).<br>2. Reconhece o <b>padrão da palavra</b> (ex.: <b>مَـ</b>CCaCa = lugar → مـ<b>د</b>ر<b>س</b>ة = ma<b>d</b>ra<b>s</b>a).<br>3. Usa o <b>contexto da frase</b>.</div>`,
      spoken: 'Pratique sempre nos dois modos: primeiro leia com harakat para fixar o som exato, depois desligue as harakat no Laboratório → Leitura!',
      tr: 'Querer memorizar as vogais de cada palavra isolada — aprenda os <b>padrões</b> (ma-CCaC, Ci-CāC, Ca-CīC) e você adivinhará palavras que nunca viu!',
      f: [
        'Sem harakat, as consoantes + vogais longas (ا و ي) são seu esqueleto',
        'Padrões frequentes: مَكْتَب (maktab) · مَدْرَسَة (madrasa) · مَطْعَم (maṭʿam)'
      ],
      s: [
        'Abra o Laboratório → Leitura com/sem Harakat.',
        'Leia a palavra com as harakat DESLIGADAS primeiro.',
        'Só depois ative o áudio ou as harakat para confirmar.'
      ],
      en: 'Tente ler a palavra sem vogais <span class="ar ar-inline">كتاب</span> e depois confirme com harakat.',
      exVisual: () => renderWordShowcase('كتاب  →  كِتَابٌ', 'k-t-ā-b  →  kitāb', 'livro', 'O Alif revela o ritmo da palavra'),
      exSteps: [
        { hd: 'Olhar o esqueleto', why: 'Identifique consoantes e vogais longas visíveis.', eq: '<span class="ar ar-md">ك · ت · ا · ب</span> → k · t · <b>ā</b> · b', phys: 'Já sabemos que o som principal é "-āb"!' },
        { hd: 'Aplicar o padrão mais comum', why: 'Substantivos de objeto costumam seguir CiCāC.', eq: 'CiCāC aplicado em k-t-b → <b>ki-tāb</b>', phys: 'O mesmo padrão vale para حِسَاب (ḥisāb = conta) e لِسَان (lisān = língua).' },
        { hd: 'Conferir com harakat', why: 'Valide ouvindo o áudio.', eq: '<span class="ar ar-md">كِتَابٌ</span> → <b>kitāb</b>', phys: 'No dia a dia o -un final não é pronunciado.' }
      ]
    }
  ]
});
