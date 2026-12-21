// Unidades 1 a 3 — 21 Lições Interativas (Alfabeto I, Alfabeto II, Vogais & Leitura)
window.UNITS = [
  {
    id: 1,
    cls: 'unit-1',
    tag: 'Unidade 1',
    title: 'Primeiros Sons & Letras',
    ar: 'حُرُوف',
    sub: 'Passo a passo do zero: 1 a 2 letras por vez, leitura da direita para a esquerda e primeiras palavras.',
    cultureNote: 'Na tradição árabe, a caligrafia (خَطّ) é considerada a mais nobre das artes visuais — cada curva tem ritmo e proporção.',
    guideHtml: `<div class="col" style="gap:12px">
      <p><b>Nunca viu árabe antes?</b> Esta unidade foi feita para você: cada lição ensina apenas <b>1 ou 2 letras por vez</b> e já junta tudo em palavras reais, sem decoreba.</p>
      <div class="concept-box"><b>A única regra de ouro:</b> o árabe se lê e escreve <b>da direita para a esquerda (←)</b>. Não há vidas: se errar, veja a explicação, ouça de novo e tente outra vez no fim da lição.</div>
      <div class="concept-box"><b>Ritmo desta unidade:</b><br>• Lições 1–2: <span class="ar ar-inline">د ا ر و</span> → <span class="ar ar-inline">دَار</span> (lar)<br>• Lições 3–4: barcos <span class="ar ar-inline">ب ت ن ي</span> → <span class="ar ar-inline">بَاب</span>, <span class="ar ar-inline">بَيْت</span>, <span class="ar ar-inline">بِنْت</span><br>• Lição 5: completa as 6 teimosas (<span class="ar ar-inline">ذ ز</span>) → <span class="ar ar-inline">دَرْس</span><br>• Lição 6: dentes (<span class="ar ar-inline">س ش</span>) → <span class="ar ar-inline">سَلَام</span>, <span class="ar ar-inline">شَمْس</span><br>• Lição 7: ganchos (<span class="ar ar-inline">ح خ ج</span>) → <span class="ar ar-inline">خُبْز</span>, <span class="ar ar-inline">جَمِيل</span></div>
      <div class="spoke-box"><span class="spoke-hd">Na conversação</span><span>No Egito, <span class="ar ar-inline">ج</span> soa “g” duro (<i>gamīl</i>). No Levante e Egito, <span class="ar ar-inline">ذ</span> suaviza para “d” ou “z”.</span></div>
    </div>`,
    lessons: [
      {
        id: 'u1-l1', emblem: 'د', title: 'Seus 2 Primeiros Sons: د e ا',
        steps: [
          {
            type: 'teach', tag: '1ª letra', title: 'Começando do zero',
            ar: 'د', tr: 'd (Dāl)', pt: 'Som de “d” como em dado',
            mnemonic: 'O árabe se lê ← da direita para a esquerda. A letra د parece um pequeno bumerangue aberto para a esquerda. Guarde assim: curva de “dado”.',
            spoken: 'Ela é “teimosa”: pode grudar pela direita, mas nunca dá a mão para a esquerda.',
            cta: 'Praticar د'
          },
          {
            type: 'mc', prompt: 'Qual destes símbolos tem som de “d” (Dāl)?', ar: '؟',
            opts: ['ا', 'د'], ans: 1,
            hint: 'Procure o pequeno bumerangue virado para a esquerda.',
            explain: 'د (Dāl) é o bumerangue com som de “d” de dado.'
          },
          {
            type: 'teach', tag: '2ª letra', title: 'Agora uma vogal longa',
            ar: 'ا', tr: 'ā (Alif)', pt: 'Som de “a” longo, como em “casa”',
            mnemonic: 'ا (Alif) é a letra mais simples do árabe: um traço reto em pé, igual ao número 1. Ela também não liga para a esquerda.',
            cta: 'Praticar ا'
          },
          {
            type: 'mc', prompt: 'Qual som corresponde ao traço reto ا (Alif)?', ar: 'ا',
            opts: ['Som de “d”', 'Som de “a” longo'], ans: 1,
            hint: 'Pense numa letra aberta e comprida.',
            explain: 'ا (Alif) alonga o som de “a” (ā).'
          },
          {
            type: 'teach', tag: 'Juntando os dois', title: 'Sua primeira sílaba RTL',
            ar: 'دَا', tr: 'dā', pt: 'Som: “dá” (lido da direita para a esquerda)',
            breakdown: [
              { ar: 'د', tr: 'd', note: '1ª (direita)' },
              { ar: 'ا', tr: 'ā', note: '2ª (esquerda)' }
            ],
            mnemonic: 'Leia sempre começando pela direita: primeiro د (“d”), depois ا (“ā”). O traço curto em cima de د (ـَ) ajuda o iniciante a lembrar do som “a”.',
            cta: 'Ouvir e reconhecer'
          },
          {
            type: 'audio_mc', prompt: 'Ouça o áudio e escolha a sílaba que você aprendeu:', ar: 'دَا',
            opts: ['دَا (dā)', 'د (d)', 'ا (ā)'], ans: 0,
            hint: 'Ouça se o som tem o “d” seguido de um “a” longo.',
            explain: 'دَا = د (“d”) + ا (“ā”), lido da direita para a esquerda: dā.'
          }
        ]
      },
      {
        id: 'u1-l2', emblem: 'ر', title: 'Sua 1ª Palavra: ر e و',
        steps: [
          {
            type: 'teach', tag: 'Nova letra', title: 'Mais um som fácil',
            ar: 'ر', tr: 'r (Rāʾ)', pt: 'Som de “r” vibrante, como em “caro”',
            mnemonic: 'ر parece um escorregador que desce abaixo da linha. Diferente de د (que fica sentado na linha), ر mergulha.',
            spoken: 'Assim como د e ا, a letra ر também não liga à esquerda.',
            cta: 'Reconhecer ر'
          },
          {
            type: 'mc', prompt: 'Qual das três letras é o “r” vibrante (escorregador)?', ar: '؟',
            opts: ['ا', 'د', 'ر'], ans: 2,
            hint: 'Procure a curva fina que desce abaixo da linha.',
            explain: 'ر (Rāʾ) é o escorregador com som de “r” de caro.'
          },
          {
            type: 'teach', tag: 'Sua 1ª palavra real', title: 'Juntando 3 letras que você já sabe',
            ar: 'دَار', tr: 'dār', pt: 'Lar / casa',
            breakdown: [
              { ar: 'دَ', tr: 'da', note: '1ª (direita)' },
              { ar: 'ا', tr: 'ā', note: '2ª (meio)' },
              { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }
            ],
            mnemonic: 'Repare que nenhuma letra se encostou! Isso acontece porque د, ا e ر são letras que não ligam à esquerda.',
            cta: 'Montar دَار'
          },
          {
            type: 'tile', prompt: 'Monte a palavra دَار (lar) da direita para a esquerda:', ar: 'دَار',
            tiles: ['دَ', 'ا', 'ر', 'بَ'], answer: ['دَ', 'ا', 'ر'],
            hint: 'Comece pelo som “d” (دَ), depois o traço “a” longo (ا) e termine com “r” (ر).',
            explain: 'دَ + ا + ر = دَار (dār = lar / casa).'
          },
          {
            type: 'teach', tag: 'Nova letra', title: 'Fechando a vogal longa “u”',
            ar: 'و', tr: 'w / ū (Wāw)', pt: 'Som de “u” longo ou “w”',
            mnemonic: 'و parece um laço pequeno com cauda. Quando vem depois de uma consoante com som de “u”, ela estica para “ū”, como em دُور (dūr = casas).',
            cta: 'Ouvir دُور'
          },
          {
            type: 'audio_mc', prompt: 'Ouça com atenção: qual palavra significa “lar / casa”?', ar: 'دَار',
            opts: ['دَار (dār)', 'دُور (dūr)', 'دَا (dā)'], ans: 0,
            hint: 'Repare se a vogal do meio é “a” longo (dār) ou “u” longo (dūr).',
            explain: 'دَار (dār) = lar / casa (no plural vira دُور = dūr).'
          }
        ]
      },
      {
        id: 'u1-l3', emblem: 'ب', title: 'Barcos I: ب e ت',
        steps: [
          {
            type: 'teach', tag: 'Família dos barcos', title: '1 ponto embaixo',
            ar: 'ب', tr: 'b (Bāʾ)', pt: 'Som de “b” como em bola',
            mnemonic: 'Imagine um barquinho. ب tem 1 ponto emBAIXO — “baixo” começa com B!',
            spoken: 'Ao contrário das anteriores, ب dá a mão dos dois lados e conecta as palavras.',
            cta: 'Praticar ب'
          },
          {
            type: 'mc', prompt: 'Como reconhecer a letra Bāʾ (som de “b”)?', ar: 'ب',
            opts: ['1 ponto embaixo', '2 pontos em cima', 'Sem nenhum ponto'], ans: 0,
            hint: 'Lembre da associação: 1 ponto emBAIXO = B.',
            explain: 'ب (Bāʾ) sempre tem exatamente 1 ponto embaixo.'
          },
          {
            type: 'teach', tag: 'Palavra real', title: 'Usando ب + ا que você já sabe',
            ar: 'بَاب', tr: 'bāb', pt: 'Porta',
            breakdown: [
              { ar: 'بَ', tr: 'ba', note: '1ª (liga à esq.)' },
              { ar: 'ا', tr: 'ā', note: '2ª (não liga à esq.)' },
              { ar: 'ب', tr: 'b', note: '3ª (fica sozinha)' }
            ],
            mnemonic: 'Veja como بَ estica a mão e gruda no ا! Depois o ا corta a ligação e o último ب aparece sozinho.',
            cta: 'Aprender ت'
          },
          {
            type: 'teach', tag: 'Mesmo barco, novos pontos', title: '2 pontos em cima',
            ar: 'ت', tr: 't (Tāʾ)', pt: 'Som de “t” como em tatu',
            mnemonic: 'É o MESMO barco de ب, só que os pontos subiram para cima: 2 pontos no TETO = T!',
            cta: 'Comparar ب e ت'
          },
          {
            type: 'mc', prompt: 'Qual destas duas letras é Tāʾ (som de “t”)?', ar: '؟',
            opts: ['ب', 'ت'], ans: 1,
            hint: '2 pontos no Teto = T.',
            explain: 'ت tem 2 pontos em cima (Tāʾ = “t”); ب tem 1 ponto embaixo (Bāʾ = “b”).'
          },
          {
            type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'بَاب',
            opts: ['Porta', 'Casa', 'Livro'], ans: 0,
            hint: 'Começa e termina com o som de “b” (bāb).',
            explain: 'بَاب (bāb) = porta.'
          }
        ]
      },
      {
        id: 'u1-l4', emblem: 'ن', title: 'Barcos II: ن e ي',
        steps: [
          {
            type: 'teach', tag: 'Mais um barco', title: '1 ponto na nuvem',
            ar: 'ن', tr: 'n (Nūn)', pt: 'Som de “n” como em nuvem',
            mnemonic: 'Uma tigela mais funda com 1 ponto lá em cima: 1 ponto na NUVEM = N!',
            cta: 'Reconhecer ن'
          },
          {
            type: 'mc', prompt: 'Qual barco tem 1 ponto em cima (som de “n”)?', ar: '؟',
            opts: ['ب', 'ت', 'ن'], ans: 2,
            hint: '1 ponto na Nuvem = N.',
            explain: 'ن (Nūn) tem 1 ponto em cima; ب tem 1 embaixo; ت tem 2 em cima.'
          },
          {
            type: 'teach', tag: 'Vogal longa “i”', title: '2 pontos embaixo',
            ar: 'ي', tr: 'y / ī (Yāʾ)', pt: 'Som de “i” longo ou “y”',
            mnemonic: 'No início e meio da palavra, يـ vira o mesmo barco com 2 pontos embaixo. Compare: تـ (2 cima) × يـ (2 baixo).',
            cta: 'Ver em palavra'
          },
          {
            type: 'teach', tag: 'Palavra real', title: 'Sua palavra: casa',
            ar: 'بَيْتٌ', tr: 'bayt', pt: 'Casa',
            breakdown: [
              { ar: 'بَ', tr: 'ba', note: '1 ponto baixo' },
              { ar: 'يْ', tr: 'y', note: '2 pontos baixos' },
              { ar: 'تٌ', tr: 't', note: '2 pontos altos' }
            ],
            mnemonic: 'Leia os pontos como um código: 1 baixo (b) + 2 baixos (y) + 2 altos (t) = bayt (casa)!',
            spoken: 'Na conversa diária, بَيْت costuma soar quase como “bēt”.',
            cta: 'Praticar بَيْتٌ'
          },
          {
            type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'بَيْتٌ',
            opts: ['Casa', 'Porta', 'Lar (dār)'], ans: 0,
            hint: 'Termina com som claro de “t” (bayt).',
            explain: 'بَيْتٌ (bayt) = casa.'
          },
          {
            type: 'teach', tag: 'Mais uma palavra', title: 'Só letras que você já conhece!',
            ar: 'بِنْتٌ', tr: 'bint', pt: 'Menina / filha',
            breakdown: [
              { ar: 'بِ', tr: 'bi', note: '1 ponto baixo' },
              { ar: 'نْ', tr: 'n', note: '1 ponto alto' },
              { ar: 'تٌ', tr: 't', note: '2 pontos altos' }
            ],
            mnemonic: 'Repare no traço debaixo de بِ (dá som de “i”). Juntando: bi + n + t = bint (menina / filha)!',
            cta: 'Montar بَيْتٌ'
          },
          {
            type: 'tile', prompt: 'Monte بَيْتٌ (casa) da direita para a esquerda:', ar: 'بَيْتٌ',
            tiles: ['بَ', 'يْ', 'تٌ', 'نْ'], answer: ['بَ', 'يْ', 'تٌ'],
            hint: '1 ponto baixo (بَ) → 2 pontos baixos (يْ) → 2 pontos altos (تٌ).',
            explain: 'بَ + يْ + تٌ = بَيْتٌ (bayt = casa).'
          }
        ]
      },
      {
        id: 'u1-l5', emblem: 'ز', title: 'As 6 Teimosas: ذ e ز',
        steps: [
          {
            type: 'teach', tag: 'Família completa', title: 'Você já sabia 4 das 6!',
            ar: 'ذ · ز', tr: 'dh · z', pt: 'As duas irmãs com ponto',
            mnemonic: 'Você já conhece ا د ر و — todas “teimosas” (não ligam à esquerda). Agora basta somar 1 ponto em cima: د vira ذ (“th” suave) e ر vira ز (“z” de zebra).',
            spoken: 'Na fala de rua, ذ costuma soar como “d” ou “z”. Já ز sempre soa “z”.',
            cta: 'Praticar ز'
          },
          {
            type: 'mc', prompt: 'Qual letra é o “escorregador” com 1 ponto em cima (som de “z”)?', ar: '؟',
            opts: ['ذ', 'ز', 'ر'], ans: 1,
            hint: 'A letra ر desce abaixo da linha; colocando 1 ponto em cima vira “z”.',
            explain: 'ز (Zāy) é ر + 1 ponto em cima e tem som de “z”.'
          },
          {
            type: 'teach', tag: 'Entendendo os cortes', title: 'Por que as palavras se separam?',
            ar: 'دَرْسٌ', tr: 'dars', pt: 'Lição / aula',
            breakdown: [
              { ar: 'دَ', tr: 'da', note: 'teimosa (corta)' },
              { ar: 'رْ', tr: 'r', note: 'teimosa (corta)' },
              { ar: 'سٌ', tr: 's', note: 'fica isolada' }
            ],
            mnemonic: 'As 6 teimosas são: ا د ذ ر ز و. Sempre que você ver um “corte” no meio de uma palavra árabe, a letra anterior é uma dessas 6!',
            cta: 'Responder pergunta'
          },
          {
            type: 'mc', prompt: 'Por que nenhuma letra se encosta na palavra دَرْسٌ (lição)?', ar: 'دَرْسٌ',
            opts: ['Porque د e ر não ligam à esquerda', 'Porque é uma palavra estrangeira', 'Porque falta uma vogal'], ans: 0,
            hint: 'Lembre que د e ر fazem parte das 6 letras teimosas.',
            explain: 'د e ر nunca ligam para a esquerda, então cada letra seguinte começa solta.'
          },
          {
            type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'دَرْسٌ',
            opts: ['Lição / aula', 'Casa', 'Porta'], ans: 0,
            hint: 'Começa com “d” e tem um “r” no meio: dars.',
            explain: 'دَرْسٌ (dars) = lição ou aula.'
          }
        ]
      },
      {
        id: 'u1-l6', emblem: 'ش', title: 'Dentes: س e ش',
        steps: [
          {
            type: 'teach', tag: '3 dentinhos', title: 'Sem nenhum ponto',
            ar: 'س', tr: 's (Sīn)', pt: 'Som de “s” como em sol',
            mnemonic: 'س parece um pequeno serrote com 3 dentinhos e nenhum ponto: serrote começa com S!',
            cta: 'Praticar س'
          },
          {
            type: 'mc', prompt: 'Qual é o som de س (3 dentinhos sem ponto)?', ar: 'س',
            opts: ['Som de “s”', 'Som de “b”', 'Som de “d”'], ans: 0,
            hint: 'Serrote sem ponto = S.',
            explain: 'س (Sīn) tem sempre som de “s” limpo.'
          },
          {
            type: 'teach', tag: 'Mesmos dentinhos', title: 'Com 3 pontos em cima',
            ar: 'ش', tr: 'sh (Shīn)', pt: 'Som de “ch / sh” como em chave',
            mnemonic: 'Os MESMOS 3 dentinhos de س, agora com 3 gotinhas em cima — pense em chuveiro (SH)!',
            cta: 'Ouvir س e ش'
          },
          {
            type: 'audio_mc', prompt: 'Ouça a palavra e identifique se começa com “s” ou “sh”:', ar: 'شَمْسٌ',
            opts: ['شَمْسٌ (shams — sol)', 'سَلَامٌ (salām — paz)', 'دَرْسٌ (dars — lição)'], ans: 0,
            hint: 'Preste atenção no som inicial de “ch/sh” chiado.',
            explain: 'شَمْسٌ (shams) = sol — começa com ش (sh).'
          },
          {
            type: 'audio_mc', prompt: 'Agora ouça esta palavra muito comum:', ar: 'سَلَامٌ',
            opts: ['Sol', 'Paz', 'Porta'], ans: 1,
            hint: 'Começa com som suave de “s” (salām).',
            explain: 'سَلَامٌ (salām) = paz.'
          },
          {
            type: 'tile', prompt: 'Monte a palavra سَلَامٌ (paz) da direita para a esquerda:', ar: 'سَلَامٌ',
            tiles: ['سَ', 'لَا', 'مٌ', 'شَ'], answer: ['سَ', 'لَا', 'مٌ'],
            hint: 'Comece com سَ (“sa”), depois لَا (“lā”) e termine com مٌ (“m”).',
            explain: 'سَ + لَا + مٌ = سَلَامٌ (salām = paz).'
          }
        ]
      },
      {
        id: 'u1-l7', emblem: 'ح', title: 'Ganchos: ح, خ e ج',
        steps: [
          {
            type: 'teach', tag: 'Sem ponto', title: 'O sopro quente',
            ar: 'ح', tr: 'ḥ (Ḥāʾ)', pt: 'Sopro forte da garganta, como embaçar um vidro',
            mnemonic: 'O gancho ح não tem nenhum ponto — está livre e limpo, só o ar quente saindo da faringe.',
            cta: 'Conhecer خ'
          },
          {
            type: 'teach', tag: '1 ponto em cima', title: 'Mesmo gancho, outro som',
            ar: 'خ', tr: 'kh (Khāʾ)', pt: 'Como o “r” forte carioca de “carro”',
            mnemonic: 'É o mesmo gancho de ح, mas ganhou 1 ponto em cima. Pense no “rr” arranhado de “carro” ou no “j” do espanhol.',
            cta: 'Comparar ح e خ'
          },
          {
            type: 'mc', prompt: 'Qual gancho NÃO leva ponto (sopro quente)?', ar: '؟',
            opts: ['ح', 'خ'], ans: 0,
            hint: 'Sem ponto = ar limpo (ḥ). Ponto em cima = som arranhado (kh).',
            explain: 'ح (Ḥāʾ) não leva ponto; خ (Khāʾ) tem 1 ponto em cima.'
          },
          {
            type: 'audio_mc', prompt: 'Ouça a palavra com خ e escolha o significado:', ar: 'خُبْزٌ',
            opts: ['Pão', 'Sol', 'Casa'], ans: 0,
            hint: 'Começa com o som arranhado “kh” (khubz).',
            explain: 'خُبْزٌ (khubz) = pão.'
          },
          {
            type: 'teach', tag: '1 ponto na barriga', title: 'O terceiro irmão',
            ar: 'ج', tr: 'j (Jīm)', pt: 'Som de “j” (no Egito vira “g” duro)',
            mnemonic: 'Com o ponto guardado dentro da barriga, o gancho vira ج — como em جَمِيلٌ (jamīl = bonito).',
            spoken: 'No Egito, جَمِيلٌ soa “gamīl” (com “g” de gato).',
            cta: 'Revisão final'
          },
          {
            type: 'audio_mc', prompt: 'Ouça e escolha a tradução de جَمِيلٌ:', ar: 'جَمِيلٌ',
            opts: ['Pão', 'Bonito', 'Lição'], ans: 1,
            hint: 'É um elogio muito usado no dia a dia.',
            explain: 'جَمِيلٌ (jamīl / gamīl) = bonito.'
          },
          {
            type: 'mc', prompt: 'Revisão gentil: qual par difere só pelo ponto (embaixo × em cima)?', ar: 'ب · ن',
            opts: ['ب e ن', 'س e ش', 'ج e خ'], ans: 0,
            hint: '1 ponto emBaixo (B) × 1 ponto na Nuvem (N).',
            explain: 'مُمْتَاز! Você fechou a Unidade 1 lendo palavras reais do zero.'
          }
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
        id: 'u2-l7', emblem: '★', emblemIcon: 'star', title: 'Revisão das 28 Letras',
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
        id: 'u3-l7', emblem: '★', emblemIcon: 'star', title: 'Leitura sem Harakat',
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
