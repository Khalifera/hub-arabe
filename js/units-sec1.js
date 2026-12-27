// Seção 1 — Introdução: Do Zero à Leitura (Unidades 1–6 · 72 lições)
// Seguindo a skill arabic-teacher e a base CEFR A1 do Duolingo: 12 lições progressivas por unidade,
// microdosagem (1–2 letras/conceitos por vez), contraste auditivo, montagem RTL, dicas sem penalidade e zero emojis.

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
  // ==================== UNIDADE 1 (12 lições) ====================
  {
    id: 1, section: 1, cls: 'unit-1', tag: 'Unidade 1',
    title: 'Primeiros Sons & Direção RTL',
    ar: 'بِدَايَة',
    sub: 'Suas 6 primeiras letras (د ا ر و ب ت), leitura RTL, contrastes auditivos e primeiras palavras.',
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
          { type: 'teach', tag: '1ª letra', title: 'Começando do zero', ar: 'د', tr: 'd (Dāl)', pt: 'Som de “d” como em dado', mnemonic: 'O árabe se lê ← da direita para a esquerda. د parece um pequeno bumerangue aberto para a esquerda: curva de “dado”. Ela é “teimosa”: liga pela direita, mas nunca dá a mão para a esquerda.', cta: 'Praticar' },
          { type: 'mc', prompt: 'Em qual direção lemos uma palavra em árabe?', ar: '؟', opts: ['Da direita para a esquerda', 'Da esquerda para a direita'], ans: 0, hint: 'Lembre da seta ← no cartão anterior.', explain: 'Todo texto árabe vai da direita para a esquerda (RTL).' },
          { type: 'mc', prompt: 'A letra Dāl (som “d”) se conecta com a letra seguinte à esquerda?', ar: 'د', opts: ['Não, é teimosa', 'Sim, sempre'], ans: 0, hint: 'Ela prefere ficar separada do lado esquerdo.', explain: 'د nunca liga à esquerda — deixa um pequeno espaço.' },
          { type: 'audio_mc', prompt: 'Ouça o som apresentado e identifique qual é:', ar: 'د', opts: ['Som de “d” (dado)', 'Som de “m” (mapa)', 'Som de “s” (sol)'], ans: 0, hint: 'Consoante seca logo no ataque, como em “dado”.', explain: 'د (Dāl) tem som de “d” seco, como em dado.' },
          { type: 'mc', prompt: 'Qual som corresponde à letra abaixo?', ar: 'د', hideAudio: true, opts: ['Som de “d” (dado)', 'Som de “a” longo', 'Som de “b” (bola)'], ans: 0, hint: 'É a primeira consoante que você viu hoje.', explain: 'د = som de “d” (Dāl).' },
          { type: 'mc', prompt: 'Qual imagem mental ajuda a lembrar do desenho de Dāl?', ar: '؟', opts: ['Pequeno bumerangue aberto para a esquerda', 'Traço reto em pé igual ao número 1'], ans: 0, hint: 'Pense numa curva baixa apoiada na linha.', explain: 'د lembra um bumerangue sentado na linha.' },
          { type: 'mc', prompt: 'Por que existem pequenos espaços no meio de algumas palavras árabes?', ar: '؟', opts: ['Porque letras teimosas não ligam à esquerda', 'Por erro de digitação'], ans: 0, hint: 'Lembre do comportamento de Dāl.', explain: 'Letras teimosas sempre criam um corte visual à esquerda.' },
          { type: 'mc', prompt: 'Em uma linha de texto árabe, qual lado você lê primeiro?', ar: '؟', opts: ['O lado direito', 'O lado esquerdo'], ans: 0, hint: 'O inverso do português.', explain: 'Começamos sempre pela direita (RTL).' },
          { type: 'mc', prompt: 'Quantos pontos em cima ou embaixo tem a letra Dāl?', ar: '؟', opts: ['Nenhum ponto', '1 ponto embaixo', '2 pontos em cima'], ans: 0, hint: 'Pense no desenho simples de um bumerangue limpo.', explain: 'د (Dāl) não leva nenhum ponto.' },
          { type: 'input', prompt: 'Digite a letra do nosso alfabeto que representa o som de د:', ar: 'د', hideAudio: true, accept: ['d', 'da', 'dal'], placeholder: 'Digite aqui...', hint: 'Como em “dado”.', explain: 'د (Dāl) equivale ao som de “d”!' }
        ]
      },
      {
        id: 'u1-l2', emblem: 'د', title: 'Treino auditivo: د',
        steps: [
          { type: 'teach', tag: 'Reforço sonoro', title: 'Memorizando som e forma', ar: 'دَا', tr: 'dā', pt: 'Som aberto de Dāl', mnemonic: 'Para treinar o ouvido sem confundir, ouça a sílaba aberta “dā” e associe ao pequeno bumerangue sentado na linha.', cta: 'Ouvir e praticar' },
          { type: 'audio_mc', prompt: 'Ouça o som da sílaba e escolha a descrição correta:', ar: 'دَا', opts: ['Começa com som de “d” (Dāl)', 'Começa com som de “b”', 'Começa com som de “s”'], ans: 0, hint: 'Ouça a consoante “d” no início.', explain: 'د (Dāl) tem som de “d” seco, como em dado.' },
          { type: 'mc', prompt: 'Qual descrição combina com a letra abaixo?', ar: 'د', hideAudio: true, opts: ['Bumerangue sentado na linha', 'Traço reto em pé'], ans: 0, hint: 'Observe o formato angular.', explain: 'د é o pequeno bumerangue sentado na linha.' },
          { type: 'mc', prompt: 'A letra abaixo se liga à letra da direita ou da esquerda?', ar: 'د', hideAudio: true, opts: ['Apenas à direita', 'Apenas à esquerda'], ans: 0, hint: 'Ela é uma letra teimosa.', explain: 'د pode ligar à direita, mas nunca à esquerda.' },
          { type: 'audio_mc', prompt: 'Escute novamente (tente também 0.7×) e identifique o som:', ar: 'د', opts: ['“d” seco (Dāl)', '“r” vibrante', '“f” soprado'], ans: 0, hint: 'Mesmo som inicial da palavra “dado”.', explain: 'د (Dāl) — som de “d”.' },
          { type: 'mc', prompt: 'Qual é o nome tradicional desta letra?', ar: 'د', hideAudio: true, opts: ['Dāl', 'Alif', 'Bāʾ'], ans: 0, hint: 'O nome começa com o próprio som dela.', explain: 'Dāl (د)!' },
          { type: 'mc', prompt: 'Qual é a direção correta ao ler várias letras árabes seguidas?', ar: '؟', opts: ['Direita → Esquerda', 'Esquerda → Direita'], ans: 0, hint: 'RTL (Right-to-Left).', explain: 'Todo texto árabe segue da direita para a esquerda.' },
          { type: 'mc', prompt: 'Na fala cotidiana, o som de د costuma mudar para “dj” (como em “dia”)?', ar: 'د', hideAudio: true, opts: ['Não, é sempre “d” seco', 'Sim, vira “dj”'], ans: 0, hint: 'Som limpo como em “dado”.', explain: 'No árabe, د é sempre “d” seco.' },
          { type: 'mc', prompt: 'Quantos pontos a letra د leva no seu desenho?', ar: 'د', hideAudio: true, opts: ['Zero pontos (nenhum)', '1 ponto embaixo', '2 pontos em cima'], ans: 0, hint: 'Olhe para o bumerangue limpo acima.', explain: 'د (Dāl) não tem ponto.' },
          { type: 'input', prompt: 'Escreva o som curto de Dāl (1 letra):', ar: 'د', hideAudio: true, accept: ['d', 'da'], placeholder: 'Digite aqui...', hint: 'Mesma consoante inicial de “dado”.', explain: 'د = “d”!' }
        ]
      },
      {
        id: 'u1-l3', emblem: 'ا', title: 'O traço longo ا e دَا',
        steps: [
          { type: 'teach', tag: '2ª letra', title: 'Sua primeira vogal longa', ar: 'ا', tr: 'ā (Alif)', pt: 'Som de “a” longo', mnemonic: 'ا (Alif) é um traço reto em pé, igual ao número 1. Assim como د, ela não liga à esquerda.', cta: 'Praticar' },
          { type: 'mc', prompt: 'Qual destes símbolos é Alif (som de “a” longo)?', ar: '؟', opts: ['د', 'ا'], ans: 1, hint: 'Procure o traço reto em pé.', explain: 'ا (Alif) alonga o som “a”.' },
          { type: 'teach', tag: 'Combinando (RTL)', title: 'Sua primeira sílaba', ar: 'دَا', tr: 'dā', pt: 'Som: “dá”', breakdown: [{ ar: 'د', tr: 'd', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: '2ª (esquerda)' }], mnemonic: 'Comece pela direita: د (“d”) + ا (“ā”) = دَا (dā).', cta: 'Ouvir e praticar' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a sílaba correspondente:', ar: 'دَا', opts: ['دَا', 'ا'], ans: 0, hint: 'Ouça se há o som “d” antes da vogal aberta.', explain: 'دَا lê-se “dā”.' }
        ]
      },
      {
        id: 'u1-l4', emblem: 'ا', title: 'Contraste: د × ا',
        steps: [
          { type: 'audio_mc', prompt: 'Ouça com atenção e escolha o que foi dito:', ar: 'ا', opts: ['ا', 'دَا'], ans: 0, hint: 'Note se há consoante no começo.', explain: 'ا (Alif) é o som aberto “ā”.' },
          { type: 'tile', prompt: 'Monte a sílaba “dā” da direita para a esquerda:', ar: 'دَا', tiles: ['د', 'ا'], answer: ['د', 'ا'], hint: 'Comece pela consoante (direita) e depois a vogal longa.', explain: 'د + ا = دَا (dā).' }
        ]
      },
      {
        id: 'u1-l5', emblem: 'ر', title: 'O som ر e a palavra دَار',
        steps: [
          { type: 'teach', tag: 'Nova letra', title: 'Escorregador abaixo da linha', ar: 'ر', tr: 'r (Rāʾ)', pt: 'Som de “r” vibrante de “caro”', mnemonic: 'Diferente de د (que senta na linha), ر desce abaixo dela como um escorregador. Também não liga à esquerda.', cta: 'Praticar' },
          { type: 'mc', prompt: 'Qual letra abaixo é Rāʾ (som de “r” vibrante)?', ar: '؟', opts: ['د', 'ا', 'ر'], ans: 2, hint: 'Procure a curva fina que desce abaixo da linha.', explain: 'ر (Rāʾ) tem som de “r” vibrante.' },
          { type: 'teach', tag: 'Sua 1ª palavra real', title: 'Juntando 3 letras conhecidas', ar: 'دَار', tr: 'dār', pt: 'Lar / casa', breakdown: [{ ar: 'دَ', tr: 'da', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: '2ª (meio)' }, { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }], mnemonic: 'Nenhuma das três se encosta porque <bdi class="ar-inline">د</bdi>, <bdi class="ar-inline">ا</bdi> e <bdi class="ar-inline">ر</bdi> não ligam à esquerda!', cta: 'Ouvir e praticar' }
        ]
      },
      {
        id: 'u1-l6', emblem: 'ر', title: 'Montagem RTL: دَار',
        steps: [
          { type: 'tile', prompt: 'Monte دَار (lar) da direita para a esquerda:', ar: 'دَار', tiles: ['دَ', 'ا', 'ر'], answer: ['دَ', 'ا', 'ر'], hint: 'دَ (d) → ا (ā) → ر (r).', explain: 'دَ + ا + ر = دَار (dār = lar / casa).' },
          { type: 'input', prompt: 'Como se lê دَار?', ar: 'دَار', accept: ['dar', 'daar'], placeholder: 'Ex: dar', hint: 'd + ā + r.', explain: 'دَار (dār) = lar / casa.' }
        ]
      },
      {
        id: 'u1-l7', emblem: 'و', title: 'O laço و e دُور',
        steps: [
          { type: 'teach', tag: 'Nova letra', title: 'Vogal longa “u”', ar: 'و', tr: 'w / ū (Wāw)', pt: 'Som de “u” longo ou “w”', mnemonic: 'و parece um laço com cauda que desce. Também é teimosa (não liga à esquerda).', cta: 'Ver em palavra' },
          { type: 'teach', tag: 'Comparando vogais', title: 'De lar para lares', ar: 'دُور', tr: 'dūr', pt: 'Casas / lares', breakdown: [{ ar: 'دُ', tr: 'du', note: 'som u' }, { ar: 'و', tr: 'ū', note: 'estica o u' }, { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }], mnemonic: 'Trocar ا por و muda دَار (casa) para دُور (casas)!', cta: 'Ouvir دُور' }
        ]
      },
      {
        id: 'u1-l8', emblem: 'و', title: 'Contraste: دَار × دُور',
        steps: [
          { type: 'audio_mc', prompt: 'Ouça com atenção e escolha a palavra correta:', ar: 'دُور', opts: ['دَار', 'دُور'], ans: 1, hint: 'Preste atenção na vogal arredondada “u”.', explain: 'دُور (dūr) usa و para alongar o som “u” (lares / casas).' },
          { type: 'audio_mc', prompt: 'E agora, qual palavra você ouviu?', ar: 'دَار', opts: ['دَار', 'دُور'], ans: 0, hint: 'Vogal aberta “a”.', explain: 'دَار (dār) = lar / casa.' },
          { type: 'mc', prompt: 'O que as 4 letras vistas até aqui (د · ا · ر · و) têm em comum?', ar: '؟', opts: ['Nenhuma liga à esquerda (são teimosas)', 'Todas ligam dos dois lados'], ans: 0, hint: 'Repare nos espaços dentro de دَار e دُور.', explain: 'ا د ر و são 4 das 6 letras teimosas.' }
        ]
      },
      {
        id: 'u1-l9', emblem: 'ب', title: 'Barco I: ب e بَاب',
        steps: [
          { type: 'teach', tag: 'Família dos barcos', title: '1 ponto embaixo', ar: 'ب', tr: 'b (Bāʾ)', pt: 'Som de “b” como em bola', mnemonic: 'Imagine um barco com 1 ponto emBAIXO — “baixo” começa com B! E diferente das 4 anteriores, ب liga dos dois lados.', cta: 'Praticar ب' },
          { type: 'mc', prompt: 'Quantos pontos tem ب e onde ficam?', ar: 'ب', opts: ['1 ponto embaixo', '2 pontos em cima'], ans: 0, hint: '1 ponto emBaixo = B.', explain: 'ب (Bāʾ) tem 1 ponto embaixo.' },
          { type: 'teach', tag: 'Palavra real', title: 'Primeira letra conectada!', ar: 'بَاب', tr: 'bāb', pt: 'Porta', breakdown: [{ ar: 'بَ', tr: 'ba', note: 'liga à esq.' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'ب', tr: 'b', note: 'solta' }], mnemonic: 'بَ dá a mão para ا! Depois ا corta a ligação e o último ب fica sozinho.', cta: 'Ouvir بَاب' }
        ]
      },
      {
        id: 'u1-l10', emblem: 'ب', title: 'Treino: بَاب (porta)',
        steps: [
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'بَاب', opts: ['Porta', 'Lar (dār)', 'Lares (dūr)'], ans: 0, hint: 'Começa e termina com “b”.', explain: 'بَاب (bāb) = porta.' },
          { type: 'tile', prompt: 'Monte بَاب (porta):', ar: 'بَاب', tiles: ['بَ', 'ا', 'ب', 'ر'], answer: ['بَ', 'ا', 'ب'], hint: 'بَ → ا → ب.', explain: 'بَ + ا + ب = بَاب (bāb).' }
        ]
      },
      {
        id: 'u1-l11', emblem: 'ت', title: 'Barco II: ت vs ب',
        steps: [
          { type: 'teach', tag: 'Mesmo barco, novos pontos', title: '2 pontos no teto', ar: 'ت', tr: 't (Tāʾ)', pt: 'Som de “t” como em tatu', mnemonic: 'Mesmo barco de ب, com 2 pontos em cima — 2 pontos no TETO = T!', cta: 'Comparar ب e ت' },
          { type: 'mc', prompt: 'Qual letra é Tāʾ (som de “t”)?', ar: '؟', opts: ['ب', 'ت'], ans: 1, hint: '2 pontos no Teto = T.', explain: 'ت tem 2 pontos em cima; ب tem 1 embaixo.' },
          { type: 'audio_mc', prompt: 'Ouça o som da letra e escolha qual é:', ar: 'تَا', opts: ['ت', 'ب'], ans: 0, hint: 'Consoante seca “t” (2 pontos em cima).', explain: 'تَا (tā) — letra Tāʾ.' }
        ]
      },
      {
        id: 'u1-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 1',
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'بَاب', opts: ['Porta', 'Lar', 'Casas'], ans: 0, hint: 'bāb.', explain: 'بَاب (bāb) = porta.' },
          { type: 'audio_mc', prompt: 'E esta?', ar: 'دُور', opts: ['Casas / lares', 'Porta'], ans: 0, hint: 'dūr (com و).', explain: 'دُور (dūr) = lares.' },
          { type: 'mc', prompt: 'Quantas letras você já aprendeu nesta unidade?', ar: '٦', opts: ['6 letras', '3 letras'], ans: 0, hint: 'Conte: د, ا, ر, و, ب, ت.', explain: 'مُمْتَاز! Você dominou suas 6 primeiras letras: د ا ر و ب ت.' }
        ]
      }
    ]
  },

  // ==================== UNIDADE 2 (12 lições) ====================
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
      { id: 'u2-l1', emblem: 'ن', title: 'ن (1 ponto na nuvem)', steps: [
        { type: 'teach', tag: 'Barco com 1 ponto cima', title: 'N de nuvem', ar: 'ن', tr: 'n (Nūn)', pt: 'Som de “n”', mnemonic: 'Tigela funda com 1 ponto em cima: 1 ponto na NUVEM = N.', cta: 'Praticar ن' },
        { type: 'mc', prompt: 'Qual barco tem 1 ponto em cima (N)?', ar: '؟', opts: ['ب', 'ت', 'ن'], ans: 2, hint: '1 ponto na Nuvem.', explain: 'ن = 1 cima (n); ب = 1 baixo (b); ت = 2 cima (t).' },
        { type: 'audio_mc', prompt: 'Ouça o som da letra e escolha qual é:', ar: 'نَا', opts: ['ن', 'ب'], ans: 0, hint: 'Som nasal “n” (1 ponto na nuvem).', explain: 'نَا (nā) — letra Nūn.' }
      ]},
      { id: 'u2-l2', emblem: 'ي', title: 'ي (2 pontos embaixo)', steps: [
        { type: 'teach', tag: 'Vogal longa “i”', title: 'Não confunda com ت!', ar: 'ي', tr: 'y / ī (Yāʾ)', pt: 'Som de “i” longo ou “y”', mnemonic: 'No início e meio, يـ leva 2 pontos embaixo. Compare: تـ (2 cima) × يـ (2 baixo).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Onde ficam os 2 pontos de Yāʾ no meio da palavra?', ar: 'ـيـ', opts: ['Embaixo da linha', 'Em cima da linha'], ans: 0, hint: 'Compare com Tāʾ (que leva no teto).', explain: 'ـيـ tem 2 pontos embaixo; ـتـ tem 2 em cima.' },
        { type: 'audio_mc', prompt: 'Ouça o som da letra e escolha qual é:', ar: 'يَا', opts: ['ي', 'ت'], ans: 0, hint: 'Som aberto “ya”.', explain: 'يَا (yā) — letra Yāʾ.' }
      ]},
      { id: 'u2-l3', emblem: 'ب', title: 'Palavra real: بَيْتٌ (casa)', steps: [
        { type: 'teach', tag: 'Combinando barcos', title: 'Casa', ar: 'بَيْتٌ', tr: 'bayt', pt: 'Casa', breakdown: [{ ar: 'بَ', tr: 'ba', note: '1 baixo' }, { ar: 'يْ', tr: 'y', note: '2 baixos' }, { ar: 'تٌ', tr: 't', note: '2 altos' }], mnemonic: '1 baixo (b) + 2 baixos (y) + 2 altos (t) = bayt!', spoken: 'Na fala urbana: bēt.', cta: 'Ouvir بَيْتٌ' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'بَيْتٌ', opts: ['Casa', 'Porta', 'Lar (dār)'], ans: 0, hint: 'bayt.', explain: 'بَيْتٌ = casa.' },
        { type: 'tile', prompt: 'Monte بَيْتٌ (casa):', ar: 'بَيْتٌ', tiles: ['بَ', 'يْ', 'تٌ', 'نْ'], answer: ['بَ', 'يْ', 'تٌ'], hint: 'بَ → يْ → تٌ.', explain: 'بَيْتٌ (bayt).' }
      ]},
      { id: 'u2-l4', emblem: 'ن', title: 'Palavra real: بِنْتٌ (menina)', steps: [
        { type: 'teach', tag: 'Só letras conhecidas', title: 'Menina / filha', ar: 'بِنْتٌ', tr: 'bint', pt: 'Menina / filha', breakdown: [{ ar: 'بِ', tr: 'bi', note: '1 baixo' }, { ar: 'نْ', tr: 'n', note: '1 alto' }, { ar: 'تٌ', tr: 't', note: '2 altos' }], mnemonic: 'bi + n + t = bint!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a palavra correta:', ar: 'بِنْتٌ', opts: ['بِنْتٌ', 'بَيْتٌ'], ans: 0, hint: 'Perceba o som de “n” no meio.', explain: 'بِنْتٌ (bint) = menina / filha.' },
        { type: 'tile', prompt: 'Monte بِنْتٌ:', ar: 'بِنْتٌ', tiles: ['بِ', 'نْ', 'تٌ', 'يْ'], answer: ['بِ', 'نْ', 'تٌ'], hint: '1 baixo → 1 alto → 2 altos.', explain: 'بِنْتٌ (bint).' }
      ]},
      { id: 'u2-l5', emblem: 'ث', title: 'ث (3 pontos em cima)', steps: [
        { type: 'teach', tag: 'O último barco', title: 'Som de “th” (think)', ar: 'ث', tr: 'th (Thāʾ)', pt: 'Língua entre os dentes', mnemonic: 'Mesmo barco com 3 pontos em cima — “três” pontos = ث.', spoken: 'Na rua vira “t” ou “s” (ثَلَاثَة → talāta).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça o som e escolha a letra correspondente:', ar: 'ثَا', opts: ['ث', 'ت'], ans: 0, hint: 'Som soprado entre os dentes (3 pontos).', explain: 'ثَا (thā) — letra Thāʾ.' }
      ]},
      { id: 'u2-l6', emblem: 'ز', title: 'As irmãs teimosas: ذ e ز', steps: [
        { type: 'teach', tag: 'Fechando as 6 teimosas', title: 'Irmãs com ponto de د e ر', ar: 'ذ · ز', tr: 'dh · z', pt: 'ذ (th suave) e ز (z)', mnemonic: 'Coloque 1 ponto em cima: د vira ذ e ر vira ز (“z” de zebra)!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual letra é ر com 1 ponto em cima (som “z”)?', ar: '؟', opts: ['ذ', 'ز', 'ث'], ans: 1, hint: 'Desce abaixo da linha.', explain: 'ز (Zāy) = som de “z”.' },
        { type: 'mc', prompt: 'Qual grupo contém TODAS as 6 letras teimosas?', ar: '؟', opts: ['ا د ذ ر ز و', 'ب ت ث ن ي'], ans: 0, hint: 'As 4 da U1 + ذ e ز.', explain: 'ا د ذ ر ز و nunca ligam à esquerda.' }
      ]},
      { id: 'u2-l7', emblem: 'س', title: 'Dentes: س e دَرْسٌ', steps: [
        { type: 'teach', tag: '3 dentinhos', title: 'Sem ponto = “s”', ar: 'س', tr: 's (Sīn)', pt: 'Som de “s” como em sol', mnemonic: '3 dentinhos sem ponto, igual a um serrote = S!', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Cortes reais', title: 'Lição / aula', ar: 'دَرْسٌ', tr: 'dars', pt: 'Lição / aula', breakdown: [{ ar: 'دَ', tr: 'da', note: 'teimosa' }, { ar: 'رْ', tr: 'r', note: 'teimosa' }, { ar: 'سٌ', tr: 's', note: 'isolada' }], mnemonic: 'Como د e ر não ligam à esquerda, سٌ fica sozinho.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'دَرْسٌ', opts: ['Lição / aula', 'Casa'], ans: 0, hint: 'dars.', explain: 'دَرْسٌ (dars) = lição.' }
      ]},
      { id: 'u2-l8', emblem: 'ش', title: 'ش (3 pontos = chuveiro)', steps: [
        { type: 'teach', tag: '3 dentinhos + 3 pontos', title: 'Som de “ch / sh”', ar: 'ش', tr: 'sh (Shīn)', pt: 'Som de “ch” como em chave', mnemonic: 'Mesmos dentinhos de س com 3 gotinhas em cima — chuveiro (SH)!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o som correspondente:', ar: 'شَا', opts: ['ش', 'س'], ans: 0, hint: 'Som chiado (3 pontos em cima).', explain: 'شَا (shā) — letra Shīn.' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a escrita da palavra “chá”:', ar: 'شَايٌ', opts: ['شَايٌ', 'دَرْسٌ'], ans: 0, hint: 'Começa com som chiado “sh” + ا + ي.', explain: 'شَايٌ (shāy) = chá.' }
      ]},
      { id: 'u2-l9', emblem: 'ش', title: 'Contraste: دَرْسٌ × شَايٌ', steps: [
        { type: 'audio_mc', prompt: 'Ouça com atenção:', ar: 'دَرْسٌ', opts: ['Lição (dars)', 'Chá (shāy)'], ans: 0, hint: 'Começa com “d” e termina com “s” suave.', explain: 'دَرْسٌ (dars) = lição.' },
        { type: 'tile', prompt: 'Monte شَايٌ (chá):', ar: 'شَايٌ', tiles: ['شَ', 'ا', 'يٌ', 'سَ'], answer: ['شَ', 'ا', 'يٌ'], hint: 'Comece com شَ (3 pontos).', explain: 'شَ + ا + يٌ = شَايٌ (shāy).' }
      ]},
      { id: 'u2-l10', emblem: 'ح', title: 'Ganchos: ح e خ (خُبْزٌ)', steps: [
        { type: 'teach', tag: 'Sem ponto × ponto cima', title: 'Sopro × arranhado', ar: 'ح · خ', tr: 'ḥ · kh (Ḥāʾ e Khāʾ)', pt: 'ح sopro da garganta · خ “r” forte', mnemonic: 'ح (sem ponto) = sopro para embaçar vidro. خ (1 ponto em cima) = “r” forte carioca.', cta: 'Ouvir خُبْزٌ' },
        { type: 'mc', prompt: 'Qual gancho tem 1 ponto em cima?', ar: '؟', opts: ['ح', 'خ'], ans: 1, hint: 'Sem ponto = ح.', explain: 'خ (Khāʾ) = ponto em cima.' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'خُبْزٌ', opts: ['Pão', 'Amor'], ans: 0, hint: 'khubz.', explain: 'خُبْزٌ = pão.' }
      ]},
      { id: 'u2-l11', emblem: 'ج', title: 'Gancho: ج (جَمِيلٌ)', steps: [
        { type: 'teach', tag: '1 ponto na barriga', title: 'Jīm', ar: 'ج', tr: 'j (Jīm)', pt: 'Som de “j” (no Egito: “g” duro)', mnemonic: 'Ponto guardado dentro da barriga do gancho!', spoken: 'No Egito: gamīl.', cta: 'Ouvir جَمِيلٌ' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'جَمِيلٌ', opts: ['Bonito', 'Pão'], ans: 0, hint: 'jamīl / gamīl.', explain: 'جَمِيلٌ = bonito.' },
        { type: 'mc', prompt: 'Qual gancho tem ponto dentro da barriga?', ar: '؟', opts: ['ج', 'ح', 'خ'], ans: 0, hint: 'j de barriga cheia.', explain: 'ج (Jīm).' }
      ]},
      { id: 'u2-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 2', steps: [
        { type: 'mc', prompt: 'Qual par difere só pelo ponto embaixo × em cima?', ar: 'ب · ن', opts: ['ب e ن', 'س e ش'], ans: 0, hint: '1 baixo × 1 cima.', explain: 'ب (b) e ن (n).' },
        { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'بِنْتٌ', opts: ['Menina', 'Lição'], ans: 0, hint: 'bint.', explain: 'بِنْتٌ = menina.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'خُبْزٌ', opts: ['Pão', 'Sol'], ans: 0, hint: 'khubz.', explain: 'مُمْتَاز! Unidade 2 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 3 (12 lições) ====================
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
      { id: 'u3-l1', emblem: 'ص', title: 'Enfática ص (صَبَاحٌ)', steps: [
        { type: 'teach', tag: 'Som enfático', title: '“S” grave e encorpado', ar: 'ص', tr: 'ṣ (Ṣād)', pt: '“S” pesado (língua recuada)', mnemonic: 'Laço ovalado + 1 dentinho. Escurece a vogal “a” ao lado.', cta: 'Ouvir صَبَاحٌ' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a palavra que significa “manhã”:', ar: 'صَبَاحٌ', opts: ['صَبَاحٌ', 'دَرْسٌ'], ans: 0, hint: 'Começa com o “s” enfático.', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.' }
      ]},
      { id: 'u3-l2', emblem: 'ص', title: 'Contraste: س × ص', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique a letra correta:', ar: 'صَا', opts: ['ص', 'س'], ans: 0, hint: 'Som mais escuro e grave (enfático).', explain: 'صَا (ṣā) é o som enfático de Ṣād.' },
        { type: 'mc', prompt: 'Qual letra é a versão enfática de س?', ar: 'س · ص', opts: ['ص', 'ش'], ans: 0, hint: 'Tem laço ovalado.', explain: 'ص é par enfático de س.' }
      ]},
      { id: 'u3-l3', emblem: 'ض', title: 'Enfática ض (ضَيْفٌ)', steps: [
        { type: 'teach', tag: 'Irmã de ص', title: '1 ponto em cima = Ḍād', ar: 'ض', tr: 'ḍ (Ḍād)', pt: '“D” pesado', mnemonic: 'Mesmo desenho de ص com 1 ponto em cima.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'ضَيْفٌ', opts: ['Hóspede', 'Pão'], ans: 0, hint: 'ḍayf.', explain: 'ضَيْفٌ = hóspede.' }
      ]},
      { id: 'u3-l4', emblem: 'ط', title: 'Enfática ط (طَرِيقٌ)', steps: [
        { type: 'teach', tag: 'Laço com haste', title: '“T” pesado', ar: 'ط', tr: 'ṭ (Ṭāʾ)', pt: '“T” grosso, sem ponto', mnemonic: 'Laço com haste vertical, sem nenhum ponto.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'طَرِيقٌ', opts: ['Caminho', 'Manhã'], ans: 0, hint: 'ṭarīq.', explain: 'طَرِيقٌ = caminho.' }
      ]},
      { id: 'u3-l5', emblem: 'ظ', title: 'Enfática ظ (ظُهْرٌ)', steps: [
        { type: 'teach', tag: 'Irmã de ط', title: '1 ponto em cima = Ẓāʾ', ar: 'ظ', tr: 'ẓ (Ẓāʾ)', pt: '“DH” pesado', mnemonic: 'Mesmo desenho de ط com 1 ponto em cima.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'ظُهْرٌ', opts: ['Meio-dia', 'Caminho'], ans: 0, hint: 'ẓuhr.', explain: 'ظُهْرٌ = meio-dia.' }
      ]},
      { id: 'u3-l6', emblem: 'ط', title: 'Revisão das 4 Enfáticas', steps: [
        { type: 'mc', prompt: 'Qual grupo contém SOMENTE letras enfáticas?', ar: '؟', opts: ['ص ض ط ظ', 'س ش ح خ'], ans: 0, hint: 'Os dois pares de laços.', explain: 'ص ض ط ظ são as 4 enfáticas.' },
        { type: 'mc', prompt: 'Qual par tem haste vertical?', ar: '؟', opts: ['ط e ظ', 'ص e ض'], ans: 0, hint: 'Olhe o palito em pé.', explain: 'ط e ظ têm haste vertical.' }
      ]},
      { id: 'u3-l7', emblem: 'ع', title: 'Garganta: ع (ʿAyn)', steps: [
        { type: 'teach', tag: 'Som único', title: 'Faringe tensa', ar: 'ع', tr: 'ʿ (ʿAyn)', pt: 'Vogal apertada na garganta', mnemonic: 'Parece um “3” virado para a direita. Ouça em 0.7× na aba Letras!', cta: 'Ouvir عَرَبِيٌّ' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'عَرَبِيٌّ', opts: ['Árabe', 'Casa'], ans: 0, hint: 'ʿarabī.', explain: 'عَرَبِيٌّ = árabe!' }
      ]},
      { id: 'u3-l8', emblem: 'غ', title: 'Garganta: غ (Ghayn)', steps: [
        { type: 'teach', tag: 'Irmã de ع', title: 'R francês com 1 ponto', ar: 'غ', tr: 'gh (Ghayn)', pt: 'Gargarejo suave / r de Paris', mnemonic: 'Desenho de ع com 1 ponto em cima!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'غُرْفَةٌ', opts: ['Quarto', 'Hóspede'], ans: 0, hint: 'ghurfa.', explain: 'غُرْفَةٌ = quarto.' }
      ]},
      { id: 'u3-l9', emblem: 'ع', title: 'Contraste: ع × غ', steps: [
        { type: 'audio_mc', prompt: 'Ouça e escolha a letra correta:', ar: 'غَا', opts: ['غ', 'ع'], ans: 0, hint: 'Som de r francês/gargarejo (com 1 ponto).', explain: 'غَا (ghā) — letra Ghayn.' },
        { type: 'mc', prompt: 'Qual das duas letras NÃO tem ponto?', ar: 'ع · غ', opts: ['ع', 'غ'], ans: 0, hint: 'Compare os desenhos.', explain: 'ع (ʿAyn) sem ponto; غ (Ghayn) com 1 ponto.' }
      ]},
      { id: 'u3-l10', emblem: 'ف', title: 'ف (Fāʾ) e فِنْجَانٌ', steps: [
        { type: 'teach', tag: '1 ponto em cima', title: 'Som de “f”', ar: 'فِنْجَانٌ', formsFor: 'ف', tr: 'finjān', pt: 'Xícara', mnemonic: 'Cabeça redonda com 1 ponto em cima sobre base de barco = F!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'فِنْجَانٌ', opts: ['Xícara', 'Livro'], ans: 0, hint: 'finjān.', explain: 'فِنْجَانٌ = xícara.' }
      ]},
      { id: 'u3-l11', emblem: 'ق', title: 'ق × ك (قَهْوَةٌ × كِتَابٌ)', steps: [
        { type: 'teach', tag: '2 pontos × som leve', title: 'Qāf (ق) vs Kāf (ك)', ar: 'ق · ك', tr: 'q · k (Qāf e Kāf)', pt: 'ق fundo na garganta · ك leve como em casa', mnemonic: 'ق tem 2 pontos (ex.: قَهْوَةٌ = café). ك não tem pontos e faz “k” leve (ex.: كِتَابٌ = livro).', cta: 'Comparar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'كِتَابٌ', opts: ['Livro', 'Café'], ans: 0, hint: 'kitāb.', explain: 'كِتَابٌ = livro.' },
        { type: 'mc', prompt: 'Quantos pontos tem ق (Qāf)?', ar: 'ق', hideAudio: true, opts: ['2 pontos', '1 ponto'], ans: 0, hint: 'ف tem 1; ق tem 2.', explain: 'ق = 2 pontos.' }
      ]},
      { id: 'u3-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 3', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'صَبَاحٌ', opts: ['Manhã', 'Quarto'], ans: 0, hint: 'ṣabāḥ.', explain: 'صَبَاحٌ = manhã.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'عَرَبِيٌّ', opts: ['Árabe', 'Xícara'], ans: 0, hint: 'ʿarabī.', explain: 'Excelente! Faltam só as últimas letras na U4.' }
      ]}
    ]
  },

  // ==================== UNIDADE 4 (12 lições) ====================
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
      { id: 'u4-l1', emblem: 'ل', title: 'ل (Lām) e لَيْلٌ', steps: [
        { type: 'teach', tag: 'Não confunda com ا!', title: 'Lām liga à esquerda', ar: 'لَيْلٌ', formsFor: 'ل', tr: 'layl', pt: 'Noite', mnemonic: 'ل é alta como ا, mas sempre dá a mão à esquerda!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'لَيْلٌ', opts: ['Noite', 'Dia'], ans: 0, hint: 'layl.', explain: 'لَيْلٌ = noite.' }
      ]},
      { id: 'u4-l2', emblem: 'لا', title: 'Ligadura لا (não)', steps: [
        { type: 'teach', tag: 'Fusão obrigatória', title: 'ل + ا sempre vira لا', ar: 'لا', tr: 'lā', pt: 'Não', mnemonic: 'Sempre que Lām encontra Alif, eles se abraçam nesse desenho! Sozinha significa “não”.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Que duas letras se fundem nesta ligadura?', ar: 'لا', hideAudio: true, opts: ['Lām + Alif', 'Mīm + Wāw'], ans: 0, hint: 'Lembre do som “lā”.', explain: 'ل + ا = لا (lā).' }
      ]},
      { id: 'u4-l3', emblem: 'م', title: 'م (Mīm) e مَاءٌ', steps: [
        { type: 'teach', tag: 'Bolinha com cauda', title: 'Som de “m”', ar: 'مَاءٌ', formsFor: 'م', tr: 'māʾ', pt: 'Água', spoken: 'Na fala: mayya ou may.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَاءٌ', opts: ['Água', 'Noite'], ans: 0, hint: 'māʾ.', explain: 'مَاءٌ = água.' }
      ]},
      { id: 'u4-l4', emblem: 'ه', title: 'ه (Hāʾ) e هُنَا', steps: [
        { type: 'teach', tag: 'Sopro leve', title: 'Como “h” em house', ar: 'هُنَا', formsFor: 'ه', tr: 'hunā', pt: 'Aqui', mnemonic: 'Diferente de ح (garganta), ه é bem leve e relaxado.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'هُنَا', opts: ['Aqui', 'Água'], ans: 0, hint: 'hunā.', explain: 'هُنَا = aqui.' }
      ]},
      { id: 'u4-l5', emblem: 'ه', title: 'Contraste: ه × ح', steps: [
        { type: 'audio_mc', prompt: 'Ouça com atenção e escolha a letra correta:', ar: 'حَا', opts: ['ح', 'ه'], ans: 0, hint: 'Sopro mais forte e tenso vindo da garganta.', explain: 'حَا (ḥā) sai da faringe (Ḥāʾ).' },
        { type: 'mc', prompt: 'Qual letra é mais suave (como “h” em “hello”)?', ar: '؟', opts: ['ه', 'ح'], ans: 0, hint: 'Não é o sopro forte da garganta.', explain: 'ه (Hāʾ) é o sopro leve; ح (Ḥāʾ) sai da garganta.' }
      ]},
      { id: 'u4-l6', emblem: 'ة', title: 'ة (Tāʾ Marbūṭa)', steps: [
        { type: 'teach', tag: 'Exclusiva do fim', title: 'Marca do feminino', ar: 'مَدِينَةٌ', tr: 'madīna', pt: 'Cidade', mnemonic: 'Desenho de ه final + 2 pontos em cima. Só aparece no fim da palavra.', cta: 'Ouvir' },
        { type: 'mc', prompt: 'Onde ة pode aparecer?', ar: 'ـة', opts: ['Apenas no fim', 'No início'], ans: 0, hint: '“Tāʾ fechada”.', explain: 'Exclusiva do fim da palavra.' }
      ]},
      { id: 'u4-l7', emblem: 'ى', title: 'ى e ء (sinais finais)', steps: [
        { type: 'teach', tag: 'Alif Maqṣūra e Hamza', title: 'Sem pontos no fim = ā', ar: 'عَلَى', tr: 'ʿalā', pt: 'Sobre / em cima', mnemonic: 'ى parece ي sem pontos e soa como “ā” longo no fim. E ء (hamza) é o pequeno corte glotal.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual é o som de ى no fim de عَلَى?', ar: 'عَلَى', hideAudio: true, opts: ['ā longo', 'i curto'], ans: 0, hint: 'Funciona como Alif final.', explain: 'عَلَى (ʿalā) = sobre.' }
      ]},
      { id: 'u4-l8', emblem: 'ك', title: 'Nomes I: كَرِيم (Karīm)', steps: [
        { type: 'teach', tag: 'Leitura de nomes', title: 'Nome masculino', ar: 'كَرِيم', tr: 'Karīm', pt: 'Karim (“generoso”)', breakdown: [{ ar: 'كَ', tr: 'ka', note: 'k' }, { ar: 'رِ', tr: 'ri', note: 'r' }, { ar: 'ي', tr: 'ī', note: 'alonga i' }, { ar: 'م', tr: 'm', note: 'm final' }], mnemonic: 'Você acabou de ler um nome árabe inteiro!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o nome dito:', ar: 'كَرِيم', opts: ['كَرِيم', 'نُورٌ'], ans: 0, hint: 'Começa com k.', explain: 'كَرِيم (Karīm).' }
      ]},
      { id: 'u4-l9', emblem: 'ن', title: 'Nomes II: نُور (Nūr)', steps: [
        { type: 'teach', tag: 'Nome unissex', title: 'Luz!', ar: 'نُورٌ', tr: 'Nūr', pt: 'Nūr (“luz”)', mnemonic: 'ن + و + ر = Nūr! Usado tanto como nome quanto para dizer “luz”.', cta: 'Montar' },
        { type: 'tile', prompt: 'Monte نُورٌ (Nūr):', ar: 'نُورٌ', tiles: ['نُ', 'و', 'رٌ', 'بَ'], answer: ['نُ', 'و', 'رٌ'], hint: 'نُ → و → رٌ.', explain: 'نُورٌ (Nūr).' }
      ]},
      { id: 'u4-l10', emblem: 'س', title: 'Nomes III: سَارَة e عُمَر', steps: [
        { type: 'teach', tag: 'Nomes clássicos', title: 'Sara e Omar', ar: 'سَارَة', tr: 'Sāra', pt: 'Sara (com ة final)', mnemonic: 'س + ا + ر + ة = Sāra! E ع + م + ر = ʿUmar (Omar).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o nome dito:', ar: 'سَارَة', opts: ['سَارَة', 'كَرِيم'], ans: 0, hint: 'Termina com ة suave.', explain: 'سَارَة (Sāra).' }
      ]},
      { id: 'u4-l11', emblem: 'م', title: 'Ditado de Nomes', steps: [
        { type: 'audio_mc', prompt: 'Ouça e aponte o nome correto:', ar: 'عُمَر', opts: ['عُمَر', 'سَارَة'], ans: 0, hint: 'Começa com ʿAyn (ع).', explain: 'عُمَر (ʿUmar).' },
        { type: 'mc', prompt: 'Qual nome termina com ة (feminino)?', ar: '؟', opts: ['سَارَة', 'كَرِيم'], ans: 0, hint: 'Veja os 2 pontos no fim.', explain: 'سَارَة termina com ة.' }
      ]},
      { id: 'u4-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão das 28 Letras!', steps: [
        { type: 'mc', prompt: 'Quantas letras existem no alfabeto árabe completo?', ar: '٢٨', opts: ['28', '26'], ans: 0, hint: 'Todas disponíveis na aba Letras.', explain: '28 letras — e exatamente 6 são teimosas!' },
        { type: 'audio_mc', prompt: 'Revisão: ouça e traduza:', ar: 'مَدِينَةٌ', opts: ['Cidade', 'Água'], ans: 0, hint: 'madīna.', explain: 'Parabéns por dominar todas as 28 letras!' }
      ]}
    ]
  },

  // ==================== UNIDADE 5 (12 lições) ====================
  {
    id: 5, section: 1, cls: 'unit-1', tag: 'Unidade 5',
    title: 'Vogais Curtas, Longas & Sinais',
    ar: 'حَرَكَات',
    sub: 'Fatḥa, Kasra, Ḍamma, vogais longas (ا و ي), Sukūn, Shadda e Tanwīn.',
    cultureNote: 'As vogais curtas (harakat) nasceram no século VII para preservar a pronúncia exata e ajudar iniciantes.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Vogais curtas × longas:</b> <span class="ar ar-inline">بَ</span> (a) → <span class="ar ar-inline">بَا</span> (ā) · <span class="ar ar-inline">بِ</span> (i) → <span class="ar ar-inline">بِي</span> (ī) · <span class="ar ar-inline">بُ</span> (u) → <span class="ar ar-inline">بُو</span> (ū).</div>
      <div class="concept-box"><b>Sinais extras:</b> <span class="ar ar-inline">ـْ</span> Sukūn · <span class="ar ar-inline">ـّ</span> Shadda · <span class="ar ar-inline">ـً ـٍ ـٌ</span> Tanwīn.</div>
    </div>`,
    lessons: [
      { id: 'u5-l1', emblem: 'بَ', title: 'Fatḥa (ـَ = a curto)', steps: [
        { type: 'teach', tag: 'Traço acima', title: 'Som de “a” curto', ar: 'كَتَبَ', tr: 'ka-ta-ba', pt: 'Ele escreveu', mnemonic: 'O traço acima de cada letra (ـَ) dá som de “a” curto.', cta: 'Praticar' },
        { type: 'input', prompt: 'Digite como se lê كَتَبَ:', ar: 'كَتَبَ', accept: ['kataba'], placeholder: 'Ex: kataba', hint: 'ka + ta + ba.', explain: 'كَتَبَ = ele escreveu.' }
      ]},
      { id: 'u5-l2', emblem: 'بَ', title: 'Treino de Fatḥa', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'كَتَبَ', opts: ['kataba (escreveu)', 'bayt (casa)'], ans: 0, hint: 'Três vogais “a” curtas.', explain: 'كَتَبَ (kataba).' },
        { type: 'mc', prompt: 'Onde fica a Fatḥa?', ar: 'بَ', opts: ['Acima da letra', 'Abaixo da letra'], ans: 0, hint: 'Olhe o traço em بَ.', explain: 'Sempre acima.' }
      ]},
      { id: 'u5-l3', emblem: 'بِ', title: 'Kasra (ـِ = i curto)', steps: [
        { type: 'teach', tag: 'Traço abaixo', title: 'Som de “i” curto', ar: 'بِ', tr: 'bi', pt: 'Sílaba “bi”', mnemonic: 'O mesmo traço, agora EMBAIXO da letra!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual sinal dá som de “i” curto?', ar: 'بِ', opts: ['Kasra', 'Fatḥa'], ans: 0, hint: 'Fica embaixo.', explain: 'Kasra = i curto abaixo.' }
      ]},
      { id: 'u5-l4', emblem: 'بُ', title: 'Ḍamma (ـُ = u curto)', steps: [
        { type: 'teach', tag: 'Mini “و” acima', title: 'Som de “u” curto', ar: 'بُ', tr: 'bu', pt: 'Sílaba “bu”', mnemonic: 'Parece uma mini letra و em cima da consoante!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual sinal parece um pequeno “و” acima?', ar: 'بُ', opts: ['Ḍamma', 'Kasra'], ans: 0, hint: 'Som arredondado “u”.', explain: 'Ḍamma = u curto.' }
      ]},
      { id: 'u5-l5', emblem: 'بَ', title: 'Trio curto: بَ · بِ · بُ', steps: [
        { type: 'mc', prompt: 'Qual sílaba lê-se “bi”?', ar: '؟', opts: ['بِ', 'بَ', 'بُ'], ans: 0, hint: 'Traço abaixo.', explain: 'بِ = bi.' },
        { type: 'mc', prompt: 'Qual sílaba lê-se “bu”?', ar: '؟', opts: ['بُ', 'بَ', 'بِ'], ans: 0, hint: 'Mini و acima.', explain: 'بُ = bu.' }
      ]},
      { id: 'u5-l6', emblem: 'ي', title: 'Vogais longas (ا و ي)', steps: [
        { type: 'teach', tag: 'Dobro do tempo', title: 'Esticando a, i e u', ar: 'كَبِيرٌ', tr: 'kabīr', pt: 'Grande', mnemonic: 'ا estica “a”, ي estica “i” e و estica “u”.', cta: 'Praticar' },
        { type: 'input', prompt: 'Como se lê كَبِيرٌ?', ar: 'كَبِيرٌ', accept: ['kabir', 'kabiir', 'kabirun'], placeholder: 'Ex: kabir', hint: 'ka + bīr.', explain: 'كَبِيرٌ (kabīr) = grande.' }
      ]},
      { id: 'u5-l7', emblem: 'و', title: 'Contraste: curta × longa', steps: [
        { type: 'audio_mc', prompt: 'Ouça a vogal longa ū:', ar: 'نُورٌ', opts: ['Luz (nūr)', 'Grande (kabīr)'], ans: 0, hint: 'Ḍamma + و.', explain: 'نُورٌ (nūr) = luz.' },
        { type: 'mc', prompt: 'As vogais longas somem no árabe sem harakat?', ar: 'كتاب', opts: ['Não, são letras reais', 'Sim, sempre somem'], ans: 0, hint: 'Veja o ا dentro de كتاب.', explain: 'ا و ي nunca somem!' }
      ]},
      { id: 'u5-l8', emblem: 'ـْ', title: 'Sukūn (ـْ = pausa)', steps: [
        { type: 'teach', tag: 'Bolinha vazia', title: 'Sem vogal aqui!', ar: 'مَكْتَبٌ', tr: 'mak-tab', pt: 'Escritório / mesa', mnemonic: 'O círculo vazio (ـْ) fecha a sílaba sem vogal.', cta: 'Praticar' },
        { type: 'input', prompt: 'Translitere مَكْتَبٌ:', ar: 'مَكْتَبٌ', accept: ['maktab', 'maktabun'], placeholder: 'Ex: maktab', hint: 'mak + tab.', explain: 'مَكْتَبٌ = escritório.' }
      ]},
      { id: 'u5-l9', emblem: 'ـّ', title: 'Shadda (ـّ = dobra)', steps: [
        { type: 'teach', tag: 'Mini “w” acima', title: 'Dobrando a consoante', ar: 'مُعَلِّمٌ', tr: 'muʿallim', pt: 'Professor', mnemonic: 'A Shadda segura a consoante por dois tempos (como “ll” ou “rr”).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'حُبٌّ', opts: ['Amor (ḥubb)', 'Pão (khubz)'], ans: 0, hint: '“b” forte no fim.', explain: 'حُبٌّ = amor.' }
      ]},
      { id: 'u5-l10', emblem: 'ـً', title: 'Tanwīn (-an, -in, -un)', steps: [
        { type: 'teach', tag: 'Sinal duplo no fim', title: 'Som de “-n” no MSA', ar: 'شُكْرًا', tr: 'shukran', pt: 'Obrigado(a)', spoken: 'Sobrevive fortemente em شُكْرًا e عَفْوًا!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'عَفْوًا', opts: ['De nada', 'Obrigado(a)'], ans: 0, hint: 'ʿafwan.', explain: 'عَفْوًا = de nada.' }
      ]},
      { id: 'u5-l11', emblem: 'ش', title: 'Leitura completa com harakat', steps: [
        { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'شُكْرًا', opts: ['Obrigado(a)', 'Professor'], ans: 0, hint: 'shukran.', explain: 'شُكْرًا = obrigado(a).' },
        { type: 'mc', prompt: 'O que a Shadda faz em دَرَّسَ?', ar: 'دَرَّسَ', hideAudio: true, opts: ['Dobra o som “r”', 'Tira a vogal'], ans: 0, hint: 'darasa → darrasa.', explain: 'Dobra a consoante.' }
      ]},
      { id: 'u5-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 5', steps: [
        { type: 'mc', prompt: 'Qual sinal indica “zero vogal” (como em مَكْتَبٌ)?', ar: '؟', opts: ['Sukūn', 'Shadda'], ans: 0, hint: 'Bolinha vazia acima da consoante (ـْ).', explain: 'Sukūn (ـْ) fecha a sílaba.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مُعَلِّمٌ', opts: ['Professor', 'Escritório'], ans: 0, hint: 'muʿallim.', explain: 'Unidade 5 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 6 (12 lições) ====================
  {
    id: 6, section: 1, cls: 'unit-2', tag: 'Unidade 6',
    title: 'Artigo الـ, Sua Casa & Primeiras Frases',
    ar: 'الْبَيْت',
    sub: 'Solares × lunares, vocabulário da casa e frases nominais curtas (sem verbo “ser”).',
    cultureNote: 'No árabe não existe o verbo “ser/estar” no presente: “a casa grande” já significa “a casa é grande”!',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Artigo <span class="ar ar-inline">الـ</span>:</b> solares fundem o ل (<span class="ar ar-inline">الشَّمْس</span> = <i>ash-shams</i>); lunares mantêm (<span class="ar ar-inline">الْقَمَر</span> = <i>al-qamar</i>).</div>
      <div class="concept-box"><b>Frase nominal:</b> <span class="ar ar-inline">الْبَيْتُ كَبِيرٌ</span> = “A casa é grande”.</div>
    </div>`,
    lessons: [
      { id: 'u6-l1', emblem: 'ال', title: 'الـ Lunar (الْقَمَرُ)', steps: [
        { type: 'teach', tag: 'Mantém o “l”', title: 'A lua', ar: 'الْقَمَرُ', tr: 'al-qamar', pt: 'A lua', mnemonic: 'Nas letras lunares (como ق, ب, ك, م), diga o “l” bem claro: al-qamar!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Como se lê الْقَمَرُ?', ar: 'الْقَمَرُ', hideAudio: true, opts: ['al-qamar', 'aq-qamar'], ans: 0, hint: 'ق é lunar.', explain: 'al-qamar.' }
      ]},
      { id: 'u6-l2', emblem: 'ش', title: 'الـ Solar (الشَّمْسُ)', steps: [
        { type: 'teach', tag: 'Funde o “l”', title: 'O sol', ar: 'الشَّمْسُ', tr: 'ash-shams', pt: 'O sol', mnemonic: 'Antes de letras solares (ش, س, ت, د, ر, ن), o ل some e dobra a próxima letra: ash-shams!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Como se pronuncia الشَّمْسُ?', ar: 'الشَّمْسُ', hideAudio: true, opts: ['ash-shams', 'al-shams'], ans: 0, hint: 'ش é solar.', explain: 'ash-shams.' }
      ]},
      { id: 'u6-l3', emblem: 'س', title: 'Contraste: Solar × Lunar', steps: [
        { type: 'audio_mc', prompt: 'Ouça o artigo solar em ação:', ar: 'السَّلَامُ', opts: ['A paz (as-salām)', 'A lua (al-qamar)'], ans: 0, hint: 'as-salām.', explain: 'س é solar → as-salām.' },
        { type: 'audio_mc', prompt: 'E este (lunar)?', ar: 'الْحِسَابُ', opts: ['A conta (al-ḥisāb)', 'A paz'], ans: 0, hint: 'al-ḥisāb.', explain: 'ح é lunar → al-ḥisāb.' }
      ]},
      { id: 'u6-l4', emblemIcon: 'home', emblem: 'ب', title: 'Casa e Porta', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'بَيْتٌ', opts: ['Casa', 'Porta'], ans: 0, hint: 'bayt.', explain: 'بَيْتٌ = casa.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'بَاب', opts: ['Porta', 'Casa'], ans: 0, hint: 'bāb.', explain: 'بَاب = porta.' }
      ]},
      { id: 'u6-l5', emblem: 'غ', title: 'Quarto e Escritório', steps: [
        { type: 'teach', tag: 'Dentro de casa', title: 'Quarto', ar: 'غُرْفَةٌ', tr: 'ghurfa', pt: 'Quarto', mnemonic: 'Lembra do غ (r francês)? غُرْفَةٌ = quarto · مَكْتَبٌ = escritório/mesa.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha:', ar: 'مَكْتَبٌ', opts: ['Escritório / mesa', 'Quarto'], ans: 0, hint: 'maktab.', explain: 'مَكْتَبٌ = escritório.' }
      ]},
      { id: 'u6-l6', emblem: 'م', title: 'Escola e Cidade', steps: [
        { type: 'teach', tag: 'Prefixo مَـ', title: 'Lugar das lições', ar: 'مَدْرَسَةٌ', tr: 'madrasa', pt: 'Escola', mnemonic: 'دَرْسٌ (lição) → مَدْرَسَةٌ (escola)!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَدِينَةٌ', opts: ['Cidade', 'Escola'], ans: 0, hint: 'madīna.', explain: 'مَدِينَةٌ = cidade.' }
      ]},
      { id: 'u6-l7', emblem: 'ك', title: 'Frase nominal (sem “ser”)', steps: [
        { type: 'teach', tag: 'Sem verbo “ser”!', title: 'A casa é grande', ar: 'الْبَيْتُ كَبِيرٌ', tr: 'al-baytu kabīr', pt: 'A casa é grande', mnemonic: 'Definido (الـ) + indefinido = frase inteira no presente!', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa الْكِتَابُ جَمِيلٌ?', ar: 'الْكِتَابُ جَمِيلٌ', opts: ['O livro é bonito', 'A casa é grande'], ans: 0, hint: 'كِتَاب = livro.', explain: 'O livro é bonito!' }
      ]},
      { id: 'u6-l8', emblem: 'ك', title: 'Montando frases nominais', steps: [
        { type: 'tile', prompt: 'Monte “A casa é grande”:', ar: 'الْبَيْتُ كَبِيرٌ', tiles: ['الْبَيْتُ', 'كَبِيرٌ', 'بَابٌ'], answer: ['الْبَيْتُ', 'كَبِيرٌ'], hint: 'Comece com الْبَيْتُ.', explain: 'الْبَيْتُ كَبِيرٌ.' }
      ]},
      { id: 'u6-l9', emblem: 'ص', title: 'Opostos: كَبِير × صَغِير', steps: [
        { type: 'teach', tag: 'Tamanho', title: 'Pequeno', ar: 'صَغِيرٌ', tr: 'ṣaghīr', pt: 'Pequeno', mnemonic: 'كَبِيرٌ (grande) × صَغِيرٌ (pequeno).', cta: 'Ouvir' },
        { type: 'mc', prompt: 'O que significa الْبَابُ صَغِيرٌ?', ar: 'الْبَابُ صَغِيرٌ', opts: ['A porta é pequena', 'O livro é novo'], ans: 0, hint: 'بَاب = porta.', explain: 'A porta é pequena.' }
      ]},
      { id: 'u6-l10', emblem: 'ج', title: 'Adjetivo جَدِيدٌ (novo)', steps: [
        { type: 'teach', tag: 'Qualidade', title: 'Novo', ar: 'جَدِيدٌ', tr: 'jadīd', pt: 'Novo', spoken: 'No Egito: gidīd.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'جَدِيدٌ', opts: ['Novo', 'Pequeno'], ans: 0, hint: 'jadīd.', explain: 'جَدِيدٌ = novo.' }
      ]},
      { id: 'u6-l11', emblem: 'ب', title: 'Leitura de frases curtas', steps: [
        { type: 'mc', prompt: 'Traduza: الْمَدِينَةُ كَبِيرَةٌ', ar: 'الْمَدِينَةُ', opts: ['A cidade é grande', 'O livro é pequeno'], ans: 0, hint: 'مَدِينَة = cidade.', explain: 'Você notou o ة em كَبِيرَةٌ? É o tema da Seção 2!' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'غُرْفَةٌ', opts: ['Quarto', 'Porta'], ans: 0, hint: 'ghurfa.', explain: 'غُرْفَةٌ = quarto.' }
      ]},
      { id: 'u6-l12', emblemIcon: 'star', emblem: '★', title: 'Fechamento da Seção 1', steps: [
        { type: 'teach', tag: 'Parabéns!', title: 'Seção 1 concluída!', ar: 'مُمْتَازٌ', tr: 'mumtāz', pt: 'Excelente!', mnemonic: 'Em 72 lições você dominou as 28 letras, harakat, artigo الـ e suas primeiras frases nominais. Vamos para a Seção 2!', cta: 'Última checagem' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'السَّلَامُ', opts: ['A paz', 'O sol'], ans: 0, hint: 'as-salām.', explain: 'Agora você está pronto para a Seção 2!' }
      ]}
    ]
  }
];
