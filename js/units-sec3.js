// Seção 3 — Construindo Conversa Real A1 (Unidades 13–18 · 36 lições)
window.UNITS.push(
  // ==================== UNIDADE 13 ====================
  {
    id: 13, section: 3, cls: 'unit-1', tag: 'Unidade 13',
    title: 'Verbos no Presente (Sua Rotina)',
    ar: 'أَفْعَال',
    sub: 'Ações do dia a dia na 1ª pessoa (أَدْرُسُ, أَكْتُبُ, أَشْرَبُ, أَفْهَمُ) + prefixo بـ na fala.',
    cultureNote: 'No presente do árabe, a letra inicial indica quem age: أَ (eu), تَـ (você/ela), يَـ (ele), نَـ (nós).',
    guideHtml: `<div class="concept-box"><b>Prefixos do presente:</b> <span class="ar ar-inline">أَدْرُسُ</span> (eu estudo) · <span class="ar ar-inline">تَدْرُسُ</span> (você estuda) · <span class="ar ar-inline">يَدْرُسُ</span> (ele estuda) · <span class="ar ar-inline">نَدْرُسُ</span> (nós estudamos).</div>`,
    lessons: [
      { id: 'u13-l1', emblem: 'أ', title: 'Eu estudo (أَدْرُسُ)', steps: [
        { type: 'teach', tag: 'Verbo no presente', title: 'Prefixo أَ = “eu”', ar: 'أَدْرُسُ', tr: 'adrusu', pt: 'Eu estudo', mnemonic: 'Lembra de دَرْسٌ (lição)? Com أَ na frente vira أَدْرُسُ = eu estudo!', spoken: 'Na fala urbana, muitos acrescentam بـ: بَدْرُس (badrus).', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'أَدْرُسُ', opts: ['Eu estudo', 'Eu escrevo'], ans: 0, hint: 'Raiz د-ر-س.', explain: 'أَدْرُسُ = eu estudo.' },
        { type: 'mc', prompt: 'Qual prefixo indica “eu” no presente?', ar: 'أَدْرُسُ', opts: ['أَـ', 'يَـ'], ans: 0, hint: 'Olhe a primeira letra à direita.', explain: 'أَـ = eu · يَـ = ele · نَـ = nós.' }
      ]},
      { id: 'u13-l2', emblem: 'ك', title: 'Eu escrevo (أَكْتُبُ)', steps: [
        { type: 'teach', tag: 'Raiz ك-ت-ب', title: 'Escrever', ar: 'أَكْتُبُ', tr: 'aktubu', pt: 'Eu escrevo', mnemonic: 'Mesma raiz de كِتَاب (livro) e مَكْتَب (escritório)!', cta: 'Ouvir' },
        { type: 'mc', prompt: 'Se أَكْتُبُ é “eu escrevo”, o que é نَكْتُبُ?', ar: 'نَكْتُبُ', opts: ['Nós escrevemos', 'Ele escreve'], ans: 0, hint: 'نَـ = nós (como em نَحْنُ).', explain: 'نَكْتُبُ = nós escrevemos.' },
        { type: 'mc', prompt: 'E يَكْتُبُ?', ar: 'يَكْتُبُ', opts: ['Ele escreve', 'Eu escrevo'], ans: 0, hint: 'يَـ = ele.', explain: 'يَكْتُبُ = ele escreve.' }
      ]},
      { id: 'u13-l3', emblemIcon: 'cup', emblem: 'ش', title: 'Eu bebo (أَشْرَبُ)', steps: [
        { type: 'teach', tag: 'Raiz ش-ر-ب', title: 'Beber', ar: 'أَشْرَبُ', tr: 'ashrabu', pt: 'Eu bebo', mnemonic: 'Ex.: أَشْرَبُ قَهْوَةً = eu bebo café · أَشْرَبُ مَاءً = eu bebo água.', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'شَرَابٌ', opts: ['Bebida / xarope', 'Escrita'], ans: 0, hint: 'Origem da palavra “xarope”!', explain: 'شَرَابٌ = bebida.' },
        { type: 'mc', prompt: 'Traduza: أَشْرَبُ شَايًا', ar: 'شَايٌ', opts: ['Eu bebo chá', 'Eu estudo árabe'], ans: 0, hint: 'شَاي = chá.', explain: 'Eu bebo chá!' }
      ]},
      { id: 'u13-l4', emblem: 'ف', title: 'Eu entendo (أَفْهَمُ)', steps: [
        { type: 'teach', tag: 'Frase salvadora', title: 'Entender', ar: 'أَفْهَمُ', tr: 'afhamu', pt: 'Eu entendo', spoken: 'Não entendo: لَا أَفْهَمُ (MSA) · مِش فَاهِم (fala).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'أَفْهَمُ', opts: ['Eu entendo', 'Eu quero'], ans: 0, hint: 'afhamu.', explain: 'أَفْهَمُ = eu entendo.' },
        { type: 'mc', prompt: 'Como dizer “Eu estudo árabe”?', ar: 'أَدْرُسُ', opts: ['أَدْرُسُ الْعَرَبِيَّةَ', 'أَشْرَبُ الْعَرَبِيَّةَ'], ans: 0, hint: 'دَرَسَ = estudar.', explain: 'أَدْرُسُ الْعَرَبِيَّةَ!' }
      ]},
      { id: 'u13-l5', emblem: 'ب', title: 'Ponte com a fala (+ بـ)', steps: [
        { type: 'teach', tag: 'MSA × Dialetos', title: 'O prefixo بـ na rua', ar: 'بَدْرُس', tr: 'badrus', pt: 'Eu estudo (fala cotidiana)', mnemonic: 'No Levante e Egito, basta colar بـ antes do presente para falar como nativo: أَدْرُسُ → بَدْرُس · أَشْرَبُ → بَاشْرَب.', cta: 'Praticar' },
        { type: 'mc', prompt: 'Em qual situação o prefixo بـ aparece antes do verbo?', ar: 'بـ', opts: ['Na fala cotidiana (Levante/Egito)', 'Apenas no passado'], ans: 0, hint: 'Marca presente contínuo/habitual na conversa.', explain: 'Super útil para entender filmes e conversas reais!' },
        { type: 'mc', prompt: 'Qual forma indica “nós estudamos” no MSA?', ar: '؟', opts: ['نَدْرُسُ', 'أَدْرُسُ'], ans: 0, hint: 'نَـ = nós.', explain: 'نَدْرُسُ = nós estudamos.' }
      ]},
      { id: 'u13-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Presente Vivo', steps: [
        { type: 'mc', prompt: 'Traduza: نَشْرَبُ قَهْوَةً الْيَوْمَ', ar: 'قَهْوَةٌ', opts: ['Bebemos café hoje', 'Estudamos hoje'], ans: 0, hint: 'نَشْرَبُ = bebemos.', explain: 'Bebemos café hoje!' },
        { type: 'mc', prompt: 'Qual significa “eu entendo”?', ar: '؟', opts: ['أَفْهَمُ', 'أَكْتُبُ'], ans: 0, hint: 'afhamu.', explain: 'أَفْهَمُ = eu entendo.' }
      ]}
    ]
  },

  // ==================== UNIDADE 14 ====================
  {
    id: 14, section: 3, cls: 'unit-2', tag: 'Unidade 14',
    title: 'Raízes de 3 Letras (O Mapa do Árabe)',
    ar: 'جُذُور',
    sub: 'Como 3 consoantes criam famílias inteiras de palavras (ك-ت-ب, د-ر-س, س-ل-م, ع-ل-م).',
    cultureNote: 'Dominar raízes triconsonantais multiplica seu vocabulário: uma família desbloqueia 5–10 palavras de uma só vez!',
    guideHtml: `<div class="concept-box"><b>Moldes:</b> <span class="ar ar-inline">مَـ...</span> = lugar (<span class="ar ar-inline">مَكْتَب</span>, <span class="ar ar-inline">مَدْرَسَة</span>) · <span class="ar ar-inline">مُـ...</span> = quem faz (<span class="ar ar-inline">مُعَلِّم</span>, <span class="ar ar-inline">مُدَرِّس</span>).</div>`,
    lessons: [
      { id: 'u14-l1', emblemIcon: 'root', emblem: 'ك', title: 'Família ك-ت-ب (escrever)', steps: [
        { type: 'teach', tag: '3 consoantes mágicas', title: 'Raiz ك-ت-ب', ar: 'مَكْتَبَةٌ', tr: 'maktaba', pt: 'Biblioteca / livraria', mnemonic: 'كَتَبَ (escreveu) · كِتَابٌ (livro) · كَاتِبٌ (escritor) · مَكْتَبٌ (escritório) · مَكْتَبَةٌ (biblioteca)!', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa كَاتِبٌ?', ar: 'كَاتِبٌ', opts: ['Escritor(a)', 'Escola'], ans: 0, hint: 'Molde CāCiC = quem faz a ação.', explain: 'كَاتِبٌ = escritor(a).' },
        { type: 'mc', prompt: 'Qual prefixo costuma indicar “lugar”?', ar: 'مَكْتَبٌ', opts: ['مَـ (ma-)', 'أَـ (a-)'], ans: 0, hint: 'Veja مَكْتَب e مَدْرَسَة.', explain: 'مَـ indica lugar.' }
      ]},
      { id: 'u14-l2', emblemIcon: 'root', emblem: 'د', title: 'Família د-ر-س (estudar)', steps: [
        { type: 'teach', tag: 'Reconhecendo padrões', title: 'Raiz د-ر-س', ar: 'مُدَرِّسٌ', tr: 'mudarris', pt: 'Professor', mnemonic: 'دَرْسٌ (lição) · مَدْرَسَةٌ (escola) · مُدَرِّسٌ (professor) · دِرَاسَةٌ (estudo).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual palavra vem da raiz د-ر-س?', ar: '؟', opts: ['مَدْرَسَةٌ', 'مَطْعَمٌ'], ans: 0, hint: 'Procure as letras د, ر e س em ordem.', explain: 'مَدْرَسَةٌ = escola.' },
        { type: 'mc', prompt: 'O que é دِرَاسَةٌ?', ar: 'دِرَاسَةٌ', opts: ['Estudo', 'Restaurante'], ans: 0, hint: 'Mesma raiz de دَرْسٌ.', explain: 'دِرَاسَةٌ = estudo.' }
      ]},
      { id: 'u14-l3', emblemIcon: 'root', emblem: 'س', title: 'Família س-ل-م (paz)', steps: [
        { type: 'teach', tag: 'Família da paz', title: 'Raiz س-ل-م', ar: 'سَلَامَةٌ', tr: 'salāma', pt: 'Segurança / saúde', mnemonic: 'سَلَامٌ (paz) · سَلَامَةٌ (segurança) · سَلِيمٌ (são/seguro).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual é a raiz de مَعَ السَّلَامَةِ?', ar: 'السَّلَامَة', opts: ['س-ل-م', 'ش-ر-ب'], ans: 0, hint: 'Ignore prefixos e ة final.', explain: 'س-ل-م = paz / integridade.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'سَلِيمٌ', opts: ['São / seguro', 'Escritório'], ans: 0, hint: 'Raiz س-ل-م.', explain: 'سَلِيمٌ (Salīm) também é um nome próprio.' }
      ]},
      { id: 'u14-l4', emblemIcon: 'root', emblem: 'ع', title: 'Família ع-ل-م (saber)', steps: [
        { type: 'teach', tag: 'Conhecimento', title: 'Raiz ع-ل-م', ar: 'عِلْمٌ', tr: 'ʿilm', pt: 'Ciência / conhecimento', mnemonic: 'عِلْمٌ (ciência) · عَالِمٌ (cientista) · مُعَلِّمٌ (professor) · مَعْلُومَاتٌ (informações).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'مَعْلُومَاتٌ', opts: ['Informações', 'Bebidas'], ans: 0, hint: 'Raiz ع-ل-م.', explain: 'مَعْلُومَاتٌ = informações.' },
        { type: 'mc', prompt: 'Quem é o عَالِمٌ?', ar: 'عَالِمٌ', opts: ['Cientista / sábio', 'Estudante'], ans: 0, hint: 'Molde CāCiC = quem sabe.', explain: 'عَالِمٌ = cientista.' }
      ]},
      { id: 'u14-l5', emblemIcon: 'root', emblem: 'ع', title: 'Família ع-م-ل (fazer)', steps: [
        { type: 'teach', tag: 'Ação e trabalho', title: 'Raiz ع-م-ل', ar: 'عَمَلٌ', tr: 'ʿamal', pt: 'Trabalho / ação', mnemonic: 'عَمَلٌ (trabalho) · عَامِلٌ (trabalhador) · مَعْمَلٌ (laboratório/oficina).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que é مَعْمَلٌ?', ar: 'مَعْمَلٌ', opts: ['Laboratório / oficina', 'Biblioteca'], ans: 0, hint: 'مَـ (lugar) + ع-م-ل (fazer).', explain: 'Literalmente: lugar onde se faz.' },
        { type: 'mc', prompt: 'Quem é o عَامِلٌ?', ar: 'عَامِلٌ', opts: ['Trabalhador', 'Escritor'], ans: 0, hint: 'Molde CāCiC.', explain: 'عَامِلٌ = trabalhador.' }
      ]},
      { id: 'u14-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Explorando Raízes', steps: [
        { type: 'mc', prompt: 'Qual palavra NÃO pertence à raiz ك-ت-ب?', ar: '؟', opts: ['مَطْعَمٌ', 'مَكْتَبٌ', 'كَاتِبٌ'], ans: 0, hint: 'Procure ك, ت e ب.', explain: 'مَطْعَمٌ vem de ط-ع-م (comida).' },
        { type: 'mc', prompt: 'Qual molde indica o agente (quem pratica a ação)?', ar: 'كَاتِبٌ', opts: ['CāCiC (ex. كَاتِبٌ)', 'maCCaC (ex. مَكْتَبٌ)'], ans: 0, hint: 'O Alif longo entra após a 1ª letra.', explain: 'Você agora decodifica palavras inéditas!' }
      ]}
    ]
  },

  // ==================== UNIDADE 15 ====================
  {
    id: 15, section: 3, cls: 'unit-3', tag: 'Unidade 15',
    title: 'Dual, Plurais & Leitura sem Harakat',
    ar: 'قِرَاءَة',
    sub: 'Dual (ـَانِ), plurais quebrados (كُتُب / بُيُوت) e leitura real sem diacríticos.',
    cultureNote: 'Na vida real (placas, jornais, WhatsApp), as vogais curtas não aparecem — agora você já está pronto para ler assim!',
    guideHtml: `<div class="concept-box"><b>Dual:</b> <span class="ar ar-inline">كِتَابَانِ</span> (2 livros).<br><b>Regra mágica:</b> plural de <b>coisas/objetos</b> concorda no <b>feminino singular</b>: <span class="ar ar-inline">كُتُبٌ جَدِيدَةٌ</span>!</div>`,
    lessons: [
      { id: 'u15-l1', emblem: '٢', title: 'O Dual (exatamente 2)', steps: [
        { type: 'teach', tag: 'Exclusivo do árabe', title: 'Sufixo ـَانِ / ـَيْنِ', ar: 'كِتَابَانِ', tr: 'kitābān', pt: 'Dois livros', mnemonic: 'Para dizer “dois”, não precisa escrever o número: basta colar ـَانِ no fim!', spoken: 'Na fala quase sempre se usa ـَيْن (-ēn): kitābēn.', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa بَيْتَانِ?', ar: 'بَيْتَانِ', opts: ['Duas casas', 'Casas (3 ou mais)'], ans: 0, hint: 'Termina com ـَانِ.', explain: 'ـَانِ sempre indica exatamente dois.' },
        { type: 'mc', prompt: 'Como dizer “dois amigos”?', ar: 'صَدِيقٌ', opts: ['صَدِيقَانِ', 'صَدِيقَةٌ'], ans: 0, hint: 'Adicione ـَانِ.', explain: 'صَدِيقَانِ = dois amigos.' }
      ]},
      { id: 'u15-l2', emblem: 'ك', title: 'Plurais quebrados', steps: [
        { type: 'teach', tag: 'Muda por dentro', title: 'Como mouse → mice', ar: 'كُتُبٌ', tr: 'kutub', pt: 'Livros (plural de كِتَاب)', mnemonic: 'Em vez de colar sufixo, o árabe muda as vogais internas: كِتَاب → كُتُب (livros) · بَيْت → بُيُوت (casas).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual é o plural de بَيْتٌ (casa)?', ar: 'بَيْتٌ', opts: ['بُيُوتٌ', 'بَيْتَةٌ'], ans: 0, hint: 'Plural quebrado com و.', explain: 'بُيُوتٌ (buyūt) = casas.' },
        { type: 'mc', prompt: 'E o plural de كِتَابٌ?', ar: 'كِتَابٌ', opts: ['كُتُبٌ', 'مَكْتَبٌ'], ans: 0, hint: 'kutub.', explain: 'كُتُبٌ = livros.' }
      ]},
      { id: 'u15-l3', emblem: 'ة', title: 'Regra de ouro: plural de coisas', steps: [
        { type: 'teach', tag: 'Feminino singular!', title: 'Concordância não humana', ar: 'بُيُوتٌ كَبِيرَةٌ', tr: 'buyūt kabīra', pt: 'Casas grandes', mnemonic: 'Todo plural de coisas ou lugares (que não sejam pessoas) recebe adjetivo no feminino singular (ة)!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual frase significa “livros novos”?', ar: 'كُتُبٌ', opts: ['كُتُبٌ جَدِيدَةٌ', 'كُتُبٌ جَدِيدٌ'], ans: 0, hint: 'Livros são objetos (plural não humano → ة).', explain: 'كُتُبٌ جَدِيدَةٌ!' },
        { type: 'mc', prompt: 'Por que usamos كَبِيرَةٌ com بُيُوتٌ?', ar: 'بُيُوتٌ', opts: ['Plural de objetos usa fem. singular', 'Porque بَيْت é feminino'], ans: 0, hint: 'Regra de concordância não humana.', explain: 'Uma das regras mais elegantes do árabe.' }
      ]},
      { id: 'u15-l4', emblem: 'ق', title: 'Leitura real sem harakat I', steps: [
        { type: 'teach', tag: 'Como na vida real', title: 'Sem vogais curtas!', ar: 'كتاب', tr: 'kitāb', pt: 'Livro', mnemonic: 'Use as vogais longas (ا و ي) e o formato da palavra: كتاب → kitāb · مدرسة → madrasa · قهوة → qahwa.', cta: 'Testar olho' },
        { type: 'mc', prompt: 'Sem harakat, qual palavra é “escola”?', ar: '؟', opts: ['مدرسة', 'مطعم', 'مدينة'], ans: 0, hint: 'م-د-ر-س-ة.', explain: 'مدرسة = madrasa (escola).' },
        { type: 'mc', prompt: 'E qual significa “cidade”?', ar: 'مدينة', opts: ['Cidade', 'Escritório'], ans: 0, hint: 'م-د-ي-ن-ة.', explain: 'مدينة = madīna (cidade).' }
      ]},
      { id: 'u15-l5', emblem: 'م', title: 'Leitura real sem harakat II', steps: [
        { type: 'audio_mc', prompt: 'Ouça e aponte a escrita real (sem harakat):', ar: 'مَطْعَمٌ', opts: ['مطعم', 'مطار', 'مكتب'], ans: 0, hint: 'Procure a letra ع no meio.', explain: 'مطعم = maṭʿam (restaurante).' },
        { type: 'audio_mc', prompt: 'Ouça e aponte a escrita real:', ar: 'سُوقٌ', opts: ['سوق', 'بيت', 'باب'], ans: 0, hint: 'Termina com ق.', explain: 'سوق = sūq (mercado).' },
        { type: 'mc', prompt: 'Qual significa “escritório”?', ar: '؟', opts: ['مكتب', 'مدرسة'], ans: 0, hint: 'Raiz ك-ت-ب.', explain: 'مكتب = maktab.' }
      ]},
      { id: 'u15-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Leitura Fluente', steps: [
        { type: 'mc', prompt: 'Traduza sem harakat: البيت كبير', ar: 'البيت', opts: ['A casa é grande', 'As casas são grandes'], ans: 0, hint: 'Singular (البيت).', explain: 'Você acabou de ler árabe real sem nenhum sinal vocálico!' },
        { type: 'mc', prompt: 'E كُتُبٌ جَدِيدَةٌ?', ar: 'كُتُبٌ', opts: ['Livros novos', 'Um livro novo'], ans: 0, hint: 'كُتُب é o plural de كِتَاب.', explain: 'Livros novos!' }
      ]}
    ]
  },

  // ==================== UNIDADE 16 ====================
  {
    id: 16, section: 3, cls: 'unit-4', tag: 'Unidade 16',
    title: 'Passado Simples & História do Dia',
    ar: 'مَاضِي',
    sub: 'Contar o que você fez ontem/hoje: كَتَبَ, دَرَسَ, شَرِبَ, ذَهَبَ e sufixo ـتُ (eu).',
    cultureNote: 'No passado, basta adicionar ـتُ no fim para dizer “eu fiz”: دَرَسَ (estudou) → دَرَسْتُ (estudei)!',
    guideHtml: `<div class="concept-box"><b>Passado 1ª pessoa:</b> <span class="ar ar-inline">كَتَبْتُ</span> (escrevi) · <span class="ar ar-inline">دَرَسْتُ</span> (estudei) · <span class="ar ar-inline">شَرِبْتُ</span> (bebi) · <span class="ar ar-inline">ذَهَبْتُ</span> (fui).</div>`,
    lessons: [
      { id: 'u16-l1', emblem: 'د', title: 'Estudei (دَرَسْتُ)', steps: [
        { type: 'teach', tag: 'Sufixo ـتُ', title: 'Eu estudei', ar: 'دَرَسْتُ', tr: 'darastu', pt: 'Eu estudei', mnemonic: 'Pegue a raiz no passado (دَرَسَ) e cole ـتُ no fim para dizer “eu”: دَرَسْتُ!', spoken: 'Na fala, cai o “u” final: darast.', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa كَتَبْتُ?', ar: 'كَتَبْتُ', opts: ['Eu escrevi', 'Eu escrevo'], ans: 0, hint: 'Sufixo ـتُ marca passado (eu).', explain: 'كَتَبْتُ = eu escrevi.' },
        { type: 'mc', prompt: 'Qual significa “ele estudou”?', ar: '؟', opts: ['دَرَسَ', 'دَرَسْتُ'], ans: 0, hint: 'Sem o ـتُ final.', explain: 'دَرَسَ = ele estudou.' }
      ]},
      { id: 'u16-l2', emblem: 'ش', title: 'Bebi (شَرِبْتُ)', steps: [
        { type: 'teach', tag: 'No passado', title: 'Eu bebi café', ar: 'شَرِبْتُ قَهْوَةً', tr: 'sharibtu qahwa', pt: 'Bebi café', mnemonic: 'شَرِبَ (bebeu) + ـتُ = شَرِبْتُ (bebi)!', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'شَرِبَ', opts: ['Ele bebeu', 'Ele escreveu'], ans: 0, hint: 'Raiz ش-ر-ب.', explain: 'شَرِبَ = ele bebeu.' },
        { type: 'mc', prompt: 'Traduza: شَرِبْتُ شَايًا أَمْسِ', ar: 'أَمْسِ', opts: ['Bebi chá ontem', 'Bebo chá amanhã'], ans: 0, hint: 'أَمْسِ = ontem.', explain: 'Bebi chá ontem!' }
      ]},
      { id: 'u16-l3', emblem: 'ذ', title: 'Fui (ذَهَبْتُ)', steps: [
        { type: 'teach', tag: 'Movimento', title: 'Ir (no passado)', ar: 'ذَهَبَ', tr: 'dhahaba', pt: 'Ele foi', spoken: 'Na fala usa-se رَاح (rāḥ = foi) e رُحْت (ruḥt = eu fui).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'ذَهَبَ', opts: ['Ele foi', 'Ele estudou'], ans: 0, hint: 'dhahaba.', explain: 'ذَهَبَ = ele foi.' },
        { type: 'mc', prompt: 'Qual verbo significa “ir” na conversa cotidiana?', ar: 'رَاح', opts: ['رَاح (rāḥ)', 'كَتَب (katab)'], ans: 0, hint: 'Extremamente comum no Egito e Levante.', explain: 'رَاح (rāḥ) = ir (fala).' }
      ]},
      { id: 'u16-l4', emblem: 'أ', title: 'Combinando com tempo', steps: [
        { type: 'teach', tag: 'Ontem × hoje', title: 'Contando seu dia', ar: 'أَمْسِ دَرَسْتُ', tr: 'amsi darastu', pt: 'Ontem eu estudei', mnemonic: 'Junte أَمْسِ (ontem) + verbo com ـتُ para narrar seu dia inteiro!', cta: 'Montar' },
        { type: 'tile', prompt: 'Monte “Ontem eu estudei”:', ar: 'أَمْسِ', tiles: ['أَمْسِ', 'دَرَسْتُ', 'غَدًا'], answer: ['أَمْسِ', 'دَرَسْتُ'], hint: 'Comece com أَمْسِ (ontem).', explain: 'أَمْسِ دَرَسْتُ!' }
      ]},
      { id: 'u16-l5', emblem: 'م', title: 'Sufixos de “você” (ـتَ / ـتِ)', steps: [
        { type: 'teach', tag: 'Perguntando no passado', title: 'Você estudou?', ar: 'هَلْ دَرَسْتَ؟', tr: 'hal darasta?', pt: 'Você estudou? (m.)', mnemonic: 'ـتُ = eu · ـتَ = você (m.) · ـتِ = você (f.). هَلْ transforma qualquer afirmação em pergunta de sim/não!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Como perguntar “Você bebeu café?” (para mulher)?', ar: '؟', opts: ['هَلْ شَرِبْتِ قَهْوَةً؟', 'هَلْ شَرِبْتُ قَهْوَةً؟'], ans: 0, hint: 'Kasra em ـتِ = você (f.).', explain: 'هَلْ شَرِبْتِ قَهْوَةً؟' }
      ]},
      { id: 'u16-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Passado', steps: [
        { type: 'mc', prompt: 'Traduza: ذَهَبْتُ إِلَى السُّوقِ', ar: 'السُّوقِ', opts: ['Fui ao mercado', 'Vou para casa'], ans: 0, hint: 'ذَهَبْتُ = fui · سُوق = mercado.', explain: 'Fui ao mercado!' },
        { type: 'mc', prompt: 'Qual sufixo marca “eu” no passado?', ar: '؟', opts: ['ـتُ', 'أَـ'], ans: 0, hint: 'No passado vai no FIM da palavra.', explain: 'أَـ (início) = presente · ـتُ (fim) = passado.' }
      ]}
    ]
  },

  // ==================== UNIDADE 17 ====================
  {
    id: 17, section: 3, cls: 'unit-1', tag: 'Unidade 17',
    title: 'Viagem, Hotel & Compras no Souq',
    ar: 'السُّوق',
    sub: 'Check-in no hotel (فُنْدُقٌ), caro × barato (غَالِي × رَخِيص), preços e negociação educada.',
    cultureNote: 'Negociar com sorriso e leveza faz parte da experiência no souq — nunca é confronto, é conversa!',
    guideHtml: `<div class="concept-box"><b>Viagem &amp; compras:</b> <span class="ar ar-inline">فُنْدُقٌ</span> (hotel) · <span class="ar ar-inline">غَالِي</span> (caro) · <span class="ar ar-inline">رَخِيصٌ</span> (barato) · <span class="ar ar-inline">بِكَمْ هٰذَا؟</span> (quanto custa?).</div>`,
    lessons: [
      { id: 'u17-l1', emblemIcon: 'arch', emblem: 'ف', title: 'Hotel (فُنْدُقٌ)', steps: [
        { type: 'teach', tag: 'Viagem', title: 'Check-in no hotel', ar: 'فُنْدُقٌ', tr: 'funduq', pt: 'Hotel', mnemonic: 'Ex.: أَيْنَ الْفُنْدُقُ؟ (onde fica o hotel?) · أُرِيدُ غُرْفَةً (quero um quarto).', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e identifique:', ar: 'فُنْدُقٌ', opts: ['Hotel', 'Aeroporto'], ans: 0, hint: 'funduq.', explain: 'فُنْدُقٌ = hotel.' },
        { type: 'mc', prompt: 'Traduza: أُرِيدُ غُرْفَةً فِي الْفُنْدُقِ', ar: 'غُرْفَةٌ', opts: ['Quero um quarto no hotel', 'Quero água no café'], ans: 0, hint: 'غُرْفَة = quarto.', explain: 'Check-in pronto!' }
      ]},
      { id: 'u17-l2', emblem: 'غ', title: 'Caro × Barato', steps: [
        { type: 'teach', tag: 'No souq', title: 'Comparando preços', ar: 'رَخِيصٌ', tr: 'rakhīṣ', pt: 'Barato', mnemonic: 'غَالِي = caro (começa com gh) · رَخِيصٌ = barato.', cta: 'Ouvir' },
        { type: 'audio_mc', prompt: 'Ouça e escolha o significado:', ar: 'رَخِيصٌ', opts: ['Barato', 'Caro'], ans: 0, hint: 'rakhīṣ.', explain: 'رَخِيصٌ = barato.' },
        { type: 'mc', prompt: 'O que significa هٰذَا غَالِي؟', ar: 'غَالِي', opts: ['Isto está caro', 'Isto está barato'], ans: 0, hint: 'ghālī = caro.', explain: 'Isto está caro!' }
      ]},
      { id: 'u17-l3', emblem: 'ك', title: 'Perguntando o preço', steps: [
        { type: 'teach', tag: 'Frase obrigatória', title: 'Quanto custa isto?', ar: 'بِكَمْ هٰذَا؟', tr: 'bi-kam hādhā?', pt: 'Quanto custa isto?', spoken: 'Egito: بِكَام دَه؟ (bi-kām da?).', cta: 'Praticar' },
        { type: 'mc', prompt: 'Qual frase significa “quanto custa isto?”', ar: '؟', opts: ['بِكَمْ هٰذَا؟', 'كَيْفَ حَالُكَ؟'], ans: 0, hint: 'Usa كَمْ.', explain: 'بِكَمْ هٰذَا؟' },
        { type: 'audio_mc', prompt: 'Se o vendedor disser مِائَةٌ, quanto custa?', ar: 'مِائَةٌ', opts: ['100', '50'], ans: 0, hint: 'miʾa / miyya.', explain: '100!' }
      ]},
      { id: 'u17-l4', emblem: 'ط', title: 'Combinando com o vendedor', steps: [
        { type: 'teach', tag: 'Palavra mágica', title: 'Tudo bem / ótimo', ar: 'طَيِّبْ', tr: 'ṭayyib', pt: 'Tudo bem / ótimo', mnemonic: 'Um vendedor sempre responde طَيِّبْ quando aceita um acordo!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Quando alguém diz طَيِّبْ no souq, significa:', ar: 'طَيِّبْ', opts: ['Tudo bem / combinado', 'Não quero'], ans: 0, hint: 'Vem da ideia de “bom”.', explain: 'طَيِّبْ = ótimo / tudo bem.' }
      ]},
      { id: 'u17-l5', emblem: 'م', title: 'No aeroporto → cidade', steps: [
        { type: 'tile', prompt: 'Monte “Onde fica o hotel?”:', ar: 'فُنْدُقٌ', tiles: ['أَيْنَ', 'الْفُنْدُقُ؟', 'بِكَمْ'], answer: ['أَيْنَ', 'الْفُنْدُقُ؟'], hint: 'Comece com أَيْنَ.', explain: 'أَيْنَ الْفُنْدُقُ؟' },
        { type: 'mc', prompt: 'Traduza: أَنَا ذَهَبْتُ إِلَى الْمَطَارِ', ar: 'مَطَارٌ', opts: ['Eu fui ao aeroporto', 'Estou no mercado'], ans: 0, hint: 'ذَهَبْتُ = fui · مَطَار = aeroporto.', explain: 'Eu fui ao aeroporto!' }
      ]},
      { id: 'u17-l6', emblemIcon: 'star', emblem: '★', title: 'Revisão: Viagem', steps: [
        { type: 'mc', prompt: 'Qual é o oposto de غَالِي (caro)?', ar: 'غَالِي', opts: ['رَخِيصٌ', 'جَمِيلٌ'], ans: 0, hint: 'rakhīṣ.', explain: 'غَالِي × رَخِيصٌ.' },
        { type: 'audio_mc', prompt: 'Ouça:', ar: 'فُنْدُقٌ', opts: ['Hotel', 'Café'], ans: 0, hint: 'funduq.', explain: 'Agora você está pronto para a última unidade!' }
      ]}
    ]
  },

  // ==================== UNIDADE 18 ====================
  {
    id: 18, section: 3, cls: 'unit-2', tag: 'Unidade 18',
    title: 'Negação & Conversas Reais',
    ar: 'مُحَادَثَة',
    sub: 'Negação no MSA e na fala (لَا, لَيْسَ, مَا, مِش) e diálogos completos integrando tudo.',
    cultureNote: 'Agora você chegou à conversa real depois de construir passo a passo letras, nomes, vogais, gênero, família, verbos e viagens!',
    guideHtml: `<div class="concept-box"><b>Negação:</b><br>• Presente: <span class="ar ar-inline">لَا أَفْهَمُ</span> (não entendo)<br>• Passado: <span class="ar ar-inline">مَا فَهِمْتُ</span> (não entendi)<br>• Fala cotidiana: <span class="ar ar-inline">مِش</span> (<i>mish</i>) para adjetivos e frases nominais.</div>`,
    lessons: [
      { id: 'u18-l1', emblem: 'لا', title: 'Negando o presente (لَا)', steps: [
        { type: 'teach', tag: 'MSA simples', title: 'لَا + verbo no presente', ar: 'لَا أَفْهَمُ', tr: 'lā afhamu', pt: 'Eu não entendo', mnemonic: 'Coloque لَا antes de qualquer verbo no presente: لَا أُرِيدُ (não quero) · لَا أَشْرَبُ (não bebo).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa لَا أُرِيدُ؟', ar: 'لَا أُرِيدُ', opts: ['Não quero', 'Não fui'], ans: 0, hint: 'أُرِيدُ = eu quero.', explain: 'لَا أُرِيدُ = eu não quero.' },
        { type: 'mc', prompt: 'Qual palavra nega o verbo no presente (MSA)?', ar: '؟', opts: ['لَا', 'غَدًا'], ans: 0, hint: 'Ligadura Lām + Alif.', explain: 'لَا + presente.' }
      ]},
      { id: 'u18-l2', emblem: 'م', title: 'Negando o passado (مَا)', steps: [
        { type: 'teach', tag: 'Passado negativo', title: 'مَا + verbo no passado', ar: 'مَا فَهِمْتُ', tr: 'mā fahimtu', pt: 'Não entendi', mnemonic: 'No passado, troque لَا por مَا: مَا شَرِبْتُ (não bebi) · مَا ذَهَبْتُ (não fui)!', spoken: 'Esta regra funciona tanto no MSA quanto na fala!', cta: 'Praticar' },
        { type: 'mc', prompt: 'Traduza: مَا فَهِمْتُ', ar: 'مَا', opts: ['Não entendi', 'Não quero'], ans: 0, hint: 'Verbo no passado (ـتُ).', explain: 'مَا فَهِمْتُ = não entendi.' },
        { type: 'mc', prompt: 'Como dizer “eu não fui”?', ar: 'ذَهَبْتُ', opts: ['مَا ذَهَبْتُ', 'لَا ذَهَبْتُ'], ans: 0, hint: 'No passado use مَا.', explain: 'مَا ذَهَبْتُ.' }
      ]},
      { id: 'u18-l3', emblem: 'ش', title: 'Negação na rua (مِش)', steps: [
        { type: 'teach', tag: 'Dialetos vivos', title: 'O “mish” do dia a dia', ar: 'مِش', tr: 'mish', pt: 'Não (na fala cotidiana)', mnemonic: 'Em vez do formal لَيْسَ, milhões de árabes dizem مِش: مِش غَالِي (não é caro) · مِش فَاهِم (não estou entendendo).', cta: 'Praticar' },
        { type: 'mc', prompt: 'O que significa مِش غَالِي na conversa?', ar: 'غَالِي', opts: ['Não é caro', 'É muito caro'], ans: 0, hint: 'مِش = não · غَالِي = caro.', explain: 'مِش غَالِي = não é caro!' }
      ]},
      { id: 'u18-l4', emblemIcon: 'cup', emblem: 'ق', title: 'Diálogo Completo: Café', steps: [
        { type: 'teach', tag: 'Integrando tudo', title: 'Pedindo em árabe natural', ar: 'أُرِيدُ قَهْوَةً بِدُونِ سُكَّرٍ، مِنْ فَضْلِكَ.', tr: 'urīdu qahwatan bidūn sukkar, min faḍlik.', pt: 'Quero um café sem açúcar, por favor.', mnemonic: 'Reconhece سُكَّر (açúcar — origem da palavra em português!), قَهْوَة (café) e مِنْ فَضْلِكَ?', cta: 'Praticar' },
        { type: 'audio_mc', prompt: 'Ouça o pedido completo:', ar: 'أُرِيدُ قَهْوَةً بِدُونِ سُكَّرٍ، مِنْ فَضْلِكَ.', opts: ['Café sem açúcar, por favor', 'Quero a conta, por favor'], ans: 0, hint: 'Ouça “sukkar” (açúcar).', explain: 'Você entendeu uma frase real de restaurante!' }
      ]},
      { id: 'u18-l5', emblemIcon: 'chat', emblem: 'ص', title: 'Diálogo Completo: Planos', steps: [
        { type: 'teach', tag: 'Combinando encontro', title: 'Se Deus quiser, amanhã!', ar: 'مُمْتَازٌ! إِنْ شَاءَ اللهُ غَدًا نَشْرَبُ شَايًا.', tr: 'mumtāz! in shāʾa llāh ghadan nashrabu shāyan.', pt: 'Excelente! Se Deus quiser, amanhã bebemos chá.', mnemonic: 'Repare que você reconhece CADA palavra desta frase: مُمْتَاز · إِنْ شَاءَ الله · غَدًا · نَشْرَبُ · شَايًا!', cta: 'Ouvir e entender' },
        { type: 'audio_mc', prompt: 'Quando eles vão beber chá?', ar: 'مُمْتَازٌ! إِنْ شَاءَ اللهُ غَدًا نَشْرَبُ شَايًا.', opts: ['Amanhã', 'Ontem'], ans: 0, hint: 'Ouça “ghadan”.', explain: 'غَدًا = amanhã!' }
      ]},
      { id: 'u18-l6', emblemIcon: 'star', emblem: '★', title: 'Conclusão A1: Você Chegou Lá!', steps: [
        { type: 'teach', tag: 'Jornada concluída', title: 'أَحْسَنْتَ! Parabéns!', ar: 'مَنْ جَدَّ وَجَدَ', tr: 'man jadda wajada', pt: 'Quem se esforçou, encontrou.', mnemonic: 'Em 18 unidades e 108 lições você saiu do zero absoluto até diálogos reais em árabe. Continue usando a Central de Prática e as Mini-Histórias!', cta: 'Último desafio' },
        { type: 'audio_mc', prompt: 'Ouça o provérbio e escolha o sentido:', ar: 'مَنْ جَدَّ وَجَدَ', opts: ['Quem se esforçou, encontrou', 'O vizinho antes da casa'], ans: 0, hint: 'Um lema perfeito para quem estuda árabe.', explain: 'Parabéns por concluir a trilha A1 do Hub de Árabe!' }
      ]}
    ]
  }
);
