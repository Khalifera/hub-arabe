// Seção 3 — Construindo Conversa Real A1 (Unidades 13–18 · 72 lições)
window.UNITS.push(
  // ==================== UNIDADE 13 (12 lições) ====================
  {
    id: 13, section: 3, cls: 'unit-1', tag: 'Unidade 13',
    title: 'Verbos no Presente (Sua Rotina)',
    ar: 'أَفْعَال',
    sub: 'Ações do dia a dia (أَدْرُسُ, أَكْتُبُ, أَشْرَبُ, أَفْهَمُ) + prefixo بـ na fala.',
    cultureNote: 'No presente do árabe, a letra inicial indica quem age: أَ (eu), تَـ (você/ela), يَـ (ele), نَـ (nós).',
    guideHtml: `<div class="concept-box"><b>Prefixos do presente:</b> <span class="ar ar-inline">أَـ</span> (eu) · <span class="ar ar-inline">تَـ</span> (você/ela) · <span class="ar ar-inline">يَـ</span> (ele) · <span class="ar ar-inline">نَـ</span> (nós).</div>`,
    lessons: [
      { id: 'u13-l1', emblem: 'أ', title: 'Eu estudo (أَدْرُسُ)', steps: [
        { type: 'teach', tag: 'Presente', title: 'Prefixo أَ = “eu”', ar: 'أَدْرُسُ', tr: 'adrusu', pt: 'Eu estudo', spoken: 'Na fala: بَدْرُس (badrus).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'أَدْرُسُ', opts: ['Eu estudo', 'Eu escrevo'], ans: 0, hint: 'Raiz د-ر-س.', explain: 'أَدْرُسُ = eu estudo.' }
      ]},
      { id: 'u13-l2', emblem: 'ت', title: 'تَدْرُسُ e يَدْرُسُ', steps: [
        { type: 'mc', prompt: 'Qual prefixo indica “eu” no presente?', ar: 'أَدْرُسُ', opts: ['أَـ', 'يَـ'], ans: 0, hint: 'Olhe a primeira letra.', explain: 'أَـ = eu · يَـ = ele.' }
      ]},
      { id: 'u13-l3', emblem: 'ن', title: 'Nós estudamos (نَدْرُسُ)', steps: [
        { type: 'mc', prompt: 'Qual forma indica “nós estudamos”?', ar: '؟', opts: ['نَدْرُسُ', 'أَدْرُسُ'], ans: 0, hint: 'نَـ = nós.', explain: 'نَدْرُسُ = nós estudamos.' }
      ]},
      { id: 'u13-l4', emblem: 'ك', title: 'أَكْتُبُ e يَكْتُبُ', steps: [
        { type: 'teach', tag: 'Raiz ك-ت-ب', title: 'Escrever', ar: 'أَكْتُبُ', tr: 'aktubu', pt: 'Eu escrevo', cta: 'Ouvir' },
        { type: 'mc', prompt: 'O que significa يَكْتُبُ?', ar: 'يَكْتُبُ', opts: ['Ele escreve', 'Eu escrevo'], ans: 0, hint: 'يَـ = ele.', explain: 'يَكْتُبُ = ele escreve.' }
      ]},
      { id: 'u13-l5', emblem: 'ن', title: 'Nós escrevemos (نَكْتُبُ)', steps: [
        { type: 'mc', prompt: 'O que significa نَكْتُبُ?', ar: 'نَكْتُبُ', opts: ['Nós escrevemos', 'Ele escreve'], ans: 0, hint: 'نَـ = nós.', explain: 'نَكْتُبُ = nós escrevemos.' }
      ]},
      { id: 'u13-l6', emblemIcon: 'cup', emblem: 'ش', title: 'Eu bebo (أَشْرَبُ)', steps: [
        { type: 'mc', prompt: 'Traduza: أَشْرَبُ شَايًا', ar: 'شَايٌ', opts: ['Eu bebo chá', 'Eu estudo'], ans: 0, hint: 'شَاي = chá.', explain: 'Eu bebo chá!' }
      ]},
      { id: 'u13-l7', emblem: 'ن', title: 'Nós bebemos (نَشْرَبُ)', steps: [
        { type: 'mc', prompt: 'Traduza: نَشْرَبُ قَهْوَةً الْيَوْمَ', ar: 'قَهْوَةٌ', opts: ['Bebemos café hoje', 'Estudamos hoje'], ans: 0, hint: 'نَشْرَبُ = bebemos.', explain: 'Bebemos café hoje!' }
      ]},
      { id: 'u13-l8', emblem: 'ف', title: 'Eu entendo (أَفْهَمُ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'أَفْهَمُ', opts: ['Eu entendo', 'Eu quero'], ans: 0, hint: 'afhamu.', explain: 'أَفْهَمُ = eu entendo.' }
      ]},
      { id: 'u13-l9', emblem: 'أ', title: 'أُرِيدُ + substantivo', steps: [
        { type: 'mc', prompt: 'Traduza: أُرِيدُ كِتَابًا', ar: 'أُرِيدُ', opts: ['Quero um livro', 'Escrevo um livro'], ans: 0, hint: 'أُرِيدُ = quero.', explain: 'Quero um livro!' }
      ]},
      { id: 'u13-l10', emblem: 'ب', title: 'Ponte com a fala (+ بـ)', steps: [
        { type: 'teach', tag: 'MSA × Dialetos', title: 'O prefixo بـ na rua', ar: 'بَدْرُس', tr: 'badrus', pt: 'Eu estudo (fala)', mnemonic: 'No Levante e Egito: أَدْرُسُ → بَدْرُس.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Onde aparece o prefixo بـ antes do verbo?', ar: 'بـ', opts: ['Na fala cotidiana', 'Apenas no passado'], ans: 0, hint: 'Presente habitual na conversa.', explain: 'Muito comum em filmes e conversas.' }
      ]},
      { id: 'u13-l11', emblem: 'د', title: 'Montando rotina', steps: [
        { type: 'mc', prompt: 'Como dizer “Eu estudo árabe”?', ar: 'أَدْرُسُ', opts: ['أَدْرُسُ الْعَرَبِيَّةَ', 'أَشْرَبُ الْعَرَبِيَّةَ'], ans: 0, hint: 'دَرَسَ = estudar.', explain: 'أَدْرُسُ الْعَرَبِيَّةَ!' }
      ]},
      { id: 'u13-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 13', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'شَرَابٌ', opts: ['Bebida / xarope', 'Escrita'], ans: 0, hint: 'Origem de “xarope”.', explain: 'Unidade 13 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 14 (12 lições) ====================
  {
    id: 14, section: 3, cls: 'unit-2', tag: 'Unidade 14',
    title: 'Raízes de 3 Letras (O Mapa do Árabe)',
    ar: 'جُذُور',
    sub: 'Como 3 consoantes criam famílias inteiras de palavras (ك-ت-ب, د-ر-س, س-ل-م, ع-ل-م).',
    cultureNote: 'Dominar raízes triconsonantais multiplica seu vocabulário: uma família desbloqueia 5–10 palavras de uma só vez!',
    guideHtml: `<div class="concept-box"><b>Moldes:</b> <span class="ar ar-inline">مَـ...</span> = lugar · <span class="ar ar-inline">CāCiC</span> = agente.</div>`,
    lessons: [
      { id: 'u14-l1', emblemIcon: 'root', emblem: 'ك', title: 'ك-ت-ب: verbo e livro', steps: [
        { type: 'mc', prompt: 'O que têm em comum كَتَبَ e كِتَابٌ?', ar: 'كِتَابٌ', opts: ['A ideia de escrever', 'São nomes de lugares'], ans: 0, hint: 'As 3 consoantes ك ت ب.', explain: 'Ambas nascem da raiz ك-ت-ب (escrever).' }
      ]},
      { id: 'u14-l2', emblemIcon: 'root', emblem: 'ك', title: 'ك-ت-ب: كَاتِبٌ e مَكْتَبَةٌ', steps: [
        { type: 'teach', tag: 'Família completa', title: 'Biblioteca / livraria', ar: 'مَكْتَبَةٌ', tr: 'maktaba', pt: 'Biblioteca / livraria', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa كَاتِبٌ?', ar: 'كَاتِبٌ', opts: ['Escritor(a)', 'Escola'], ans: 0, hint: 'Molde CāCiC.', explain: 'كَاتِبٌ = escritor(a).' }
      ]},
      { id: 'u14-l3', emblemIcon: 'root', emblem: 'د', title: 'د-ر-س: lição e escola', steps: [
        { type: 'mc', prompt: 'Qual palavra vem da raiz د-ر-س?', ar: '؟', opts: ['مَدْرَسَةٌ', 'مَطْعَمٌ'], ans: 0, hint: 'Procure د ر س.', explain: 'مَدْرَسَةٌ = escola.' }
      ]},
      { id: 'u14-l4', emblemIcon: 'root', emblem: 'د', title: 'د-ر-س: مُدَرِّسٌ e دِرَاسَةٌ', steps: [
        { type: 'mc', prompt: 'O que é دِرَاسَةٌ?', ar: 'دِرَاسَةٌ', opts: ['Estudo', 'Restaurante'], ans: 0, hint: 'Mesma raiz de دَرْسٌ.', explain: 'دِرَاسَةٌ = estudo.' }
      ]},
      { id: 'u14-l5', emblemIcon: 'root', emblem: 'س', title: 'س-ل-م: paz e segurança', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'سَلِيمٌ', opts: ['São / seguro', 'Escritório'], ans: 0, hint: 'Raiz س-ل-م.', explain: 'سَلِيمٌ (Salīm).' }
      ]},
      { id: 'u14-l6', emblemIcon: 'root', emblem: 'ع', title: 'ع-ل-م: عِلْمٌ e عَالِمٌ', steps: [
        { type: 'mc', prompt: 'Quem é o عَالِمٌ?', ar: 'عَالِمٌ', opts: ['Cientista / sábio', 'Estudante'], ans: 0, hint: 'Molde CāCiC.', explain: 'عَالِمٌ = cientista.' }
      ]},
      { id: 'u14-l7', emblemIcon: 'root', emblem: 'ع', title: 'ع-ل-م: مُعَلِّمٌ e مَعْلُومَاتٌ', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'مَعْلُومَاتٌ', opts: ['Informações', 'Bebidas'], ans: 0, hint: 'Raiz ع-ل-م.', explain: 'مَعْلُومَاتٌ = informações.' }
      ]},
      { id: 'u14-l8', emblemIcon: 'root', emblem: 'ش', title: 'ش-ر-ب: bebida', steps: [
        { type: 'mc', prompt: 'Qual raiz gera شَرِبَ e شَرَابٌ?', ar: 'شَرَابٌ', opts: ['ش-ر-ب', 'س-ل-م'], ans: 0, hint: 'Olhe as 3 consoantes.', explain: 'ش-ر-ب = beber.' }
      ]},
      { id: 'u14-l9', emblemIcon: 'root', emblem: 'ع', title: 'ع-م-ل: trabalho e oficina', steps: [
        { type: 'mc', prompt: 'O que é مَعْمَلٌ?', ar: 'مَعْمَلٌ', opts: ['Laboratório / oficina', 'Biblioteca'], ans: 0, hint: 'مَـ (lugar) + ع-م-ل.', explain: 'Lugar onde se faz.' }
      ]},
      { id: 'u14-l10', emblem: 'م', title: 'Molde de lugar (مَـ)', steps: [
        { type: 'mc', prompt: 'Qual prefixo costuma indicar “lugar”?', ar: 'مَكْتَبٌ', opts: ['مَـ', 'أَـ'], ans: 0, hint: 'Veja مَكْتَب e مَدْرَسَة.', explain: 'مَـ (ma-) indica lugar.' }
      ]},
      { id: 'u14-l11', emblem: 'ك', title: 'Molde de agente (CāCiC)', steps: [
        { type: 'mc', prompt: 'Qual molde indica quem pratica a ação?', ar: 'كَاتِبٌ', opts: ['CāCiC', 'maCCaC'], ans: 0, hint: 'Alif após a 1ª letra (ex.: كَاتِبٌ).', explain: 'CāCiC (como كَاتِبٌ) = quem faz a ação.' }
      ]},
      { id: 'u14-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 14', steps: [
        { type: 'mc', prompt: 'Qual palavra NÃO é da raiz ك-ت-ب?', ar: '؟', opts: ['مَطْعَمٌ', 'مَكْتَبٌ', 'كَاتِبٌ'], ans: 0, hint: 'Procure ك ت ب.', explain: 'مَطْعَمٌ vem de ط-ع-م (comida).' }
      ]}
    ]
  },

  // ==================== UNIDADE 15 (12 lições) ====================
  {
    id: 15, section: 3, cls: 'unit-3', tag: 'Unidade 15',
    title: 'Dual, Plurais & Leitura sem Harakat',
    ar: 'قِرَاءَة',
    sub: 'Dual (ـَانِ), plurais quebrados (كُتُب / بُيُوت) e leitura real sem diacríticos.',
    cultureNote: 'Na vida real (placas, jornais, WhatsApp), as vogais curtas não aparecem — agora você já lê assim!',
    guideHtml: `<div class="concept-box"><b>Dual:</b> <span class="ar ar-inline">كِتَابَانِ</span> (2 livros). <b>Plural de coisas:</b> usa feminino singular (<span class="ar ar-inline">كُتُبٌ جَدِيدَةٌ</span>).</div>`,
    lessons: [
      { id: 'u15-l1', emblem: '٢', title: 'Dual ـَانِ (exatamente 2)', steps: [
        { type: 'mc', prompt: 'O que significa بَيْتَانِ?', ar: 'بَيْتَانِ', opts: ['Duas casas', 'Casas (3+)'], ans: 0, hint: 'Termina com ـَانِ.', explain: 'ـَانِ = exatamente dois.' }
      ]},
      { id: 'u15-l2', emblem: '٢', title: 'Dual na fala (ـَيْن)', steps: [
        { type: 'mc', prompt: 'Como dizer “dois amigos” no MSA?', ar: 'صَدِيقٌ', opts: ['صَدِيقَانِ', 'صَدِيقَةٌ'], ans: 0, hint: 'Adicione ـَانِ.', explain: 'Na fala: ṣadīqēn.' }
      ]},
      { id: 'u15-l3', emblem: 'ك', title: 'Plural quebrado: كُتُبٌ', steps: [
        { type: 'mc', prompt: 'Qual é o plural de كِتَابٌ (livro)?', ar: 'كِتَابٌ', opts: ['كُتُبٌ', 'مَكْتَبٌ'], ans: 0, hint: 'kutub.', explain: 'كُتُبٌ = livros.' }
      ]},
      { id: 'u15-l4', emblem: 'ب', title: 'Plural quebrado: بُيُوتٌ', steps: [
        { type: 'mc', prompt: 'Qual é o plural de بَيْتٌ (casa)?', ar: 'بَيْتٌ', opts: ['بُيُوتٌ', 'بَيْتَةٌ'], ans: 0, hint: 'buyūt.', explain: 'بُيُوتٌ = casas.' }
      ]},
      { id: 'u15-l5', emblem: 'ة', title: 'Plural de coisas = fem. sing.', steps: [
        { type: 'teach', tag: 'Regra de ouro', title: 'Casas grandes', ar: 'بُيُوتٌ كَبِيرَةٌ', tr: 'buyūt kabīra', pt: 'Casas grandes', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual significa “livros novos”?', ar: 'كُتُبٌ', opts: ['كُتُبٌ جَدِيدَةٌ', 'كُتُبٌ جَدِيدٌ'], ans: 0, hint: 'Objetos no plural usam ة.', explain: 'كُتُبٌ جَدِيدَةٌ!' }
      ]},
      { id: 'u15-l6', emblem: 'ة', title: 'Praticando concordância', steps: [
        { type: 'mc', prompt: 'Por que usamos كَبِيرَةٌ com بُيُوتٌ?', ar: 'بُيُوتٌ', opts: ['Plural de objetos usa fem. singular', 'بَيْت é feminino'], ans: 0, hint: 'Regra não humana.', explain: 'Concordância padrão do árabe.' }
      ]},
      { id: 'u15-l7', emblem: 'ق', title: 'Sem harakat I: كتاب / مدرسة', steps: [
        { type: 'mc', prompt: 'Sem harakat, qual é “escola”?', ar: '؟', opts: ['مدرسة', 'مطعم'], ans: 0, hint: 'م-د-ر-س-ة.', explain: 'مدرسة = madrasa.' }
      ]},
      { id: 'u15-l8', emblem: 'م', title: 'Sem harakat II: مدينة', steps: [
        { type: 'mc', prompt: 'O que significa مدينة?', ar: 'مدينة', opts: ['Cidade', 'Escritório'], ans: 0, hint: 'م-د-ي-ن-ة.', explain: 'مدينة = madīna.' }
      ]},
      { id: 'u15-l9', emblem: 'م', title: 'Sem harakat III: مطعم', steps: [
        { type: 'audio_mc', prompt: 'Ouça e aponte a escrita real:', ar: 'مَطْعَمٌ', opts: ['مطعم', 'مطار', 'مكتب'], ans: 0, hint: 'Procure ع no meio.', explain: 'مطعم = restaurante.' }
      ]},
      { id: 'u15-l10', emblem: 'س', title: 'Sem harakat IV: سوق', steps: [
        { type: 'audio_mc', prompt: 'Ouça e aponte a escrita real:', ar: 'سُوقٌ', opts: ['سوق', 'بيت'], ans: 0, hint: 'Termina com ق.', explain: 'سوق = mercado.' }
      ]},
      { id: 'u15-l11', emblem: 'ب', title: 'Frases sem harakat', steps: [
        { type: 'mc', prompt: 'Traduza: البيت كبير', ar: 'البيت', opts: ['A casa é grande', 'As casas são grandes'], ans: 0, hint: 'Singular.', explain: 'Leitura real desbloqueada!' }
      ]},
      { id: 'u15-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 15', steps: [
        { type: 'mc', prompt: 'Qual significa “escritório” sem harakat?', ar: '؟', opts: ['مكتب', 'مدرسة'], ans: 0, hint: 'Raiz ك-ت-ب.', explain: 'Unidade 15 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 16 (12 lições) ====================
  {
    id: 16, section: 3, cls: 'unit-4', tag: 'Unidade 16',
    title: 'Passado Simples & História do Dia',
    ar: 'مَاضِي',
    sub: 'Contar o que você fez ontem/hoje: كَتَبَ, دَرَسَ, شَرِبَ, ذَهَبَ e sufixo ـتُ (eu).',
    cultureNote: 'No passado, basta adicionar ـتُ no fim para dizer “eu fiz”: دَرَسَ (estudou) → دَرَسْتُ (estudei)!',
    guideHtml: `<div class="concept-box"><b>Passado 1ª pessoa:</b> <span class="ar ar-inline">كَتَبْتُ</span> · <span class="ar ar-inline">دَرَسْتُ</span> · <span class="ar ar-inline">شَرِبْتُ</span> · <span class="ar ar-inline">ذَهَبْتُ</span>.</div>`,
    lessons: [
      { id: 'u16-l1', emblem: 'ك', title: 'كَتَبَ × كَتَبْتُ', steps: [
        { type: 'mc', prompt: 'O que significa كَتَبْتُ?', ar: 'كَتَبْتُ', opts: ['Eu escrevi', 'Eu escrevo'], ans: 0, hint: 'Sufixo ـتُ = passado (eu).', explain: 'كَتَبْتُ = eu escrevi.' }
      ]},
      { id: 'u16-l2', emblem: 'د', title: 'دَرَسَ × دَرَسْتُ', steps: [
        { type: 'mc', prompt: 'Qual significa “ele estudou”?', ar: '؟', opts: ['دَرَسَ', 'دَرَسْتُ'], ans: 0, hint: 'Sem ـتُ.', explain: 'دَرَسَ = ele estudou.' }
      ]},
      { id: 'u16-l3', emblem: 'ش', title: 'شَرِبَ × شَرِبْتُ', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'شَرِبَ', opts: ['Ele bebeu', 'Ele escreveu'], ans: 0, hint: 'Raiz ش-ر-ب.', explain: 'شَرِبَ = ele bebeu.' }
      ]},
      { id: 'u16-l4', emblem: 'ذ', title: 'ذَهَبَ × ذَهَبْتُ', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'ذَهَبَ', opts: ['Ele foi', 'Ele estudou'], ans: 0, hint: 'dhahaba.', explain: 'ذَهَبَ = ele foi.' }
      ]},
      { id: 'u16-l5', emblem: 'ر', title: 'Na fala: رَاح (foi)', steps: [
        { type: 'mc', prompt: 'Qual verbo significa “ir” na conversa cotidiana?', ar: '؟', opts: ['رَاح', 'كَتَب'], ans: 0, hint: 'Egito e Levante.', explain: 'رَاح (rāḥ) = ir · كَتَب (katab) = escrever.' }
      ]},
      { id: 'u16-l6', emblemIcon: 'clock', emblem: 'أ', title: 'Ontem + passado', steps: [
        { type: 'tile', prompt: 'Monte “Ontem eu estudei”:', ar: 'أَمْسِ', tiles: ['أَمْسِ', 'دَرَسْتُ', 'غَدًا'], answer: ['أَمْسِ', 'دَرَسْتُ'], hint: 'Comece com أَمْسِ.', explain: 'أَمْسِ دَرَسْتُ!' }
      ]},
      { id: 'u16-l7', emblem: '؟', title: 'Pergunta com هَلْ', steps: [
        { type: 'mc', prompt: 'O que هَلْ faz no início da frase?', ar: 'هَلْ', opts: ['Cria pergunta de sim/não', 'Nega a frase'], ans: 0, hint: 'Como em هَلْ دَرَسْتَ؟', explain: 'هَلْ = pergunta sim/não.' }
      ]},
      { id: 'u16-l8', emblem: 'ت', title: 'Sufixo ـتَ (você, m.)', steps: [
        { type: 'mc', prompt: 'O que significa هَلْ دَرَسْتَ؟', ar: 'هَلْ دَرَسْتَ؟', opts: ['Você estudou? (m.)', 'Eu estudei'], ans: 0, hint: 'Fatḥa em ـتَ.', explain: 'ـتَ = você (m.).' }
      ]},
      { id: 'u16-l9', emblem: 'ت', title: 'Sufixo ـتِ (você, f.)', steps: [
        { type: 'mc', prompt: 'Perguntar “Você bebeu café?” (mulher):', ar: '؟', opts: ['هَلْ شَرِبْتِ قَهْوَةً؟', 'هَلْ شَرِبْتُ قَهْوَةً؟'], ans: 0, hint: 'Kasra em ـتِ.', explain: 'هَلْ شَرِبْتِ قَهْوَةً؟' }
      ]},
      { id: 'u16-l10', emblem: 'أ', title: 'Presente × Passado', steps: [
        { type: 'mc', prompt: 'Qual marca “eu” no passado?', ar: '؟', opts: ['Sufixo ـتُ no fim', 'Prefixo أَـ no início'], ans: 0, hint: 'Passado vai no final da palavra.', explain: 'أَـ (início) = presente · ـتُ (fim) = passado.' }
      ]},
      { id: 'u16-l11', emblem: 'س', title: 'Narrando seu dia', steps: [
        { type: 'mc', prompt: 'Traduza: ذَهَبْتُ إِلَى السُّوقِ', ar: 'السُّوقِ', opts: ['Fui ao mercado', 'Estou no café'], ans: 0, hint: 'ذَهَبْتُ = fui.', explain: 'Fui ao mercado!' }
      ]},
      { id: 'u16-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 16', steps: [
        { type: 'mc', prompt: 'Traduza: شَرِبْتُ شَايًا أَمْسِ', ar: 'أَمْسِ', opts: ['Bebi chá ontem', 'Bebo chá amanhã'], ans: 0, hint: 'أَمْسِ = ontem.', explain: 'Unidade 16 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 17 (12 lições) ====================
  {
    id: 17, section: 3, cls: 'unit-1', tag: 'Unidade 17',
    title: 'Viagem, Hotel & Compras no Souq',
    ar: 'السُّوق',
    sub: 'Check-in no hotel (فُنْدُقٌ), caro × barato (غَالِي × رَخِيص), preços e negociação.',
    cultureNote: 'Negociar com sorriso e leveza faz parte da experiência no souq — nunca é confronto, é conversa!',
    guideHtml: `<div class="concept-box"><b>Viagem &amp; compras:</b> <span class="ar ar-inline">فُنْدُقٌ</span> · <span class="ar ar-inline">غَالِي</span> · <span class="ar ar-inline">رَخِيصٌ</span> · <span class="ar ar-inline">بِكَمْ هٰذَا؟</span>.</div>`,
    lessons: [
      { id: 'u17-l1', emblemIcon: 'arch', emblem: 'ف', title: 'Hotel (فُنْدُقٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'فُنْدُقٌ', opts: ['Hotel', 'Aeroporto'], ans: 0, hint: 'funduq.', explain: 'فُنْدُقٌ = hotel.' }
      ]},
      { id: 'u17-l2', emblem: 'غ', title: 'Pedindo um quarto', steps: [
        { type: 'mc', prompt: 'Traduza: أُرِيدُ غُرْفَةً فِي الْفُنْدُقِ', ar: 'غُرْفَةٌ', opts: ['Quero um quarto no hotel', 'Quero água no café'], ans: 0, hint: 'غُرْفَة = quarto.', explain: 'Check-in pronto!' }
      ]},
      { id: 'u17-l3', emblem: '؟', title: 'Onde fica o hotel?', steps: [
        { type: 'tile', prompt: 'Monte “Onde fica o hotel?”:', ar: 'فُنْدُقٌ', tiles: ['أَيْنَ', 'الْفُنْدُقُ؟', 'بِكَمْ'], answer: ['أَيْنَ', 'الْفُنْدُقُ؟'], hint: 'Comece com أَيْنَ.', explain: 'أَيْنَ الْفُنْدُقُ؟' }
      ]},
      { id: 'u17-l4', emblem: 'غ', title: 'Caro (غَالِي)', steps: [
        { type: 'mc', prompt: 'O que significa هٰذَا غَالِي؟', ar: 'غَالِي', opts: ['Isto está caro', 'Isto está barato'], ans: 0, hint: 'ghālī.', explain: 'غَالِي = caro.' }
      ]},
      { id: 'u17-l5', emblem: 'ر', title: 'Barato (رَخِيصٌ)', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'رَخِيصٌ', opts: ['Barato', 'Caro'], ans: 0, hint: 'rakhīṣ.', explain: 'رَخِيصٌ = barato.' }
      ]},
      { id: 'u17-l6', emblem: 'ك', title: 'بِكَمْ هٰذَا؟', steps: [
        { type: 'mc', prompt: 'Qual significa “quanto custa isto?”', ar: '؟', opts: ['بِكَمْ هٰذَا؟', 'كَيْفَ حَالُكَ؟'], ans: 0, hint: 'Usa كَمْ.', explain: 'Egito: bi-kām da?' }
      ]},
      { id: 'u17-l7', emblem: '٪', title: 'Entendendo preços', steps: [
        { type: 'audio_mc', prompt: 'Se o vendedor disser مِائَةٌ, quanto custa?', ar: 'مِائَةٌ', opts: ['100', '50'], ans: 0, hint: 'miʾa.', explain: '100!' }
      ]},
      { id: 'u17-l8', emblem: 'غ', title: 'Negociando com humor', steps: [
        { type: 'mc', prompt: 'O que significa غَالِي شُوَيَّة?', ar: 'غَالِي', opts: ['Um pouco caro!', 'Muito barato!'], ans: 0, hint: 'شُوَيَّة = um pouco.', explain: 'Frase clássica do souq.' }
      ]},
      { id: 'u17-l9', emblem: 'ط', title: 'Acordo: طَيِّبْ', steps: [
        { type: 'mc', prompt: 'Quando alguém diz طَيِّبْ no souq:', ar: 'طَيِّبْ', opts: ['Tudo bem / combinado', 'Não quero'], ans: 0, hint: 'Vem de “bom”.', explain: 'طَيِّبْ = ótimo!' }
      ]},
      { id: 'u17-l10', emblem: 'م', title: 'Ida ao aeroporto', steps: [
        { type: 'mc', prompt: 'Traduza: أَنَا ذَهَبْتُ إِلَى الْمَطَارِ', ar: 'مَطَارٌ', opts: ['Fui ao aeroporto', 'Estou no mercado'], ans: 0, hint: 'مَطَار = aeroporto.', explain: 'Fui ao aeroporto!' }
      ]},
      { id: 'u17-l11', emblem: 'س', title: 'Frase completa no souq', steps: [
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'بِكَمْ هٰذَا؟', opts: ['Quanto custa isto?', 'Onde fica?'], ans: 0, hint: 'bi-kam.', explain: 'Pronto para negociar!' }
      ]},
      { id: 'u17-l12', emblemIcon: 'star', emblem: '★', title: 'Revisão da Unidade 17', steps: [
        { type: 'mc', prompt: 'Qual é o oposto de غَالِي?', ar: 'غَالِي', opts: ['رَخِيصٌ', 'جَمِيلٌ'], ans: 0, hint: 'rakhīṣ.', explain: 'Unidade 17 concluída!' }
      ]}
    ]
  },

  // ==================== UNIDADE 18 (12 lições) ====================
  {
    id: 18, section: 3, cls: 'unit-2', tag: 'Unidade 18',
    title: 'Negação & Conversas Reais',
    ar: 'مُحَادَثَة',
    sub: 'Negação no MSA e na fala (لَا, مَا, مِش) e diálogos completos integrando tudo.',
    cultureNote: 'Depois de 216 lições construídas passo a passo, você chegou aos diálogos reais com base sólida!',
    guideHtml: `<div class="concept-box"><b>Negação:</b> <span class="ar ar-inline">لَا أَفْهَمُ</span> (presente) · <span class="ar ar-inline">مَا فَهِمْتُ</span> (passado) · <span class="ar ar-inline">مِش</span> (fala).</div>`,
    lessons: [
      { id: 'u18-l1', emblem: 'لا', title: 'لَا أَفْهَمُ (não entendo)', steps: [
        { type: 'mc', prompt: 'Qual palavra nega o verbo no presente?', ar: 'لَا أَفْهَمُ', opts: ['لَا', 'غَدًا'], ans: 0, hint: 'Ligadura Lām + Alif.', explain: 'لَا + presente.' }
      ]},
      { id: 'u18-l2', emblem: 'لا', title: 'لَا أُرِيدُ (não quero)', steps: [
        { type: 'mc', prompt: 'O que significa لَا أُرِيدُ؟', ar: 'لَا أُرِيدُ', opts: ['Não quero', 'Não fui'], ans: 0, hint: 'أُرِيدُ = quero.', explain: 'Eu não quero.' }
      ]},
      { id: 'u18-l3', emblem: 'م', title: 'مَا فَهِمْتُ (não entendi)', steps: [
        { type: 'mc', prompt: 'No passado, qual palavra nega?', ar: 'مَا', opts: ['مَا', 'لَا'], ans: 0, hint: 'Como em مَا فَهِمْتُ.', explain: 'مَا + passado.' }
      ]},
      { id: 'u18-l4', emblem: 'م', title: 'مَا ذَهَبْتُ (não fui)', steps: [
        { type: 'mc', prompt: 'Como dizer “eu não fui”?', ar: 'ذَهَبْتُ', opts: ['مَا ذَهَبْتُ', 'لَا ذَهَبْتُ'], ans: 0, hint: 'Passado usa مَا.', explain: 'مَا ذَهَبْتُ.' }
      ]},
      { id: 'u18-l5', emblem: 'ش', title: 'مِش na fala (mish)', steps: [
        { type: 'mc', prompt: 'O que significa مِش غَالِي?', ar: 'غَالِي', opts: ['Não é caro', 'É muito caro'], ans: 0, hint: 'مِش = não.', explain: 'مِش غَالِي!' }
      ]},
      { id: 'u18-l6', emblem: 'لا', title: 'Contraste: لَا / مَا / مِش', steps: [
        { type: 'mc', prompt: 'Para negar “entendi” (passado):', ar: '؟', opts: ['مَا فَهِمْتُ', 'لَا أَفْهَمُ'], ans: 0, hint: 'Verbo terminado em ـتُ.', explain: 'مَا فَهِمْتُ = não entendi.' }
      ]},
      { id: 'u18-l7', emblemIcon: 'cup', emblem: 'ق', title: 'Diálogo Café I (chegada)', steps: [
        { type: 'audio_mc', prompt: 'Ouça o cumprimento do garçom:', ar: 'صَبَاحُ الْخَيْرِ! مَرْحَبًا بِكَ.', opts: ['Bom dia! Bem-vindo.', 'A conta, por favor.'], ans: 0, hint: 'ṣabāḥ al-khayr.', explain: 'Responda com صَبَاحُ النُّورِ!' }
      ]},
      { id: 'u18-l8', emblemIcon: 'cup', emblem: 'ق', title: 'Diálogo Café II (pedido)', steps: [
        { type: 'audio_mc', prompt: 'Ouça o pedido completo:', ar: 'أُرِيدُ قَهْوَةً بِدُونِ سُكَّرٍ، مِنْ فَضْلِكَ.', opts: ['Café sem açúcar, por favor', 'Quero chá'], ans: 0, hint: 'Ouça “sukkar”.', explain: 'Frase real de restaurante!' }
      ]},
      { id: 'u18-l9', emblem: 'س', title: 'Diálogo Souq (desconto)', steps: [
        { type: 'audio_mc', prompt: 'Ouça a resposta do vendedor:', ar: 'طَيِّبْ! بِمِائَةٍ لَكَ.', opts: ['Tudo bem! Por 100 para você.', 'Não tenho café.'], ans: 0, hint: 'طَيِّبْ + مِائَة.', explain: 'Negociação concluída!' }
      ]},
      { id: 'u18-l10', emblemIcon: 'chat', emblem: 'أ', title: 'Diálogo Amigo (estudo)', steps: [
        { type: 'audio_mc', prompt: 'O que Karim perguntou?', ar: 'هَلْ تَدْرُسُ الْعَرَبِيَّةَ؟', opts: ['Você estuda árabe?', 'Onde fica o hotel?'], ans: 0, hint: 'تَدْرُسُ = estuda.', explain: 'Responda: نَعَمْ! أَنَا أَدْرُسُ.' }
      ]},
      { id: 'u18-l11', emblemIcon: 'chat', emblem: 'ص', title: 'Combinando planos', steps: [
        { type: 'audio_mc', prompt: 'Quando eles vão beber chá?', ar: 'مُمْتَازٌ! إِنْ شَاءَ اللهُ غَدًا نَشْرَبُ شَايًا.', opts: ['Amanhã', 'Ontem'], ans: 0, hint: 'Ouça “ghadan”.', explain: 'غَدًا = amanhã!' }
      ]},
      { id: 'u18-l12', emblemIcon: 'star', emblem: '★', title: 'Conclusão A1 (216 Lições!)', steps: [
        { type: 'teach', tag: 'Parabéns!', title: 'أَحْسَنْتَ! Jornada concluída!', ar: 'مَنْ جَدَّ وَجَدَ', tr: 'man jadda wajada', pt: 'Quem se esforçou, encontrou.', mnemonic: 'Em 3 seções, 18 unidades e 216 lições você foi do zero absoluto até diálogos reais em árabe!', cta: 'Último passo' },
        { type: 'audio_mc', prompt: 'Ouça o provérbio final:', ar: 'مَنْ جَدَّ وَجَدَ', opts: ['Quem se esforçou, encontrou', 'O vizinho antes da casa'], ans: 0, hint: 'Lema da jornada.', explain: 'Parabéns! Continue praticando nas Mini-Histórias e Central de Prática.' }
      ]}
    ]
  }
);
