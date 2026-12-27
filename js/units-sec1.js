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
  // ==================== UNIDADE 1 (12 lições — 11 letras: 6 teimosas + 5 barcos) ====================
  {
    id: 1, section: 1, cls: 'unit-1', tag: 'Unidade 1',
    title: 'Primeiros Sons & Primeiras Palavras',
    ar: 'بِدَايَة',
    sub: 'As 6 teimosas (ا د ذ ر ز و) e os 5 barcos (ب ت ث ن ي) — lendo palavras reais desde a lição 2.',
    cultureNote: 'Na tradição árabe, a caligrafia (خَطّ) é considerada a mais nobre das artes visuais — cada curva tem ritmo e proporção.',
    guideHtml: `<div class="col" style="gap:12px">
      <p><b>Nunca viu árabe antes?</b> Cada lição desta unidade apresenta <b>1 ou 2 letras novas</b> e já forma palavras reais (como <span class="ar ar-inline">دَار</span>, <span class="ar ar-inline">دُور</span>, <span class="ar ar-inline">وَرْدٌ</span> e <span class="ar ar-inline">بَيْتٌ</span>), sem repetição.</p>
      <div class="concept-box"><b>Regra de ouro:</b> o árabe se lê e escreve <b>da direita para a esquerda (←)</b>. Não há vidas: errou, veja a explicação, ouça de novo e revise no fim.</div>
      <div class="concept-box"><b>11 letras da Unidade 1:</b> 6 teimosas (<span class="ar ar-inline">ا د ذ ر ز و</span>) + 5 barcos (<span class="ar ar-inline">ب ت ث ن ي</span>).</div>
    </div>`,
    lessons: [
      {
        id: 'u1-l1', emblem: 'د', title: 'Primeiros traços: د + ا e دَا',
        steps: [
          { type: 'teach', tag: '1ª letra', title: 'Começando do zero', ar: 'د', tr: 'd (Dāl)', pt: 'Som de “d” como em dado', mnemonic: 'O árabe se lê ← da direita para a esquerda. د parece um pequeno bumerangue aberto para a esquerda e é “teimosa”: liga pela direita, mas nunca dá a mão para a esquerda.', cta: 'Praticar' },
          { type: 'mc', prompt: 'Em qual direção lemos e escrevemos em árabe?', ar: '؟', opts: ['Da direita para a esquerda', 'Da esquerda para a direita'], ans: 0, hint: 'Lembre da seta ← no cartão anterior.', explain: 'Todo texto árabe vai da direita para a esquerda (RTL).' },
          { type: 'audio_mc', prompt: 'Ouça o som apresentado e identifique qual é:', ar: 'د', opts: ['Som de “d” (dado)', 'Som de “m” (mapa)', 'Som de “s” (sol)'], ans: 0, hint: 'Consoante seca logo no ataque, como em “dado”.', explain: 'د (Dāl) tem som de “d” seco, como em dado.' },
          { type: 'teach', tag: '2ª letra', title: 'Sua primeira vogal longa', ar: 'ا', tr: 'ā (Alif)', pt: 'Vogal longa “a”', mnemonic: 'Traço vertical em pé, igual ao número 1. Estica o som “a” e também não liga à esquerda.', cta: 'Combinar' },
          { type: 'mc', prompt: 'Qual destas letras é Alif (vogal longa “ā”)?', ar: '؟', opts: ['د', 'ا'], ans: 1, hint: 'Procure o traço reto em pé.', explain: 'ا (Alif) alonga o som “a”.' },
          { type: 'teach', tag: 'Combinando (RTL)', title: 'Sua primeira sílaba', ar: 'دَا', tr: 'dā', pt: 'Sílaba “dá”', breakdown: [{ ar: 'د', tr: 'd', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: '2ª (esquerda)' }], mnemonic: 'Lendo da direita para a esquerda: <bdi class="ar-inline">د</bdi> + <bdi class="ar-inline">ا</bdi> = <bdi class="ar-inline">دَا</bdi> (dā).', cta: 'Montar' },
          { type: 'tile', prompt: 'Monte a sílaba “dā” da direita para a esquerda:', ar: 'دَا', tiles: ['د', 'ا'], answer: ['د', 'ا'], hint: 'Consoante primeiro (direita), vogal longa depois (esquerda).', explain: 'د + ا = دَا (dā).' },
          { type: 'audio_mc', prompt: 'Ouça com atenção e escolha o que foi dito:', ar: 'دَا', opts: ['دَا', 'ا'], ans: 0, hint: 'Ouça se há consoante antes da vogal aberta.', explain: 'دَا lê-se “dā”.' },
          { type: 'mc', prompt: 'Repare na sílaba abaixo: por que as duas letras não aparecem grudadas?', ar: 'دَا', hideAudio: true, opts: ['Porque Dāl é teimosa e não liga à esquerda', 'Porque são duas palavras separadas'], ans: 0, hint: 'Lembre do comportamento das letras teimosas.', explain: 'د nunca liga à esquerda, criando um pequeno espaço visual.' },
          { type: 'input', prompt: 'Digite como se lê esta sílaba em nosso alfabeto:', ar: 'دَا', hideAudio: true, accept: ['da', 'daa'], placeholder: 'Digite aqui...', hint: 'Som de “d” + vogal “a”.', explain: 'دَا lê-se “dā”!' }
        ]
      },
      {
        id: 'u1-l2', emblem: 'ر', title: 'Sua 1ª palavra real: ر e دَار',
        steps: [
          { type: 'teach', tag: '3ª letra', title: 'Escorregador abaixo da linha', ar: 'ر', tr: 'r (Rāʾ)', pt: 'Som de “r” vibrante de “caro”', mnemonic: 'Diferente de د (que senta na linha), ر desce abaixo dela como um escorregador. Também é teimosa (não liga à esquerda).', cta: 'Praticar' },
          { type: 'mc', prompt: 'Qual letra abaixo é Rāʾ (som de “r” vibrante)?', ar: '؟', opts: ['ر', 'د', 'ا'], ans: 0, hint: 'Procure a curva fina que desce abaixo da linha.', explain: 'ر (Rāʾ) tem som de “r” vibrante.' },
          { type: 'teach', tag: 'Sua 1ª palavra real', title: 'Lar / casa', ar: 'دَار', tr: 'dār', pt: 'Lar / casa', breakdown: [{ ar: 'دَ', tr: 'da', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: '2ª (meio)' }, { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }], mnemonic: 'As três letras ficam soltas porque د, ا e ر não ligam à esquerda!', cta: 'Ouvir e montar' },
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'دَار', opts: ['Lar / casa', 'Sílaba dā', 'Vogal longa ā'], ans: 0, hint: 'd + ā + r.', explain: 'دَار (dār) = lar / casa.' },
          { type: 'tile', prompt: 'Monte دَار (lar) da direita para a esquerda:', ar: 'دَار', tiles: ['دَ', 'ا', 'ر'], answer: ['دَ', 'ا', 'ر'], hint: 'دَ → ا → ر.', explain: 'دَ + ا + ر = دَار (dār).' }
        ]
      },
      {
        id: 'u1-l3', emblem: 'و', title: 'Vogal “u” longa: و, دُور e وَرْدٌ',
        steps: [
          { type: 'teach', tag: '4ª letra', title: 'O laço com cauda', ar: 'و', tr: 'w / ū (Wāw)', pt: 'Som de “u” longo ou “w”', mnemonic: 'و parece um laço com cauda que desce abaixo da linha. Também é teimosa!', cta: 'Ver em palavras' },
          { type: 'teach', tag: 'Comparando vogais', title: 'De lar para lares', ar: 'دُور', tr: 'dūr', pt: 'Casas / lares', breakdown: [{ ar: 'دُ', tr: 'du', note: '1ª (som u)' }, { ar: 'و', tr: 'ū', note: 'estica o u' }, { ar: 'ر', tr: 'r', note: '3ª (esquerda)' }], mnemonic: 'Trocar ا por و transforma دَار (casa) em دُور (casas)!', cta: 'Ouvir' },
          { type: 'audio_mc', prompt: 'Ouça com atenção e escolha a palavra correta:', ar: 'دُور', opts: ['دَار', 'دُور'], ans: 1, hint: 'Vogal arredondada “u”.', explain: 'دُور (dūr) usa و para alongar o som “u”.' },
          { type: 'teach', tag: 'Palavra nova', title: 'Rosas / flores', ar: 'وَرْدٌ', tr: 'ward', pt: 'Rosas / flores', breakdown: [{ ar: 'وَ', tr: 'wa', note: '1ª (direita)' }, { ar: 'رْ', tr: 'r', note: '2ª (meio)' }, { ar: 'دٌ', tr: 'd', note: '3ª (esquerda)' }], mnemonic: 'Aqui و funciona como consoante “w” no começo da palavra!', cta: 'Montar' },
          { type: 'tile', prompt: 'Monte وَرْدٌ (rosas) da direita para a esquerda:', ar: 'وَرْدٌ', tiles: ['وَ', 'رْ', 'دٌ', 'ا'], answer: ['وَ', 'رْ', 'دٌ'], hint: 'وَ → رْ → دٌ.', explain: 'وَ + رْ + دٌ = وَرْدٌ (ward).' }
        ]
      },
      {
        id: 'u1-l4', emblem: 'ز', title: 'Fechando as 6 teimosas: ذ e ز',
        steps: [
          { type: 'teach', tag: '5ª letra', title: 'Irmã com ponto de د', ar: 'ذ', tr: 'dh (Dhāl)', pt: '“th” suave (inglês “this”)', mnemonic: 'Mesmo bumerangue de د, agora com 1 ponto em cima! Também não liga à esquerda.', spoken: 'Na fala cotidiana costuma virar “d” ou “z”.', cta: 'Próxima letra' },
          { type: 'teach', tag: '6ª letra', title: 'Irmã com ponto de ر', ar: 'ز', tr: 'z (Zāy)', pt: 'Som de “z” como em zebra', mnemonic: 'Mesmo escorregador de ر, com 1 ponto em cima! Com ela você fecha todas as 6 letras teimosas: ا د ذ ر ز و.', cta: 'Praticar' },
          { type: 'mc', prompt: 'Qual das letras abaixo tem som de “z” (escorregador com 1 ponto)?', ar: '؟', opts: ['ز', 'ذ', 'ر', 'د'], ans: 0, hint: 'Desce abaixo da linha e leva 1 ponto.', explain: 'ز (Zāy) = som de “z”.' },
          { type: 'teach', tag: 'Palavra real', title: 'Ele visitou', ar: 'زَارَ', tr: 'zāra', pt: 'Ele visitou', breakdown: [{ ar: 'زَ', tr: 'za', note: '1ª (direita)' }, { ar: 'ا', tr: 'ā', note: 'alonga o a' }, { ar: 'رَ', tr: 'ra', note: '3ª (esquerda)' }], mnemonic: 'Três letras teimosas seguidas formando um verbo inteiro!', cta: 'Montar' },
          { type: 'tile', prompt: 'Monte زَارَ (ele visitou):', ar: 'زَارَ', tiles: ['زَ', 'ا', 'رَ', 'دَ'], answer: ['زَ', 'ا', 'رَ'], hint: 'زَ → ا → رَ.', explain: 'زَ + ا + رَ = زَارَ (zāra).' }
        ]
      },
      {
        id: 'u1-l5', emblem: 'ب', title: '1ª letra conectada: ب, بَاب e بَارِدٌ',
        steps: [
          { type: 'teach', tag: 'Família dos barcos', title: '1 ponto embaixo', ar: 'ب', tr: 'b (Bāʾ)', pt: 'Som de “b” como em bola', mnemonic: 'Imagine um barco com 1 ponto emBAIXO — “baixo” começa com B! Diferente das 6 teimosas, ب liga dos dois lados.', cta: 'Ver em palavra' },
          { type: 'teach', tag: 'Primeira conexão!', title: 'Porta', ar: 'بَاب', tr: 'bāb', pt: 'Porta', breakdown: [{ ar: 'بَ', tr: 'ba', note: 'liga à esq.' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'ب', tr: 'b', note: 'solta' }], mnemonic: 'بَ dá a mão para ا! Depois ا corta a ligação e o último ب fica isolado.', cta: 'Ouvir بَاب' },
          { type: 'audio_mc', prompt: 'Ouça a palavra e escolha o significado:', ar: 'بَاب', opts: ['Porta', 'Lar', 'Rosas'], ans: 0, hint: 'Começa e termina com “b”.', explain: 'بَاب (bāb) = porta.' },
          { type: 'teach', tag: 'Palavra nova', title: 'Frio', ar: 'بَارِدٌ', tr: 'bārid', pt: 'Frio', breakdown: [{ ar: 'بَ', tr: 'ba', note: 'liga à esq.' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'رِ', tr: 'ri', note: 'corta' }, { ar: 'دٌ', tr: 'd', note: 'solta' }], mnemonic: 'bā + rid = bārid!', cta: 'Montar' },
          { type: 'tile', prompt: 'Monte بَاب (porta):', ar: 'بَاب', tiles: ['بَ', 'ا', 'ب', 'ر'], answer: ['بَ', 'ا', 'ب'], hint: 'بَ → ا → ب.', explain: 'بَ + ا + ب = بَاب (bāb).' }
        ]
      },
      {
        id: 'u1-l6', emblem: 'ت', title: '2 pontos no teto: ت e تُوتٌ',
        steps: [
          { type: 'teach', tag: 'Barco II', title: '2 pontos no teto = T', ar: 'ت', tr: 't (Tāʾ)', pt: 'Som de “t” como em tatu', mnemonic: 'Mesmo barco de ب, agora com 2 pontos em cima — 2 pontos no TETO = T!', cta: 'Praticar' },
          { type: 'mc', prompt: 'Qual letra abaixo é Tāʾ (2 pontos em cima)?', ar: '؟', opts: ['ت', 'ب', 'ز', 'ذ'], ans: 0, hint: '2 pontos no Teto = T.', explain: 'ت tem 2 pontos em cima; ب tem 1 embaixo.' },
          { type: 'teach', tag: 'Palavra nova', title: 'Amora', ar: 'تُوتٌ', tr: 'tūt', pt: 'Amora', breakdown: [{ ar: 'تُ', tr: 'tu', note: 'liga à esq.' }, { ar: 'و', tr: 'ū', note: 'corta' }, { ar: 'تٌ', tr: 't', note: 'solta' }], mnemonic: 'تُ abraça و, que corta a ligação antes do último تٌ!', cta: 'Ouvir e montar' },
          { type: 'audio_mc', prompt: 'Ouça com atenção e escolha a palavra escrita corretamente:', ar: 'تُوتٌ', opts: ['تُوتٌ', 'بَاب', 'دُور'], ans: 0, hint: 'Começa e termina com som “t”.', explain: 'تُوتٌ (tūt) = amora.' },
          { type: 'tile', prompt: 'Monte تُوتٌ (amora):', ar: 'تُوتٌ', tiles: ['تُ', 'و', 'تٌ', 'بٌ'], answer: ['تُ', 'و', 'تٌ'], hint: 'تُ → و → تٌ.', explain: 'تُ + و + تٌ = تُوتٌ (tūt).' }
        ]
      },
      {
        id: 'u1-l7', emblem: 'ن', title: '1 ponto na nuvem: ن, نُورٌ e نَارٌ',
        steps: [
          { type: 'teach', tag: 'Barco III', title: '1 ponto na nuvem = N', ar: 'ن', tr: 'n (Nūn)', pt: 'Som de “n” como em nuvem', mnemonic: 'Tigela funda com 1 ponto em cima: 1 ponto na NUVEM = N. No começo e meio se parece com um barco.', cta: 'Ver em palavras' },
          { type: 'mc', prompt: 'Qual barco tem 1 ponto em cima (som de “n”)?', ar: '؟', opts: ['ن', 'ب', 'ت', 'ز'], ans: 0, hint: '1 ponto na Nuvem.', explain: 'ن = 1 cima (n); ب = 1 baixo (b); ت = 2 cima (t).' },
          { type: 'teach', tag: 'Palavra clássica', title: 'Luz', ar: 'نُورٌ', tr: 'nūr', pt: 'Luz', breakdown: [{ ar: 'نُ', tr: 'nu', note: 'liga à esq.' }, { ar: 'و', tr: 'ū', note: 'corta' }, { ar: 'رٌ', tr: 'r', note: 'solta' }], mnemonic: 'nū + r = nūr (luz)!', cta: 'Contraste' },
          { type: 'teach', tag: 'Par mínimo', title: 'Fogo', ar: 'نَارٌ', tr: 'nār', pt: 'Fogo', breakdown: [{ ar: 'نَ', tr: 'na', note: 'liga à esq.' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'رٌ', tr: 'r', note: 'solta' }], mnemonic: 'Compare: <bdi class="ar-inline">نُورٌ</bdi> (luz, com و) × <bdi class="ar-inline">نَارٌ</bdi> (fogo, com ا)!', cta: 'Ouvir' },
          { type: 'audio_mc', prompt: 'Ouça o contraste e escolha a palavra correta:', ar: 'نَارٌ', opts: ['نَارٌ', 'نُورٌ', 'دَار'], ans: 0, hint: 'Vogal aberta “ā” depois de “n”.', explain: 'نَارٌ (nār) = fogo.' }
        ]
      },
      {
        id: 'u1-l8', emblem: 'ي', title: '2 pontos embaixo: ي e بَيْتٌ',
        steps: [
          { type: 'teach', tag: 'Barco IV', title: 'Vogal longa “i” / “y”', ar: 'ي', tr: 'y / ī (Yāʾ)', pt: 'Som de “i” longo ou “y”', mnemonic: 'No início e no meio, يـ leva 2 pontos EMBAIXO. Compare: ـتـ (2 cima) × ـيـ (2 baixo).', cta: 'Praticar' },
          { type: 'mc', prompt: 'No meio da palavra, que letra usa 2 pontos embaixo da linha?', ar: 'ـيـ', hideAudio: true, opts: ['Yāʾ — som de i/y', 'Tāʾ — som de t', 'Bāʾ — som de b', 'Nūn — som de n'], ans: 0, hint: 'Compare com Tāʾ, que leva 2 pontos em cima.', explain: 'ـيـ (Yāʾ) leva 2 pontos embaixo.' },
          { type: 'teach', tag: 'Palavra real', title: 'Casa', ar: 'بَيْتٌ', tr: 'bayt', pt: 'Casa', breakdown: [{ ar: 'بَ', tr: 'ba', note: '1 baixo' }, { ar: 'يْ', tr: 'y', note: '2 baixos' }, { ar: 'تٌ', tr: 't', note: '2 altos' }], mnemonic: 'As três letras se dão as mãos formando uma única palavra contínua!', spoken: 'Na fala urbana: bēt.', cta: 'Ouvir e montar' },
          { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'بَيْتٌ', opts: ['Casa', 'Fogo', 'Porta'], ans: 0, hint: 'bayt.', explain: 'بَيْتٌ (bayt) = casa.' },
          { type: 'tile', prompt: 'Monte بَيْتٌ (casa):', ar: 'بَيْتٌ', tiles: ['بَ', 'يْ', 'تٌ', 'نْ'], answer: ['بَ', 'يْ', 'تٌ'], hint: 'بَ → يْ → تٌ.', explain: 'بَيْتٌ (bayt) = casa.' }
        ]
      },
      {
        id: 'u1-l9', emblem: 'ث', title: 'O 5º barco: ث, بِنْتٌ e تِينٌ',
        steps: [
          { type: 'teach', tag: 'Barco V', title: '3 pontos em cima = Th', ar: 'ث', tr: 'th (Thāʾ)', pt: 'Língua entre os dentes', mnemonic: 'Mesmo barco com 3 pontos em cima — “três” pontos = ث. Fecha os 5 barcos!', spoken: 'Na fala urbana vira “t” ou “s”.', cta: 'Praticar' },
          { type: 'teach', tag: 'Só barcos!', title: 'Menina / filha', ar: 'بِنْتٌ', tr: 'bint', pt: 'Menina / filha', breakdown: [{ ar: 'بِ', tr: 'bi', note: '1 baixo' }, { ar: 'نْ', tr: 'n', note: '1 alto' }, { ar: 'تٌ', tr: 't', note: '2 altos' }], mnemonic: '1 baixo (b) + 1 alto (n) + 2 altos (t) = bint!', cta: 'Próxima palavra' },
          { type: 'teach', tag: 'Fruta do Oriente', title: 'Figo', ar: 'تِينٌ', tr: 'tīn', pt: 'Figo', breakdown: [{ ar: 'تِ', tr: 'ti', note: '2 altos' }, { ar: 'ي', tr: 'ī', note: '2 baixos' }, { ar: 'نٌ', tr: 'n', note: '1 alto' }], mnemonic: 'Atenção aos pontos: 2 cima (ت) → 2 baixo (ي) → 1 cima (ن)!', cta: 'Ouvir e montar' },
          { type: 'audio_mc', prompt: 'Ouça com atenção e identifique a palavra:', ar: 'بِنْتٌ', opts: ['بِنْتٌ', 'بَيْتٌ', 'تِينٌ'], ans: 0, hint: 'Perceba o som de “n” no meio.', explain: 'بِنْتٌ (bint) = menina / filha.' },
          { type: 'tile', prompt: 'Monte تِينٌ (figo):', ar: 'تِينٌ', tiles: ['تِ', 'ي', 'نٌ', 'بِ'], answer: ['تِ', 'ي', 'نٌ'], hint: 'تِ → ي → نٌ.', explain: 'تِينٌ (tīn) = figo.' }
        ]
      },
      {
        id: 'u1-l10', emblem: 'ب', title: 'Dominando os 5 Barcos',
        steps: [
          { type: 'mc', prompt: 'Qual barco tem 3 pontos em cima (som entre os dentes)?', ar: '؟', opts: ['ث', 'ت', 'ن', 'ي'], ans: 0, hint: '3 pontos = Thāʾ.', explain: 'ث (Thāʾ) fecha a família dos 5 barcos: ب ت ث ن ي.' },
          { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'تِينٌ', opts: ['Figo', 'Amora', 'Frio'], ans: 0, hint: 'tīn.', explain: 'تِينٌ (tīn) = figo.' },
          { type: 'audio_mc', prompt: 'E esta palavra?', ar: 'بَارِدٌ', opts: ['Frio', 'Porta', 'Luz'], ans: 0, hint: 'bārid.', explain: 'بَارِدٌ (bārid) = frio.' },
          { type: 'tile', prompt: 'Monte بِنْتٌ (menina):', ar: 'بِنْتٌ', tiles: ['بِ', 'نْ', 'تٌ', 'يْ'], answer: ['بِ', 'نْ', 'تٌ'], hint: '1 baixo → 1 alto → 2 altos.', explain: 'بِنْتٌ (bint) = menina / filha.' }
        ]
      },
      {
        id: 'u1-l11', emblem: 'و', title: 'Primeiras Expressões com وَ (“e”)',
        steps: [
          { type: 'teach', tag: 'Conectando palavras', title: 'A palavra “e”', ar: 'بَيْتٌ وَ بَاب', tr: 'bayt wa bāb', pt: 'Casa e porta', mnemonic: 'Sozinha com fatḥa, <bdi class="ar-inline">وَ</bdi> (wa) significa “e”! Agora você já lê expressões inteiras.', cta: 'Ouvir e praticar' },
          { type: 'audio_mc', prompt: 'Ouça a expressão e escolha a tradução:', ar: 'بَيْتٌ وَ بَاب', opts: ['Casa e porta', 'Luz e fogo', 'Lar e rosas'], ans: 0, hint: 'bayt wa bāb.', explain: 'بَيْتٌ وَ بَاب = casa e porta.' },
          { type: 'tile', prompt: 'Monte بَارِدٌ (frio):', ar: 'بَارِدٌ', tiles: ['بَ', 'ا', 'رِ', 'دٌ'], answer: ['بَ', 'ا', 'رِ', 'دٌ'], hint: 'بَ → ا → رِ → دٌ.', explain: 'بَارِدٌ (bārid) = frio.' }
        ]
      },
      {
        id: 'u1-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 1',
        steps: [
          { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'بَيْتٌ', opts: ['Casa', 'Menina', 'Rosas'], ans: 0, hint: 'bayt.', explain: 'بَيْتٌ (bayt) = casa.' },
          { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'وَرْدٌ', opts: ['Rosas / flores', 'Luz', 'Fogo'], ans: 0, hint: 'ward.', explain: 'وَرْدٌ (ward) = rosas / flores.' },
          { type: 'audio_mc', prompt: 'E esta?', ar: 'نُورٌ', opts: ['Luz', 'Frio', 'Amora'], ans: 0, hint: 'nūr.', explain: 'نُورٌ (nūr) = luz.' },
          { type: 'mc', prompt: 'Quantas letras você já dominou só na Unidade 1?', ar: '١١', opts: ['11 letras (6 teimosas + 5 barcos)', '4 letras'], ans: 0, hint: 'ا د ذ ر ز و + ب ت ث ن ي.', explain: 'مُمْتَاز! Você dominou 11 letras e mais de 12 palavras reais!' }
        ]
      }
    ]
  },

  // ==================== UNIDADE 2 (12 lições — 7 novas letras: س ش ح خ ج ل م + لا) ====================
  {
    id: 2, section: 1, cls: 'unit-2', tag: 'Unidade 2',
    title: 'Dentes, Ganchos, Lām & Mīm',
    ar: 'أَشْكَال',
    sub: 'Mais 7 letras (س ش ح خ ج ل م) e a ligadura لا — lendo سَلَامٌ, شَمْسٌ, جَمِيلٌ e frases.',
    cultureNote: 'Cada família árabe compartilha o mesmo desenho base: apenas a quantidade e a posição dos pontos mudam o som.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>Dentes:</b> <span class="ar ar-inline">س</span> (s) · <span class="ar ar-inline">ش</span> (sh).</div>
      <div class="concept-box"><b>Ganchos:</b> <span class="ar ar-inline">ح</span> (sopro) · <span class="ar ar-inline">خ</span> (kh) · <span class="ar ar-inline">ج</span> (j/g).</div>
      <div class="concept-box"><b>Conectores de ouro:</b> <span class="ar ar-inline">ل</span> (l) · <span class="ar ar-inline">م</span> (m) · ligadura <span class="ar ar-inline">لا</span> (lā).</div>
    </div>`,
    lessons: [
      { id: 'u2-l1', emblem: 'س', title: 'Dentes I: س e دَرْسٌ', steps: [
        { type: 'teach', tag: '3 dentinhos', title: 'Sem ponto = “s”', ar: 'س', tr: 's (Sīn)', pt: 'Som de “s” como em sol', mnemonic: '3 dentinhos sem ponto, igual a um serrote = S!', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Cortes reais', title: 'Lição / aula', ar: 'دَرْسٌ', tr: 'dars', pt: 'Lição / aula', breakdown: [{ ar: 'دَ', tr: 'da', note: 'teimosa' }, { ar: 'رْ', tr: 'r', note: 'teimosa' }, { ar: 'سٌ', tr: 's', note: 'solta' }], mnemonic: 'Como د e ر não ligam à esquerda, سٌ fica sozinho no fim.', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'دَرْسٌ', opts: ['Lição / aula', 'Casa', 'Rosas'], ans: 0, hint: 'dars.', explain: 'دَرْسٌ (dars) = lição / aula.' },
        { type: 'tile', prompt: 'Monte دَرْسٌ (lição):', ar: 'دَرْسٌ', tiles: ['دَ', 'رْ', 'سٌ', 'تٌ'], answer: ['دَ', 'رْ', 'سٌ'], hint: 'دَ → رْ → سٌ.', explain: 'دَرْسٌ (dars) = lição.' }
      ]},
      { id: 'u2-l2', emblem: 'ش', title: 'Dentes II: ش e شَايٌ', steps: [
        { type: 'teach', tag: '3 dentinhos + 3 pontos', title: 'Chuveiro = “sh / ch”', ar: 'ش', tr: 'sh (Shīn)', pt: 'Som de “ch” como em chave', mnemonic: 'Mesmos dentinhos de س com 3 gotinhas em cima — chuveiro (SH)!', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Bebida clássica', title: 'Chá', ar: 'شَايٌ', tr: 'shāy', pt: 'Chá', breakdown: [{ ar: 'شَ', tr: 'sha', note: '3 pontos' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'يٌ', tr: 'y', note: 'solta' }], mnemonic: 'Um clássico em toda casa árabe: شَايٌ (shāy).', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a palavra correta:', ar: 'شَايٌ', opts: ['شَايٌ', 'دَرْسٌ'], ans: 0, hint: 'Começa com som chiado “sh”.', explain: 'شَايٌ (shāy) = chá.' },
        { type: 'tile', prompt: 'Monte شَايٌ (chá):', ar: 'شَايٌ', tiles: ['شَ', 'ا', 'يٌ', 'سَ'], answer: ['شَ', 'ا', 'يٌ'], hint: 'Comece com شَ (3 pontos).', explain: 'شَ + ا + يٌ = شَايٌ (shāy).' }
      ]},
      { id: 'u2-l3', emblem: 'ح', title: 'Gancho I: ح e بَحْرٌ', steps: [
        { type: 'teach', tag: 'Sem ponto', title: 'Sopro quente da garganta', ar: 'ح', tr: 'ḥ (Ḥāʾ)', pt: 'Sopro forte da faringe', mnemonic: 'Gancho sem nenhum ponto. Imagine o sopro quente para embaçar um espelho!', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Palavra real', title: 'Mar', ar: 'بَحْرٌ', tr: 'baḥr', pt: 'Mar', breakdown: [{ ar: 'بَ', tr: 'ba', note: 'b' }, { ar: 'حْ', tr: 'ḥ', note: 'sopro' }, { ar: 'رٌ', tr: 'r', note: 'solta' }], mnemonic: 'b + ḥ + r = baḥr (mar)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'بَحْرٌ', opts: ['Mar', 'Chá', 'Lição'], ans: 0, hint: 'baḥr.', explain: 'بَحْرٌ (baḥr) = mar.' },
        { type: 'tile', prompt: 'Monte بَحْرٌ (mar):', ar: 'بَحْرٌ', tiles: ['بَ', 'حْ', 'رٌ', 'دٌ'], answer: ['بَ', 'حْ', 'رٌ'], hint: 'بَ → حْ → رٌ.', explain: 'بَحْرٌ (baḥr) = mar.' }
      ]},
      { id: 'u2-l4', emblem: 'خ', title: 'Gancho II: خ e خُبْزٌ', steps: [
        { type: 'teach', tag: '1 ponto em cima', title: '“R” arranhado carioca', ar: 'خ', tr: 'kh (Khāʾ)', pt: 'Som de “r” forte / “j” espanhol', mnemonic: 'Mesmo gancho de ح, agora com 1 ponto em cima!', cta: 'Comparar' },
        { type: 'mc', prompt: 'Qual gancho leva 1 ponto em cima?', ar: '؟', opts: ['خ', 'ح'], ans: 0, hint: 'Sem ponto = ح.', explain: 'خ (Khāʾ) tem 1 ponto em cima.' },
        { type: 'teach', tag: 'Na mesa árabe', title: 'Pão', ar: 'خُبْزٌ', tr: 'khubz', pt: 'Pão', breakdown: [{ ar: 'خُ', tr: 'khu', note: 'ponto cima' }, { ar: 'بْ', tr: 'b', note: '1 baixo' }, { ar: 'زٌ', tr: 'z', note: 'solta' }], mnemonic: 'khu + b + z = khubz (pão)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'خُبْزٌ', opts: ['Pão', 'Mar', 'Chá'], ans: 0, hint: 'khubz.', explain: 'خُبْزٌ (khubz) = pão.' },
        { type: 'tile', prompt: 'Monte خُبْزٌ (pão):', ar: 'خُبْزٌ', tiles: ['خُ', 'بْ', 'زٌ', 'حُ'], answer: ['خُ', 'بْ', 'زٌ'], hint: 'خُ → بْ → زٌ.', explain: 'خُبْزٌ (khubz) = pão.' }
      ]},
      { id: 'u2-l5', emblem: 'ج', title: 'Gancho III: ج e تَاجٌ', steps: [
        { type: 'teach', tag: '1 ponto na barriga', title: 'Jīm', ar: 'ج', tr: 'j (Jīm)', pt: 'Som de “j” (no Egito: “g” duro)', mnemonic: 'Mesmo gancho, agora com o ponto guardado dentro da barriga!', spoken: 'No Egito: gamīl.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual gancho guarda o ponto dentro da barriga?', ar: '؟', opts: ['ج', 'ح', 'خ'], ans: 0, hint: 'Pense em “barriga cheia” = J.', explain: 'ج (Jīm) tem 1 ponto embaixo/na barriga.' },
        { type: 'teach', tag: 'Palavra real', title: 'Coroa', ar: 'تَاجٌ', tr: 'tāj', pt: 'Coroa', breakdown: [{ ar: 'تَ', tr: 'ta', note: '2 altos' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'جٌ', tr: 'j', note: 'final' }], mnemonic: 'tā + j = tāj (coroa)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'تَاجٌ', opts: ['Coroa', 'Pão', 'Mar'], ans: 0, hint: 'tāj.', explain: 'تَاجٌ (tāj) = coroa.' },
        { type: 'tile', prompt: 'Monte تَاجٌ (coroa):', ar: 'تَاجٌ', tiles: ['تَ', 'ا', 'جٌ', 'حٌ'], answer: ['تَ', 'ا', 'جٌ'], hint: 'تَ → ا → جٌ.', explain: 'تَاجٌ (tāj) = coroa.' }
      ]},
      { id: 'u2-l6', emblem: 'ش', title: 'Contraste: Dentes & Ganchos', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'بَحْرٌ', opts: ['Mar', 'Pão', 'Coroa'], ans: 0, hint: 'baḥr (sopro suave da garganta).', explain: 'بَحْرٌ (baḥr) = mar.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'خُبْزٌ', opts: ['Pão', 'Chá', 'Lição'], ans: 0, hint: 'khubz (som arranhado).', explain: 'خُبْزٌ (khubz) = pão.' },
        { type: 'mc', prompt: 'Qual par difere exatamente pelos 3 pontos em cima?', ar: '؟', opts: ['س e ش', 'ح e ج', 'ب e ت'], ans: 0, hint: 'Dentes lisos × dentes com gotinhas.', explain: 'س (s) e ش (sh).' }
      ]},
      { id: 'u2-l7', emblem: 'ل', title: 'Haste conectora: ل, لَيْلٌ e جَبَلٌ', steps: [
        { type: 'teach', tag: 'Não confunda com ا!', title: 'Noite', ar: 'لَيْلٌ', formsFor: 'ل', tr: 'layl', pt: 'Noite', mnemonic: 'ل é alta igual a ا, mas SEMPRE dá a mão à esquerda!', cta: 'Ver outra palavra' },
        { type: 'teach', tag: 'Conectando tudo!', title: 'Montanha', ar: 'جَبَلٌ', tr: 'jabal', pt: 'Montanha', breakdown: [{ ar: 'جَ', tr: 'ja', note: 'j' }, { ar: 'بَ', tr: 'ba', note: 'b' }, { ar: 'لٌ', tr: 'l', note: 'l final' }], mnemonic: 'ja + ba + l = jabal (montanha)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'جَبَلٌ', opts: ['Montanha', 'Noite', 'Coroa'], ans: 0, hint: 'jabal.', explain: 'جَبَلٌ (jabal) = montanha.' },
        { type: 'tile', prompt: 'Monte جَبَلٌ (montanha):', ar: 'جَبَلٌ', tiles: ['جَ', 'بَ', 'لٌ', 'خَ'], answer: ['جَ', 'بَ', 'لٌ'], hint: 'جَ → بَ → لٌ.', explain: 'جَبَلٌ (jabal) = montanha.' }
      ]},
      { id: 'u2-l8', emblem: 'لا', title: 'Ligadura obrigatória لا (não)', steps: [
        { type: 'teach', tag: 'Fusão obrigatória', title: 'ل + ا sempre vira لا', ar: 'لا', tr: 'lā', pt: 'Não', mnemonic: 'Sempre que Lām encontra Alif, eles se abraçam nesse desenho! Sozinha significa “não”.', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Palavra cultural', title: 'Permitido / lícito', ar: 'حَلَالٌ', tr: 'ḥalāl', pt: 'Permitido (halal)', breakdown: [{ ar: 'حَ', tr: 'ḥa', note: 'sopro' }, { ar: 'لَا', tr: 'lā', note: 'ligadura!' }, { ar: 'لٌ', tr: 'l', note: 'l final' }], mnemonic: 'Repare na ligadura لَا bem no meio da palavra!', cta: 'Ouvir e praticar' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'حَلَالٌ', opts: ['Permitido (halal)', 'Montanha', 'Noite'], ans: 0, hint: 'ḥalāl.', explain: 'حَلَالٌ (ḥalāl) = permitido / lícito.' },
        { type: 'mc', prompt: 'Que duas letras se fundem nesta ligadura?', ar: 'لا', hideAudio: true, opts: ['Lām + Alif', 'Bāʾ + Rāʾ'], ans: 0, hint: 'Lembre do som “lā”.', explain: 'ل + ا = لا (lā).' }
      ]},
      { id: 'u2-l9', emblem: 'م', title: 'Mīm (م): شَمْسٌ, سَلَامٌ e جَمِيلٌ', steps: [
        { type: 'teach', tag: 'Bolinha com cauda', title: 'Sol', ar: 'شَمْسٌ', formsFor: 'م', tr: 'shams', pt: 'Sol', mnemonic: 'م (Mīm) faz som de “m” e se conecta dos dois lados!', cta: 'Mais palavras' },
        { type: 'teach', tag: 'A palavra mais famosa', title: 'Paz', ar: 'سَلَامٌ', tr: 'salām', pt: 'Paz', breakdown: [{ ar: 'سَ', tr: 'sa', note: 's' }, { ar: 'لَا', tr: 'lā', note: 'ligadura!' }, { ar: 'مٌ', tr: 'm', note: 'm final' }], mnemonic: 'Agora com م você lê سَلَامٌ (paz)!', cta: 'Próxima' },
        { type: 'teach', tag: 'Elogio clássico', title: 'Bonito', ar: 'جَمِيلٌ', tr: 'jamīl', pt: 'Bonito', spoken: 'No Egito: gamīl.', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'جَمِيلٌ', opts: ['Bonito', 'Sol', 'Paz'], ans: 0, hint: 'jamīl.', explain: 'جَمِيلٌ (jamīl) = bonito.' },
        { type: 'tile', prompt: 'Monte شَمْسٌ (sol):', ar: 'شَمْسٌ', tiles: ['شَ', 'مْ', 'سٌ', 'لَ'], answer: ['شَ', 'مْ', 'سٌ'], hint: 'شَ → مْ → سٌ.', explain: 'شَمْسٌ (shams) = sol.' }
      ]},
      { id: 'u2-l10', emblem: 'م', title: 'Cotidiano: لَحْمٌ e مِلْحٌ', steps: [
        { type: 'teach', tag: 'Cozinha', title: 'Carne', ar: 'لَحْمٌ', tr: 'laḥm', pt: 'Carne', breakdown: [{ ar: 'لَ', tr: 'la', note: 'l' }, { ar: 'حْ', tr: 'ḥ', note: 'sopro' }, { ar: 'مٌ', tr: 'm', note: 'm final' }], mnemonic: 'la + ḥ + m = laḥm (carne).', cta: 'Par anagrama' },
        { type: 'teach', tag: 'Mesmas 3 letras!', title: 'Sal', ar: 'مِلْحٌ', tr: 'milḥ', pt: 'Sal', breakdown: [{ ar: 'مِ', tr: 'mi', note: 'm' }, { ar: 'لْ', tr: 'l', note: 'l' }, { ar: 'حٌ', tr: 'ḥ', note: 'sopro final' }], mnemonic: 'Trocar a ordem de ل ح م muda de “carne” para “sal”!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'لَحْمٌ', opts: ['لَحْمٌ', 'مِلْحٌ'], ans: 0, hint: 'Começa com “l” e termina com “m”.', explain: 'لَحْمٌ (laḥm) = carne.' },
        { type: 'tile', prompt: 'Monte مِلْحٌ (sal):', ar: 'مِلْحٌ', tiles: ['مِ', 'لْ', 'حٌ', 'خٌ'], answer: ['مِ', 'لْ', 'حٌ'], hint: 'مِ → لْ → حٌ.', explain: 'مِلْحٌ (milḥ) = sal.' }
      ]},
      { id: 'u2-l11', emblem: 'ج', title: 'Primeiras Combinações: بَيْتٌ جَمِيلٌ', steps: [
        { type: 'teach', tag: 'Substantivo + adjetivo', title: 'Uma casa bonita', ar: 'بَيْتٌ جَمِيلٌ', tr: 'bayt jamīl', pt: 'Uma casa bonita', mnemonic: 'Em árabe, o adjetivo vem DEPOIS do substantivo: “casa bonita”!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'بَيْتٌ جَمِيلٌ', opts: ['Uma casa bonita', 'Uma lição nova', 'Paz e sol'], ans: 0, hint: 'bayt jamīl.', explain: 'بَيْتٌ جَمِيلٌ = uma casa bonita.' },
        { type: 'audio_mc', prompt: 'E esta combinação?', ar: 'دَرْسٌ جَدِيدٌ', opts: ['Uma lição nova', 'Uma casa bonita', 'Carne e sal'], ans: 0, hint: 'dars jadīd.', explain: 'دَرْسٌ جَدِيدٌ = uma lição nova.' }
      ]},
      { id: 'u2-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 2', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'سَلَامٌ', opts: ['Paz', 'Sol', 'Montanha'], ans: 0, hint: 'salām.', explain: 'سَلَامٌ (salām) = paz.' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'شَمْسٌ', opts: ['Sol', 'Pão', 'Noite'], ans: 0, hint: 'shams.', explain: 'شَمْسٌ (shams) = sol.' },
        { type: 'audio_mc', prompt: 'E esta?', ar: 'جَبَلٌ', opts: ['Montanha', 'Sal', 'Coroa'], ans: 0, hint: 'jabal.', explain: 'جَبَلٌ (jabal) = montanha.' },
        { type: 'mc', prompt: 'Qual palavra significa “pão”?', ar: '؟', opts: ['خُبْزٌ', 'لَحْمٌ', 'تُوتٌ'], ans: 0, hint: 'Começa com خ (r arranhado).', explain: 'مُمْتَاز! Você já domina 18 letras!' }
      ]}
    ]
  },

  // ==================== UNIDADE 3 (12 lições — 9 novas letras: ص ض ط ظ ع غ ف ق ك) ====================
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
        { type: 'teach', tag: 'Som enfático', title: '“S” grave e encorpado', ar: 'ص', tr: 'ṣ (Ṣād)', pt: '“S” pesado (língua recuada)', mnemonic: 'Laço ovalado + 1 dentinho. Escurece a vogal “a” ao lado.', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Palavra real', title: 'Manhã', ar: 'صَبَاحٌ', tr: 'ṣabāḥ', pt: 'Manhã', breakdown: [{ ar: 'صَ', tr: 'ṣa', note: 'enfático' }, { ar: 'بَ', tr: 'ba', note: 'b' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'حٌ', tr: 'ḥ', note: 'sopro' }], mnemonic: 'Base de صَبَاحُ الْخَيْرِ (bom dia)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a palavra que significa “manhã”:', ar: 'صَبَاحٌ', opts: ['صَبَاحٌ', 'دَرْسٌ', 'سَلَامٌ'], ans: 0, hint: 'Começa com o “s” enfático.', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.' },
        { type: 'tile', prompt: 'Monte صَبَاحٌ (manhã):', ar: 'صَبَاحٌ', tiles: ['صَ', 'بَ', 'ا', 'حٌ'], answer: ['صَ', 'بَ', 'ا', 'حٌ'], hint: 'صَ → بَ → ا → حٌ.', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.' }
      ]},
      { id: 'u3-l2', emblem: 'ص', title: 'Contraste: س × ص', steps: [
        { type: 'audio_mc', prompt: 'Ouça e identifique a letra correta:', ar: 'صَا', opts: ['ص', 'س'], ans: 0, hint: 'Som mais escuro e grave (enfático).', explain: 'صَا (ṣā) é o som enfático de Ṣād.' },
        { type: 'mc', prompt: 'Qual letra é a versão enfática de س?', ar: 'س · ص', opts: ['ص', 'ش'], ans: 0, hint: 'Tem laço ovalado.', explain: 'ص é par enfático de س.' },
        { type: 'audio_mc', prompt: 'Ouça e compare: qual palavra foi dita?', ar: 'صَبَاحٌ', opts: ['صَبَاحٌ', 'سَلَامٌ'], ans: 0, hint: 'Termina com o sopro de حٌ.', explain: 'صَبَاحٌ (ṣabāḥ) = manhã.' }
      ]},
      { id: 'u3-l3', emblem: 'ض', title: 'Enfática ض (بَيْضٌ)', steps: [
        { type: 'teach', tag: 'Irmã de ص', title: '1 ponto em cima = Ḍād', ar: 'ض', tr: 'ḍ (Ḍād)', pt: '“D” pesado', mnemonic: 'Mesmo desenho de ص com 1 ponto em cima.', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'No café da manhã', title: 'Ovos', ar: 'بَيْضٌ', tr: 'bayḍ', pt: 'Ovos', breakdown: [{ ar: 'بَ', tr: 'ba', note: '1 baixo' }, { ar: 'يْ', tr: 'y', note: '2 baixos' }, { ar: 'ضٌ', tr: 'ḍ', note: 'enfático final' }], mnemonic: 'Compare com بَيْتٌ (casa): só mudou a última letra!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'بَيْضٌ', opts: ['Ovos', 'Casa', 'Manhã'], ans: 0, hint: 'bayḍ.', explain: 'بَيْضٌ (bayḍ) = ovos.' },
        { type: 'tile', prompt: 'Monte بَيْضٌ (ovos):', ar: 'بَيْضٌ', tiles: ['بَ', 'يْ', 'ضٌ', 'تٌ'], answer: ['بَ', 'يْ', 'ضٌ'], hint: 'بَ → يْ → ضٌ.', explain: 'بَيْضٌ (bayḍ) = ovos.' }
      ]},
      { id: 'u3-l4', emblem: 'ط', title: 'Enfática ط (طَالِبٌ)', steps: [
        { type: 'teach', tag: 'Laço com haste', title: '“T” pesado', ar: 'ط', tr: 'ṭ (Ṭāʾ)', pt: '“T” grosso, sem ponto', mnemonic: 'Laço com haste vertical, sem nenhum ponto.', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Palavra essencial', title: 'Estudante', ar: 'طَالِبٌ', tr: 'ṭālib', pt: 'Estudante', breakdown: [{ ar: 'طَ', tr: 'ṭa', note: 'enfático' }, { ar: 'ا', tr: 'ā', note: 'corta' }, { ar: 'لِ', tr: 'li', note: 'l' }, { ar: 'بٌ', tr: 'b', note: 'b final' }], mnemonic: 'ṭā + lib = ṭālib (estudante)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a tradução:', ar: 'طَالِبٌ', opts: ['Estudante', 'Ovos', 'Manhã'], ans: 0, hint: 'ṭālib.', explain: 'طَالِبٌ (ṭālib) = estudante.' },
        { type: 'tile', prompt: 'Monte طَالِبٌ (estudante):', ar: 'طَالِبٌ', tiles: ['طَ', 'ا', 'لِ', 'بٌ'], answer: ['طَ', 'ا', 'لِ', 'بٌ'], hint: 'طَ → ا → لِ → بٌ.', explain: 'طَالِبٌ (ṭālib) = estudante.' }
      ]},
      { id: 'u3-l5', emblem: 'ظ', title: 'Enfática ظ (نَظَرٌ)', steps: [
        { type: 'teach', tag: 'Irmã de ط', title: '1 ponto em cima = Ẓāʾ', ar: 'ظ', tr: 'ẓ (Ẓāʾ)', pt: '“DH” pesado', mnemonic: 'Mesmo desenho de ط com 1 ponto em cima.', cta: 'Ver em palavra' },
        { type: 'teach', tag: 'Palavra real', title: 'Olhar / visão', ar: 'نَظَرٌ', tr: 'naẓar', pt: 'Olhar / visão', breakdown: [{ ar: 'نَ', tr: 'na', note: 'n' }, { ar: 'ظَ', tr: 'ẓa', note: 'enfático' }, { ar: 'رٌ', tr: 'r', note: 'r final' }], mnemonic: 'na + ẓa + r = naẓar (olhar / visão)!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'نَظَرٌ', opts: ['Olhar / visão', 'Estudante', 'Ovos'], ans: 0, hint: 'naẓar.', explain: 'نَظَرٌ (naẓar) = olhar / visão.' },
        { type: 'tile', prompt: 'Monte نَظَرٌ (olhar):', ar: 'نَظَرٌ', tiles: ['نَ', 'ظَ', 'رٌ', 'طَ'], answer: ['نَ', 'ظَ', 'رٌ'], hint: 'نَ → ظَ → رٌ.', explain: 'نَظَرٌ (naẓar) = olhar / visão.' }
      ]},
      { id: 'u3-l6', emblem: 'ط', title: 'Revisão das 4 Enfáticas', steps: [
        { type: 'mc', prompt: 'Qual grupo contém SOMENTE letras enfáticas?', ar: '؟', opts: ['ص ض ط ظ', 'س ش ح خ'], ans: 0, hint: 'Os dois pares de laços.', explain: 'ص ض ط ظ são as 4 enfáticas.' },
        { type: 'mc', prompt: 'Qual par tem haste vertical?', ar: '؟', opts: ['ط e ظ', 'ص e ض'], ans: 0, hint: 'Olhe o palito em pé.', explain: 'ط e ظ têm haste vertical.' },
        { type: 'audio_mc', prompt: 'Ouça e identifique a palavra:', ar: 'بَيْضٌ', opts: ['Ovos', 'Manhã', 'Olhar'], ans: 0, hint: 'bayḍ.', explain: 'بَيْضٌ (bayḍ) = ovos.' }
      ]},
      { id: 'u3-l7', emblem: 'ع', title: 'Garganta: ع (ʿAyn)', steps: [
        { type: 'teach', tag: 'Som único', title: 'Faringe tensa', ar: 'ع', tr: 'ʿ (ʿAyn)', pt: 'Vogal apertada na garganta', mnemonic: 'Parece um “3” virado para a direita. Ouça em 0.7× na aba Letras!', cta: 'Ver em palavras' },
        { type: 'teach', tag: 'Identidade', title: 'Árabe', ar: 'عَرَبِيٌّ', tr: 'ʿarabī', pt: 'Árabe', mnemonic: 'A própria palavra “árabe” começa com ʿAyn!', cta: 'Mais uma' },
        { type: 'teach', tag: 'Palavra doce', title: 'Mel', ar: 'عَسَلٌ', tr: 'ʿasal', pt: 'Mel', breakdown: [{ ar: 'عَ', tr: 'ʿa', note: 'ʿAyn' }, { ar: 'سَ', tr: 'sa', note: 's' }, { ar: 'لٌ', tr: 'l', note: 'l' }], mnemonic: 'ʿa + sa + l = ʿasal (mel)!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'عَرَبِيٌّ', opts: ['Árabe', 'Mel', 'Casa'], ans: 0, hint: 'ʿarabī.', explain: 'عَرَبِيٌّ = árabe!' }
      ]},
      { id: 'u3-l8', emblem: 'غ', title: 'Garganta: غ (Ghayn)', steps: [
        { type: 'teach', tag: 'Irmã de ع', title: 'R francês com 1 ponto', ar: 'غ', tr: 'gh (Ghayn)', pt: 'Gargarejo suave / r de Paris', mnemonic: 'Desenho de ع com 1 ponto em cima!', cta: 'Ver em palavras' },
        { type: 'teach', tag: 'Direção', title: 'Oeste', ar: 'غَرْبٌ', tr: 'gharb', pt: 'Oeste', breakdown: [{ ar: 'غَ', tr: 'gha', note: 'Ghayn' }, { ar: 'رْ', tr: 'r', note: 'corta' }, { ar: 'بٌ', tr: 'b', note: 'solta' }], mnemonic: 'gharb = oeste (pôr do sol)!', cta: 'Próxima' },
        { type: 'teach', tag: 'País árabe', title: 'Marrocos / pôr do sol', ar: 'مَغْرِبٌ', tr: 'maghrib', pt: 'Marrocos / pôr do sol', mnemonic: 'Prefixo مَـ + raiz غ-ر-ب = lugar onde o sol se põe!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'غَرْبٌ', opts: ['Oeste', 'Mel', 'Estudante'], ans: 0, hint: 'gharb.', explain: 'غَرْبٌ (gharb) = oeste.' }
      ]},
      { id: 'u3-l9', emblem: 'ع', title: 'Contraste: ع × غ', steps: [
        { type: 'audio_mc', prompt: 'Ouça e escolha a letra correta:', ar: 'غَا', opts: ['غ', 'ع'], ans: 0, hint: 'Som de r francês/gargarejo (com 1 ponto).', explain: 'غَا (ghā) — letra Ghayn.' },
        { type: 'mc', prompt: 'Qual das duas letras NÃO tem ponto?', ar: 'ع · غ', opts: ['ع', 'غ'], ans: 0, hint: 'Compare os desenhos.', explain: 'ع (ʿAyn) sem ponto; غ (Ghayn) com 1 ponto.' },
        { type: 'audio_mc', prompt: 'Ouça e compare: qual palavra foi dita?', ar: 'عَسَلٌ', opts: ['عَسَلٌ', 'غَرْبٌ'], ans: 0, hint: 'Começa com ʿAyn (sem ponto) e termina com “l”.', explain: 'عَسَلٌ (ʿasal) = mel.' }
      ]},
      { id: 'u3-l10', emblem: 'ف', title: 'ف (Fāʾ): فِنْجَانٌ, صَيْفٌ e ضَيْفٌ', steps: [
        { type: 'teach', tag: '1 ponto em cima', title: 'Som de “f”', ar: 'فِنْجَانٌ', formsFor: 'ف', tr: 'finjān', pt: 'Xícara', mnemonic: 'Cabeça redonda com 1 ponto em cima sobre base de barco = F!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'فِنْجَانٌ', opts: ['Xícara', 'Oeste', 'Mel'], ans: 0, hint: 'finjān.', explain: 'فِنْجَانٌ = xícara.' },
        { type: 'teach', tag: 'Estação', title: 'Verão', ar: 'صَيْفٌ', tr: 'ṣayf', pt: 'Verão', mnemonic: 'ṣa + y + f = ṣayf (verão).', cta: 'Mais uma' },
        { type: 'teach', tag: 'Hospitalidade', title: 'Hóspede', ar: 'ضَيْفٌ', tr: 'ḍayf', pt: 'Hóspede', mnemonic: 'Com 1 ponto em cima do ص, vira ضَيْفٌ (hóspede)!', cta: 'Praticar' }
      ]},
      { id: 'u3-l11', emblem: 'ق', title: 'ق × ك (قَلَمٌ, قَمَرٌ e كِتَابٌ)', steps: [
        { type: 'teach', tag: '2 pontos × som leve', title: 'Qāf (ق) vs Kāf (ك)', ar: 'ق · ك', tr: 'q · k (Qāf e Kāf)', pt: 'ق fundo na garganta · ك leve como em casa', mnemonic: 'ق tem 2 pontos (ex.: قَمَرٌ = lua). ك não tem pontos e faz “k” leve (ex.: كِتَابٌ = livro).', cta: 'Ver palavras' },
        { type: 'teach', tag: 'Escola', title: 'Caneta', ar: 'قَلَمٌ', tr: 'qalam', pt: 'Caneta', spoken: 'Egito/Levante: ʾalam.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'كِتَابٌ', opts: ['Livro', 'Caneta', 'Xícara'], ans: 0, hint: 'kitāb.', explain: 'كِتَابٌ = livro.' },
        { type: 'mc', prompt: 'Quantos pontos tem ق (Qāf)?', ar: 'ق', hideAudio: true, opts: ['2 pontos', '1 ponto'], ans: 0, hint: 'ف tem 1; ق tem 2.', explain: 'ق = 2 pontos.' }
      ]},
      { id: 'u3-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão Final da Unidade 3', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'صَبَاحٌ', opts: ['Manhã', 'Oeste', 'Xícara'], ans: 0, hint: 'ṣabāḥ.', explain: 'صَبَاحٌ = manhã.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'عَرَبِيٌّ', opts: ['Árabe', 'Verão', 'Ovos'], ans: 0, hint: 'ʿarabī.', explain: 'عَرَبِيٌّ = árabe.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'كِتَابٌ', opts: ['Livro', 'Caneta', 'Hóspede'], ans: 0, hint: 'kitāb.', explain: 'كِتَابٌ = livro.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'قَلَمٌ', opts: ['Caneta', 'Estudante', 'Mel'], ans: 0, hint: 'qalam.', explain: 'Excelente! Falta apenas 1 letra (ه) na Unidade 4!' }
      ]}
    ]
  },

  // ==================== UNIDADE 4 (12 lições — 28ª letra ه + ة ء ى + Nomes, Cognatos & Cidades) ====================
  {
    id: 4, section: 1, cls: 'unit-4', tag: 'Unidade 4',
    title: 'Fechando as 28 Letras & Nomes',
    ar: 'أَسْمَاء',
    sub: 'A 28ª letra (ه), sinais finais (ة ء أ إ ؤ ئ ى), nomes árabes, cognatos e cidades.',
    cultureNote: 'Assim como no Duolingo, ler nomes próprios (كَرِيم, نُور, سَارَة, عُمَر) e cidades reais consolida todo o alfabeto.',
    guideHtml: `<div class="col" style="gap:12px">
      <div class="concept-box"><b>28ª letra:</b> <span class="ar ar-inline">ه</span> (h suave, como em “house”).</div>
      <div class="concept-box"><b>Sinais finais &amp; hamza:</b> <span class="ar ar-inline">ة</span> (feminino final) · <span class="ar ar-inline">ء أ إ ؤ ئ</span> (hamza) · <span class="ar ar-inline">ى</span> (ā final).</div>
    </div>`,
    lessons: [
      { id: 'u4-l1', emblem: 'ه', title: 'A 28ª letra: ه (هُنَا e نَهْرٌ)', steps: [
        { type: 'teach', tag: 'Sopro leve', title: 'Aqui', ar: 'هُنَا', formsFor: 'ه', tr: 'hunā', pt: 'Aqui', mnemonic: 'Diferente de ح (garganta), ه é bem leve como “h” em “house”. Você acabou de fechar as 28 letras!', cta: 'Ver outra' },
        { type: 'teach', tag: 'Natureza', title: 'Rio', ar: 'نَهْرٌ', tr: 'nahr', pt: 'Rio', breakdown: [{ ar: 'نَ', tr: 'na', note: 'n' }, { ar: 'هْ', tr: 'h', note: 'sopro leve' }, { ar: 'رٌ', tr: 'r', note: 'solta' }], mnemonic: 'Compare com بَحْرٌ (mar): aqui o sopro é leve!', cta: 'Ouvir e montar' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'هُنَا', opts: ['Aqui', 'Rio', 'Oeste'], ans: 0, hint: 'hunā.', explain: 'هُنَا = aqui.' },
        { type: 'tile', prompt: 'Monte نَهْرٌ (rio):', ar: 'نَهْرٌ', tiles: ['نَ', 'هْ', 'رٌ', 'بَ'], answer: ['نَ', 'هْ', 'رٌ'], hint: 'نَ → هْ → رٌ.', explain: 'نَهْرٌ (nahr) = rio.' }
      ]},
      { id: 'u4-l2', emblem: 'ه', title: 'Contraste: ه × ح', steps: [
        { type: 'audio_mc', prompt: 'Ouça com atenção e escolha a letra correta:', ar: 'حَا', opts: ['ح', 'ه'], ans: 0, hint: 'Sopro mais forte e tenso vindo da garganta.', explain: 'حَا (ḥā) sai da faringe (Ḥāʾ).' },
        { type: 'mc', prompt: 'Qual letra é mais suave (como “h” em “hello”)?', ar: '؟', opts: ['ه', 'ح'], ans: 0, hint: 'Não é o sopro forte da garganta.', explain: 'ه (Hāʾ) é o sopro leve; ح (Ḥāʾ) sai da garganta.' },
        { type: 'audio_mc', prompt: 'Ouça e identifique: rio ou mar?', ar: 'نَهْرٌ', opts: ['نَهْرٌ', 'بَحْرٌ'], ans: 0, hint: 'Começa com “n” e tem sopro leve.', explain: 'نَهْرٌ (nahr) = rio; بَحْرٌ (baḥr) = mar.' }
      ]},
      { id: 'u4-l3', emblem: 'ة', title: 'ة (Tāʾ Marbūṭa): مَدِينَةٌ e قَهْوَةٌ', steps: [
        { type: 'teach', tag: 'Exclusiva do fim', title: 'Cidade', ar: 'مَدِينَةٌ', tr: 'madīna', pt: 'Cidade', mnemonic: 'Desenho de ه final + 2 pontos em cima. Só aparece no fim da palavra e marca o feminino.', cta: 'Mais exemplos' },
        { type: 'teach', tag: 'Cultura árabe', title: 'Café', ar: 'قَهْوَةٌ', tr: 'qahwa', pt: 'Café', spoken: 'Egito/Levante urbano: ʾahwa.', cta: 'Mais uma' },
        { type: 'teach', tag: 'Casa', title: 'Quarto', ar: 'غُرْفَةٌ', tr: 'ghurfa', pt: 'Quarto', mnemonic: 'Mais um substantivo feminino terminando em ة!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Onde ة pode aparecer?', ar: 'ـة', opts: ['Apenas no fim', 'No início'], ans: 0, hint: '“Tāʾ fechada”.', explain: 'Exclusiva do fim da palavra.' }
      ]},
      { id: 'u4-l4', emblem: 'ء', title: 'Hamza e assentos أ / إ', steps: [
        { type: 'teach', tag: 'Corte glotal', title: 'Água', ar: 'مَاءٌ', tr: 'māʾ', pt: 'Água', mnemonic: 'ء (hamza) é o pequeno corte de voz no fim de “māʾ”.', spoken: 'Na fala: mayya ou may.', cta: 'Próxima' },
        { type: 'teach', tag: 'Hamza em cima do ا', title: 'Pai', ar: 'أَبٌ', tr: 'ab', pt: 'Pai', mnemonic: 'No início da palavra, a hamza senta sobre o Alif (أ ou إ)!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَاءٌ', opts: ['Água', 'Pai', 'Quarto'], ans: 0, hint: 'māʾ.', explain: 'مَاءٌ = água.' }
      ]},
      { id: 'u4-l5', emblem: 'ؤ', title: 'Hamza no meio (ؤ / ئ)', steps: [
        { type: 'teach', tag: 'Assento و', title: 'Pergunta', ar: 'سُؤَالٌ', tr: 'suʾāl', pt: 'Pergunta', mnemonic: 'Com som “u” antes, a hamza senta sobre و (ؤ)!', cta: 'Próxima' },
        { type: 'teach', tag: 'Assento ي sem pontos', title: 'Família', ar: 'عَائِلَةٌ', tr: 'ʿāʾila', pt: 'Família', mnemonic: 'Com som “i”, a hamza senta sobre um dentinho sem pontos (ئ)!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e traduza:', ar: 'عَائِلَةٌ', opts: ['Família', 'Pergunta', 'Água'], ans: 0, hint: 'ʿāʾila.', explain: 'عَائِلَةٌ = família.' }
      ]},
      { id: 'u4-l6', emblem: 'ى', title: 'Alif Maqṣūra (ى = ā final)', steps: [
        { type: 'teach', tag: 'Sem pontos no fim', title: 'Sobre / em cima', ar: 'عَلَى', tr: 'ʿalā', pt: 'Sobre / em cima', mnemonic: 'ى parece ي sem pontos no fim da palavra e soa como “ā” longo.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual é o som de ى no fim de عَلَى?', ar: 'عَلَى', hideAudio: true, opts: ['ā longo', 'i curto'], ans: 0, hint: 'Funciona como Alif final.', explain: 'عَلَى (ʿalā) = sobre.' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'قَهْوَةٌ', opts: ['Café', 'Cidade', 'Sobre'], ans: 0, hint: 'qahwa.', explain: 'قَهْوَةٌ (qahwa) = café.' }
      ]},
      { id: 'u4-l7', emblem: 'ك', title: 'Nomes I: كَرِيم e نُورٌ', steps: [
        { type: 'teach', tag: 'Leitura de nomes', title: 'Karim (“generoso”)', ar: 'كَرِيم', tr: 'Karīm', pt: 'Karim', breakdown: [{ ar: 'كَ', tr: 'ka', note: 'k' }, { ar: 'رِ', tr: 'ri', note: 'r' }, { ar: 'ي', tr: 'ī', note: 'alonga i' }, { ar: 'م', tr: 'm', note: 'm final' }], mnemonic: 'Você acabou de ler um nome árabe inteiro!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o nome dito:', ar: 'كَرِيم', opts: ['كَرِيم', 'نُورٌ'], ans: 0, hint: 'Começa com k.', explain: 'كَرِيم (Karīm).' },
        { type: 'tile', prompt: 'Monte نُورٌ (Nūr):', ar: 'نُورٌ', tiles: ['نُ', 'و', 'رٌ', 'بَ'], answer: ['نُ', 'و', 'رٌ'], hint: 'نُ → و → رٌ.', explain: 'نُورٌ (Nūr).' }
      ]},
      { id: 'u4-l8', emblem: 'س', title: 'Nomes II: سَارَة e عُمَر', steps: [
        { type: 'teach', tag: 'Nome feminino', title: 'Sara', ar: 'سَارَة', tr: 'Sāra', pt: 'Sara', mnemonic: 'س + ا + ر + ة = Sāra (com ة final)!', cta: 'Próximo' },
        { type: 'teach', tag: 'Nome clássico', title: 'Omar', ar: 'عُمَر', tr: 'ʿUmar', pt: 'Omar', mnemonic: 'ع + م + ر = ʿUmar (Omar).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o nome dito:', ar: 'سَارَة', opts: ['سَارَة', 'عُمَر'], ans: 0, hint: 'Termina com ة suave.', explain: 'سَارَة (Sāra).' }
      ]},
      { id: 'u4-l9', emblem: 'ف', title: 'Nomes III: فَاطِمَة e أَحْمَد', steps: [
        { type: 'teach', tag: 'Nome feminino', title: 'Fátima', ar: 'فَاطِمَة', tr: 'Fāṭima', pt: 'Fátima', mnemonic: 'Repare que o som enfático de ط molda a pronúncia clássica!', cta: 'Próximo' },
        { type: 'teach', tag: 'Nome masculino', title: 'Ahmad', ar: 'أَحْمَد', tr: 'Aḥmad', pt: 'Ahmad', mnemonic: 'أ + ح + م + د = Aḥmad (com o sopro de ح!).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o nome dito:', ar: 'أَحْمَد', opts: ['أَحْمَد', 'فَاطِمَة'], ans: 0, hint: 'Começa com hamza sobre Alif.', explain: 'أَحْمَد (Aḥmad).' }
      ]},
      { id: 'u4-l10', emblem: 'س', title: 'Cognatos Árabe-Português: سُكَّرٌ e قُطْنٌ', steps: [
        { type: 'teach', tag: 'Origem do português', title: 'Açúcar', ar: 'سُكَّرٌ', tr: 'sukkar', pt: 'Açúcar', mnemonic: 'O português “açúcar” veio do árabe as-sukkar!', cta: 'Próximo' },
        { type: 'teach', tag: 'Origem do português', title: 'Algodão', ar: 'قُطْنٌ', tr: 'quṭn', pt: 'Algodão', mnemonic: 'O português “algodão” veio do árabe al-quṭn!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'سُكَّرٌ', opts: ['Açúcar', 'Algodão', 'Café'], ans: 0, hint: 'sukkar.', explain: 'سُكَّرٌ (sukkar) = açúcar.' }
      ]},
      { id: 'u4-l11', emblem: 'ب', title: 'Cidades do Mundo Árabe: بَيْرُوت e دِمَشْق', steps: [
        { type: 'teach', tag: 'Líbano', title: 'Beirute', ar: 'بَيْرُوت', tr: 'Bayrūt', pt: 'Beirute', mnemonic: 'Lida facilmente: بَ + يْ + رُ + و + ت!', cta: 'Próxima' },
        { type: 'teach', tag: 'Síria', title: 'Damasco', ar: 'دِمَشْق', tr: 'Dimashq', pt: 'Damasco', mnemonic: 'Uma das cidades habitadas mais antigas do mundo: دِ + مَ + شْ + ق!', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha a cidade dita:', ar: 'بَيْرُوت', opts: ['بَيْرُوت', 'دِمَشْق'], ans: 0, hint: 'Começa com “b”.', explain: 'بَيْرُوت (Bayrūt) = Beirute.' }
      ]},
      { id: 'u4-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão das 28 Letras!', steps: [
        { type: 'mc', prompt: 'Quantas letras existem no alfabeto árabe completo?', ar: '٢٨', opts: ['28', '26'], ans: 0, hint: 'Todas disponíveis na aba Letras.', explain: '28 letras — e exatamente 6 são teimosas!' },
        { type: 'audio_mc', prompt: 'Revisão: ouça e traduza:', ar: 'مَدِينَةٌ', opts: ['Cidade', 'Água', 'Café'], ans: 0, hint: 'madīna.', explain: 'مَدِينَةٌ (madīna) = cidade.' },
        { type: 'audio_mc', prompt: 'Revisão: ouça e traduza:', ar: 'قَهْوَةٌ', opts: ['Café', 'Rio', 'Açúcar'], ans: 0, hint: 'qahwa.', explain: 'Parabéns por dominar todas as 28 letras!' }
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
