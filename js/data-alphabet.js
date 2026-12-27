// Base de Dados — 28 Letras, Harakat, Vocabulário (MSA + Conversação) e Raízes Triconsonantais
const ZWJ = '\u200D';

const AR_LETTERS = [
  { id: 1,  name: 'Alif',  ar: 'ا', soundAr: 'آ',  soundTr: 'ā',  nonConn: true,  group: 'teimosa',  sun: false, sound: 'ā / suporte vocálico', ipa: '/aː/',  tip: 'Não se liga à esquerda. No início suporta hamza (أ إ). No meio alonga o som "a".', spoken: 'No dia a dia frequentemente encurta em finais de palavra.', ex: { ar: 'أَبٌ', plain: 'أب', tr: 'ab', pt: 'pai' } },
  { id: 2,  name: 'Bāʾ',   ar: 'ب', soundAr: 'بَا', soundTr: 'bā', nonConn: false, group: 'barco',    sun: false, sound: 'b',                    ipa: '/b/',   tip: 'Barco com 1 ponto embaixo. Mesmo som do "b" em português.', spoken: 'Idêntico na fala. Prefixo بـ marca presente no Levantino/Egípcio.', ex: { ar: 'بَيْتٌ', plain: 'بيت', tr: 'bayt', pt: 'casa' } },
  { id: 3,  name: 'Tāʾ',   ar: 'ت', soundAr: 'تَا', soundTr: 'tā', nonConn: false, group: 'barco',    sun: true,  sound: 't',                    ipa: '/t/',   tip: 'Barco com 2 pontos em cima. Som de "t" leve, ponta da língua nos dentes.', spoken: 'Mesmo som "t" seco (não "tch" como em "tia").', ex: { ar: 'تَمْرٌ', plain: 'تمر', tr: 'tamr', pt: 'tâmara' } },
  { id: 4,  name: 'Thāʾ',  ar: 'ث', soundAr: 'ثَا', soundTr: 'thā', nonConn: false, group: 'barco',    sun: true,  sound: 'th (ing. think)',      ipa: '/θ/',   tip: 'Barco com 3 pontos em cima. Língua entre os dentes, como "th" em inglês.', spoken: 'Na fala urbana (Egito/Levante), costuma virar "t" ou "s" (ثَلَاثَة → talāta).', ex: { ar: 'ثَلَاثَةٌ', plain: 'ثلاثة', tr: 'thalātha', pt: 'três' } },
  { id: 5,  name: 'Jīm',   ar: 'ج', soundAr: 'جَا', soundTr: 'jā', nonConn: false, group: 'gancho',   sun: false, sound: 'dj / j',               ipa: '/dʒ/',  tip: 'Gancho com 1 ponto na barriga.', spoken: 'Egito: "g" duro (gamīl). Levante/Líbano: "j" suave (jamīl). Golfo/MSA: "dj".', ex: { ar: 'جَمِيلٌ', plain: 'جميل', tr: 'jamīl', pt: 'bonito' } },
  { id: 6,  name: 'Ḥāʾ',   ar: 'ح', soundAr: 'حَا', soundTr: 'ḥā', nonConn: false, group: 'gancho',   sun: false, sound: 'ḥ (sopro quente)',     ipa: '/ħ/',   tip: 'Igual ao Jīm, sem ponto. Sopro forte vindo do meio da garganta (como embaçar um espelho).', spoken: 'Presente em quase toda conversa: حَبِيبِي (habībi).', ex: { ar: 'حُبٌّ', plain: 'حب', tr: 'ḥubb', pt: 'amor' } },
  { id: 7,  name: 'Khāʾ',  ar: 'خ', soundAr: 'خَا', soundTr: 'khā', nonConn: false, group: 'gancho',   sun: false, sound: 'kh (r arranhado)',     ipa: '/x/',   tip: 'Igual ao Ḥāʾ, com 1 ponto em cima. Som do "r" forte carioca / "j" espanhol.', spoken: 'Muito comum: خُبْز (khubz = pão).', ex: { ar: 'خُبْزٌ', plain: 'خبز', tr: 'khubz', pt: 'pão' } },
  { id: 8,  name: 'Dāl',   ar: 'د', soundAr: 'دَا', soundTr: 'dā', nonConn: true,  group: 'teimosa',  sun: true,  sound: 'd',                    ipa: '/d/',   tip: 'Ângulo agudo sem ponto. Não liga à esquerda!', spoken: 'Sempre "d" seco (não "dj" como em "dia").', ex: { ar: 'دَرْسٌ', plain: 'درس', tr: 'dars', pt: 'lição / aula' } },
  { id: 9,  name: 'Dhāl',  ar: 'ذ', soundAr: 'ذَا', soundTr: 'dhā', nonConn: true,  group: 'teimosa',  sun: true,  sound: 'dh (ing. this)',       ipa: '/ð/',   tip: 'Igual ao Dāl, com 1 ponto em cima. "th" sonoro como em "this". Não liga à esquerda.', spoken: 'Na fala cotidiana costuma virar "d" ou "z" (هٰذَا → hāda / da).', ex: { ar: 'ذَهَبٌ', plain: 'ذهب', tr: 'dhahab', pt: 'ouro' } },
  { id: 10, name: 'Rāʾ',   ar: 'ر', soundAr: 'رَا', soundTr: 'rā', nonConn: true,  group: 'teimosa',  sun: true,  sound: 'r (vibrado)',          ipa: '/r/',   tip: 'Curva abaixo da linha, sem ponto. "r" vibrado como em "caro" ou espanhol. Não liga à esquerda.', spoken: 'Idêntico na fala.', ex: { ar: 'رَجُلٌ', plain: 'رجل', tr: 'rajul', pt: 'homem' } },
  { id: 11, name: 'Zāy',   ar: 'ز', soundAr: 'زَا', soundTr: 'zā', nonConn: true,  group: 'teimosa',  sun: true,  sound: 'z',                    ipa: '/z/',   tip: 'Igual ao Rāʾ, com 1 ponto em cima. Não liga à esquerda.', spoken: 'Idêntico na fala.', ex: { ar: 'زَيْتٌ', plain: 'زيت', tr: 'zayt', pt: 'azeite / óleo' } },
  { id: 12, name: 'Sīn',   ar: 'س', soundAr: 'سَا', soundTr: 'sā', nonConn: false, group: 'dentes',   sun: true,  sound: 's',                    ipa: '/s/',   tip: 'Três dentinhos sem ponto. Som de "ss" em "casa/passo".', spoken: 'Idêntico na fala.', ex: { ar: 'سَلَامٌ', plain: 'سلام', tr: 'salām', pt: 'paz' } },
  { id: 13, name: 'Shīn',  ar: 'ش', soundAr: 'شَا', soundTr: 'shā', nonConn: false, group: 'dentes',   sun: true,  sound: 'sh (ch)',              ipa: '/ʃ/',   tip: 'Três dentinhos com 3 pontos em cima. Som de "ch" em "chave".', spoken: 'Muito usado em negação: مِش (mish = não) e شُكْرًا (shukran).', ex: { ar: 'شَمْسٌ', plain: 'شمس', tr: 'shams', pt: 'sol' } },
  { id: 14, name: 'Ṣād',   ar: 'ص', soundAr: 'صَا', soundTr: 'ṣā', nonConn: false, group: 'enfatica', sun: true,  sound: 'ṣ (s enfático)',       ipa: '/sˤ/',  tip: 'Laço ovalado + dentinho. "s" grosso, língua recuada; escurece a vogal ao redor.', spoken: 'Mantém-se enfático na maioria dos dialetos.', ex: { ar: 'صَبَاحٌ', plain: 'صباح', tr: 'ṣabāḥ', pt: 'manhã' } },
  { id: 15, name: 'Ḍād',   ar: 'ض', soundAr: 'ضَا', soundTr: 'ḍā', nonConn: false, group: 'enfatica', sun: true,  sound: 'ḍ (d enfático)',       ipa: '/dˤ/',  tip: 'Igual ao Ṣād, com 1 ponto. O árabe é chamado "a língua do Ḍād".', spoken: 'Escurece a vogal "a" para um tom próximo de "ó/â".', ex: { ar: 'ضَيْفٌ', plain: 'ضيف', tr: 'ḍayf', pt: 'hóspede' } },
  { id: 16, name: 'Ṭāʾ',   ar: 'ط', soundAr: 'طَا', soundTr: 'ṭā', nonConn: false, group: 'enfatica', sun: true,  sound: 'ṭ (t enfático)',       ipa: '/tˤ/',  tip: 'Laço com haste vertical. "t" pesado vindo de trás da língua.', spoken: 'Sempre forte: طَيِّب (ṭayyib = tudo bem/ótimo).', ex: { ar: 'طَرِيقٌ', plain: 'طريق', tr: 'ṭarīq', pt: 'caminho' } },
  { id: 17, name: 'Ẓāʾ',   ar: 'ظ', soundAr: 'ظَا', soundTr: 'ẓā', nonConn: false, group: 'enfatica', sun: true,  sound: 'ẓ (dh enfático)',      ipa: '/ðˤ/',  tip: 'Igual ao Ṭāʾ, com 1 ponto em cima.', spoken: 'Na fala frequentemente vira "z" enfático ou "ḍ".', ex: { ar: 'ظُهْرٌ', plain: 'ظهر', tr: 'ẓuhr', pt: 'meio-dia' } },
  { id: 18, name: 'ʿAyn',  ar: 'ع', soundAr: 'عَا', soundTr: 'ʿā', nonConn: false, group: 'gutural',  sun: false, sound: 'ʿ (garganta tensa)',   ipa: '/ʕ/',   tip: 'Coraçãozinho aberto. Som único da faringe comprimida — treine sussurrando um "a" do fundo da garganta.', spoken: 'Essencial! Ex.: عَرَبِيّ (ʿarabī). Muda completamente o sentido se omitido.', ex: { ar: 'عَرَبِيٌّ', plain: 'عربي', tr: 'ʿarabī', pt: 'árabe' } },
  { id: 19, name: 'Ghayn', ar: 'غ', soundAr: 'غَا', soundTr: 'ghā', nonConn: false, group: 'gutural',  sun: false, sound: 'gh (r francês)',       ipa: '/ʁ/',   tip: 'Igual ao ʿAyn, com 1 ponto em cima. Som de gargarejo suave / "r" de Paris.', spoken: 'Ex.: غَالِي (ghālī = caro).', ex: { ar: 'غُرْفَةٌ', plain: 'غرفة', tr: 'ghurfa', pt: 'quarto' } },
  { id: 20, name: 'Fāʾ',   ar: 'ف', soundAr: 'فَا', soundTr: 'fā', nonConn: false, group: 'gutural',  sun: false, sound: 'f',                    ipa: '/f/',   tip: 'Cabeça redonda com 1 ponto em cima sobre base de barco.', spoken: 'Idêntico na fala.', ex: { ar: 'فِنْجَانٌ', plain: 'فنجان', tr: 'finjān', pt: 'xícara' } },
  { id: 21, name: 'Qāf',   ar: 'ق', soundAr: 'قَا', soundTr: 'qā', nonConn: false, group: 'gutural',  sun: false, sound: 'q (k na garganta)',    ipa: '/q/',   tip: 'Cabeça redonda com 2 pontos em cima e bojo fundo. "k" lá atrás na úvula.', spoken: 'Egito e Levante urbano: vira pausa glotal (ʾ) — قَهْوَة vira ʾahwa! No Golfo vira "g".', ex: { ar: 'قَهْوَةٌ', plain: 'قهوة', tr: 'qahwa', pt: 'café' } },
  { id: 22, name: 'Kāf',   ar: 'ك', soundAr: 'كَا', soundTr: 'kā', nonConn: false, group: 'gutural',  sun: false, sound: 'k',                    ipa: '/k/',   tip: 'No início/meio parece um gancho diagonal; isolada/final tem um mini-símbolo dentro.', spoken: 'Idêntico ao "c" de "casa".', ex: { ar: 'كِتَابٌ', plain: 'كتاب', tr: 'kitāb', pt: 'livro' } },
  { id: 23, name: 'Lām',   ar: 'ل', soundAr: 'لَا', soundTr: 'lā', nonConn: false, group: 'final',    sun: true,  sound: 'l',                    ipa: '/l/',   tip: 'Haste alta com gancho baixo. Não confunda com Alif: Lām liga à esquerda!', spoken: 'Com Alif forma a ligadura obrigatória لا (lā = não).', ex: { ar: 'لَيْلٌ', plain: 'ليل', tr: 'layl', pt: 'noite' } },
  { id: 24, name: 'Mīm',   ar: 'م', soundAr: 'مَا', soundTr: 'mā', nonConn: false, group: 'final',    sun: false, sound: 'm',                    ipa: '/m/',   tip: 'Bolinha pequena na linha com cauda (isolada/final).', spoken: 'Idêntico na fala.', ex: { ar: 'مَاءٌ', plain: 'ماء', tr: 'māʾ', pt: 'água' } },
  { id: 25, name: 'Nūn',   ar: 'ن', soundAr: 'نَا', soundTr: 'nā', nonConn: false, group: 'barco',    sun: true,  sound: 'n',                    ipa: '/n/',   tip: 'No início/meio é um barco com 1 ponto em cima; isolada/final é uma tigela funda.', spoken: 'Idêntico na fala.', ex: { ar: 'نُورٌ', plain: 'نور', tr: 'nūr', pt: 'luz' } },
  { id: 26, name: 'Hāʾ',   ar: 'ه', soundAr: 'هَا', soundTr: 'hā', nonConn: false, group: 'final',    sun: false, sound: 'h (suave)',            ipa: '/h/',   tip: 'Sopro leve como "h" em "house" (inglês). Muda bastante de desenho nas 4 posições.', spoken: 'No fim de palavra, muitas vezes quase não se ouve.', ex: { ar: 'هُنَا', plain: 'هنا', tr: 'hunā', pt: 'aqui' } },
  { id: 27, name: 'Wāw',   ar: 'و', soundAr: 'وَا', soundTr: 'wā', nonConn: true,  group: 'teimosa',  sun: false, sound: 'w / ū',                ipa: '/w, uː/',tip: 'Laço pequeno com cauda. Não liga à esquerda! Consoante "w" ou vogal longa "ū".', spoken: 'Sozinha significa "e" (وَ = wa / w-).', ex: { ar: 'وَرْدٌ', plain: 'ورد', tr: 'ward', pt: 'rosa / flor' } },
  { id: 28, name: 'Yāʾ',   ar: 'ي', soundAr: 'يَا', soundTr: 'yā', nonConn: false, group: 'barco',    sun: false, sound: 'y / ī',                ipa: '/j, iː/',tip: 'No início/meio é barco com 2 pontos embaixo. Consoante "y" ou vogal longa "ī".', spoken: 'No fim como sufixo significa "meu/minha" (بَيْتِي = baytī).', ex: { ar: 'يَدٌ', plain: 'يد', tr: 'yad', pt: 'mão' } }
].map(l => ({
  ...l,
  init: l.nonConn ? l.ar : l.ar + ZWJ,
  med:  l.nonConn ? ZWJ + l.ar : ZWJ + l.ar + ZWJ,
  fin:  ZWJ + l.ar
}));

