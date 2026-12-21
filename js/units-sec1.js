// Seção 1 — Introdução: Do Zero à Leitura (Unidades 1–6 · 36 lições)
// Seguindo a skill arabic-teacher e a base CEFR A1 do Duolingo: microdosagem (1–2 letras/conceitos por vez),
// ciclo teach → prática imediata → combinação RTL, dicas sem penalidade e zero emojis.

window.SECTIONS = [
  {
    id: 1,
    tag: 'Seção 1',
    title: 'Introdução: Do Zero à Leitura',
    sub: '28 letras em doses pequenas, nomes próprios, vogais (harakat), artigo الـ e primeiras frases nominais.'
  },
  {
    id: 2,
    tag: 'Seção 2',
    title: 'Fundamentos A1: Frases & Cotidiano',
    sub: 'Gênero (ة), países, família, posses, cumprimentos, perguntas, preposições, números e pedidos no café.'
  },
  {
    id: 3,
    tag: 'Seção 3',
    title: 'Construindo Conversa Real A1',
    sub: 'Verbos no presente e passado, raízes de 3 letras, plurais, leitura sem harakat, viagens e diálogos reais.'
  }
];

window.UNITS = [
  // ==================== UNIDADE 1 ====================
  {
    id: 1, section: 1, cls: 'unit-1', tag: 'Unidade 1',
    title: 'Primeiros Sons & Direção RTL',
    ar: 'بِدَايَة',
    sub: 'Suas 6 primeiras letras (د ا ر و ب ت), leitura da direita para a esquerda e palavras reais.',
    cultureNote: 'Na tradição árabe, a caligrafia (خَطّ) é considerada a mais nobre das artes visuais — cada curva tem ritmo e proporção.',
    guideHtml: `<div class="col" style="gap:12px">
      <p><b>Nunca viu árabe antes?</b> Cada lição desta unidade apresenta apenas <b>1 ou 2 letras por vez</b> e já combina tudo em palavras reais, sem decoreba.</p>
      <div class="concept-box"><b>Regra de ouro:</b> o árabe se lê e escreve <b>da direita para a esquerda (←)</b>. Não há vidas: errou, veja a explicação, ouça de novo e revise no fim.</div>
      <div class="concept-box"><b>Letras da Unidade 1:</b> <span class="ar ar-inline">د</span> (d) · <span class="ar ar-inline">ا</span> (ā) · <span class="ar ar-inline">ر</span> (r) · <span class="ar ar-inline">و</span> (w/ū) · <span class="ar ar-inline">ب</span> (b) · <span class="ar ar-inline">ت</span> (t).</div>
    </div>`,
    lessons: [
      {
        id: 'u1-l1', emblem: 'د', title: 'Direção RTL e o som د',
        steps: [
          { type: 'teach', tag: '1ª letra', title: 'Começando do zero', ar: 'د', tr: 'd (Dāl)', pt: 'Som de “d” como em dado', mnemonic: 'O árabe se lê ← da direita para a esquerda. د parece um pequeno bumerangue aberto para a esquerda: curva de “dado”.', spoken: 'Ela é “teimosa”: pode ligar pela direita, mas nunca dá a mão para a esquerda.', cta: 'Praticar د' },
          { type: 'mc', prompt: 'Em qual direção lemos uma palavra em árabe?', ar: 'د', opts: ['Da direita para a esquerda', 'Da esquerda para a direita'], ans: 0, hint: 'Lembre da seta ← no cartão anterior.', explain: 'Todo texto árabe vai da direita para a esquerda (RTL).' },
          { type: 'audio_mc', prompt: 'Ouça o som da letra e confirme qual é:', ar: 'دَا', opts: ['د (som d)', 'ا (som ā)'], ans: 0, hint: 'Ouça a consoante “d” no início do som.', explain: 'د (Dāl) tem som de “d” seco, como em dado.' },
          { type: 'mc', prompt: 'A letra د se conecta com a letra seguinte à esquerda?', ar: 'د', opts: ['Não, é teimosa', 'Sim, sempre'], ans: 0, hint: 'Ela prefere ficar separada do lado esquerdo.', explain: 'د nunca liga à esquerda — deixa um pequeno espaço.' }
        ]
      },
      {
        id: 'u1-l2', emblem: 'ا', title: 'O traço longo ا e دَا',
        steps: [
          { type: 'teach', tag: '2ª letra', title: 'Sua primeira vogal longa', ar: 'ا', tr: 'ā (Alif)', pt: 'Som de “a” longo', mnemonic: 'ا (Alif) é um traço reto em pé, igual ao número 1. Assim como د, ela não liga à esquerda.', cta: 'Praticar ا' },
          { type: 'mc', prompt: 'Qual destes símbolos é ا (Alif)?', ar: '؟', opts: ['د', 'ا'], ans: 1, hint: 'Procure o traço reto em pé.', explain: 'ا (Alif) é o traço vertical que alonga o som “a”.' },
          { type: 'teach', tag: 'Combinando (RTL)', title: 'Sua primeira sílaba', ar: 'دَا', tr: 'dā', pt: 'Som: “dá”', breakdown: [{ ar: 'د', tr: 'd', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: '2ª (esquerda)' }], mnemonic: 'Comece sempre pela direita: د (“d”) + ا (“ā”) = دَا (dā).', cta: 'Ouvir e reconhecer' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a sílaba correspondente:', ar: 'دَا', opts: ['دَا (dā)', 'ا (ā)'], ans: 0, hint: 'Note se há o som “d” antes do “ā”.', explain: 'دَا lê-se “dā” da direita para a esquerda.' }
        ]
      },
      {
        id: 'u1-l3', emblem: 'ر', title: 'O som ر e a palavra دَار',
        steps: [
          { type: 'teach', tag: 'Nova letra', title: 'Escorregador abaixo da linha', ar: 'ر', tr: 'r (Rāʾ)', pt: 'Som de “r” vibrante de “caro”', mnemonic: 'Diferente de د (que senta na linha), ر desce abaixo dela como um escorregador. Também não liga à esquerda.', cta: 'Praticar ر' },
          { type: 'mc', prompt: 'Qual das letras abaixo é ر (Rāʾ)?', ar: '؟', opts: ['د', 'ا', 'ر'], ans: 2, hint: 'Procure a curva fina que mergulha abaixo da linha.', explain: 'ر (Rāʾ) tem som de “r” vibrante, como em caro.' },
          { type: 'teach', tag: 'Sua 1ª palavra real', title: 'Juntando 3 letras conhecidas', ar: 'دَار', tr: 'dār', pt: 'Lar / casa', breakdown: [{ ar: 'دَ', tr: 'da', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: '2ª (meio)' }, { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }], mnemonic: 'Nenhuma das três se encosta porque د, ا e ر não ligam à esquerda!', cta: 'Montar دَار' },
          { type: 'tile', prompt: 'Monte دَار (lar) da direita para a esquerda:', ar: 'دَار', tiles: ['دَ', 'ا', 'ر', 'و'], answer: ['دَ', 'ا', 'ر'], hint: 'دَ (d) → ا (ā) → ر (r).', explain: 'دَ + ا + ر = دَار (dār = lar / casa).' }
        ]
      },
      {
        id: 'u1-l4', emblem: 'و', title: 'O laço و e دُور',
        steps: [
          { type: 'teach', tag: 'Nova letra', title: 'Vogal longa “u”', ar: 'و', tr: 'w / ū (Wāw)', pt: 'Som de “u” longo ou “w”', mnemonic: 'و parece um laço com cauda que desce. Também é teimosa (não liga à esquerda).', cta: 'Ver em palavra' },
          { type: 'teach', tag: 'Comparando vogais', title: 'De lar para lares', ar: 'دُور', tr: 'dūr', pt: 'Casas / lares', breakdown: [{ ar: 'دُ', tr: 'du', note: '1ª (som u)' }, { ar: 'و', tr: 'ū', note: 'estica o u' }, { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }], mnemonic: 'Trocar ا por و muda دَار (dār = casa) para دُور (dūr = casas)!', cta: 'Ouvir a diferença' },
          { type: 'audio_mc', prompt: 'Ouça com atenção: é دَار (dār) ou دُور (dūr)?', ar: 'دُور', opts: ['دَار (dār)', 'دُور (dūr)'], ans: 1, hint: 'Preste atenção na vogal arredondada “u”.', explain: 'دُور (dūr) usa و para alongar o som “u”.' },
          { type: 'mc', prompt: 'Qual par reúne apenas letras que já vimos e NÃO ligam à esquerda?', ar: '؟', opts: ['د · ا · ر · و', 'ب · ت · ا'], ans: 0, hint: 'Todas as quatro primeiras letras que você aprendeu são teimosas.', explain: 'ا د ر و são 4 das 6 letras teimosas.' }
        ]
      },
      {
        id: 100, emblem: 'ب', title: 'Barco I: ب e بَاب',
        steps: [
          { type: 'teach', tag: 'Família dos barcos', title: '1 ponto embaixo', ar: 'ب', tr: 'b (Bāʾ)', pt: 'Som de “b” como em bola', mnemonic: 'Imagine um barco com 1 ponto emBAIXO — “baixo” começa com B! E diferente das 4 anteriores, ب liga dos dois lados.', cta: 'Praticar ب' },
          { type: 'mc', prompt: 'Quantos pontos tem ب e onde ficam?', ar: 'ب', opts: ['1 ponto embaixo', '2 pontos em cima'], ans: 0, hint: '1 ponto emBaixo = B.', explain: 'ب (Bāʾ) tem 1 ponto embaixo.' },
          { type: 'teach', tag: 'Palavra real', title: 'Sua primeira letra conectada!', ar: 'بَاب', tr: 'bāb', pt: 'Porta', breakdown: [{ ar: 'بَ', tr: 'ba', note: 'liga à esq.' }, { ar: 'ا', tr: 'ā', note: 'corta ligação' }, { ar: 'ب', tr: 'b', note: 'fica solta' }], mnemonic: 'Veja بَ dando a mão para ا! Depois ا corta a ligação e o último ب aparece sozinho.', cta: 'Ouvir بَاب' },
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'بَاب', opts: ['Porta', 'Lar (dār)', 'Casas (dūr)'], ans: 0, hint: 'Começa e termina com o som de “b”.', explain: 'بَاب (bāb) = porta.' }
        ]
      },
      {
        id: 'u1-l6', emblem: 'ت', title: 'Barco II: ت e Revisão U1',
        steps: [
          { type: 'teach', tag: 'Mesmo barco, novos pontos', title: '2 pontos no teto', ar: 'ت', tr: 't (Tāʾ)', pt: 'Som de “t” como em tatu', mnemonic: 'É o MESMO barco de ب, só que com 2 pontos em cima — 2 pontos no TETO = T!', cta: 'Comparar ب e ت' },
          { type: 'mc', prompt: 'Qual letra é Tāʾ (som de “t”)?', ar: '؟', opts: ['ب', 'ت'], ans: 1, hint: '2 pontos no Teto = T.', explain: 'ت tem 2 pontos em cima; ب tem 1 ponto embaixo.' },
          { type: 'mc', prompt: 'Quantas letras você já reconhece em بَاب (porta)?', ar: 'بَاب', opts: ['Todas (ب e ا)', 'Nenhuma'], ans: 0, hint: 'Você aprendeu ب na lição passada e ا logo no começo.', explain: 'Parabéns! Você já lê بَاب (bāb), دَار (dār) e دُور (dūr).' },
          { type: 'audio_mc', prompt: 'Revisão: ouça e identifique a palavra:', ar: 'دَار', opts: ['دَار (lar)', 'بَاب (porta)', 'دُور (lares)'], ans: 0, hint: 'Começa com “d” e tem vogal “a” longa.', explain: 'دَار (dār) = lar / casa.' }
        ]
      }
    ].map((l, i) => ({ ...l, id: `u1-l${i + 1}` }))
  },

  // ==================== UNIDADE 2 ====================
  {
    id: 2, section: 1, cls: 'unit-2', tag: 'Unidade 2',
    title: 'Barcos, Teimosas, Dentes & Ganchos',
    ar: 'أَشْكَال',
    sub: 'Complete as 6 teimosas (ذ ز), os barcos (ن ي ث), dentes (س ش) e ganchos (ح خ ج).',
    cultureNote: 'Cada família árabe compartilha o mesmo desenho base: apenas a quantidade e a posição dos pontos mudam o som.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Barcos completos:</b> <span class="ar ar-inline">ب</span> (1 baixo) · <span class="ar ar-inline">ت</span> (2 cima) · <span class="ar ar-inline">ث</span> (3 cima) · <span class="ar ar-inline">ن</span> (1 cima) · <span class="ar ar-inline">ي</span> (2 baixo).</div>
      <div class="concept-box"><b>6 teimosas completas:</b> <span class="ar ar-inline">ا د ذ ر ز و</span>.</div>
      <div class="concept-box"><b>Dentes &amp; ganchos:</b> <span class="ar ar-inline">س / ش</span> e <span class="ar ar-inline">ح / خ / ج</span>.</div>
    </div>`,
    lessons: [
      {
        id: 'u2-l1', emblem: 'ن', title: 'ن (nuvem) e ي (2 baixos)',
        steps: [
          { type: 'teach', tag: 'Barco com 1 ponto cima', title: 'N de nuvem', ar: 'ن', tr: 'n (Nūn)', pt: 'Som de “n”', mnemonic: 'Tigela funda com 1 ponto lá em cima: 1 ponto na NUVEM = N.', cta: 'Praticar ن' },
          { type: 'mc', prompt: 'Qual barco tem 1 ponto em cima (N)?', ar: '؟', opts: ['ب', 'ت', 'ن'], ans: 2, hint: '1 ponto na Nuvem.', explain: 'ن = 1 cima (n); ب = 1 baixo (b); ت = 2 cima (t).' },
          { type: 'teach', tag: 'Vogal longa “i”', title: '2 pontos embaixo', ar: 'ي', tr: 'y / ī (Yāʾ)', pt: 'Som de “i” longo ou “y”', mnemonic: 'No início e meio, يـ leva 2 pontos embaixo. Não confunda com تـ (2 pontos em cima).', cta: 'Praticar ي' },
          { type: 'mc', prompt: 'Qual a diferença entre تـ e يـ no meio da palavra?', ar: 'ـتـ · ـيـ', opts: ['يـ tem 2 pontos embaixo', 'يـ não tem pontos'], ans: 0, hint: 'Pense em “chão” vs “teto”.', explain: 'تـ = 2 cima; يـ = 2 baixo.' }
        ]
      },
      {
        id: 'u2-l2', emblem: 'ب', title: 'Palavras: بَيْتٌ e بِنْتٌ',
        steps: [
          { type: 'teach', tag: 'Combinando barcos', title: 'Casa', ar: 'بَيْتٌ', tr: 'bayt', pt: 'Casa', breakdown: [{ ar: 'بَ', tr: 'ba', note: '1 baixo' }, { ar: 'يْ', tr: 'y', note: '2 baixos' }, { ar: 'تٌ', tr: 't', note: '2 altos' }], mnemonic: 'Código dos pontos: 1 baixo (b) + 2 baixos (y) + 2 altos (t) = bayt!', spoken: 'Na fala urbana, bayt soa quase “bēt”.', cta: 'Ouvir بَيْتٌ' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'بَيْتٌ', opts: ['Casa', 'Porta', 'Lar (dār)'], ans: 0, hint: 'Termina com som claro de “t”.', explain: 'بَيْتٌ (bayt) = casa.' },
          { type: 'teach', tag: 'Só letras conhecidas', title: 'Menina / filha', ar: 'بِنْتٌ', tr: 'bint', pt: 'Menina / filha', breakdown: [{ ar: 'بِ', tr: 'bi', note: '1 baixo' }, { ar: 'نْ', tr: 'n', note: '1 alto' }, { ar: 'تٌ', tr: 't', note: '2 altos' }], mnemonic: 'bi + n + t = bint!', cta: 'Montar بَيْتٌ' },
          { type: 'tile', prompt: 'Monte بَيْتٌ (casa) da direita para a esquerda:', ar: 'بَيْتٌ', tiles: ['بَ', 'يْ', 'تٌ', 'نْ'], answer: ['بَ', 'يْ', 'تٌ'], hint: '1 baixo (بَ) → 2 baixos (يْ) → 2 altos (تٌ).', explain: 'بَ + يْ + تٌ = بَيْتٌ (bayt).' }
        ]
      },
      {
        id: 'u2-l3', emblem: 'ث', title: 'ث e as irmãs teimosas ذ ز',
        steps: [
          { type: 'teach', tag: '3 pontos em cima', title: 'O último barco', ar: 'ث', tr: 'th (Thāʾ)', pt: 'Som de “th” (inglês think)', mnemonic: 'Mesmo barco com 3 pontos em cima — lembre: “três” pontos = ث.', spoken: 'Na rua no Egito e Levante, ث vira “t” ou “s” (ثَلَاثَة → talāta).', cta: 'Conhecer ذ e ز' },
          { type: 'teach', tag: 'Fechando as 6 teimosas', title: 'Irmãs com ponto de د e ر', ar: 'ذ · ز', tr: 'dh · z', pt: 'ذ (th suave) e ز (z)', mnemonic: 'Você já sabia ا د ر و. Colocando 1 ponto em cima: د vira ذ e ر vira ز (“z” de zebra)!', cta: 'Praticar ز' },
          { type: 'mc', prompt: 'Qual letra é o escorregador com 1 ponto em cima (som de “z”)?', ar: '؟', opts: ['ذ', 'ز', 'ث'], ans: 1, hint: 'ر desce abaixo da linha; com ponto vira “z”.', explain: 'ز (Zāy) é ر + 1 ponto em cima.' },
          { type: 'mc', prompt: 'Qual grupo contém TODAS as 6 letras teimosas?', ar: '؟', opts: ['ا د ذ ر ز و', 'ب ت ث ن ي'], ans: 0, hint: 'São as 4 da Unidade 1 + ذ e ز.', explain: 'As 6 teimosas são ا د ذ ر ز و.' }
        ]
      },
      {
        id: 'u2-l4', emblem: 'س', title: 'Dentes: س e دَرْسٌ',
        steps: [
          { type: 'teach', tag: '3 dentinhos', title: 'Sem ponto = “s”', ar: 'س', tr: 's (Sīn)', pt: 'Som de “s” como em sol', mnemonic: '3 dentinhos sem ponto, igual a um serrote — serrote começa com S!', cta: 'Ver em palavra' },
          { type: 'teach', tag: 'Cortes reais', title: 'Lição / aula', ar: 'دَرْسٌ', tr: 'dars', pt: 'Lição / aula', breakdown: [{ ar: 'دَ', tr: 'da', note: 'teimosa' }, { ar: 'رْ', tr: 'r', note: 'teimosa' }, { ar: 'سٌ', tr: 's', note: 'isolada' }], mnemonic: 'Como د e ر não ligam à esquerda, سٌ fica sozinho no fim.', cta: 'Ouvir دَرْسٌ' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'دَرْسٌ', opts: ['Lição / aula', 'Casa', 'Menina'], ans: 0, hint: 'Começa com “d” e termina com “s”.', explain: 'دَرْسٌ (dars) = lição.' },
          { type: 'mc', prompt: 'Por que nenhuma letra se encosta em دَرْسٌ?', ar: 'دَرْسٌ', opts: ['Porque د e ر são teimosas', 'Por erro de fonte'], ans: 0, hint: 'Relembre a lista ا د ذ ر ز و.', explain: 'د e ر nunca ligam para a esquerda.' }
        ]
      },
      {
        id: 'u2-l5', emblem: 'ش', title: 'ش (chuveiro) e شَمْسٌ',
        steps: [
          { type: 'teach', tag: '3 dentinhos + 3 pontos', title: 'Som de “ch / sh”', ar: 'ش', tr: 'sh (Shīn)', pt: 'Som de “ch” como em chave', mnemonic: 'Os mesmos 3 dentinhos de س com 3 gotinhas em cima — chuveiro (SH)!', cta: 'Praticar ش' },
          { type: 'audio_mc', prompt: 'Ouça: começa com “s” ou “sh”?', ar: 'شَمْسٌ', opts: ['شَمْسٌ (shams — sol)', 'سَلَامٌ (salām — paz)'], ans: 0, hint: 'Ouça o chiado inicial de “ch/sh”.', explain: 'شَمْسٌ (shams) = sol.' },
          { type: 'audio_mc', prompt: 'E esta palavra universal?', ar: 'سَلَامٌ', opts: ['Sol', 'Paz'], ans: 1, hint: 'Começa com “s” suave.', explain: 'سَلَامٌ (salām) = paz.' },
          { type: 'tile', prompt: 'Monte سَلَامٌ (paz):', ar: 'سَلَامٌ', tiles: ['سَ', 'لَا', 'مٌ', 'شَ'], answer: ['سَ', 'لَا', 'مٌ'], hint: 'Comece com سَ (sa).', explain: 'سَ + لَا + مٌ = سَلَامٌ.' }
        ]
      },
      {
        id: 'u2-l6', emblem: 'ح', title: 'Ganchos: ح, خ e ج',
        steps: [
          { type: 'teach', tag: 'Mesmo gancho, 3 sons', title: 'Sem ponto × ponto cima × ponto barriga', ar: 'ح', tr: 'ḥ (Ḥāʾ)', pt: 'Sopro quente da garganta (sem ponto)', mnemonic: 'ح (sem ponto) = sopro limpo. خ (1 ponto em cima) = “r” forte carioca. ج (1 ponto na barriga) = “j” (no Egito, “g” duro).', cta: 'Comparar sons' },
          { type: 'mc', prompt: 'Qual gancho tem 1 ponto EM CIMA (som “kh”)?', ar: '؟', opts: ['ح', 'خ', 'ج'], ans: 1, hint: 'Sem ponto = ح · barriga = ج · em cima = خ.', explain: 'خ (Khāʾ) tem 1 ponto em cima.' },
          { type: 'audio_mc', prompt: 'Ouça a palavra com خ:', ar: 'خُبْزٌ', opts: ['Pão', 'Bonito', 'Lição'], ans: 0, hint: 'Som arranhado inicial: khubz.', explain: 'خُبْزٌ (khubz) = pão.' },
          { type: 'audio_mc', prompt: 'Ouça a palavra com ج:', ar: 'جَمِيلٌ', opts: ['Pão', 'Bonito', 'Sol'], ans: 1, hint: 'No Egito soa “gamīl”.', explain: 'جَمِيلٌ (jamīl) = bonito.' }
        ]
      }
    ]
  },

  // ==================== UNIDADE 3 ====================
  {
    id: 3, section: 1, cls: 'unit-3', tag: 'Unidade 3',
    title: 'Sons do Oriente: Enfáticas & Garganta',
    ar: 'أَصْوَات',
    sub: 'As 4 enfáticas pesadas (ص ض ط ظ), sons de garganta (ع غ) e o trio ف ق ك.',
    cultureNote: 'O árabe é chamado poeticamente de “a língua do Ḍād” (لُغَةُ الضَّاد), pela raridade desse som em outros idiomas.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>4 enfáticas:</b> <span class="ar ar-inline">ص ض ط ظ</span> — recue a língua; a vogal “a” fica mais fechada e grave.</div>
      <div class="concept-box"><b>Garganta:</b> <span class="ar ar-inline">ع</span> (faringe tensa) e <span class="ar ar-inline">غ</span> (r francês).</div>
      <div class="concept-box"><b>Trio final:</b> <span class="ar ar-inline">ف</span> (1 ponto = f) · <span class="ar ar-inline">ق</span> (2 pontos = q) · <span class="ar ar-inline">ك</span> (k).</div>
    </div>`,
    lessons: [
      {
        id: 'u3-l1', emblem: 'ص', title: 'Enfática ص (ṣ) e صَبَاحٌ',
        steps: [
          { type: 'teach', tag: 'Som enfático', title: '“S” grave e encorpado', ar: 'ص', tr: 'ṣ (Ṣād)', pt: '“S” pesado (língua recuada)', mnemonic: 'Laço ovalado + 1 dentinho. Ao pronunciar ص, a vogal “a” ao lado fica mais escura.', cta: 'Ouvir em palavra' },
          { type: 'audio_mc', prompt: 'Ouça a palavra que significa “manhã”:', ar: 'صَبَاحٌ', opts: ['صَبَاحٌ (ṣabāḥ)', 'سَلَامٌ (salām)'], ans: 0, hint: 'Começa com o “s” grosso e termina com sopro ح.', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.' },
          { type: 'mc', prompt: 'Qual letra é a versão enfática de س?', ar: 'س · ص', opts: ['ص', 'ش'], ans: 0, hint: 'Tem laço ovalado em vez de 3 dentinhos.', explain: 'ص é o par enfático de س.' }
        ]
      },
      {
        id: 'u3-l2', emblem: 'ض', title: 'Enfática ض (ḍ) e ضَيْفٌ',
        steps: [
          { type: 'teach', tag: 'Irmã de ص', title: '1 ponto em cima = Ḍād', ar: 'ض', tr: 'ḍ (Ḍād)', pt: '“D” pesado (língua recuada)', mnemonic: 'É o mesmo desenho de ص com 1 ponto em cima. Assim nasce ضَيْفٌ (ḍayf = hóspede).', cta: 'Praticar ض' },
          { type: 'mc', prompt: 'Qual é a diferença visual entre ص e ض?', ar: 'ص · ض', opts: ['ض tem 1 ponto em cima', 'ض não liga à esquerda'], ans: 0, hint: 'Compare os dois símbolos.', explain: 'ض leva exatamente 1 ponto em cima.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'ضَيْفٌ', opts: ['Hóspede', 'Pão', 'Porta'], ans: 0, hint: 'Começa com “d” enfático (ḍayf).', explain: 'ضَيْفٌ (ḍayf) = hóspede.' }
        ]
      },
      {
        id: 'u3-l3', emblem: 'ط', title: 'Enfáticas ط e ظ',
        steps: [
          { type: 'teach', tag: 'Laço com haste', title: '“T” e “DH” pesados', ar: 'ط · ظ', tr: 'ṭ · ẓ', pt: 'ط sem ponto = ṭ · ظ com ponto = ẓ', mnemonic: 'Ambos têm laço + haste em pé. Sem ponto: ط (ṭ, ex. طَرِيقٌ = caminho). Com ponto: ظ (ẓ, ex. ظُهْرٌ = meio-dia).', cta: 'Praticar ط e ظ' },
          { type: 'mc', prompt: 'Qual letra é ط (sem ponto)?', ar: '؟', opts: ['ط', 'ظ'], ans: 0, hint: 'Sem ponto = ṭ.', explain: 'ط não leva ponto; ظ leva 1 ponto em cima.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'طَرِيقٌ', opts: ['Caminho', 'Manhã', 'Casa'], ans: 0, hint: 'Termina com som de ق (q).', explain: 'طَرِيقٌ (ṭarīq) = caminho / rua.' }
        ]
      },
      {
        id: 'u3-l4', emblem: 'ع', title: 'ع (ʿAyn) e عَرَبِيٌّ',
        steps: [
          { type: 'teach', tag: 'Som único do árabe', title: 'A garganta tensa', ar: 'ع', tr: 'ʿ (ʿAyn)', pt: 'Vogal apertada no fundo da garganta', mnemonic: 'Parece um “3” virado para a direita. Não existe em português — ouça várias vezes em 0.7× e tente apertar levemente a faringe.', cta: 'Ouvir عَرَبِيٌّ' },
          { type: 'audio_mc', prompt: 'Ouça e identifique a palavra:', ar: 'عَرَبِيٌّ', opts: ['Árabe', 'Casa', 'Paz'], ans: 0, hint: 'Você reconhece o som “rabī” logo depois do ع.', explain: 'عَرَبِيٌّ (ʿarabī) = árabe!' },
          { type: 'mc', prompt: 'No início da palavra, qual letra abre عَرَبِيٌّ?', ar: 'عَرَبِيٌّ', opts: ['ع (ʿAyn)', 'أ (Alif)'], ans: 0, hint: 'Veja o gancho aberto à direita.', explain: 'ʿAyn muda completamente o sentido se for omitido.' }
        ]
      },
      {
        id: 'u3-l5', emblem: 'غ', title: 'غ (Ghayn) e غُرْفَةٌ',
        steps: [
          { type: 'teach', tag: 'Irmã de ع', title: 'R francês com 1 ponto', ar: 'غ', tr: 'gh (Ghayn)', pt: 'Som de gargarejo suave / r de Paris', mnemonic: 'É exatamente o desenho de ع com 1 ponto em cima! Muito presente em غُرْفَةٌ (ghurfa = quarto).', cta: 'Praticar غ' },
          { type: 'mc', prompt: 'Qual letra é Ghayn (1 ponto em cima)?', ar: '؟', opts: ['ع', 'غ'], ans: 1, hint: 'Procure o ponto acima da curva.', explain: 'ع sem ponto; غ com 1 ponto em cima.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'غُرْفَةٌ', opts: ['Quarto', 'Caminho', 'Manhã'], ans: 0, hint: 'Começa com o som “gh” (ghurfa).', explain: 'غُرْفَةٌ (ghurfa) = quarto.' }
        ]
      },
      {
        id: 'u3-l6', emblem: 'ق', title: 'Trio ف, ق e ك',
        steps: [
          { type: 'teach', tag: '1 ponto × 2 pontos × gancho', title: 'Fāʾ, Qāf e Kāf', ar: 'قَهْوَةٌ', tr: 'qahwa', pt: 'Café (na fala urbana: ʾahwa)', breakdown: [{ ar: 'قَ', tr: 'qa', note: '2 pontos' }, { ar: 'هْ', tr: 'h', note: 'sopro' }, { ar: 'وَ', tr: 'wa', note: 'teimosa' }, { ar: 'ةٌ', tr: 'a', note: 'fem.' }], mnemonic: 'ف (1 ponto = f) · ق (2 pontos = q grave) · ك (k de casa).', spoken: 'No Egito e Levante urbano, قَهْوَة vira “ʾahwa”!', cta: 'Praticar trio' },
          { type: 'mc', prompt: 'Quantos pontos tem ق (Qāf)?', ar: 'ق', opts: ['1 ponto', '2 pontos'], ans: 1, hint: 'ف tem 1; ق tem 2.', explain: 'ف (1 ponto = f) · ق (2 pontos = q).' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'كِتَابٌ', opts: ['Livro', 'Café', 'Xícara'], ans: 0, hint: 'Começa com som leve de “k” (ك).', explain: 'كِتَابٌ (kitāb) = livro.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'فِنْجَانٌ', opts: ['Xícara', 'Livro', 'Porta'], ans: 0, hint: 'Começa com “f” (ف).', explain: 'فِنْجَانٌ (finjān) = xícara.' }
        ]
      }
    ]
  },

  // ==================== UNIDADE 4 ====================
  {
    id: 4, section: 1, cls: 'unit-4', tag: 'Unidade 4',
    title: 'Fechando as 28 Letras & Nomes',
    ar: 'أَسْمَاء',
    sub: 'ل, م, ه, ligadura لا, sinais finais (ة ى ء) e leitura de nomes árabes reais.',
    cultureNote: 'Assim como no Duolingo, ler nomes próprios (كَرِيم, نُور, سَارَة, عُمَر) consolida o alfabeto sem peso de gramática.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Últimas consoantes:</b> <span class="ar ar-inline">ل</span> (l) · <span class="ar ar-inline">م</span> (m) · <span class="ar ar-inline">ه</span> (h suave).</div>
      <div class="concept-box"><b>Especiais:</b> <span class="ar ar-inline">ل + ا = لا</span> (lā) · <span class="ar ar-inline">ة</span> (feminino final) · <span class="ar ar-inline">ى</span> (ā final) · <span class="ar ar-inline">ء</span> (hamza).</div>
    </div>`,
    lessons: [
      {
        id: 'u4-l1', emblem: 'ل', title: 'ل (Lām) e a ligadura لا',
        steps: [
          { type: 'teach', tag: 'Não confunda com ا!', title: 'Lām liga à esquerda', ar: 'لَيْلٌ', tr: 'layl', pt: 'Noite', mnemonic: 'ل é alta como ا, mas sempre dá a mão à esquerda! E quando encontra ا, forma a ligadura obrigatória لا (lā = não).', cta: 'Praticar لا' },
          { type: 'mc', prompt: 'Qual é a diferença entre ا e ل no meio da palavra?', ar: 'ا · ل', opts: ['ل liga à esquerda; ا não liga', 'ا liga à esquerda'], ans: 0, hint: 'ا é teimosa.', explain: 'ل conecta dos dois lados; ا corta à esquerda.' },
          { type: 'audio_mc', prompt: 'Ouça a palavra لَيْلٌ:', ar: 'لَيْلٌ', opts: ['Noite', 'Dia', 'Sol'], ans: 0, hint: 'Começa e termina com “l”.', explain: 'لَيْلٌ (layl) = noite.' }
        ]
      },
      {
        id: 'u4-l2', emblem: 'م', title: 'م (Mīm) e مَاءٌ',
        steps: [
          { type: 'teach', tag: 'Bolinha com cauda', title: 'Som de “m”', ar: 'مَاءٌ', tr: 'māʾ', pt: 'Água', mnemonic: 'م é uma bolinha pequena na linha. Com ا e ء (hamza), forma مَاءٌ (māʾ = água).', spoken: 'Na fala, dizem مَيَّة (mayya) ou مَي (may).', cta: 'Ouvir مَاءٌ' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'مَاءٌ', opts: ['Água', 'Café', 'Noite'], ans: 0, hint: 'Começa com “m” e alonga “ā”.', explain: 'مَاءٌ (māʾ) = água.' },
          { type: 'mc', prompt: 'Que letra inicia مَاءٌ?', ar: 'مَاءٌ', opts: ['م (Mīm)', 'ل (Lām)'], ans: 0, hint: 'Veja a bolinha à direita.', explain: 'م = Mīm (som “m”).' }
        ]
      },
      {
        id: 'u4-l3', emblem: 'ه', title: 'ه (Hāʾ) e هُنَا',
        steps: [
          { type: 'teach', tag: 'Sopro leve', title: 'Como “h” em house', ar: 'هُنَا', tr: 'hunā', pt: 'Aqui', mnemonic: 'Diferente de ح (garganta), ه é um sopro bem leve e relaxado, como “h” do inglês em hello.', cta: 'Ouvir هُنَا' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'هُنَا', opts: ['Aqui', 'Água', 'Noite'], ans: 0, hint: 'Sopro leve + “nā”.', explain: 'هُنَا (hunā) = aqui.' },
          { type: 'mc', prompt: 'Qual som tem ه (Hāʾ)?', ar: 'ه', opts: ['Sopro leve (house)', 'R arranhado'], ans: 0, hint: 'Mais suave que ح e خ.', explain: 'ه é o sopro leve.' }
        ]
      },
      {
        id: 'u4-l4', emblem: 'ة', title: 'Sinais finais: ة, ى e ء',
        steps: [
          { type: 'teach', tag: 'Exclusiva do fim', title: 'Tāʾ Marbūṭa (ـة)', ar: 'مَدِينَةٌ', tr: 'madīna', pt: 'Cidade', mnemonic: 'ـة tem o desenho de ه final + 2 pontos em cima. Só aparece no fim da palavra e marca feminino (som “-a” na pausa).', cta: 'Praticar ة' },
          { type: 'mc', prompt: 'Onde ة (Tāʾ Marbūṭa) pode aparecer?', ar: 'ـة', opts: ['Apenas no fim da palavra', 'No início'], ans: 0, hint: 'Por isso se chama “tāʾ fechada”.', explain: 'ة é exclusiva do fim e quase sempre marca feminino.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَدِينَةٌ', opts: ['Cidade', 'Escola', 'Casa'], ans: 0, hint: 'Termina com som suave “-a”.', explain: 'مَدِينَةٌ (madīna) = cidade.' }
        ]
      },
      {
        id: 'u4-l5', emblem: 'ك', title: 'Nomes Árabes I (كَرِيم e نُور)',
        steps: [
          { type: 'teach', tag: 'Leitura de nomes', title: 'Você já consegue ler nomes reais!', ar: 'كَرِيم', tr: 'Karīm', pt: 'Nome próprio (significa “generoso”)', breakdown: [{ ar: 'كَ', tr: 'ka', note: 'k' }, { ar: 'رِ', tr: 'ri', note: 'r (teimosa)' }, { ar: 'ي', tr: 'ī', note: 'alonga i' }, { ar: 'م', tr: 'm', note: 'm final' }], mnemonic: 'كَرِيم tem o som “ka-rīm” — um dos nomes mais conhecidos do mundo árabe.', cta: 'Ouvir e reconhecer' },
          { type: 'audio_mc', prompt: 'Ouça e aponte o nome dito:', ar: 'كَرِيم', opts: ['كَرِيم (Karīm)', 'نُور (Nūr)', 'عُمَر (ʿUmar)'], ans: 0, hint: 'Começa com “k”.', explain: 'كَرِيم (Karīm).' },
          { type: 'audio_mc', prompt: 'E este nome (que também significa “luz”)?', ar: 'نُورٌ', opts: ['نُورٌ (Nūr)', 'كَرِيم (Karīm)'], ans: 0, hint: 'Começa com “n” e tem و longa.', explain: 'نُورٌ (Nūr) = luz.' }
        ]
      },
      {
        id: 'u4-l6', emblemIcon: 'star', emblem: '★', title: 'Nomes Árabes II & 28 Letras!',
        steps: [
          { type: 'teach', tag: 'Nomes femininos e masculinos', title: 'Lendo سَارَة e عُمَر', ar: 'سَارَة', tr: 'Sāra', pt: 'Sara (com ة final)', mnemonic: 'س + ا + ر + ة = Sāra! E ع + م + ر = ʿUmar (Omar). Você acabou de passar por todas as 28 letras!', cta: 'Revisar' },
          { type: 'mc', prompt: 'Quantas letras tem o alfabeto árabe completo?', ar: '٢٨', opts: ['26', '28', '30'], ans: 1, hint: 'Você já pode ouvir todas na aba Letras!', explain: 'São 28 letras (e 6 teimosas).' },
          { type: 'tile', prompt: 'Monte o nome نُور (Nūr):', ar: 'نُورٌ', tiles: ['نُ', 'و', 'رٌ', 'بَ'], answer: ['نُ', 'و', 'رٌ'], hint: 'Comece com نُ (nu), depois و (ū) e رٌ (r).', explain: 'نُ + و + رٌ = نُورٌ (Nūr).' }
        ]
      }
    ]
  },

  // ==================== UNIDADE 5 ====================
  {
    id: 5, section: 1, cls: 'unit-1', tag: 'Unidade 5',
    title: 'Vogais Curtas, Longas & Sinais',
    ar: 'حَرَكَات',
    sub: 'Fatḥa, Kasra, Ḍamma, vogais longas (ا و ي), Sukūn, Shadda e Tanwīn.',
    cultureNote: 'As vogais curtas (harakat) nasceram no século VII para preservar a pronúncia exata e ajudar iniciantes.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Vogais curtas × longas:</b> <span class="ar ar-inline">بَ</span> (a) → <span class="ar ar-inline">بَا</span> (ā) · <span class="ar ar-inline">بِ</span> (i) → <span class="ar ar-inline">بِي</span> (ī) · <span class="ar ar-inline">بُ</span> (u) → <span class="ar ar-inline">بُو</span> (ū).</div>
      <div class="concept-box"><b>Sinais extras:</b> <span class="ar ar-inline">ـْ</span> Sukūn (sem vogal) · <span class="ar ar-inline">ـّ</span> Shadda (dobra) · <span class="ar ar-inline">ـً ـٍ ـٌ</span> Tanwīn (-an, -in, -un).</div>
    </div>`,
    lessons: [
      {
        id: 'u5-l1', emblem: 'بَ', title: 'Vogal curta Fatḥa (ـَ)',
        steps: [
          { type: 'teach', tag: 'Traço acima', title: 'Som de “a” curto', ar: 'كَتَبَ', tr: 'ka-ta-ba', pt: 'Ele escreveu', mnemonic: 'O pequeno traço diagonal acima da letra (ـَ) é a Fatḥa — dá som de “a” curto em todas as três letras de كَتَبَ!', cta: 'Praticar' },
          { type: 'input', prompt: 'Digite como se lê كَتَبَ:', ar: 'كَتَبَ', accept: ['kataba'], placeholder: 'Ex: kataba', hint: 'Três letras com som “a”: ka + ta + ba.', explain: 'كَتَبَ (kataba) = ele escreveu.' },
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'كَتَبَ', opts: ['kataba (escreveu)', 'bayt (casa)'], ans: 0, hint: 'Três sílabas rápidas.', explain: 'كَتَبَ (kataba).' }
        ]
      },
      {
        id: 'u5-l2', emblem: 'بِ', title: 'Kasra (ـِ) e Ḍamma (ـُ)',
        steps: [
          { type: 'teach', tag: 'Abaixo × acima', title: 'Sons “i” e “u” curtos', ar: 'بَ · بِ · بُ', tr: 'ba · bi · bu', pt: 'Fatḥa (a), Kasra (i), Ḍamma (u)', mnemonic: 'Traço ABAIXO = “i” (Kasra). Mini “و” ACIMA = “u” (Ḍamma).', cta: 'Praticar' },
          { type: 'mc', prompt: 'Qual sinal dá som de “i” curto (abaixo da letra)?', ar: 'بِ', opts: ['Kasra', 'Ḍamma', 'Fatḥa'], ans: 0, hint: 'Fica embaixo da consoante.', explain: 'Kasra = i curto abaixo.' },
          { type: 'mc', prompt: 'Qual sinal parece um pequeno “و” acima?', ar: 'بُ', opts: ['Fatḥa', 'Ḍamma'], ans: 1, hint: 'Lembra a letra و (u).', explain: 'Ḍamma = u curto acima.' }
        ]
      },
      {
        id: 'u5-l3', emblem: 'ي', title: 'Vogais longas (ا و ي)',
        steps: [
          { type: 'teach', tag: 'O dobro do tempo', title: 'Esticando a, i e u', ar: 'كَبِيرٌ', tr: 'kabīr', pt: 'Grande', mnemonic: 'ا estica “a” (ā), ي estica “i” (ī) e و estica “u” (ū). Elas nunca somem, mesmo sem harakat!', cta: 'Praticar' },
          { type: 'input', prompt: 'Como se lê كَبِيرٌ (grande)?', ar: 'كَبِيرٌ', accept: ['kabir', 'kabiir', 'kabirun'], placeholder: 'Ex: kabir', hint: 'ka + bīr.', explain: 'كَبِيرٌ (kabīr) = grande.' },
          { type: 'audio_mc', prompt: 'Ouça a vogal longa ū:', ar: 'نُورٌ', opts: ['Luz (nūr)', 'Grande (kabīr)'], ans: 0, hint: 'Ḍamma + و = ū longo.', explain: 'نُورٌ (nūr) = luz.' }
        ]
      },
      {
        id: 'u5-l4', emblem: 'ـْ', title: 'Sukūn (pausa na sílaba)',
        steps: [
          { type: 'teach', tag: 'Bolinha vazia', title: 'Sem vogal aqui!', ar: 'مَكْتَبٌ', tr: 'mak-tab', pt: 'Escritório / mesa', mnemonic: 'O círculo vazio (ـْ) fecha a sílaba sem vogal: mak · tab.', cta: 'Praticar' },
          { type: 'mc', prompt: 'O que indica o Sukūn (ـْ)?', ar: 'كْ', opts: ['Pausa sem vogal', 'Consoante dobrada'], ans: 0, hint: 'Zero vogal = fecha a sílaba.', explain: 'Sukūn tira a vogal da consoante.' },
          { type: 'input', prompt: 'Translitere مَكْتَبٌ:', ar: 'مَكْتَبٌ', accept: ['maktab', 'maktabun'], placeholder: 'Ex: maktab', hint: 'mak + tab.', explain: 'مَكْتَبٌ (maktab) = escritório.' }
        ]
      },
      {
        id: 'u5-l5', emblem: 'ـّ', title: 'Shadda (consoante dobrada)',
        steps: [
          { type: 'teach', tag: 'Mini “w” acima', title: 'Dobrando o tempo do som', ar: 'مُعَلِّمٌ', tr: 'muʿallim', pt: 'Professor', mnemonic: 'A Shadda (ـّ) segura a consoante duas vezes (como “ll” em muʿallim ou “rr” em دَرَّسَ).', cta: 'Praticar' },
          { type: 'audio_mc', prompt: 'Ouça a consoante dobrada:', ar: 'حُبٌّ', opts: ['Amor (ḥubb)', 'Pão (khubz)'], ans: 0, hint: 'Palavra curta com “b” forte no fim.', explain: 'حُبٌّ (ḥubb) = amor.' },
          { type: 'mc', prompt: 'O que a Shadda (ـّ) faz em دَرَّسَ?', ar: 'دَرَّسَ', opts: ['Dobra o som “r”', 'Tira a vogal'], ans: 0, hint: 'De “estudou” (darasa) vira “ensinou” (darrasa).', explain: 'Shadda sempre dobra a consoante.' }
        ]
      },
      {
        id: 'u5-l6', emblem: 'ـً', title: 'Tanwīn (-an, -in, -un)',
        steps: [
          { type: 'teach', tag: 'Sinal duplo no fim', title: 'Som de “-n” no MSA', ar: 'شُكْرًا', tr: 'shukran', pt: 'Obrigado(a)', mnemonic: 'Duas fatḥas (ـً) no fim dão som de “-an” — sobrevive até hoje em شُكْرًا (shukran) e عَفْوًا (ʿafwan)!', spoken: 'Na conversa diária, -un e -in costumam cair.', cta: 'Ouvir e praticar' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'شُكْرًا', opts: ['Obrigado(a)', 'De nada'], ans: 0, hint: 'Termina com “-an”.', explain: 'شُكْرًا (shukran) = obrigado(a).' },
          { type: 'audio_mc', prompt: 'Qual é a resposta educada?', ar: 'عَفْوًا', opts: ['De nada', 'Obrigado(a)'], ans: 0, hint: 'Começa com ʿAyn (ع).', explain: 'عَفْوًا (ʿafwan) = de nada.' }
        ]
      }
    ]
  },

  // ==================== UNIDADE 6 ====================
  {
    id: 6, section: 1, cls: 'unit-2', tag: 'Unidade 6',
    title: 'Artigo الـ, Sua Casa & Primeiras Frases',
    ar: 'الْبَيْت',
    sub: 'Solares × lunares, vocabulário da casa e frases nominais curtas (sem verbo “ser”).',
    cultureNote: 'No árabe não existe o verbo “ser/estar” no presente: “a casa grande” já significa “a casa é grande”!',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Artigo <span class="ar ar-inline">الـ</span>:</b> antes das 14 letras solares, o ل se funde: <span class="ar ar-inline">الشَّمْس</span> (<i>ash-shams</i>). Nas lunares, mantém o “l”: <span class="ar ar-inline">الْقَمَر</span> (<i>al-qamar</i>).</div>
      <div class="concept-box"><b>Frase nominal:</b> <span class="ar ar-inline">الْبَيْتُ كَبِيرٌ</span> = “A casa (é) grande”.</div>
    </div>`,
    lessons: [
      {
        id: 'u6-l1', emblem: 'ال', title: 'Artigo الـ (Solares × Lunares)',
        steps: [
          { type: 'teach', tag: 'O / A em árabe', title: 'Sol assimila, Lua mantém', ar: 'الشَّمْسُ · الْقَمَرُ', tr: 'ash-shams · al-qamar', pt: 'O sol · A lua', mnemonic: 'Antes de letras “solares” (como ش e س), o ل se mistura: ash-shams. Nas “lunares” (como ق e ب), diga claro: al-qamar.', cta: 'Praticar الـ' },
          { type: 'mc', prompt: 'Como se pronuncia الشَّمْسُ?', ar: 'الشَّمْسُ', opts: ['ash-shams', 'al-shams'], ans: 0, hint: 'ش é solar — o ل desaparece na fala.', explain: 'ash-shams (o sol).' },
          { type: 'mc', prompt: 'E الْقَمَرُ (a lua)?', ar: 'الْقَمَرُ', opts: ['al-qamar', 'aq-qamar'], ans: 0, hint: 'ق é lunar — mantém o “l”.', explain: 'al-qamar (a lua).' }
        ]
      },
      {
        id: 'u6-l2', emblemIcon: 'home', emblem: 'ب', title: 'Partes da Casa',
        steps: [
          { type: 'teach', tag: 'Vocabulário do dia a dia', title: 'Casa, porta e quarto', ar: 'غُرْفَةٌ', tr: 'ghurfa', pt: 'Quarto', mnemonic: 'Você já sabia بَيْتٌ (casa) e بَابٌ (porta). Agora junte غُرْفَةٌ (quarto) e مَكْتَبٌ (escritório/mesa)!', cta: 'Praticar' },
          { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'بَيْتٌ', opts: ['Casa', 'Quarto', 'Escola'], ans: 0, hint: 'bayt.', explain: 'بَيْتٌ = casa.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'مَكْتَبٌ', opts: ['Escritório / mesa', 'Porta', 'Quarto'], ans: 0, hint: 'Da raiz ك-ت-ب.', explain: 'مَكْتَبٌ = escritório / mesa.' }
        ]
      },
      {
        id: 'u6-l3', emblem: 'م', title: 'Escola e Cidade',
        steps: [
          { type: 'teach', tag: 'Lugares com مَـ', title: 'O prefixo de lugar', ar: 'مَدْرَسَةٌ', tr: 'madrasa', pt: 'Escola', mnemonic: 'Veja o truque mágico do árabe: دَرْسٌ (lição) vira مَدْرَسَةٌ (escola — lugar das lições)!', cta: 'Praticar' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'مَدْرَسَةٌ', opts: ['Escola', 'Cidade', 'Casa'], ans: 0, hint: 'Tem a mesma raiz de دَرْسٌ.', explain: 'مَدْرَسَةٌ (madrasa) = escola.' },
          { type: 'audio_mc', prompt: 'E esta?', ar: 'مَدِينَةٌ', opts: ['Cidade', 'Escola', 'Quarto'], ans: 0, hint: 'madīna.', explain: 'مَدِينَةٌ (madīna) = cidade.' }
        ]
      },
      {
        id: 'u6-l4', emblem: 'ك', title: 'Sem verbo “ser”: frases curtas',
        steps: [
          { type: 'teach', tag: 'Primeiro grande alívio!', title: 'Zero verbo “ser” no presente', ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabīr', pt: 'A casa é grande', mnemonic: 'Definido (الـ) + indefinido (sem الـ) cria uma frase inteira! Basta dizer “a casa grande”.', cta: 'Montar frase' },
          { type: 'tile', prompt: 'Monte “A casa é grande” (RTL):', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['الْبَيْتُ', 'كَبِيرٌ', 'بَابٌ'], answer: ['الْبَيْتُ', 'كَبِيرٌ'], hint: 'Comece com “A casa” (الْبَيْتُ).', explain: 'الْبَيْتُ كَبِيرٌ = a casa é grande.' },
          { type: 'mc', prompt: 'O que significa الْكِتَابُ جَمِيلٌ?', ar: 'الْكِتَابُ جَمِيلٌ', opts: ['O livro é bonito', 'A casa é grande'], ans: 0, hint: 'كِتَاب = livro · جَمِيل = bonito.', explain: 'O livro é bonito!' }
        ]
      },
      {
        id: 'u6-l5', emblem: 'ص', title: 'Grande × Pequeno × Novo',
        steps: [
          { type: 'teach', tag: 'Opostos úteis', title: 'Descrevendo objetos', ar: 'صَغِيرٌ', tr: 'ṣaghīr', pt: 'Pequeno', mnemonic: 'كَبِيرٌ = grande · صَغِيرٌ = pequeno · جَدِيدٌ = novo.', cta: 'Praticar' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'جَدِيدٌ', opts: ['Novo', 'Grande', 'Pequeno'], ans: 0, hint: 'No Egito soa “gidīd”.', explain: 'جَدِيدٌ (jadīd) = novo.' },
          { type: 'mc', prompt: 'O que significa الْبَابُ صَغِيرٌ?', ar: 'الْبَابُ صَغِيرٌ', opts: ['A porta é pequena', 'O livro é novo'], ans: 0, hint: 'بَاب = porta.', explain: 'A porta é pequena.' }
        ]
      },
      {
        id: 'u6-l6', emblemIcon: 'star', emblem: '★', title: 'Fechamento da Seção 1',
        steps: [
          { type: 'teach', tag: 'Parabéns!', title: 'Você já lê árabe de verdade!', ar: 'مُمْتَازٌ', tr: 'mumtāz', pt: 'Excelente!', mnemonic: 'Você passou por todas as 28 letras, harakat, artigo الـ e já lê frases nominais completas. Agora vamos para a Seção 2: Fundamentos A1!', cta: 'Fazer revisão' },
          { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'السَّلَامُ', opts: ['A paz', 'O sol', 'A casa'], ans: 0, hint: 'as-salām (solar!).', explain: 'السَّلَامُ = a paz.' },
          { type: 'mc', prompt: 'Traduza: الْمَدِينَةُ كَبِيرَةٌ', ar: 'الْمَدِينَةُ', opts: ['A cidade é grande', 'O livro é pequeno'], ans: 0, hint: 'مَدِينَة = cidade.', explain: 'Você notou o ة no fim de كَبِيرَةٌ? É exatamente o tema da Unidade 7!' }
        ]
      }
    ]
  }
];
