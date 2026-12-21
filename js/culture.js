// Cultura Árabe v5.3 — 20 Cognatos em Português, 10 Provérbios, 10 Cartões de Cultura & Mapa de Dialetos
const UNIT_THEMES = {
  1: { cls: 'unit-1', ar: 'حُرُوف', emblem: 'أ', sub: 'A porta de entrada: o alfabeto, o ritmo RTL e a elegância das 4 formas', note: 'Na tradição árabe, a caligrafia (خَطّ) é considerada a mais nobre das artes visuais — cada traço carrega equilíbrio e proporção.' },
  2: { cls: 'unit-2', ar: 'قِرَاءَة', emblem: 'ا', sub: 'Dando voz às consoantes: harakat, vogais longas e letras solares', note: 'As vogais curtas nasceram no século VII para preservar a pronúncia exata do Alcorão e facilitar o ensino.' },
  3: { cls: 'unit-3', ar: 'مُحَادَثَة', emblem: 'م', sub: 'Do café com cardamomo às conversas de rua: cumprimentos e pedidos', note: 'Oferecer café ou chá a um visitante é regra sagrada de hospitalidade (ضِيَافَة) em todo o mundo árabe.' },
  4: { cls: 'unit-4', ar: 'جُذُور', emblem: 'ج', sub: 'O coração lógico do idioma: raízes de 3 letras, verbos e negação viva', note: 'Dominar o sistema de raízes é como ganhar um mapa geométrico: uma família de 3 letras desbloqueia dezenas de palavras.' }
};

const AR_COGNATES = [
  { ar: 'السُّكَّر', tr: 'as-sukkar', pt: 'Açúcar', origin: 'Al-Andalus (Ibéria)', note: 'O artigo “al-” fundiu-se ao som solar “as-” e virou o “a-” inicial em português.' },
  { ar: 'الزَّيْت', tr: 'az-zayt', pt: 'Azeite', origin: 'Al-Andalus (Ibéria)', note: 'Literalmente “o óleo” (de oliva). Em árabe moderno, زيت serve para qualquer óleo.' },
  { ar: 'المِخَدَّة', tr: 'al-mikhadda', pt: 'Almofada', origin: 'Al-Andalus (Ibéria)', note: 'Da raiz خ-د (bochecha) — o lugar onde se apoia o rosto!' },
  { ar: 'قَهْوَة', tr: 'qahwa', pt: 'Café', origin: 'Iêmen / Império Otomano', note: 'O termo viajou do Iêmen para a Turquia (kahve), Europa e voltou ao português.' },
  { ar: 'صِفْر', tr: 'ṣifr', pt: 'Zero / Cifra', origin: 'Matemática Islâmica', note: 'Significa “vazio” — popularizado na Europa por matemáticos árabes.' },
  { ar: 'الْجَبْر', tr: 'al-jabr', pt: 'Álgebra', origin: 'Al-Khwārizmī (Bagdá)', note: 'Título do livro clássico de Al-Khwārizmī (“reunião de partes quebradas”).' },
  { ar: 'إِنْ شَاءَ الله', tr: 'in shāʾa llāh', pt: 'Oxalá', origin: 'Al-Andalus (Ibéria)', note: 'Veio direto da expressão árabe “se Deus quiser” — usada até hoje o tempo todo!' },
  { ar: 'أَمِيرُ الْبَحْر', tr: 'amīr al-baḥr', pt: 'Almirante', origin: 'Mediterrâneo', note: 'Literalmente “comandante do mar” — de amīr (emir/chefe) + baḥr (mar).' },
  { ar: 'الْقُطْن', tr: 'al-quṭn', pt: 'Algodão', origin: 'Comércio Mediterrâneo', note: 'Mais um exemplo clássico em que o artigo definido “al-” veio junto com o substantivo.' },
  { ar: 'اللَّيْمُون', tr: 'al-laymūn', pt: 'Limão', origin: 'Rota das Especiarias', note: 'Uma das palavras árabes que se espalhou quase sem mudar de som por todo o mundo.' },
  { ar: 'الْقَصْر', tr: 'al-qaṣr', pt: 'Alcácer', origin: 'Al-Andalus (Ibéria)', note: 'Significa “castelo” ou “palácio fortificado” — deu nome a várias cidades ibéricas.' },
  { ar: 'الْمَخْزَن', tr: 'al-makhzan', pt: 'Armazém', origin: 'Comércio Mediterrâneo', note: 'Da raiz خ-ز-ن (guardar) — literalmente “lugar de estoque/tesouro”.' },
  { ar: 'الشَّطْرَنْج', tr: 'ash-shaṭranj', pt: 'Xadrez', origin: 'Pérsia / Bagdá', note: 'Chegou à Península Ibérica com o artigo e a pronúncia chiada de ش.' },
  { ar: 'الْكُحُول', tr: 'al-kuḥūl', pt: 'Álcool', origin: 'Alquimia Islâmica', note: 'Originalmente designava um pó finíssimo (kohl) usado nos olhos e em destilações.' },
  { ar: 'النَّارَنْج', tr: 'an-nāranj', pt: 'Laranja', origin: 'Rota das Especiarias', note: 'Viajou da Índia e Pérsia pelo árabe até o português (com troca de n por l).' },
  { ar: 'الزَّعْفَرَان', tr: 'az-zaʿfarān', pt: 'Açafrão', origin: 'Al-Andalus (Ibéria)', note: 'Uma das especiarias mais preciosas das rotas entre Oriente Médio e Ibéria.' },
  { ar: 'الْغَزَال', tr: 'al-ghazāl', pt: 'Gazela', origin: 'Norte da África', note: 'Chegou às línguas europeias mantendo o som suave da consoante غ.' },
  { ar: 'الْحِنَّاء', tr: 'al-ḥinnāʾ', pt: 'Hena', origin: 'Oriente Médio / Magreb', note: 'Planta usada há milênios para pintura natural das mãos em festas e casamentos.' },
  { ar: 'الرُّزّ', tr: 'ar-ruzz', pt: 'Arroz', origin: 'Al-Andalus (Ibéria)', note: 'Artigo solar “ar-” fundido ao ر de ruzz — idêntico à pronúncia moderna no Brasil!' },
  { ar: 'التَّعْرِيفَة', tr: 'at-taʿrīfa', pt: 'Tarifa', origin: 'Comércio Mediterrâneo', note: 'Significava “tabela oficial de taxas / definição de preço” nos portos.' }
];

