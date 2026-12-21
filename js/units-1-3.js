// Unidades 1 a 3 — 21 Lições Interativas (Alfabeto I, Alfabeto II, Vogais & Leitura)
window.UNITS = [
  {
    id: 1,
    cls: 'unit-1',
    tag: 'Unidade 1',
    title: 'Alfabeto I — Primeiros Traços',
    ar: 'حُرُوف',
    sub: 'Direção RTL, as 6 letras teimosas, família dos barcos, ganchos e dentes.',
    cultureNote: 'Na tradição árabe, a caligrafia (خَطّ) é considerada a mais nobre das artes visuais — cada curva tem ritmo e proporção.',
    guideHtml: `<div class="col" style="gap:12px">
      <p>O árabe é escrito da <b>direita para a esquerda (RTL)</b> e funciona como escrita cursiva: quase todas as letras dão as mãos dos dois lados.</p>
      <div class="concept-box"><b>As 6 letras teimosas:</b> <span class="ar ar-inline">ا د ذ ر ز و</span> conectam apenas à <b>direita</b> — nunca à esquerda. A letra seguinte recomeça como inicial ou isolada.</div>
      <div class="concept-box"><b>Famílias desta unidade:</b><br>• Barcos: <span class="ar ar-inline">ب</span> (1 baixo) · <span class="ar ar-inline">ن</span> (1 cima) · <span class="ar ar-inline">ت</span> (2 cima) · <span class="ar ar-inline">ي</span> (2 baixo) · <span class="ar ar-inline">ث</span> (3 cima)<br>• Ganchos: <span class="ar ar-inline">ج</span> (ponto dentro) · <span class="ar ar-inline">ح</span> (sem ponto) · <span class="ar ar-inline">خ</span> (ponto cima)<br>• Dentes: <span class="ar ar-inline">س</span> (s) · <span class="ar ar-inline">ش</span> (sh)</div>
      <div class="spoke-box"><span class="spoke-hd">Na conversação</span><span>No Egito, <span class="ar ar-inline">ج</span> vira “g” duro (<i>gamīl</i>). No Levante e Egito, <span class="ar ar-inline">ث</span> costuma virar “t” ou “s” (<i>talāta</i>).</span></div>
    </div>`,
    lessons: [
      {
        id: 'u1-l1', emblem: 'ا', title: 'RTL e as 6 Teimosas',
        intro: { ar: 'ا د ذ ر ز و', tr: 'ā · d · dh · r · z · w', pt: 'As 6 letras que não ligam à esquerda', tip: 'Em qualquer palavra árabe, os “cortes” visuais acontecem sempre depois de uma dessas 6 letras.', spoken: 'A direção RTL e a regra das 6 teimosas são iguais em todos os 22 países árabes.' },
        steps: [
          { type: 'mc', prompt: 'Em qual direção se lê uma frase em árabe?', ar: 'مَرْحَبًا', opts: ['Da direita para a esquerda', 'Da esquerda para a direita', 'De cima para baixo', 'Depende do país'], ans: 0, explain: 'Todo texto árabe vai da direita para a esquerda (RTL). Apenas os números vão da esquerda para a direita.' },
          { type: 'mc', prompt: 'Qual grupo contém SOMENTE letras teimosas?', ar: '؟', opts: ['ب · ت · ث · ن', 'ا · د · ر · و', 'س · ش · ح · خ', 'ج · ك · ل · م'], ans: 1, explain: 'As 6 teimosas são ا د ذ ر ز و — elas só conectam pela direita.' },
          { type: 'mc', prompt: 'Por que nenhuma letra se encosta em دَرْسٌ (lição)?', ar: 'دَرْسٌ', opts: ['Porque é uma palavra estrangeira', 'Porque د e ر são teimosas', 'Porque tem vogais curtas', 'Por erro de digitação'], ans: 1, explain: 'د e ر não ligam à esquerda, então ر e س ficam isoladas.' },
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'دَرْسٌ', opts: ['Lição / aula', 'Casa', 'Água', 'Café'], ans: 0, explain: 'دَرْسٌ (dars) significa lição ou aula.' }
        ]
      },
      {
        id: 'u1-l2', emblem: 'ب', title: 'Barcos: ب e ت',
        intro: { ar: 'بَيْتٌ', tr: 'bayt', pt: 'Casa', tip: 'ب (Bāʾ) tem 1 ponto embaixo (“baixo = b”). ت (Tāʾ) tem 2 pontos em cima (“teto duplo = t”).', spoken: 'Na fala cotidiana, بَيْت (bayt) costuma soar como “bēt”.' },
        steps: [
          { type: 'mc', prompt: 'Qual letra é Bāʾ (som de “b”)?', ar: 'ب', opts: ['1 ponto embaixo', '1 ponto em cima', '2 pontos em cima', '3 pontos em cima'], ans: 0, explain: 'ب tem exatamente 1 ponto embaixo.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a palavra correta:', ar: 'بَيْتٌ', opts: ['تَمْرٌ (tâmara)', 'بَيْتٌ (casa)', 'دَرْسٌ (lição)', 'نُورٌ (luz)'], ans: 1, explain: 'بَيْتٌ (bayt) significa casa — na fala vira bēt.' },
          { type: 'mc', prompt: 'Que letra inicia تَمْرٌ (tâmara)?', ar: 'تَمْرٌ', opts: ['Bāʾ (b)', 'Tāʾ (t)', 'Nūn (n)', 'Yāʾ (y)'], ans: 1, explain: '2 pontos em cima = ت (Tāʾ, som “t” seco).' },
          { type: 'input', prompt: 'Digite o som da letra inicial de بَيْتٌ (em transliteração simples):', ar: 'بَ', accept: ['ba', 'b'], placeholder: 'Ex: ba', explain: 'بَ lê-se “ba”.' }
        ]
      },
      {
        id: 'u1-l3', emblem: 'ن', title: 'Barcos: ث, ن e ي',
        intro: { ar: 'بِنْتٌ', tr: 'bint', pt: 'Menina / filha', tip: 'ن (1 ponto acima = n), ي (2 pontos abaixo = y/ī), ث (3 pontos acima = th).', spoken: 'Na rua no Egito e Levante, ثَ (th) costuma virar “t” ou “s” (ثَلَاثَة → talāta).' },
        steps: [
          { type: 'mc', prompt: 'Qual barco tem 1 ponto EM CIMA (som “n”)?', ar: 'نـ', opts: ['بـ (Bāʾ)', 'تـ (Tāʾ)', 'نـ (Nūn)', 'يـ (Yāʾ)'], ans: 2, explain: '“N” na nuvem: نـ leva 1 ponto acima.' },
          { type: 'mc', prompt: 'Como reconhecer يـ (Yāʾ) no meio da palavra?', ar: 'ـيـ', opts: ['2 pontos embaixo', '2 pontos em cima', '3 pontos em cima', 'Sem pontos'], ans: 0, explain: 'يـ sempre tem 2 pontos embaixo no início e no meio.' },
          { type: 'mc', prompt: 'Como ثَلَاثَةٌ (três) costuma ser dito na fala urbana?', ar: 'ثَلَاثَةٌ', opts: ['talāta', 'malāta', 'balāta', 'zalāta'], ans: 0, explain: 'O ث suaviza para “t” na fala cotidiana do Egito e Levante.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a palavra:', ar: 'بِنْتٌ', opts: ['بَيْتٌ (casa)', 'بِنْتٌ (menina)', 'يَدٌ (mão)', 'نُورٌ (luz)'], ans: 1, explain: 'بِنْتٌ (bint) = menina ou filha.' }
        ]
      },
      {
        id: 'u1-l4', emblem: 'ح', title: 'Ganchos: ج, ح e خ',
        intro: { ar: 'خُبْزٌ', tr: 'khubz', pt: 'Pão', tip: 'Mesmo desenho curvo: ج (ponto na barriga = j/g), ح (sem ponto = sopro quente), خ (ponto em cima = kh arranhado).', spoken: 'No Egito, ج soa “g” duro (gamīl). No Egito o pão comum é chamado عِيش (ʿēsh).' },
        steps: [
          { type: 'mc', prompt: 'Qual letra faz o som de “sopro quente” sem nenhum ponto?', ar: 'ح', opts: ['ج (Jīm)', 'ح (Ḥāʾ)', 'خ (Khāʾ)', 'د (Dāl)'], ans: 1, explain: 'ح (Ḥāʾ) não leva ponto e sai da faringe como quem embaça um vidro.' },
          { type: 'mc', prompt: 'No Egito, como se pronuncia جَمِيلٌ (bonito)?', ar: 'جَمِيلٌ', opts: ['gamīl', 'samīl', 'hamīl', 'kamīl'], ans: 0, explain: 'O sotaque egípcio pronuncia ج como “g” duro.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'خُبْزٌ', opts: ['Amor', 'Pão', 'Bonito', 'Ouro'], ans: 1, explain: 'خُبْزٌ (khubz) = pão.' },
          { type: 'mc', prompt: 'Onde fica o ponto na letra خ (Khāʾ)?', ar: 'خـ', opts: ['Embaixo', 'Dentro da barriga', 'Em cima', 'Não tem ponto'], ans: 2, explain: 'خ tem 1 ponto em cima e soa como o “r” forte carioca.' }
        ]
      },
      {
        id: 'u1-l5', emblem: 'ش', title: 'Dentes: س e ش',
        intro: { ar: 'شَمْسٌ', tr: 'shams', pt: 'Sol', tip: 'س (Sīn) tem 3 dentinhos sem ponto = “s”. ش (Shīn) tem 3 dentinhos e 3 pontos em cima = “sh/ch”.', spoken: 'شُكْرًا (shukran) e سَلَام (salām) são iguais em todo o mundo árabe.' },
        steps: [
          { type: 'mc', prompt: 'Qual é o som de ش (Shīn)?', ar: 'ش', opts: ['s leve', 'ch / sh (como chave)', 'k', 'r vibrado'], ans: 1, explain: 'ش com 3 pontos em cima sempre tem som de “ch/sh”.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a palavra:', ar: 'شَمْسٌ', opts: ['سَلَامٌ (paz)', 'شَمْسٌ (sol)', 'دَرْسٌ (lição)', 'خُبْزٌ (pão)'], ans: 1, explain: 'شَمْسٌ (shams) = sol.' },
          { type: 'mc', prompt: 'Quantos dentinhos têm س e ش?', ar: 'س · ش', opts: ['1 dentinho', '2 dentinhos', '3 dentinhos', '4 dentinhos'], ans: 2, explain: 'Ambas têm 3 dentinhos; só os 3 pontos separam ش de س.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'سَلَامٌ', opts: ['Sol', 'Paz', 'Noite', 'Casa'], ans: 1, explain: 'سَلَامٌ (salām) = paz.' }
        ]
      },
      {
        id: 'u1-l6', emblem: 'ك', title: 'Primeiras Palavras',
        intro: { ar: 'كِتَابٌ', tr: 'kitāb', pt: 'Livro', tip: 'Junte as letras já vistas para ler palavras reais da direita para a esquerda!', spoken: 'Pratique no modo “Construtor RTL” na aba Praticar para ver cada letra mudar de forma.' },
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'كِتَابٌ', opts: ['Casa', 'Livro', 'Pão', 'Menina'], ans: 1, explain: 'كِتَابٌ (kitāb) = livro.' },
          { type: 'tile', prompt: 'Monte a palavra “casa” em árabe (RTL):', ar: 'بَيْتٌ', tiles: ['بَ', 'يْ', 'تٌ', 'دَ'], answer: ['بَ', 'يْ', 'تٌ'], explain: 'بَ + يْ + تٌ = بَيْتٌ (bayt = casa).' },
          { type: 'mc', prompt: 'Quantas letras teimosas existem em كِتَابٌ?', ar: 'كِتَابٌ', opts: ['Nenhuma', '1 (o Alif ا)', '2 (ك e ب)', '3'], ans: 1, explain: 'Apenas ا é teimosa, por isso ب fica isolada no fim!' },
          { type: 'input', prompt: 'Como se lê دَرْسٌ?', ar: 'دَرْسٌ', accept: ['dars', 'darsun'], placeholder: 'Ex: dars', explain: 'د + ر + س = dars (lição).' }
        ]
      },
      {
        id: 'u1-l7', emblem: '★', title: 'Revisão da Unidade 1',
        intro: { ar: 'مُمْتَازٌ', tr: 'mumtāz', pt: 'Excelente!', tip: 'Você já domina 16 letras e leu suas primeiras palavras em árabe!', spoken: 'مُمْتَاز (mumtāz) é a palavra favorita dos professores árabes para elogiar.' },
        steps: [
          { type: 'mc', prompt: 'Qual par difere apenas por posição do ponto (baixo vs. cima)?', ar: 'ب · ن', opts: ['ب e ن', 'س e ش', 'ج e خ', 'د e ذ'], ans: 0, explain: 'ب tem 1 ponto embaixo e ن tem 1 ponto em cima.' },
          { type: 'audio_mc', prompt: 'Ouça com atenção e escolha:', ar: 'جَمِيلٌ', opts: ['Pão', 'Bonito', 'Sol', 'Lição'], ans: 1, explain: 'جَمِيلٌ (jamīl / gamīl) = bonito.' },
          { type: 'tile', prompt: 'Monte a expressão “paz” separada por sílabas:', ar: 'سَلَامٌ', tiles: ['سَ', 'لَا', 'مٌ', 'خُ'], answer: ['سَ', 'لَا', 'مٌ'], explain: 'سَ + لَا + مٌ = سَلَامٌ (salām).' },
          { type: 'mc', prompt: 'Qual letra abaixo é teimosa?', ar: '؟', opts: ['ح', 'ش', 'ر', 'ت'], ans: 2, explain: 'ر (Rāʾ) é uma das 6 teimosas (ا د ذ ر ز و).' }
        ]
      }
    ]
  },
  {
    id: 2,
    cls: 'unit-2',
    tag: 'Unidade 2',
    title: 'Alfabeto II — Sons do Oriente',
    ar: 'أَصْوَات',
    sub: 'Enfáticas pesadas, guturais, Qāf × Kāf, ligadura لا e sinais finais.',
    cultureNote: 'O árabe é conhecido poeticamente como “a língua do Ḍād” (لُغَةُ الضَّاد), pela raridade desse som enfático em outros idiomas.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>4 Letras Enfáticas:</b> <span class="ar ar-inline">ص ض ط ظ</span> — recue a língua para trás; a vogal “a” ao lado fica mais fechada e grave.</div>
      <div class="concept-box"><b>Garganta &amp; posteriores:</b> <span class="ar ar-inline">ع</span> (faringe tensa), <span class="ar ar-inline">غ</span> (r francês), <span class="ar ar-inline">ف</span> (1 ponto = f), <span class="ar ar-inline">ق</span> (2 pontos = q), <span class="ar ar-inline">ك</span> (k).</div>
      <div class="concept-box"><b>Especiais obrigatórios:</b> <span class="ar ar-inline">ل + ا = لا</span> (lā) · <span class="ar ar-inline">ة</span> (feminino, fim) · <span class="ar ar-inline">ى</span> (ā longo final) · <span class="ar ar-inline">ء</span> (hamza / pausa glotal).</div>
      <div class="spoke-box"><span class="spoke-hd">Na conversação</span><span>No Egito e no Levante urbano, <span class="ar ar-inline">ق</span> vira pausa glotal (ʾ): <span class="ar ar-inline">قَهْوَة</span> → <b>ʾahwa</b>!</span></div>
    </div>`,
    lessons: [
      {
        id: 'u2-l1', emblem: 'ص', title: 'Enfáticas: ص e ض',
        intro: { ar: 'صَبَاحٌ', tr: 'ṣabāḥ', pt: 'Manhã', tip: 'ص é o “s” pesado e ض é o “d” pesado. Ambas têm laço ovalado + um pequeno dentinho logo depois.', spoken: 'O peso enfático de صَبَاح dá à vogal um som próximo de “ṣâbāḥ”.' },
        steps: [
          { type: 'mc', prompt: 'Qual é o par leve × enfático do som “s”?', ar: 'س / ص', opts: ['س e ص', 'ت e ث', 'س e ش', 'د e ر'], ans: 0, explain: 'س é leve; ص é enfático (língua recuada).' },
          { type: 'mc', prompt: 'Que letra tem laço ovalado + 1 ponto acima?', ar: 'ض', opts: ['ص (Ṣād)', 'ض (Ḍād)', 'ط (Ṭāʾ)', 'ف (Fāʾ)'], ans: 1, explain: 'ض (Ḍād) é igual a ص, mas leva 1 ponto em cima.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a palavra:', ar: 'صَبَاحٌ', opts: ['شَمْسٌ (sol)', 'صَبَاحٌ (manhã)', 'قَهْوَةٌ (café)', 'سُوقٌ (mercado)'], ans: 1, explain: 'صَبَاحٌ (ṣabāḥ) = manhã.' },
          { type: 'mc', prompt: 'O que acontece com a vogal “a” perto de ص e ض?', ar: 'صَ · ضَ', opts: ['Some completamente', 'Fica mais grave e fechada', 'Vira “i”', 'Não muda nada'], ans: 1, explain: 'As enfáticas escurecem a vogal ao redor.' }
        ]
      },
      {
        id: 'u2-l2', emblem: 'ط', title: 'Enfáticas: ط e ظ',
        intro: { ar: 'طَرِيقٌ', tr: 'ṭarīq', pt: 'Caminho / estrada', tip: 'ط é o “t” enfático e ظ é o “dh” enfático — ambas têm haste vertical saindo do laço.', spoken: 'طَيِّب (ṭayyib) significa “bom / ótimo / tudo bem!” em quase todo o mundo árabe.' },
        steps: [
          { type: 'mc', prompt: 'Qual letra é a versão enfática de ت (“t”)?', ar: 'ط', opts: ['ط (Ṭāʾ)', 'ظ (Ẓāʾ)', 'ث (Thāʾ)', 'ف (Fāʾ)'], ans: 0, explain: 'ط é o “t” pesado.' },
          { type: 'mc', prompt: 'O que diferencia ظ de ط?', ar: 'ط · ظ', opts: ['A haste vertical', '1 ponto em cima', '2 pontos embaixo', 'Não liga à esquerda'], ans: 1, explain: 'ظ tem 1 ponto em cima do laço.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'طَرِيقٌ', opts: ['Caminho', 'Pão', 'Casa', 'Amigo'], ans: 0, explain: 'طَرِيقٌ (ṭarīq) = caminho / rua.' },
          { type: 'audio_mc', prompt: 'Ouça esta palavra muito usada na fala:', ar: 'طَالِبٌ', opts: ['Professor', 'Estudante', 'Manhã', 'Livro'], ans: 1, explain: 'طَالِبٌ (ṭālib) = estudante.' }
        ]
      },
      {
        id: 'u2-l3', emblem: 'ع', title: 'Garganta: ع e غ',
        intro: { ar: 'عَرَبِيٌّ', tr: 'ʿarabī', pt: 'Árabe', tip: 'ع (ʿAyn) vem da garganta tensa; غ (Ghayn, com 1 ponto acima) parece o “r” francês de Paris.', spoken: 'Não pule o ع! Ele é uma consoante forte que diferencia palavras inteiras.' },
        steps: [
          { type: 'mc', prompt: 'Qual letra soa como o “r” francês (gargarejo suave)?', ar: 'غ', opts: ['ع (ʿAyn)', 'غ (Ghayn)', 'ح (Ḥāʾ)', 'ق (Qāf)'], ans: 1, explain: 'غ com 1 ponto em cima é o som /ʁ/ (gh).' },
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha:', ar: 'عَرَبِيٌّ', opts: ['Árabe', 'Café', 'Quarto', 'Bonito'], ans: 0, explain: 'عَرَبِيٌّ (ʿarabī) = árabe.' },
          { type: 'mc', prompt: 'O que é a letra ع na gramática árabe?', ar: 'ع', opts: ['Uma vogal longa', 'Uma consoante da garganta', 'Um acento opcional', 'Uma letra muda'], ans: 1, explain: 'ع é uma consoante plena, presente até em raízes como ع-ل-م.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'غُرْفَةٌ', opts: ['Casa', 'Quarto', 'Mercado', 'Escola'], ans: 1, explain: 'غُرْفَةٌ (ghurfa) = quarto / sala.' }
        ]
      },
      {
        id: 'u2-l4', emblem: 'ق', title: 'ف, ق e ك (qahwa × ʾahwa)',
        intro: { ar: 'قَهْوَةٌ', tr: 'qahwa / ʾahwa', pt: 'Café', tip: 'ف tem 1 ponto em cima; ق tem 2 pontos e bojo fundo; ك muda bastante entre isolada (ك) e inicial (كـ).', spoken: 'No Egito e no Levante urbano, ق vira pausa glotal (ʾ): قَهْوَة vira ʾahwa!' },
        steps: [
          { type: 'mc', prompt: 'Como diferenciar ف de ق?', ar: 'ف · ق', opts: ['ف tem 1 ponto; ق tem 2 pontos', 'ف é teimosa', 'ق não tem pontos', 'Ambas têm 3 pontos'], ans: 0, explain: 'ف (f) = 1 ponto em cima; ق (q) = 2 pontos em cima e curva mais funda.' },
          { type: 'mc', prompt: 'Como قَهْوَة soa na fala urbana do Cairo e Beirute?', ar: 'قَهْوَةٌ', opts: ['ʾahwa', 'fahwa', 'sahwa', 'lahwa'], ans: 0, explain: 'No MSA é qahwa; na fala urbana vira ʾahwa.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a palavra:', ar: 'قَهْوَةٌ', opts: ['Água', 'Café', 'Chá', 'Pão'], ans: 1, explain: 'قَهْوَةٌ = café.' },
          { type: 'mc', prompt: 'Qual é a forma inicial da letra ك (Kāf)?', ar: 'كـ', opts: ['كـ', 'ـقـ', 'فـ', 'لـ'], ans: 0, explain: 'No início e no meio, ك vira um gancho diagonal (كـ / ـكـ).' }
        ]
      },
      {
        id: 'u2-l5', emblem: 'ل', title: 'ل, م, ه e a ligadura لا',
        intro: { ar: 'لَا', tr: 'lā', pt: 'Não', tip: 'ل sempre liga à esquerda (diferente do ا!). Quando ل encontra ا, eles formam a ligadura obrigatória لا.', spoken: 'Sozinha, لا (lā) significa “não” — na fala costuma soar bem curtinho: “laʾ”.' },
        steps: [
          { type: 'mc', prompt: 'Qual é a diferença visual essencial entre ا (Alif) e ل (Lām)?', ar: 'ا · ل', opts: ['ل liga à esquerda; ا não liga', 'ا liga à esquerda; ل não liga', 'ل tem 1 ponto', 'Não há diferença'], ans: 0, explain: 'Alif é teimosa (corta); Lām sempre conecta à esquerda.' },
          { type: 'mc', prompt: 'O que significa a ligadura لا sozinha?', ar: 'لَا', opts: ['Sim', 'Não', 'Olá', 'Obrigado'], ans: 1, explain: 'لَا (lā) = não.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'مَاءٌ', opts: ['Água', 'Noite', 'Aqui', 'Café'], ans: 0, explain: 'مَاءٌ (māʾ) = água (na fala: mayya).' },
          { type: 'mc', prompt: 'Que letra inicia هُنَا (aqui)?', ar: 'هُنَا', opts: ['م (Mīm)', 'ه (Hāʾ)', 'و (Wāw)', 'ن (Nūn)'], ans: 1, explain: 'هـ (Hāʾ inicial) faz o som suave de “h” em house.' }
        ]
      },
      {
        id: 'u2-l6', emblem: 'ة', title: 'ة, ى e ء (Sinais Finais)',
        intro: { ar: 'مَدِينَةٌ', tr: 'madīna', pt: 'Cidade', tip: 'ـة (Tāʾ Marbūṭa) só fecha palavras femininas; ى soa como “ā” longo no fim; ء é uma pausa glotal.', spoken: 'Em pausa, مَدِينَة soa “madīna” (o som de “-t” só volta quando ligada a outra palavra).' },
        steps: [
          { type: 'mc', prompt: 'Onde a letra ة (Tāʾ Marbūṭa) pode aparecer?', ar: 'ـة', opts: ['Apenas no início', 'Apenas no meio', 'Apenas no final da palavra', 'Em qualquer posição'], ans: 2, explain: 'ة é exclusiva do fim da palavra e marca feminino.' },
          { type: 'mc', prompt: 'Qual a diferença entre ـه (Hāʾ final) e ـة (Tāʾ Marbūṭa)?', ar: 'ـه · ـة', opts: ['ـة tem 2 pontos em cima', 'ـه tem 1 ponto embaixo', 'São idênticas', 'ـة liga à esquerda'], ans: 0, explain: 'ـة sempre leva 2 pontos em cima.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'مَدِينَةٌ', opts: ['Escola', 'Cidade', 'Casa', 'Água'], ans: 1, explain: 'مَدِينَةٌ (madīna) = cidade.' },
          { type: 'mc', prompt: 'Qual é o som de ى (Alif Maqṣūra) no fim de عَلَى?', ar: 'عَلَى', opts: ['i curto', 'ā longo', 'u longo', 'mudo'], ans: 1, explain: 'ى sem pontos no fim soa como “ā” longo (ʿalā).' }
        ]
      },
      {
        id: 'u2-l7', emblem: '★', title: 'Revisão das 28 Letras',
        intro: { ar: 'عَرَبِيٌّ مُمْتَازٌ', tr: 'ʿarabī mumtāz', pt: 'Você completou o alfabeto!', tip: 'Use a aba Letras sempre que quiser ouvir qualquer uma das 28 letras ou treinar o traçado.', spoken: 'A partir daqui, tudo fica muito mais rápido!' },
        steps: [
          { type: 'mc', prompt: 'Quantas letras existem no alfabeto árabe?', ar: '٢٨', opts: ['26', '28', '30', '32'], ans: 1, explain: 'São 28 letras — e exatamente 6 delas são teimosas.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'فِنْجَانٌ', opts: ['Xícara', 'Pão', 'Estrada', 'Cidade'], ans: 0, explain: 'فِنْجَانٌ (finjān) = xícara (de café ou chá).' },
          { type: 'mc', prompt: 'Qual destas letras NÃO é enfática?', ar: '؟', opts: ['ص', 'ض', 'ط', 'س'], ans: 3, explain: 'س é leve; as 4 enfáticas são ص ض ط ظ.' },
          { type: 'input', prompt: 'Escreva a transliteração de قَهْوَةٌ (MSA ou fala):', ar: 'قَهْوَةٌ', accept: ['qahwa', 'ahwa', 'qahwatun', 'gahwa'], placeholder: 'Ex: qahwa', explain: 'No MSA: qahwa; na fala urbana: ʾahwa.' }
        ]
      }
    ]
  },
  {
    id: 3,
    cls: 'unit-3',
    tag: 'Unidade 3',
    title: 'Vogais & Leitura Real',
    ar: 'قِرَاءَة',
    sub: 'Harakat, vogais longas, sukūn, shadda, tanwīn, الـ e leitura sem acentos.',
    cultureNote: 'As vogais curtas (harakat) surgiram no século VII para garantir que todos lessem o árabe clássico exatamente igual.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Vogais curtas × longas:</b><br>• Fatḥa <span class="ar ar-inline">بَ</span> (a) → longa <span class="ar ar-inline">بَا</span> (ā)<br>• Kasra <span class="ar ar-inline">بِ</span> (i) → longa <span class="ar ar-inline">بِي</span> (ī)<br>• Ḍamma <span class="ar ar-inline">بُ</span> (u) → longa <span class="ar ar-inline">بُو</span> (ū)</div>
      <div class="concept-box"><b>Sinais extras:</b> <span class="ar ar-inline">بْ</span> Sukūn (sem vogal) · <span class="ar ar-inline">بّ</span> Shadda (dobra consoante) · <span class="ar ar-inline">بً بٍ بٌ</span> Tanwīn (-an, -in, -un).</div>
      <div class="concept-box"><b>Artigo <span class="ar ar-inline">الـ</span>:</b> nas 14 letras <b>solares</b> (<span class="ar ar-inline">ت ث د ذ ر ز س ش ص ض ط ظ ل ن</span>), o ل se assimila: <span class="ar ar-inline">الشَّمْس</span> = <i>ash-shams</i>.</div>
    </div>`,
    lessons: [
      {
        id: 'u3-l1', emblem: 'بَ', title: 'Vogais Curtas (ـَ ـِ ـُ)',
        intro: { ar: 'بَ · بِ · بُ', tr: 'ba · bi · bu', pt: 'Fatḥa, Kasra e Ḍamma', tip: 'Traço acima = “a” (Fatḥa). Traço abaixo = “i” (Kasra). Mini “و” acima = “u” (Ḍamma).', spoken: 'Na fala, i/u curtos podem soar perto de “e/o”, mas a lógica é sempre a / i / u.' },
        steps: [
          { type: 'mc', prompt: 'Qual sinal dá som de “i” curto (abaixo da letra)?', ar: 'بِ', opts: ['Fatḥa', 'Kasra', 'Ḍamma', 'Sukūn'], ans: 1, explain: 'Kasra fica abaixo da consoante e dá som de “i” curto.' },
          { type: 'input', prompt: 'Digite como se lê كَتَبَ:', ar: 'كَتَبَ', accept: ['kataba'], placeholder: 'Ex: kataba', explain: 'Três fatḥas: ka-ta-ba (ele escreveu).' },
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha:', ar: 'كَتَبَ', opts: ['kataba (escreveu)', 'kutub (livros)', 'bint (menina)', 'bayt (casa)'], ans: 0, explain: 'كَتَبَ (kataba) = ele escreveu.' },
          { type: 'mc', prompt: 'Qual sinal parece um pequeno “و” acima da consoante?', ar: 'بُ', opts: ['Fatḥa (a)', 'Kasra (i)', 'Ḍamma (u)', 'Shadda'], ans: 2, explain: 'Ḍamma = som de “u” curto.' }
        ]
      },
      {
        id: 'u3-l2', emblem: 'ا', title: 'Vogais Longas (ا و ي)',
        intro: { ar: 'كَبِيرٌ', tr: 'kabīr', pt: 'Grande', tip: 'ا estica “a” (ā), ي estica “i” (ī) e و estica “u” (ū) — sempre com o dobro do tempo.', spoken: 'A sílaba tônica da palavra quase sempre cai na vogal longa!' },
        steps: [
          { type: 'mc', prompt: 'Qual letra estica a Kasra (ـِ) para virar “ī” longo?', ar: 'بِي', opts: ['ا (Alif)', 'و (Wāw)', 'ي (Yāʾ)', 'ه (Hāʾ)'], ans: 2, explain: 'Kasra + ي sem vogal = ī longo.' },
          { type: 'input', prompt: 'Como se lê كَبِيرٌ (com ou sem acento)?', ar: 'كَبِيرٌ', accept: ['kabir', 'kabiir', 'kabirun'], placeholder: 'Ex: kabir', explain: 'ka-bīr (grande).' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'نُورٌ', opts: ['نُورٌ (luz)', 'بَيْتٌ (casa)', 'قَهْوَةٌ (café)', 'صَبَاحٌ (manhã)'], ans: 0, explain: 'نُورٌ (nūr) = luz (ḍamma + و = ū longo).' },
          { type: 'mc', prompt: 'As vogais longas somem no árabe sem harakat?', ar: 'كتاب', opts: ['Sim, sempre somem', 'Não, sempre ficam escritas'], ans: 1, explain: 'As vogais longas ا و ي são letras reais e nunca somem!' }
        ]
      },
      {
        id: 'u3-l3', emblem: 'ـْ', title: 'Sukūn (Pausa na Sílaba)',
        intro: { ar: 'مَدْرَسَةٌ', tr: 'mad-ra-sa', pt: 'Escola', tip: 'A bolinha vazia (ـْ) diz: “pare aqui, sem vogal!”. Ela fecha a sílaba.', spoken: 'Treine ler devagar: mad · ra · sa.' },
        steps: [
          { type: 'mc', prompt: 'O que significa o círculo vazio (ـْ) sobre uma consoante?', ar: 'دْ', opts: ['Vogal longa', 'Consoante dobrada', 'Zero vogal (fecha a sílaba)', 'Plural'], ans: 2, explain: 'Sukūn indica ausência de vogal.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَدْرَسَةٌ', opts: ['Restaurante', 'Escola', 'Cidade', 'Escritório'], ans: 1, explain: 'مَدْرَسَةٌ (madrasa) = escola.' },
          { type: 'mc', prompt: 'Qual é a primeira sílaba de مَكْتَبٌ?', ar: 'مَكْتَبٌ', opts: ['ma', 'mak', 'ka', 'tab'], ans: 1, explain: 'O sukūn em كْ fecha a sílaba: mak-tab.' },
          { type: 'input', prompt: 'Translitere مَكْتَبٌ (sem -un):', ar: 'مَكْتَبٌ', accept: ['maktab', 'maktabun'], placeholder: 'Ex: maktab', explain: 'مَكْتَبٌ (maktab) = escritório / mesa.' }
        ]
      },
      {
        id: 'u3-l4', emblem: 'ـّ', title: 'Shadda (Consoante Dobrada)',
        intro: { ar: 'مُعَلِّمٌ', tr: 'muʿallim', pt: 'Professor', tip: 'A Shadda (ـّ) dobra o tempo da consoante: دَرَسَ (estudou) × دَرَّسَ (ensinou).', spoken: 'Repare que a Kasra com Shadda geralmente fica logo abaixo da Shadda, ACIMA da letra!' },
        steps: [
          { type: 'mc', prompt: 'O que a Shadda (ـّ) faz em دَرَّسَ?', ar: 'دَرَّسَ', opts: ['Tira a vogal', 'Dobra a consoante “rr”', 'Alonga “a”', 'Indica feminino'], ans: 1, explain: 'دَرَّسَ (darrasa) = ele ensinou, com o “r” dobrado.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'مُعَلِّمٌ', opts: ['Estudante', 'Professor', 'Amigo', 'Pai'], ans: 1, explain: 'مُعَلِّمٌ (muʿallim) = professor.' },
          { type: 'mc', prompt: 'Em ـلِّ, onde está a vogal “i” (kasra)?', ar: 'مُعَلِّمٌ', opts: ['Abaixo da Shadda', 'No fim da palavra', 'Não existe', 'Em cima de م'], ans: 0, explain: 'Na tipografia árabe, kasra frequentemente fica logo embaixo da shadda.' },
          { type: 'audio_mc', prompt: 'Ouça esta palavra com shadda:', ar: 'حُبٌّ', opts: ['Pão', 'Amor', 'Água', 'Luz'], ans: 1, explain: 'حُبٌّ (ḥubb) = amor.' }
        ]
      },
      {
        id: 'u3-l5', emblem: 'ـً', title: 'Tanwīn (-an, -in, -un)',
        intro: { ar: 'شُكْرًا', tr: 'shukran', pt: 'Obrigado(a)', tip: 'Dobrar a vogal curta no fim adiciona som de “-n” no MSA: ـً (-an), ـٍ (-in), ـٌ (-un).', spoken: 'Na conversa diária, -un e -in somem; sobrevive sobretudo o -an em شُكْرًا (shukran) e مَرْحَبًا (marḥaba).' },
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'شُكْرًا', opts: ['De nada', 'Obrigado(a)', 'Por favor', 'Tchau'], ans: 1, explain: 'شُكْرًا (shukran) = obrigado(a).' },
          { type: 'mc', prompt: 'O que significa o sinal ـً no fim de شُكْرًا?', ar: 'شُكْرًا', opts: ['Som de “-an”', 'Som de “-ī”', 'Letra dupla', 'Pausa'], ans: 0, explain: 'Tanwīn fatḥ = -an.' },
          { type: 'audio_mc', prompt: 'Ouça a resposta para شُكْرًا:', ar: 'عَفْوًا', opts: ['Olá', 'De nada', 'Bom dia', 'Sim'], ans: 1, explain: 'عَفْوًا (ʿafwan) = de nada.' },
          { type: 'input', prompt: 'Digite a leitura de شُكْرًا:', ar: 'شُكْرًا', accept: ['shukran', 'xukran'], placeholder: 'Ex: shukran', explain: 'shukran!' }
        ]
      },
      {
        id: 'u3-l6', emblem: 'ال', title: 'الـ Solares × Lunares',
        intro: { ar: 'الشَّمْسُ · الْقَمَرُ', tr: 'ash-shams · al-qamar', pt: 'O sol · A lua', tip: 'Antes das 14 letras solares, o ل de الـ some e a consoante seguinte dobra com shadda.', spoken: 'Dica: letras solares tocam a ponta da língua nos dentes!' },
        steps: [
          { type: 'mc', prompt: 'Como se lê corretamente الشَّمْسُ (o sol)?', ar: 'الشَّمْسُ', opts: ['al-shams', 'ash-shams', 'a-lams', 'il-kams'], ans: 1, explain: 'ش é solar — o ل se assimila e vira “ash-shams”.' },
          { type: 'mc', prompt: 'E como se lê الْقَمَرُ (a lua)?', ar: 'الْقَمَرُ', opts: ['aq-qamar', 'al-qamar', 'an-qamar', 'ar-qamar'], ans: 1, explain: 'ق é lunar — o ل permanece claro: “al-qamar”.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'السَّلَامُ', opts: ['A paz', 'O livro', 'A escola', 'O café'], ans: 0, explain: 'س é solar → “as-salām” (a paz).' },
          { type: 'audio_mc', prompt: 'Ouça o artigo lunar em ação:', ar: 'الْحِسَابُ', opts: ['A casa', 'A conta', 'O sol', 'O amigo'], ans: 1, explain: 'ح é lunar → “al-ḥisāb” (a conta).' }
        ]
      },
      {
        id: 'u3-l7', emblem: '★', title: 'Leitura sem Harakat',
        intro: { ar: 'كتاب · مدرسة · قهوة', tr: 'kitāb · madrasa · qahwa', pt: 'Árabe como ele aparece na vida real!', tip: 'Seu cérebro usa as vogais longas (ا و ي), prefixos (مـ، الـ) e o contexto para preencher as vogais curtas.', spoken: 'Experimente “Raízes & Leitura sem Harakat” na aba Praticar para automatizar.' },
        steps: [
          { type: 'mc', prompt: 'Sem vogais, que palavra é كتاب?', ar: 'كتاب', opts: ['maktab (escritório)', 'kitāb (livro)', 'kātib (escritor)', 'kutub (livros)'], ans: 1, explain: 'O Alif entre ت e ب revela o molde CiCāC → kitāb!' },
          { type: 'mc', prompt: 'Qual palavra sem harakat significa “escola”?', ar: '؟', opts: ['مدرسة', 'مطعم', 'مدينة', 'مطار'], ans: 0, explain: 'م-د-ر-س-ة = madrasa (escola).' },
          { type: 'audio_mc', prompt: 'Ouça e aponte a escrita real (sem harakat):', ar: 'مَطْعَمٌ', opts: ['مدرسة', 'مطعم', 'مكتب', 'مطار'], ans: 1, explain: 'مَطْعَم (maṭʿam) = restaurante.' },
          { type: 'mc', prompt: 'O que significa مدينة sem harakat?', ar: 'مدينة', opts: ['Escola', 'Cidade', 'Água', 'Café'], ans: 1, explain: 'مدينة = madīna (cidade).' }
        ]
      }
    ]
  }
];