const AR_HARAKAT = [
  { sym: '\u064E', demo: 'بَ', name: 'Fatḥa',           sound: 'a curto',         desc: 'Traço diagonal ACIMA da letra. Dá som de "a" curto.', ex: 'كَتَبَ (kataba)' },
  { sym: '\u0650', demo: 'بِ', name: 'Kasra',           sound: 'i curto',         desc: 'Traço diagonal ABAIXO da letra. Dá som de "i" curto.', ex: 'بِنْت (bint)' },
  { sym: '\u064F', demo: 'بُ', name: 'Ḍamma',           sound: 'u curto',         desc: 'Pequeno "و" ACIMA da letra. Dá som de "u" curto.', ex: 'كُتُب (kutub)' },
  { sym: '\u0652', demo: 'بْ', name: 'Sukūn',           sound: 'sem vogal',       desc: 'Círculo vazio acima da letra. Fecha a sílaba sem vogal.', ex: 'مَدْرَسَة (mad-rasa)' },
  { sym: '\u0651', demo: 'بّ', name: 'Shadda',          sound: 'dobra consoante', desc: 'Mini "w" acima da letra. Dobra o tempo/força da consoante.', ex: 'مُعَلِّم (muʿallim)' },
  { sym: '\u064B', demo: 'بًا', name: 'Tanwīn Fatḥ',    sound: '-an',             desc: 'Duas fatḥas acima (geralmente com Alif). Marca "-an" no fim.', ex: 'شُكْرًا (shukran)' },
  { sym: '\u064D', demo: 'بٍ', name: 'Tanwīn Kasr',     sound: '-in',             desc: 'Duas kasras abaixo. Marca "-in" indefinido no MSA.', ex: 'بَيْتٍ (baytin)' },
  { sym: '\u064C', demo: 'بٌ', name: 'Tanwīn Ḍamm',     sound: '-un',             desc: 'Duas ḍammas acima. Marca "-un" indefinido no MSA (cai na fala).', ex: 'كِتَابٌ (kitābun)' },
  { sym: 'ة',      demo: 'ـة', name: 'Tāʾ Marbūṭa',     sound: '-a / -at',        desc: 'Só no FIM da palavra. Indica feminino; lê-se "-a" na pausa.', ex: 'مَدِينَة (madīna)' },
  { sym: 'ء',      demo: 'أ إ ء', name: 'Hamza',        sound: 'pausa glotal',    desc: 'Pequeno corte de voz (como "uh-oh"). Pode sentar em ا و ي.', ex: 'أَنَا (anā) · مَاء (māʾ)' },
  { sym: 'ى',      demo: 'ـى', name: 'Alif Maqṣūra',    sound: 'ā final',         desc: 'Parece Yāʾ sem pontos no fim da palavra. Soa como "ā" longo.', ex: 'عَلَى (ʿalā)' },
  { sym: 'لا',     demo: 'لا', name: 'Ligadura Lām-Alif', sound: 'lā',            desc: 'Lām + Alif sempre se fundem neste desenho. Sozinha significa "não".', ex: 'لَا (lā) · سَلَام' }
];