const AR_PROVERBS = [
  { ar: 'مَنْ جَدَّ وَجَدَ', tr: 'man jadda wajada', literal: 'Quem se esforçou, encontrou.', meaning: 'Esforço constante sempre traz resultado — ótimo lema para aprender o alfabeto!' },
  { ar: 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ', tr: 'aṣ-ṣabru miftāḥu l-faraj', literal: 'A paciência é a chave do alívio.', meaning: 'Com calma e consistência, os sons e formas difíceis ficam naturais.' },
  { ar: 'خَيْرُ الْكَلَامِ مَا قَلَّ وَدَلَّ', tr: 'khayru l-kalāmi mā qalla wa dalla', literal: 'A melhor fala é a que é pouca e indica.', meaning: 'Clareza e concisão valem mais que falar muito.' },
  { ar: 'الْجَارُ قَبْلَ الدَّارِ', tr: 'al-jāru qabla d-dār', literal: 'O vizinho antes da casa.', meaning: 'Valorize primeiro as pessoas e a comunidade ao seu redor.' },
  { ar: 'اطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ', tr: 'uṭlubū l-ʿilma mina l-mahdi ilā l-laḥd', literal: 'Buscai o conhecimento do berço ao túmulo.', meaning: 'Aprender é uma jornada para a vida inteira.' },
  { ar: 'الْوَقْتُ كَالسَّيْفِ', tr: 'al-waqtu ka-s-sayf', literal: 'O tempo é como a espada.', meaning: 'Use bem cada dia de estudo — o tempo não espera.' },
  { ar: 'فِي التَّأَنِّي السَّلَامَةُ', tr: 'fī t-taʾannī s-salāma', literal: 'Na calma está a segurança.', meaning: 'Ir devagar e bem feito (como 1 letra por vez) evita tropeços.' },
  { ar: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ', tr: 'al-kalimatu ṭ-ṭayyibatu ṣadaqa', literal: 'Uma boa palavra é um ato de generosidade.', meaning: 'Gentileza no jeito de falar abre portas em qualquer cultura.' },
  { ar: 'الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ', tr: 'al-ʿaqlu s-salīmu fī l-jismi s-salīm', literal: 'Mente sã em corpo são.', meaning: 'Equilíbrio entre descanso, saúde e aprendizado.' },
  { ar: 'رُبَّ أَخٍ لَمْ تَلِدْهُ أُمُّكَ', tr: 'rubba akhin lam talidhu ummuka', literal: 'Muitos irmãos não nasceram da sua mãe.', meaning: 'Verdadeiras amizades valem tanto quanto laços de família.' }
];

const AR_CULTURE_CARDS = [
  { icon: 'cup', title: 'Hospitalidade & Café com Cardamomo', ar: 'ضِيَافَة', body: 'Receber bem (ضِيَافَة) é um valor central. Em visitas, costuma-se servir café árabe aromatizado com cardamomo ou chá com hortelã (شَاي بِالنَّعْنَاع). Recusar imediatamente pode soar seco — aceitar ao menos um gole é sinal de carinho.' },
  { icon: 'spark', title: 'Caligrafia & Geometria', ar: 'خَطّ وَزَخْرَفَة', body: 'Como a arte clássica islâmica privilegia padrões geométricos infinitos (estrelas de 8 pontas, zellij) e escrita artística, as próprias letras árabes viraram arquitetura em palácios, pátios e azulejos.' },
  { icon: 'handshake', title: 'A Arte de Cumprimentar', ar: 'تَحِيَّة', body: 'Na cultura árabe, ir direto ao assunto antes de perguntar pela saúde e pela família soa apressado. Reserve sempre alguns segundos para dizer السَّلَامُ عَلَيْكُمْ ou صَبَاحُ الْخَيْرِ e esperar a resposta poética.' },
  { icon: 'hands', title: 'Mão Direita & Mesa Compartilhada', ar: 'مَائِدَة', body: 'Tradicionalmente, cumpre-se entregar objetos, cumprimentar e comer com a mão direita. Refeições são momentos coletivos: dizer صِحَّة وَعَافِيَة (ṣiḥḥa wa ʿāfiya — “saúde e bem-estar”) equivale ao nosso “bom apetite”.' },
  { icon: 'arch', title: 'Azulejos Zellij & Pátios Frescos', ar: 'فِنَاء', body: 'De Córdoba e Granada a Fez e Damasco, pátios internos com fonte central e azulejos geométricos criavam frescor no calor e convidavam à conversa — inspiração direta da paleta esmeralda, turquesa e dourado deste Hub.' },
  { icon: 'chat', title: 'MSA × Dialetos na Vida Real', ar: 'فُصْحَى وَعَامِّيَّة', body: 'O árabe funciona em diglossia: o MSA (فُصْحَى) é lido em livros, notícias e discursos em todos os 22 países árabes; já os dialetos (عَامِّيَّة) como Levantino e Egípcio são a voz calorosa das ruas, músicas e famílias.' },
  { icon: 'bag', title: 'O Souq & a Arte de Negociar', ar: 'السُّوق', body: 'No mercado tradicional, negociar não é confronto — é conversa. Comece sempre cumprimentando, sorria ao dizer غَالِي شُوَيَّة (“um pouco caro”) e feche com طَيِّبْ e شُكْرًا!' },
  { icon: 'moon', title: 'Calendário Lunar & Ramadã', ar: 'رَمَضَان', body: 'O calendário islâmico segue as fases da lua (12 meses de 29–30 dias). Durante o Ramadã, o fim do dia reúne famílias e vizinhos ao pôr do sol no ifṭār — muitas vezes começando com tâmaras (تَمْر) e água.' },
  { icon: 'music', title: 'Oud, Maqam & Poesia Oral', ar: 'مُوسِيقَى', body: 'O oud (الْعُود — origem da palavra “alaúde”!) e os modos musicais (maqām) acompanham a poesia clássica e moderna. Ouvir músicas em árabe é uma das formas mais gostosas de treinar ritmo e pronúncia.' },
  { icon: 'globe', title: 'Expressões Culturais no Dia a Dia', ar: 'مَا شَاءَ الله', body: 'Frases como إِنْ شَاءَ الله (para planos), مَا شَاءَ الله (para admirar algo bonito) e الْحَمْدُ لِلَّه (gratidão / “tudo bem”) são usadas culturalmente por falantes de todas as religiões em todo o mundo árabe.' }
];

const AR_DIALECT_MAP = [
  { pt: 'Como estás? / Tudo bem?', msa: 'كيف حالك؟', trMsa: 'kayfa haluk?', eg: 'إزيك؟', trEg: 'izzayyak?', lev: 'كيفك؟', trLev: 'kifak?', gulf: 'شلونك؟', trGulf: 'shlonak?' },
  { pt: 'Eu quero', msa: 'أريد', trMsa: 'urid', eg: 'عايز / عايزة', trEg: 'ayiz / ayza', lev: 'بدي', trLev: 'baddi', gulf: 'أبي / أبا', trGulf: 'abi / aba' },
  { pt: 'Onde?', msa: 'أين؟', trMsa: 'ayna?', eg: 'فين؟', trEg: 'fen?', lev: 'وين؟', trLev: 'wen?', gulf: 'وين؟', trGulf: 'wen?' },
  { pt: 'O quê?', msa: 'ماذا؟', trMsa: 'madha?', eg: 'إيه؟', trEg: 'eh?', lev: 'شو؟', trLev: 'shu?', gulf: 'شنهو؟ / إيش؟', trGulf: 'shinhu? / esh?' },
  { pt: 'Bom / Ótimo', msa: 'جيد / ممتاز', trMsa: 'jayyid / mumtaz', eg: 'كويس', trEg: 'kuwayyis', lev: 'منيح', trLev: 'mnih', gulf: 'زين', trGulf: 'zen' },
  { pt: 'Amanhã', msa: 'غدا', trMsa: 'ghadan', eg: 'بكرة', trEg: 'bukra', lev: 'بكرا', trLev: 'bukra', gulf: 'باجر', trGulf: 'bachir' },
  { pt: 'Café', msa: 'قهوة', trMsa: 'qahwa', eg: 'قهوة', trEg: 'ahwa', lev: 'قهوة', trLev: 'ahwe', gulf: 'قهوة', trGulf: 'gahwa' }
];

function getDailyProverb() {
  const day = Math.floor(Date.now() / 86400000);
  return AR_PROVERBS[day % AR_PROVERBS.length];
}

function renderCultureTab() {
  const box = $('cultContent');
  if (!box) return;
  box.innerHTML = `
    <div class="doc-block">
      <div class="card-hd">
        <h3>Palavras do Português que nasceram no Árabe</h3>
        <span class="pill">${AR_COGNATES.length} cognatos</span>
      </div>
      <div class="cult-grid">
        ${AR_COGNATES.map(c => `
          <div class="cognate-card">
            <div class="card-hd"><span class="ar ar-md">${c.ar}</span>${audioBtn(c.ar, '')}</div>
            <div class="cog-pt"><b>${c.pt}</b> <span class="tr">${c.tr}</span></div>
            <p class="muted-txt" style="font-size:12.5px">${c.note}</p>
            <span class="q-src">${c.origin}</span>
          </div>`).join('')}
      </div>
    </div>

              <div class="doc-block">
            <div class="card-hd">
              <h3>Mapa Comparativo de Dialetos (MSA × Rua)</h3>
              <span class="pill">${AR_DIALECT_MAP.length} expressões</span>
            </div>
            <div class="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Português</th>
                    <th class="th-ar-lg">MSA (Fusha)</th>
                    <th>Egípcio</th>
                    <th>Levantino</th>
                    <th>Golfo</th>
                    <th>Áudio</th>
                  </tr>
                </thead>
                <tbody>
                  ${AR_DIALECT_MAP.map(d => `
                    <tr>
                      <td><b>${d.pt}</b></td>
                      <td class="td-ar-lg">
                        <span class="ar">${d.msa}</span>
                        <div class="tr">${d.trMsa}</div>
                      </td>
                      <td>
                        <span class="ar">${d.eg}</span>
                        <div class="tr">${d.trEg}</div>
                      </td>
                      <td>
                        <span class="ar">${d.lev}</span>
                        <div class="tr">${d.trLev}</div>
                      </td>
                      <td>
                        <span class="ar">${d.gulf}</span>
                        <div class="tr">${d.trGulf}</div>
                      </td>
                      <td>${audioBtn(d.msa, '')}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

    <div class="doc-block">
      <div class="card-hd">
        <h3>Provérbios Árabes Clássicos (أَمْثَال)</h3>
        <span class="pill">${AR_PROVERBS.length} provérbios</span>
      </div>
      <div class="col" style="gap:10px">
        ${AR_PROVERBS.map(p => `
          <div class="proverb-card">
            <div class="card-hd"><span class="ar ar-lg">${p.ar}</span>${audioBtn(p.ar, 'Ouvir')}</div>
            <div class="tr">${p.tr}</div>
            <div style="font-size:13.5px;color:var(--tx)"><b>Literal:</b> “${p.literal}”</div>
            <p class="muted-txt" style="font-size:13px">${p.meaning}</p>
          </div>`).join('')}
      </div>
    </div>

    <div class="doc-block">
      <div class="card-hd">
        <h3>Cultura, Etiqueta &amp; Cotidiano</h3>
        <span class="pill">${AR_CULTURE_CARDS.length} temas</span>
      </div>
      <div class="cult-grid">
        ${AR_CULTURE_CARDS.map(k => `
          <div class="etiquette-card">
            <div class="card-hd"><span class="cult-ico">${iconSvg(k.icon)}</span><span class="ar ar-md" style="color:var(--gold)">${k.ar}</span></div>
            <h4>${k.title}</h4>
            <p class="muted-txt" style="font-size:13px;line-height:1.6">${k.body}</p>
          </div>`).join('')}
      </div>
    </div>`;
}
