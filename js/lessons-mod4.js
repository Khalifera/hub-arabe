// Módulo 4 — Gramática Viva, Raízes e Verbos (5 lições)
MODS.push({
  id: 4,
  tag: 'MÓDULO 4',
  title: 'Gramática Viva, Raízes e Verbos',
  desc: 'Gênero, plural, raízes de 3 letras, verbos e negação',
  lessons: [
    {
      t: '1. Masculino, Feminino (ة) e Concordância',
      visual: () => renderWordShowcase('طَالِبٌ  →  طَالِبَةٌ', 'ṭālib  →  ṭāliba', 'estudante (m.) → estudante (f.)', 'Basta adicionar Tāʾ Marbūṭa!'),
      b: `<p>O árabe tem dois gêneros: <b>masculino</b> e <b>feminino</b> (não há gênero neutro). A marca registrada do feminino é a letra <span class="ar ar-inline">ة</span> (<b>Tāʾ Marbūṭa</b>) no fim da palavra.</p>
      <div class="concept-box"><b>Como transformar em feminino:</b><br>• <span class="ar ar-inline">طَالِب</span> (estudante m.) → <span class="ar ar-inline">طَالِبَة</span> (estudante f.)<br>• <span class="ar ar-inline">جَمِيل</span> (bonito) → <span class="ar ar-inline">جَمِيلَة</span> (bonita)<br>• <span class="ar ar-inline">كَبِير</span> (grande m.) → <span class="ar ar-inline">كَبِيرَة</span> (grande f.)</div>`,
      spoken: 'Em quase todos os dialetos, a <span class="ar ar-inline">ة</span> final soa simplesmente como "-a" (ou "-e" suave no Líbano/Síria: <b>madrasa → madrase</b>).',
      tr: 'Existem poucos femininos <b>sem</b> <span class="ar ar-inline">ة</span> (como <span class="ar ar-inline">شَمْس</span> sol, <span class="ar ar-inline">مَدِينَة</span> tem ة, <span class="ar ar-inline">أَرْض</span> terra, e partes do corpo em pares como <span class="ar ar-inline">يَد</span> mão e <span class="ar ar-inline">عَيْن</span> olho).',
      f: [
        'Adjetivo feminino = Adjetivo masc. + ـة (-a)',
        'O adjetivo vem SEMPRE DEPOIS do substantivo'
      ],
      s: [
        'Note a ordem inversa do português em certos casos: مَدِينَةٌ كَبِيرَةٌ = cidade grande.',
        'Lembre: <span class="ar ar-inline">ة</span> só pode existir no final da palavra.'
      ],
      en: 'Adapte o adjetivo <span class="ar ar-inline">جَدِيدٌ</span> (novo) para concordar com <span class="ar ar-inline">مَدْرَسَةٌ</span> (escola).',
      exVisual: () => renderWordShowcase('مَدْرَسَةٌ جَدِيدَةٌ', 'madrasa jadīda', 'uma escola nova', 'Concordância de gênero e indefinição'),
      exSteps: [
        { hd: 'Checar o gênero do substantivo', why: 'Olhe a última letra.', eq: '<span class="ar ar-md">مَدْرَسَة</span> termina em <b>ة</b> → é <b>feminino</b>.', phys: 'Não tem الـ → é indefinido.' },
        { hd: 'Flexionar o adjetivo', why: 'Adjetivo deve concordar em gênero e definição.', eq: '<span class="ar ar-md">جَدِيد</span> + ة → <span class="ar ar-md">جَدِيدَة</span> (jadīda)', phys: 'Também sem الـ.' },
        { hd: 'Ler na ordem árabe', why: 'Substantivo primeiro, adjetivo depois.', eq: '<span class="ar ar-md">مَدْرَسَةٌ جَدِيدَةٌ</span> = uma escola nova', phys: 'Se fosse "A escola é nova": الْمَدْرَسَةُ جَدِيدَةٌ.' }
      ]
    },
    {
      t: '2. Singular, Dual e Plural (Regular & Quebrado)',
      visual: () => renderWordShowcase('كِتَابٌ · كِتَابَانِ · كُتُبٌ', 'kitāb · kitābāni · kutub', 'livro · dois livros · livros', 'Os 3 números do árabe'),
      b: `<p>Além de singular e plural, o árabe possui o <b>dual</b> (exatamente 2 coisas!), formado com <span class="ar ar-inline">ـَانِ</span> ou <span class="ar ar-inline">ـَيْنِ</span>.</p>
      <div class="concept-box"><b>Tipos de plural:</b><br>• <b>Regular masculino:</b> <span class="ar ar-inline">ـُونَ / ـِينَ</span> (ex.: مُعَلِّم → مُعَلِّمُونَ professores).<br>• <b>Regular feminino:</b> <span class="ar ar-inline">ـَاتٌ</span> (ex.: طَالِبَة → طَالِبَات estudantes f.).<br>• <b>Plural quebrado (muito comum!):</b> reorganiza as vogais da raiz — ex.: <span class="ar ar-inline">كِتَاب → كُتُب</span> (livros), <span class="ar ar-inline">بَيْت → بُيُوت</span> (casas).</div>`,
      spoken: 'Na fala cotidiana, o dual quase sempre termina em <b>-ēn</b> (ex.: <b>kitābēn</b> = dois livros, <b>yōmēn</b> = dois dias) e o plural masc. em <b>-īn</b>.',
      tr: '<b>Super regra do árabe:</b> plural de coisas <b>NÃO humanas</b> (livros, casas, carros) é tratado gramaticalmente como <b>feminino singular</b>! Diga <span class="ar ar-inline">كُتُبٌ جَدِيدَةٌ</span> (livros novos — literalmente "nova"!).',
      f: [
        'Dual: + ـَانِ (MSA) / -ēn (fala)',
        'Plural reg. masc.: + ـُونَ / ـِينَ | fem.: + ـَاتٌ',
        'Plural não humano + adjetivo FEM. SING.'
      ],
      s: [
        'Sempre aprenda o plural junto com cada substantivo novo (ex.: bayt / buyūt).',
        'Pratique identificar a regra do plural não humano no exercício desta lição.'
      ],
      en: 'Diga "os livros são novos" aplicando a regra de plural não humano.',
      exVisual: () => renderWordShowcase('الْكُتُبُ جَدِيدَةٌ', 'al-kutub jadīda', 'Os livros são novos', 'Plural não humano → adjetivo fem. sing.!'),
      exSteps: [
        { hd: 'Plural quebrado de كِتَاب', why: 'Muda as vogais internas.', eq: '<span class="ar ar-md">الْكُتُبُ</span> (al-kutub = os livros)', phys: 'Mesma raiz ك-ت-ب.' },
        { hd: 'É humano ou não humano?', why: 'Livros são objetos (não humanos).', eq: 'Regra: concorda como <b>feminino singular</b>!', phys: 'Vale para casas, cidades, carros, escolas.' },
        { hd: 'Aplicar adjetivo fem. sing.', why: 'Usamos جَدِيدَة (nova).', eq: '<span class="ar ar-md">الْكُتُبُ جَدِيدَةٌ</span>', phys: 'Funciona igualmente no MSA e na fala!' }
      ]
    },
    {
      t: '3. Raízes Triconsonantais (O Superpoder do Árabe)',
      visual: () => `<div class="stage-hd"><span>A mesma raiz ك-ت-ب gera uma família inteira</span>${audioBtn('كَتَبَ كِتَاب كَاتِب مَكْتَب مَكْتَبَة', 'Ouvir')}</div>
        <div class="root-letters"><div class="root-pill">ك</div><div class="root-pill">ت</div><div class="root-pill">ب</div></div>
        <div class="stage-pt" style="text-align:center">Ideia central: <b>escrever / registrar</b> → k-t-b</div>`,
      b: `<p>Quase toda palavra árabe nasce de uma <b>raiz de 3 consoantes</b>. Você encaixa essas 3 letras em "moldes" (padrões) para gerar verbos, objetos, lugares e profissões automaticamente!</p>
      <div class="concept-box"><b>Raiz ك-ت-ب (escrever):</b><br>• <span class="ar ar-inline">كَتَبَ</span> (kataba) = ele escreveu (molde: <i>CaCaCa</i>)<br>• <span class="ar ar-inline">كِتَاب</span> (kitāb) = livro (molde: <i>CiCāC</i>)<br>• <span class="ar ar-inline">كَاتِب</span> (kātib) = escritor (molde: <i>CāCiC</i> = quem faz)<br>• <span class="ar ar-inline">مَكْتَب</span> (maktab) = escritório/mesa (molde: <i>maCCaC</i> = lugar)<br>• <span class="ar ar-inline">مَكْتَبَة</span> (maktaba) = biblioteca/livraria</div>`,
      spoken: 'Esse sistema vale tanto no MSA quanto na fala! Se você sabe que <b>ط-ع-م</b> é "comida", já adivinha que <span class="ar ar-inline">مَطْعَم</span> (<b>maṭʿam</b>) é "restaurante".',
      tr: 'Achar que prefixo <span class="ar ar-inline">مَـ</span> faz parte da raiz — quase sempre ele é só o molde de <b>lugar</b> (ma-) ou <b>quem faz</b> (mu-).',
      f: [
        'CāCiC = agente (كَاتِب escritor · طَالِب estudante · عَالِم cientista)',
        'maCCaC(a) = lugar (مَكْتَب escritório · مَدْرَسَة escola · مَطْعَم restaurante)',
        'Explore 6 raízes completas no Laboratório → Explorador de Raízes!'
      ],
      s: [
        'Ao ver uma palavra longa, retire مـ e ا para achar as 3 consoantes da raiz.',
        'Abra o Laboratório → Explorador de Raízes para brincar com 6 famílias.'
      ],
      en: 'Qual a raiz e o significado aproximado de <span class="ar ar-inline">مَدْرَسَة</span>?',
      exVisual: () => renderWordShowcase('مَدْرَسَة  →  د - ر - س', 'ma-dras-a  →  d-r-s', 'escola (lugar de estudo)', 'Prefixo ma- + raiz d-r-s'),
      exSteps: [
        { hd: 'Tirar o molde externo', why: 'Remova مَـ (prefixo de lugar) e ة (feminino).', eq: 'Sobra <span class="ar ar-md">د - ر - س</span> (d-r-s)', phys: 'Raiz de estudar!' },
        { hd: 'Reconhecer o padrão', why: 'maCCaCa indica lugar onde a ação ocorre.', eq: 'Lugar onde se estuda = <b>escola</b>', phys: 'Mesmo raciocínio de مَكْتَبَة e مَطْعَم.' },
        { hd: 'Expandir a família', why: 'Você já sabe mais 3 palavras:', eq: '<span class="ar ar-md">دَرْس</span> (lição) · <span class="ar ar-md">دَرَسَ</span> (estudou) · <span class="ar ar-md">مُدَرِّس</span> (professor)', phys: 'Uma raiz multiplica seu vocabulário por 5×!' }
      ]
    },
    {
      t: '4. Verbos no Passado e Presente (+ بـ na Fala)',
      visual: () => renderWordShowcase('أَنَا أَدْرُسُ  ·  بَدْرُس', 'anā adrusu  ·  badrus', 'Eu estudo (MSA × Conversação)', 'Basta um بـ no início na fala!'),
      b: `<p>Os verbos árabes têm basicamente <b>2 conjugações</b>: <b>Passado (perfeito)</b> — adiciona sufixos no FIM — e <b>Presente (imperfeito)</b> — adiciona prefixos no INÍCIO.</p>
      <div class="concept-box"><b>Presente (ex.: raiz د-ر-س = estudar):</b><br>• <b>أَ</b>دْرُسُ (<b>a</b>drusu) = eu estudo (prefixo أَ = eu)<br>• <b>تَ</b>دْرُسُ (<b>ta</b>drusu) = você (m.) / ela estuda<br>• <b>يَ</b>دْرُسُ (<b>ya</b>drusu) = ele estuda<br>• <b>نَ</b>دْرُسُ (<b>na</b>drusu) = nós estudamos</div>`,
      spoken: 'Ponte direta do MSA para a conversação (Levante e Egito): coloque um <b>بـ (b-)</b> na frente do presente!<br>• MSA: <b>adrusu</b> → Fala: <b>badrus</b> (eu estudo)<br>• MSA: <b>yashrabu</b> → Fala: <b>byishrab / bishrab</b> (ele bebe).',
      tr: 'No árabe, o verbo base de dicionário é sempre a <b>3ª pessoa do singular masculino do passado</b> ("ele escreveu", <span class="ar ar-inline">كَتَبَ</span>), e não o infinitivo!',
      f: [
        'Passado (sufixos): ـتُ (eu) · ـتَ (você m.) · ـتِ (você f.) · ـَ (ele) · ـَتْ (ela)',
        'Presente (prefixos): أَ (eu) · تَ (você m./ela) · يَ (ele) · نَ (nós)'
      ],
      s: [
        'Memorize o acrônimo dos prefixos do presente: أَ نَ يَ تَ (a-na-ya-ta).',
        'Conjugue شَرِبَ (beber) para "eu bebo" (أَشْرَبُ) e "nós bebemos" (نَشْرَبُ).'
      ],
      en: 'Compare "eu bebo café" no MSA e na fala cotidiana.',
      exVisual: () => renderWordShowcase('أَشْرَبُ قَهْوَةً  /  بَشْرَب قَهْوَة', 'ashrabu qahwa / bashrab ʾahwa', 'Eu bebo café', 'Prefixo أَ (MSA) → بـ (fala)'),
      exSteps: [
        { hd: 'Achar a raiz do verbo', why: 'Beber = ش-ر-ب.', eq: 'Base do presente: <span class="ar ar-md">ـشْرَب</span> (-shrab)', phys: 'Mesma raiz de شَرَاب (bebida/xarope).' },
        { hd: 'Colocar prefixo "eu" (MSA)', why: 'Eu = أَ.', eq: '<span class="ar ar-md">أَشْرَبُ قَهْوَةً</span> (ashrabu qahwa)', phys: 'Frase 100% padrão.' },
        { hd: 'Transformar para a fala', why: 'Substitua أَ por بَـ.', eq: '<span class="ar ar-md">بَشْرَب قَهْوَة</span> (bashrab ʾahwa)', phys: 'Entendido imediatamente no Egito e Levante!' }
      ]
    },
    {
      t: '5. Negação (لا · لَيْسَ · مَا · مِش) e Frases Completas',
      visual: () => renderWordShowcase('لَا أَفْهَمُ  /  مِش فَاهِم', 'lā afhamu / mish fāhim', 'Eu não entendo', 'Negação no MSA e no dia a dia'),
      b: `<p>No árabe padrão (MSA), cada tipo de frase usa sua própria partícula de negação:</p>
      <div class="concept-box">• <b>لَا (lā)</b> + presente = nega o presente (<span class="ar ar-inline">لَا أَفْهَمُ</span> = não entendo).<br>• <b>مَا (mā)</b> + passado = nega o passado (<span class="ar ar-inline">مَا فَهِمْتُ</span> = não entendi).<br>• <b>لَيْسَ (laysa)</b> = nega frase nominal ("não é" / "não sou").</div>`,
      spoken: 'Na conversação fica ainda mais simples! <b>مِش (mish)</b> no Egito (ou <b>مش / مو</b> no Levante) nega adjetivos e frases nominais: <b>mish kabīr</b> ("não é grande"), <b>mish fāhim</b> ("não estou entendendo"). E <b>مَا … ـش (mā … -sh)</b> nega verbos no Egito (<b>mā fahimtish</b> = "não entendi").',
      tr: 'Usar <span class="ar ar-inline">لَا</span> para negar o passado — no MSA, passado se nega com <span class="ar ar-inline">مَا</span> (+ passado) ou <span class="ar ar-inline">لَمْ</span> (+ presente).',
      f: [
        'MSA: لَا + presente | مَا + passado | لَيْسَ + frase nominal',
        'Fala: مِش (mish) = não (para adjetivos/subst.) | مَا = não (para verbos)'
      ],
      s: [
        'Decore a frase salva-vidas: لَا أَفْهَمُ (não entendo) / مَا فَهِمْتُ (não entendi).',
        'Revise o Checklist em Ferramentas para acompanhar todos os 12 marcos!'
      ],
      en: 'Monte uma mini-conversa usando afirmação e negação.',
      exVisual: () => renderWordShowcase('أَنَا لَا أَفْهَمُ — هَلْ يُمْكِنُكَ أَنْ تُعِيدَ؟', 'anā lā afhamu — hal yumkinuka an tuʿīda?', 'Eu não entendo — pode repetir?', 'Frase completa de sobrevivência'),
      exSteps: [
        { hd: 'Negar o verbo entender', why: 'Presente + لَا.', eq: '<span class="ar ar-md">لَا أَفْهَمُ</span> (lā afhamu)', phys: 'Fala: <b>mish fāhim</b> (m.) / <b>mish fāhma</b> (f.).' },
        { hd: 'Introdução de pergunta sim/não', why: 'هَلْ (hal) transforma qualquer frase em pergunta no MSA.', eq: '<span class="ar ar-md">هَلْ يُمْكِنُكَ…</span> = Você pode…?', phys: 'Na fala basta mudar a entonação!' },
        { hd: 'Fechando com o verbo repetir', why: 'Com a prática, o ouvido começa a captar raízes familiares.', eq: 'Fala curta e natural: <b>mumkin tuʿīd?</b> (pode repetir?)', phys: 'Parabéns — você concluiu a base completa do Hub de Árabe!' }
      ]
    }
  ]
});