const AR_VOCAB = [
  // Cumprimentos
  { cat: 'cumprimentos', ar: 'السَّلَامُ عَلَيْكُمْ', plain: 'السلام عليكم', tr: 'as-salāmu ʿalaykum', pt: 'A paz esteja com você (oi formal)', spoken: 'Universal em todo o mundo árabe. Resp.: wa ʿalaykum as-salām.', level: 1 },
  { cat: 'cumprimentos', ar: 'مَرْحَبًا', plain: 'مرحبا', tr: 'marḥaban', pt: 'Olá / bem-vindo', spoken: 'Na fala: مَرْحَبَا (marḥaba) — sem o -n final.', level: 1 },
  { cat: 'cumprimentos', ar: 'صَبَاحُ الْخَيْرِ', plain: 'صباح الخير', tr: 'ṣabāḥ al-khayr', pt: 'Bom dia', spoken: 'Resp.: صَبَاحُ النُّورِ (ṣabāḥ an-nūr = manhã de luz).', level: 1 },
  { cat: 'cumprimentos', ar: 'مَسَاءُ الْخَيْرِ', plain: 'مساء الخير', tr: 'masāʾ al-khayr', pt: 'Boa tarde / boa noite', spoken: 'Resp.: مَسَاءُ النُّورِ (masāʾ an-nūr).', level: 1 },
  { cat: 'cumprimentos', ar: 'شُكْرًا', plain: 'شكرا', tr: 'shukran', pt: 'Obrigado(a)', spoken: 'Universal! Resp.: عَفْوًا (ʿafwan = de nada).', level: 1 },
  { cat: 'cumprimentos', ar: 'مِنْ فَضْلِكَ', plain: 'من فضلك', tr: 'min faḍlik(a)', pt: 'Por favor', spoken: 'Egito: لَوْ سَمَحْت (law samaḥt). Levante: لَوْ سَمَحْت / بْلِيز.', level: 1 },
  { cat: 'cumprimentos', ar: 'كَيْفَ حَالُكَ؟', plain: 'كيف حالك؟', tr: 'kayfa ḥāluka?', pt: 'Como você está?', spoken: 'Levante: كِيفَك؟ (kīfak?). Egito: إِزَّيَّك؟ (izzayyak?).', level: 2 },
  { cat: 'cumprimentos', ar: 'مَعَ السَّلَامَةِ', plain: 'مع السلامة', tr: 'maʿa s-salāma', pt: 'Tchau (vá com paz)', spoken: 'Universal! Ou يَلَّا بَاي (yallā bāy) entre amigos.', level: 1 },
  { cat: 'cumprimentos', ar: 'إِنْ شَاءَ اللهُ', plain: 'إن شاء الله', tr: 'in shāʾa llāh', pt: 'Se Deus quiser / tomara', spoken: 'Usado o tempo todo para planos futuros.', level: 1 },
  { cat: 'cumprimentos', ar: 'نَعَمْ / لَا', plain: 'نعم / لا', tr: 'naʿam / lā', pt: 'Sim / Não', spoken: 'Na fala: أَيْوَا (aywa = sim) · لَأ (laʾ = não).', level: 1 },
  // Pessoas
  { cat: 'pessoas', ar: 'أَنَا', plain: 'أنا', tr: 'anā', pt: 'Eu', spoken: 'Universal: أَنَا', level: 1 },
  { cat: 'pessoas', ar: 'أَنْتَ / أَنْتِ', plain: 'أنت / أنت', tr: 'anta / anti', pt: 'Você (m. / f.)', spoken: 'Na fala: inta (m.) / inti (f.).', level: 1 },
  { cat: 'pessoas', ar: 'هُوَ / هِيَ', plain: 'هو / هي', tr: 'huwa / hiya', pt: 'Ele / Ela', spoken: 'Egito/Levante: huwwa / hiyya.', level: 1 },
  { cat: 'pessoas', ar: 'نَحْنُ', plain: 'نحن', tr: 'naḥnu', pt: 'Nós', spoken: 'Egito: إِحْنَا (iḥnā). Levante: نِحْنَا (niḥnā).', level: 2 },
  { cat: 'pessoas', ar: 'صَدِيقٌ', plain: 'صديق', tr: 'ṣadīq', pt: 'Amigo', spoken: 'Levante/Egito também usam صَاحِب (ṣāḥib).', level: 2 },
  { cat: 'pessoas', ar: 'عَائِلَةٌ', plain: 'عائلة', tr: 'ʿāʾila', pt: 'Família', spoken: 'Na fala: عِيلَة (ʿēla).', level: 2 },
  { cat: 'pessoas', ar: 'طَالِبٌ', plain: 'طالب', tr: 'ṭālib', pt: 'Estudante', spoken: 'Feminino: طَالِبَة (ṭāliba).', level: 1 },
  { cat: 'pessoas', ar: 'مُعَلِّمٌ', plain: 'معلم', tr: 'muʿallim', pt: 'Professor', spoken: 'Também أُسْتَاذ (ustādh) como tratamento educado.', level: 2 },
  // Lugares
  { cat: 'lugares', ar: 'بَيْتٌ', plain: 'بيت', tr: 'bayt', pt: 'Casa', spoken: 'Na fala: bēt (ditongo "ay" vira "ē").', level: 1 },
  { cat: 'lugares', ar: 'مَدْرَسَةٌ', plain: 'مدرسة', tr: 'madrasa', pt: 'Escola', spoken: 'Mesma palavra em todo lugar.', level: 2 },
  { cat: 'lugares', ar: 'مَدِينَةٌ', plain: 'مدينة', tr: 'madīna', pt: 'Cidade', spoken: 'Raiz د-ي-ن / م-د-ن.', level: 2 },
  { cat: 'lugares', ar: 'سُوقٌ', plain: 'سوق', tr: 'sūq', pt: 'Mercado', spoken: 'Universal: sūq / sūʾ.', level: 1 },
  { cat: 'lugares', ar: 'مَطْعَمٌ', plain: 'مطعم', tr: 'maṭʿam', pt: 'Restaurante', spoken: 'Padrão "ma-CCaC" (lugar da ação de comer!).', level: 2 },
  { cat: 'lugares', ar: 'مَطَارٌ', plain: 'مطار', tr: 'maṭār', pt: 'Aeroporto', spoken: 'Mesma raiz de طَيَّارَة (avião).', level: 2 },
  { cat: 'lugares', ar: 'مَكْتَبٌ', plain: 'مكتب', tr: 'maktab', pt: 'Escritório / mesa', spoken: 'Da raiz ك-ت-ب (escrever)!', level: 1 },
  // Comida
  { cat: 'comida', ar: 'مَاءٌ', plain: 'ماء', tr: 'māʾ', pt: 'Água', spoken: 'Egito/Levante: مَيَّة (mayya) ou مَي (may).', level: 1 },
  { cat: 'comida', ar: 'قَهْوَةٌ', plain: 'قهوة', tr: 'qahwa', pt: 'Café', spoken: 'Egito/Levante urbano: ʾahwa (ق vira pausa glotal).', level: 1 },
  { cat: 'comida', ar: 'شَايٌ', plain: 'شاي', tr: 'shāy', pt: 'Chá', spoken: 'Universal! Ex.: شَاي بِالنَّعْنَاع (chá com hortelã).', level: 1 },
  { cat: 'comida', ar: 'خُبْزٌ', plain: 'خبز', tr: 'khubz', pt: 'Pão', spoken: 'No Egito dizem عِيش (ʿēsh = "vida"!).', level: 1 },
  { cat: 'comida', ar: 'طَعَامٌ', plain: 'طعام', tr: 'ṭaʿām', pt: 'Comida', spoken: 'Na fala quase todos dizem أَكْل (akl).', level: 2 },
  { cat: 'comida', ar: 'الْحِسَابُ', plain: 'الحساب', tr: 'al-ḥisāb', pt: 'A conta (restaurante)', spoken: 'Diga: الْحِسَاب لَوْ سَمَحْت (a conta, por favor).', level: 2 },
  // Verbos
  { cat: 'verbos', ar: 'كَتَبَ / يَكْتُبُ', plain: 'كتب / يكتب', tr: 'kataba / yaktubu', pt: 'Escrever', spoken: 'Na fala (presente): بِيِكْتِب (byiktib).', level: 2 },
  { cat: 'verbos', ar: 'دَرَسَ / يَدْرُسُ', plain: 'درس / يدرس', tr: 'darasa / yadrusu', pt: 'Estudar', spoken: 'Na fala: بَادْرُس / بَدْرُس (badrus = eu estudo).', level: 2 },
  { cat: 'verbos', ar: 'شَرِبَ / يَشْرَبُ', plain: 'شرب / يشرب', tr: 'shariba / yashrabu', pt: 'Beber', spoken: 'Na fala: بَاشْرَب (bashrab = eu bebo).', level: 2 },
  { cat: 'verbos', ar: 'ذَهَبَ / يَذْهَبُ', plain: 'ذهب / يذهب', tr: 'dhahaba / yadhhabu', pt: 'Ir', spoken: 'Na fala usa-se رَاح (rāḥ) / بِرُوح (birūḥ).', level: 3 },
  { cat: 'verbos', ar: 'أُرِيدُ', plain: 'أريد', tr: 'urīdu', pt: 'Eu quero', spoken: 'Levante: بَدِّي (baddī). Egito: عَايِز (ʿāyiz).', level: 2 },
  { cat: 'verbos', ar: 'أَفْهَمُ', plain: 'أفهم', tr: 'afhamu', pt: 'Eu entendo', spoken: 'Não entendi: مَا فَهِمْت (mā fahimt) / مِش فَاهِم.', level: 2 },
  // Adjetivos & Perguntas
  { cat: 'adjetivos', ar: 'جَمِيلٌ', plain: 'جميل', tr: 'jamīl', pt: 'Bonito', spoken: 'Levante: حِلُو (ḥilu). Egito: gamīl.', level: 1 },
  { cat: 'adjetivos', ar: 'كَبِيرٌ / صَغِيرٌ', plain: 'كبير / صغير', tr: 'kabīr / ṣaghīr', pt: 'Grande / Pequeno', spoken: 'Universal: kbīr / ṣghīr.', level: 1 },
  { cat: 'adjetivos', ar: 'جَيِّدٌ', plain: 'جيد', tr: 'jayyid', pt: 'Bom', spoken: 'Levante: مْنِيح (mnīḥ). Egito: كُوَيِّس (kuwayyis).', level: 1 },
  { cat: 'adjetivos', ar: 'أَيْنَ؟', plain: 'أين؟', tr: 'ayna?', pt: 'Onde?', spoken: 'Levante: وَيْن؟ (wēn?). Egito: فَيْن؟ (fēn?).', level: 1 },
  { cat: 'adjetivos', ar: 'مَاذَا؟ / مَا؟', plain: 'ماذا؟ / ما؟', tr: 'mādhā? / mā?', pt: 'O quê?', spoken: 'Levante: شُو؟ (shū?). Egito: إِيه؟ (ēh?).', level: 1 },
  { cat: 'adjetivos', ar: 'كَمْ؟', plain: 'كم؟', tr: 'kam?', pt: 'Quanto(s)?', spoken: 'بِكَمْ هٰذَا؟ (quanto custa isso?). Egito: بِكَام؟', level: 1 },
  // Números
  { cat: 'numeros', ar: 'صِفْرٌ (٠)', plain: 'صفر', tr: 'ṣifr', pt: '0 — zero', spoken: 'Dígito árabe oriental: ٠', level: 1 },
  { cat: 'numeros', ar: 'وَاحِدٌ (١)', plain: 'واحد', tr: 'wāḥid', pt: '1 — um', spoken: 'Feminino: وَاحِدَة (wāḥda).', level: 1 },
  { cat: 'numeros', ar: 'اِثْنَانِ (٢)', plain: 'اثنان', tr: 'ithnān', pt: '2 — dois', spoken: 'Na fala: تْنَيْن (tnēn).', level: 1 },
  { cat: 'numeros', ar: 'ثَلَاثَةٌ (٣)', plain: 'ثلاثة', tr: 'thalātha', pt: '3 — três', spoken: 'Na fala: talāta.', level: 1 },
  { cat: 'numeros', ar: 'أَرْبَعَةٌ (٤)', plain: 'أربعة', tr: 'arbaʿa', pt: '4 — quatro', spoken: 'Universal: arbaʿa.', level: 1 },
  { cat: 'numeros', ar: 'خَمْسَةٌ (٥)', plain: 'خمسة', tr: 'khamsa', pt: '5 — cinco', spoken: 'Universal: khamsa.', level: 1 },
  { cat: 'numeros', ar: 'سِتَّةٌ (٦)', plain: 'ستة', tr: 'sitta', pt: '6 — seis', spoken: 'Universal: sitta.', level: 1 },
  { cat: 'numeros', ar: 'سَبْعَةٌ (٧)', plain: 'سبعة', tr: 'sabʿa', pt: '7 — sete', spoken: 'Universal: sabʿa.', level: 1 },
  { cat: 'numeros', ar: 'ثَمَانِيَةٌ (٨)', plain: 'ثمانية', tr: 'thamāniya', pt: '8 — oito', spoken: 'Na fala: tamānya.', level: 1 },
  { cat: 'numeros', ar: 'تِسْعَةٌ (٩)', plain: 'تسعة', tr: 'tisʿa', pt: '9 — nove', spoken: 'Universal: tisʿa.', level: 1 },
  { cat: 'numeros', ar: 'عَشَرَةٌ (١٠)', plain: 'عشرة', tr: 'ʿashara', pt: '10 — dez', spoken: 'Universal: ʿashara.', level: 1 },
  { cat: 'numeros', ar: 'عِشْرُونَ (٢٠)', plain: 'عشرون', tr: 'ʿishrūn', pt: '20 — vinte', spoken: 'Na fala: ʿishrīn.', level: 2 },
  { cat: 'numeros', ar: 'خَمْسُونَ (٥٠)', plain: 'خمسون', tr: 'khamsūn', pt: '50 — cinquenta', spoken: 'Na fala: khamsīn.', level: 2 },
  { cat: 'numeros', ar: 'مِائَةٌ (١٠٠)', plain: 'مائة', tr: 'miʾa', pt: '100 — cem', spoken: 'Na fala: miyya.', level: 2 },
  { cat: 'pessoas', ar: 'أَبٌ / أُمٌّ', plain: 'أب / أم', tr: 'ab / umm', pt: 'Pai / Mãe', spoken: 'Meu pai: أَبِي (abī) · Minha mãe: أُمِّي (ummī).', level: 1 },
  { cat: 'pessoas', ar: 'أَخٌ / أُخْتٌ', plain: 'أخ / أخت', tr: 'akh / ukht', pt: 'Irmão / Irmã', spoken: 'Meu irmão: أَخِي / akhūya.', level: 1 },
  { cat: 'adjetivos', ar: 'الْيَوْمَ', plain: 'اليوم', tr: 'al-yawm', pt: 'Hoje', spoken: 'Universal: il-yōm.', level: 1 },
  { cat: 'adjetivos', ar: 'غَدًا', plain: 'غدا', tr: 'ghadan', pt: 'Amanhã', spoken: 'Na fala: بُكْرَا (bukrā).', level: 1 },
  { cat: 'adjetivos', ar: 'غَالِي / رَخِيص', plain: 'غالي / رخيص', tr: 'ghālī / rakhīṣ', pt: 'Caro / Barato', spoken: 'Essencial no souq!', level: 2 },
  { cat: 'lugares', ar: 'فُنْدُقٌ', plain: 'فندق', tr: 'funduq', pt: 'Hotel', spoken: 'Universal: funduq / funduʾ.', level: 2 },
  { cat: 'lugares', ar: 'مِصْرُ', plain: 'مصر', tr: 'miṣr', pt: 'Egito', spoken: 'Na fala: maṣr.', level: 1 },
  { cat: 'lugares', ar: 'لُبْنَانُ', plain: 'لبنان', tr: 'lubnān', pt: 'Líbano', spoken: 'Universal: libnān / lubnān.', level: 1 },
  { cat: 'lugares', ar: 'الْمَغْرِبُ', plain: 'المغرب', tr: 'al-maghrib', pt: 'Marrocos', spoken: 'Também significa “pôr do sol / oeste”.', level: 2 },
  { cat: 'adjetivos', ar: 'أَمْسِ', plain: 'أمس', tr: 'amsi', pt: 'Ontem', spoken: 'Na fala: مْبَارِح (mbāriḥ).', level: 2 },
  { cat: 'adjetivos', ar: 'جَدِيدٌ', plain: 'جديد', tr: 'jadīd', pt: 'Novo', spoken: 'Fem.: جَدِيدَة (jadīda). Egito: gidīd.', level: 1 },
  { cat: 'adjetivos', ar: 'رَخِيصٌ', plain: 'رخيص', tr: 'rakhīṣ', pt: 'Barato', spoken: 'Oposto de غَالِي (caro).', level: 2 },
  // Vocabulário-base U1–U4 (v7.1 — ritmo acelerado)
  { cat: 'lugares', ar: 'دَار', plain: 'دار', tr: 'dār', pt: 'Lar / casa', spoken: 'Muito comum em expressões e nomes de bairros.', level: 1 },
  { cat: 'lugares', ar: 'دُور', plain: 'دور', tr: 'dūr', pt: 'Casas / lares', spoken: 'Plural de دَار (lar / casa).', level: 1 },
  { cat: 'adjetivos', ar: 'وَرْدٌ', plain: 'ورد', tr: 'ward', pt: 'Rosas / flores', spoken: 'Também dá origem a nomes próprios femininos.', level: 1 },
  { cat: 'verbos', ar: 'زَارَ', plain: 'زار', tr: 'zāra', pt: 'Ele visitou', spoken: 'Da raiz ز-و-ر (visitar).', level: 1 },
  { cat: 'lugares', ar: 'بَاب', plain: 'باب', tr: 'bāb', pt: 'Porta', spoken: 'Masculino em árabe (الْبَابُ كَبِيرٌ).', level: 1 },
  { cat: 'adjetivos', ar: 'بَارِدٌ', plain: 'بارد', tr: 'bārid', pt: 'Frio', spoken: 'Ex.: مَاءٌ بَارِدٌ (água fria).', level: 1 },
  { cat: 'comida', ar: 'تُوتٌ', plain: 'توت', tr: 'tūt', pt: 'Amora', spoken: 'Universal: tūt.', level: 1 },
  { cat: 'adjetivos', ar: 'نُورٌ', plain: 'نور', tr: 'nūr', pt: 'Luz', spoken: 'Muito usado como nome próprio e em صَبَاحُ النُّورِ.', level: 1 },
  { cat: 'adjetivos', ar: 'نَارٌ', plain: 'نار', tr: 'nār', pt: 'Fogo', spoken: 'Universal: nār.', level: 1 },
  { cat: 'pessoas', ar: 'بِنْتٌ', plain: 'بنت', tr: 'bint', pt: 'Menina / filha', spoken: 'Universal: bint.', level: 1 },
  { cat: 'comida', ar: 'تِينٌ', plain: 'تين', tr: 'tīn', pt: 'Figo', spoken: 'Fruta clássica do Mediterrâneo e Oriente Médio.', level: 1 },
  { cat: 'lugares', ar: 'دَرْسٌ', plain: 'درس', tr: 'dars', pt: 'Lição / aula', spoken: 'Plural: دُرُوس (durūs).', level: 1 },
  { cat: 'lugares', ar: 'بَحْرٌ', plain: 'بحر', tr: 'baḥr', pt: 'Mar', spoken: 'Universal: baḥr.', level: 1 },
  { cat: 'adjetivos', ar: 'تَاجٌ', plain: 'تاج', tr: 'tāj', pt: 'Coroa', spoken: 'Universal: tāj.', level: 1 },
  { cat: 'adjetivos', ar: 'لَيْلٌ', plain: 'ليل', tr: 'layl', pt: 'Noite', spoken: 'Na fala: lēl.', level: 1 },
  { cat: 'lugares', ar: 'جَبَلٌ', plain: 'جبل', tr: 'jabal', pt: 'Montanha', spoken: 'Egito: gabal.', level: 1 },
  { cat: 'cumprimentos', ar: 'سَلَامٌ', plain: 'سلام', tr: 'salām', pt: 'Paz', spoken: 'Base de السَّلَامُ عَلَيْكُمْ.', level: 1 },
  { cat: 'adjetivos', ar: 'شَمْسٌ', plain: 'شمس', tr: 'shams', pt: 'Sol', spoken: 'Feminino em árabe!', level: 1 },
  { cat: 'comida', ar: 'لَحْمٌ', plain: 'لحم', tr: 'laḥm', pt: 'Carne', spoken: 'Na fala: laḥma.', level: 1 },
  { cat: 'comida', ar: 'مِلْحٌ', plain: 'ملح', tr: 'milḥ', pt: 'Sal', spoken: 'Universal: milḥ.', level: 1 },
  { cat: 'cumprimentos', ar: 'صَبَاحٌ', plain: 'صباح', tr: 'ṣabāḥ', pt: 'Manhã', spoken: 'Base de صَبَاحُ الْخَيْرِ.', level: 1 },
  { cat: 'pessoas', ar: 'ضَيْفٌ', plain: 'ضيف', tr: 'ḍayf', pt: 'Hóspede', spoken: 'Na fala: ḍēf.', level: 1 },
  { cat: 'lugares', ar: 'طَرِيقٌ', plain: 'طريق', tr: 'ṭarīq', pt: 'Caminho', spoken: 'Egito/Levante urbano: ṭarīʾ.', level: 1 },
  { cat: 'adjetivos', ar: 'نَظَرٌ', plain: 'نظر', tr: 'naẓar', pt: 'Olhar / visão', spoken: 'Muito usado em expressões.', level: 1 },
  { cat: 'pessoas', ar: 'عَرَبِيٌّ', plain: 'عربي', tr: 'ʿarabī', pt: 'Árabe', spoken: 'Fem.: عَرَبِيَّة (ʿarabiyya).', level: 1 },
  { cat: 'lugares', ar: 'غَرْبٌ', plain: 'غرب', tr: 'gharb', pt: 'Oeste', spoken: 'Oposto de شَرْق (leste).', level: 1 },
  { cat: 'comida', ar: 'فِنْجَانٌ', plain: 'فنجان', tr: 'finjān', pt: 'Xícara', spoken: 'Xícara tradicional de café árabe.', level: 1 },
  { cat: 'lugares', ar: 'قَلَمٌ', plain: 'قلم', tr: 'qalam', pt: 'Caneta', spoken: 'Egito/Levante urbano: ʾalam.', level: 1 },
  { cat: 'adjetivos', ar: 'قَمَرٌ', plain: 'قمر', tr: 'qamar', pt: 'Lua', spoken: 'Egito/Levante urbano: ʾamar.', level: 1 },
  { cat: 'lugares', ar: 'كِتَابٌ', plain: 'كتاب', tr: 'kitāb', pt: 'Livro', spoken: 'Plural: كُتُب (kutub).', level: 1 },
  { cat: 'lugares', ar: 'نَهْرٌ', plain: 'نهر', tr: 'nahr', pt: 'Rio', spoken: 'Universal: nahr.', level: 1 }
];

const AR_ROOTS = [
  {
    id: 'ktb', letters: ['ك', 'ت', 'ب'], tr: 'k-t-b', meaning: 'ideia de escrever / registrar',
    words: [
      { ar: 'كَتَبَ', tr: 'kataba', pt: 'ele escreveu', pattern: 'CaCaCa (verbo)', spoken: 'Mesmo na fala: katab.' },
      { ar: 'كِتَابٌ', tr: 'kitāb', pt: 'livro', pattern: 'CiCāC (objeto)', spoken: 'Plural quebrado: كُتُب (kutub).' },
      { ar: 'كَاتِبٌ', tr: 'kātib', pt: 'escritor(a)', pattern: 'CāCiC (agente)', spoken: 'Quem pratica a ação.' },
      { ar: 'مَكْتَبٌ', tr: 'maktab', pt: 'escritório / mesa', pattern: 'maCCaC (lugar)', spoken: 'Prefixo مَـ indica lugar!' },
      { ar: 'مَكْتَبَةٌ', tr: 'maktaba', pt: 'biblioteca / livraria', pattern: 'maCCaCa (lugar fem.)', spoken: 'Muito comum no dia a dia.' }
    ]
  },
  {
    id: 'drs', letters: ['د', 'ر', 'س'], tr: 'd-r-s', meaning: 'ideia de estudar / aprender',
    words: [
      { ar: 'دَرَسَ', tr: 'darasa', pt: 'ele estudou', pattern: 'CaCaCa (verbo)', spoken: 'Na fala: daras.' },
      { ar: 'دَرْسٌ', tr: 'dars', pt: 'lição / aula', pattern: 'CaCC (substantivo)', spoken: 'Plural: دُرُوس (durūs).' },
      { ar: 'مَدْرَسَةٌ', tr: 'madrasa', pt: 'escola', pattern: 'maCCaCa (lugar)', spoken: 'Universal: madrasa.' },
      { ar: 'مُدَرِّسٌ', tr: 'mudarris', pt: 'professor(a)', pattern: 'muCaCCiC (agente)', spoken: 'Fem.: مُدَرِّسَة (mudarrisa).' },
      { ar: 'دِرَاسَةٌ', tr: 'dirāsa', pt: 'estudo (processo)', pattern: 'CiCāCa (maṣdar)', spoken: 'Ex.: دِرَاسَة الْعَرَبِيَّة.' }
    ]
  },
  {
    id: 'slm', letters: ['س', 'ل', 'م'], tr: 's-l-m', meaning: 'ideia de paz / integridade / segurança',
    words: [
      { ar: 'سَلَامٌ', tr: 'salām', pt: 'paz', pattern: 'CaCāC', spoken: 'Base de السَّلَامُ عَلَيْكُمْ.' },
      { ar: 'سَلَامَةٌ', tr: 'salāma', pt: 'segurança / saúde', pattern: 'CaCāCa', spoken: 'مَعَ السَّلَامَة (tchau).' },
      { ar: 'إِسْلَامٌ', tr: 'islām', pt: 'entrega / Islã', pattern: 'iCCāC', spoken: 'Forma verbal IV.' },
      { ar: 'مُسْلِمٌ', tr: 'muslim', pt: 'muçulmano (o que se entrega)', pattern: 'muCCiC', spoken: 'Fem.: مُسْلِمَة.' },
      { ar: 'سَلِيمٌ', tr: 'salīm', pt: 'são / seguro / intacto', pattern: 'CaCīC (adjetivo)', spoken: 'Nome próprio muito comum.' }
    ]
  },
  {
    id: '3lm', letters: ['ع', 'ل', 'م'], tr: 'ʿ-l-m', meaning: 'ideia de saber / conhecimento / ciência',
    words: [
      { ar: 'عَلِمَ', tr: 'ʿalima', pt: 'ele soube', pattern: 'CaCiCa (verbo)', spoken: 'Na fala prefere-se عَرَف (ʿaraf).' },
      { ar: 'عِلْمٌ', tr: 'ʿilm', pt: 'ciência / conhecimento', pattern: 'CiCC', spoken: 'Plural: عُلُوم (ʿulūm).' },
      { ar: 'عَالِمٌ', tr: 'ʿālim', pt: 'cientista / sábio', pattern: 'CāCiC (agente)', spoken: 'Também significa "mundo" (عَالَم).' },
      { ar: 'مُعَلِّمٌ', tr: 'muʿallim', pt: 'professor / mestre', pattern: 'muCaCCiC', spoken: 'Usado carinhosamente como "chefe/mestre".' },
      { ar: 'مَعْلُومَاتٌ', tr: 'maʿlūmāt', pt: 'informações', pattern: 'maCCūCāt', spoken: 'مَعْلُوم = conhecido/claro!' }
    ]
  },
  {
    id: 'shrb', letters: ['ش', 'ر', 'ب'], tr: 'sh-r-b', meaning: 'ideia de beber / bebida',
    words: [
      { ar: 'شَرِبَ', tr: 'shariba', pt: 'ele bebeu', pattern: 'CaCiCa (verbo)', spoken: 'Na fala: shirib.' },
      { ar: 'شَرَابٌ', tr: 'sharāb', pt: 'bebida / xarope', pattern: 'CaCāC', spoken: 'Origem da palavra "xarope"!' },
      { ar: 'مَشْرُوبٌ', tr: 'mashrūb', pt: 'bebida (servida)', pattern: 'maCCūC (particípio)', spoken: 'مَشْرُوبَات = menu de bebidas.' },
      { ar: 'شَارِبٌ', tr: 'shārib', pt: 'quem bebe / bigode', pattern: 'CāCiC', spoken: 'Plural: شَوَارِب.' },
      { ar: 'مَشْرَبٌ', tr: 'mashrab', pt: 'fonte / bebedouro', pattern: 'maCCaC (lugar)', spoken: 'Mesmo padrão de مَكْتَب.' }
    ]
  },
  {
    id: '3ml', letters: ['ع', 'م', 'ل'], tr: 'ʿ-m-l', meaning: 'ideia de fazer / trabalhar / ação',
    words: [
      { ar: 'عَمِلَ', tr: 'ʿamila', pt: 'ele trabalhou / fez', pattern: 'CaCiCa (verbo)', spoken: 'Na fala: عَمَل (ʿamal = ele fez).' },
      { ar: 'عَمَلٌ', tr: 'ʿamal', pt: 'trabalho / ação', pattern: 'CaCaC', spoken: 'Na fala também شُغْل (shughl).' },
      { ar: 'عَامِلٌ', tr: 'ʿāmil', pt: 'trabalhador / fator', pattern: 'CāCiC (agente)', spoken: 'Plural: عُمَّال (ʿummāl).' },
      { ar: 'مَعْمَلٌ', tr: 'maʿmal', pt: 'laboratório / oficina', pattern: 'maCCaC (lugar)', spoken: 'Literalmente: lugar onde se faz.' },
      { ar: 'عُمْلَةٌ', tr: 'ʿumla', pt: 'moeda / divisa', pattern: 'CuCCa', spoken: 'Ex.: عُمْلَة البَرَازِيل (Real).' }
    ]
  }
];
