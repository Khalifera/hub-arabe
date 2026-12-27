// Laboratório de Árabe — 5 Modos Interativos
const LAB_STATE = {
  mode: 'builder',
  word: 'كِتَابٌ',
  quizFilter: 'all',
  quizType: 'sound',
  quizCur: null,
  quizOk: 0,
  quizTot: 0,
  quizStreak: 0,
  readIdx: 0,
  readLevel: 'all',
  readShowHarak: true,
  readShowTr: true,
  readShowSpoken: true,
  drawLetterIdx: 1, // Bāʾ
  drawForm: 'iso',
  drawGuide: true,
  rootId: 'ktb'
};

const BUILDER_PRESETS = [
  ['كِتَابٌ', 'livro'], ['مَرْحَبًا', 'olá'], ['بَيْتٌ', 'casa'], ['دَرْسٌ', 'lição'],
  ['قَهْوَةٌ', 'café'], ['سَلَامٌ', 'paz'], ['مَدْرَسَةٌ', 'escola']
];

const READ_DECK = AR_VOCAB.filter(v => !v.ar.includes('/') && !v.ar.includes('('));

function getReadMastered() {
  try { return JSON.parse(localStorage.getItem('hub_ar_read_v1') || '{}'); }
  catch (e) { return {}; }
}

function updLabScore() {
  const el = $('labScore');
  if (el) el.textContent = `${LAB_STATE.quizOk}/${LAB_STATE.quizTot}`;
}

function openLab(mode = 'builder') {
  if (typeof openPracticeTool === 'function') { openPracticeTool(mode); return; }
  setTab('practice');
  setLabMode(mode);
}

function setLabMode(mode) {
  LAB_STATE.mode = mode;
  const sel = $('labMode');
  if (sel) sel.value = mode;
  renderLab();
}

function renderLab() {
  const m = LAB_STATE.mode;
  const titles = {
    builder: 'Construtor de Palavras',
    quiz: 'Quiz de Alfabeto & Formas',
    reading: 'Leitura com/sem Harakat',
    draw: 'Caderno de Caligrafia',
    roots: 'Explorador de Raízes'
  };
  if ($('labTitle')) $('labTitle').textContent = titles[m] || 'Laboratório';
  updLabScore();
  if (m === 'builder') renderLabBuilder();
  else if (m === 'quiz') renderLabQuiz();
  else if (m === 'reading') renderLabReading();
  else if (m === 'draw') renderLabDraw();
  else if (m === 'roots') renderLabRoots();
}

// ==================== 1. CONSTRUTOR DE PALAVRAS ====================
function renderLabBuilder() {
  const ctrls = $('labCtrls');
  ctrls.innerHTML = `
    <label><span>Palavra Árabe</span><input id="bldIn" class="ar-input" style="font-size:20px" dir="rtl" value="${LAB_STATE.word}" oninput="setBuilderWord(this.value)"/></label>
    <div class="ctrl-actions">
      <button type="button" class="ba" onclick="builderBackspace()">Apagar</button>
      <button type="button" class="bs" onclick="setBuilderWord('')">Limpar</button>
    </div>
    <div class="nav-label" style="padding:4px 0 0">Exemplos Rápidos</div>
    <div class="row">${BUILDER_PRESETS.map(([w, pt]) => `<button type="button" class="bs" onclick="setBuilderWord('${w}')"><span class="ar ar-inline">${w}</span> · ${pt}</button>`).join('')}</div>`;
  updateBuilderStage();
}

function setBuilderWord(w) {
  LAB_STATE.word = String(w || '');
  const inp = $('bldIn');
  if (inp && inp.value !== LAB_STATE.word) inp.value = LAB_STATE.word;
  updateBuilderStage();
}

function builderAppend(ch) {
  setBuilderWord(LAB_STATE.word + ch);
}

function builderBackspace() {
  const arr = [...LAB_STATE.word];
  arr.pop();
  setBuilderWord(arr.join(''));
}

function updateBuilderStage() {
  const an = analyzeArabicWord(LAB_STATE.word);
  $('labBanner').className = 'val-banner ok';
  $('labBanner').textContent = 'Clique nas letras ou harakat abaixo para montar qualquer palavra e ver cada forma contextual em tempo real.';

  const kbd = AR_LETTERS.map(l => `
    <button type="button" class="kbd-btn${l.nonConn ? ' stub' : ''}" onclick="builderAppend('${l.ar}')" title="${l.name} (${l.sound})${l.nonConn ? ' — Teimosa' : ''}">
      <span class="ar">${l.ar}</span>
      <span class="k-tr">${l.name}</span>
    </button>`).join('');

  const hkBtns = AR_HARAKAT.slice(0, 8).map(h => `
    <button type="button" class="hk-btn" onclick="builderAppend('${h.sym}')" title="${h.desc}">
      <span class="ar">${h.demo}</span><span>${h.name}</span>
    </button>`).join('') +
    ['ة', 'أ', 'إ', 'ى', 'ء'].map(s => `<button type="button" class="hk-btn" onclick="builderAppend('${s}')"><span class="ar">${s}</span></button>`).join('');

  $('labStage').innerHTML = `
    <div class="word-stage">
      <div class="stage-hd"><span>Palavra montada (${an.letters.length} letras)</span>${audioBtn(an.joined || 'السلام', 'Ouvir')}</div>
      <div class="stage-hero">
        <div class="ar ar-xl">${an.joined || '…'}</div>
        <div class="tr">${an.tr || '—'}</div>
        <div class="stage-pt">Sem harakat: <span class="ar ar-inline">${an.plain || '—'}</span></div>
      </div>
      ${renderDecompCards(an)}
    </div>
    <div class="doc-block">
      <h3>Teclado Árabe (borda laranja = 6 teimosas)</h3>
      <div class="harakat-bar">${hkBtns}</div>
      <div class="letter-kbd">${kbd}</div>
    </div>`;

  const stubs = an.letters.filter(x => x.nonConn).length;
  renderCritCards('labCrit', [
    { k: 'Total de Letras', v: `${an.letters.length}`, sub: 'Sem contar harakat', tone: 'ac' },
    { k: 'Teimosas', v: `${stubs}`, sub: 'Quebram ligação à esquerda', tone: stubs ? 'wn' : 'ok' },
    { k: 'Sem Harakat', v: an.plain || '—', sub: 'Escrita real', tone: 'ok' }
  ], { title: 'Análise da Palavra', badge: 'RTL' });
}

// ==================== 2. QUIZ DE ALFABETO & FORMAS ====================
function renderLabQuiz() {
  $('labCtrls').innerHTML = `
    <label><span>Grupo</span><select id="qzFlt" onchange="LAB_STATE.quizFilter=this.value;nextQuizQ()">
      <option value="all" ${LAB_STATE.quizFilter === 'all' ? 'selected' : ''}>Todas (28 letras)</option>
      <option value="teimosa" ${LAB_STATE.quizFilter === 'teimosa' ? 'selected' : ''}>6 Teimosas</option>
      <option value="barco" ${LAB_STATE.quizFilter === 'barco' ? 'selected' : ''}>Família dos Barcos</option>
      <option value="enfatica" ${LAB_STATE.quizFilter === 'enfatica' ? 'selected' : ''}>Enfáticas</option>
      <option value="gutural" ${LAB_STATE.quizFilter === 'gutural' ? 'selected' : ''}>Guturais</option>
    </select></label>
    <label><span>Desafio</span><select id="qzType" onchange="LAB_STATE.quizType=this.value;nextQuizQ()">
      <option value="sound" ${LAB_STATE.quizType === 'sound' ? 'selected' : ''}>Letra → Som / Nome</option>
      <option value="ctx" ${LAB_STATE.quizType === 'ctx' ? 'selected' : ''}>Forma Contextual → Isolada</option>
      <option value="rev" ${LAB_STATE.quizType === 'rev' ? 'selected' : ''}>Som / Nome → Letra</option>
    </select></label>
    <div class="ctrl-actions">
      <button type="button" class="bp" onclick="nextQuizQ()">Próxima</button>
      <button type="button" class="bs" onclick="LAB_STATE.quizOk=0;LAB_STATE.quizTot=0;LAB_STATE.quizStreak=0;updLabScore();renderLabQuiz()">Zerar Placar</button>
    </div>`;
  nextQuizQ();
}

function getQuizPool() {
  const f = LAB_STATE.quizFilter;
  if (f === 'all') return AR_LETTERS;
  const p = AR_LETTERS.filter(l => l.group === f);
  return p.length >= 4 ? p : AR_LETTERS;
}

function nextQuizQ() {
  const pool = getQuizPool();
  const target = pick(pool);
  const distract = shuffle(AR_LETTERS.filter(l => l.id !== target.id)).slice(0, 3);
  const opts = shuffle([target, ...distract]);
  const form = pick(['init', 'med', 'fin']);
  LAB_STATE.quizCur = { target, opts, form, answered: false };

  const qt = LAB_STATE.quizType;
  let promptAr = target.ar, promptTxt = 'Qual é o nome e som desta letra?', formLbl = 'Isolada';
  if (qt === 'ctx') {
    promptAr = target[form];
    formLbl = form === 'init' ? 'Inicial' : (form === 'med' ? 'Medial' : 'Final');
    promptTxt = `Qual letra está na forma ${formLbl} abaixo?`;
  } else if (qt === 'rev') {
    promptAr = '';
    promptTxt = `Qual letra corresponde a "${target.name}" (${target.sound})?`;
  }

  $('labBanner').className = 'val-banner ok';
  $('labBanner').textContent = `Quiz ativo — clique na alternativa correta (${pool.length} letras no filtro).`;

  const optHtml = opts.map((o, i) => {
    const content = qt === 'sound'
      ? `<b>${o.name}</b><span class="tr">${o.sound}</span>`
      : `<span class="ar ar-lg">${o.ar}</span><span class="tr">${qt === 'ctx' ? o.name : ''}</span>`;
    return `<button type="button" class="choice-btn" onclick="answerQuiz(${i}, this)">${content}</button>`;
  }).join('');

  $('labStage').innerHTML = `
    <div class="word-stage">
      <div class="stage-hd"><span>${formLbl}</span>${audioBtn(target.ex.ar, 'Ouvir exemplo')}</div>
      <div class="stage-hero">
        ${promptAr ? `<div class="ar ar-xl">${promptAr}</div>` : ''}
        <div class="stage-pt">${promptTxt}</div>
      </div>
    </div>
    <div class="choice-grid" id="qzOpts">${optHtml}</div>
    <div id="qzMsg" class="sim-msg" role="status" aria-live="polite"></div>`;
  updateQuizCrit();
}

function answerQuiz(idx, btn) {
  const cur = LAB_STATE.quizCur;
  if (!cur || cur.answered) return;
  cur.answered = true;
  LAB_STATE.quizTot++;
  const chosen = cur.opts[idx];
  const btns = document.querySelectorAll('#qzOpts .choice-btn');
  const msg = $('qzMsg');
  if (chosen.id === cur.target.id) {
    LAB_STATE.quizOk++;
    LAB_STATE.quizStreak++;
    btn.classList.add('ok');
    if (msg) { msg.className = 'sim-msg ok'; msg.innerHTML = `<span class="row" style="gap:6px">${iconSvg('check', 'ico ico-sm')}<span>Correto! ${cur.target.name} (${cur.target.sound}) — ex.: ${cur.target.ex.ar} (${cur.target.ex.pt}).</span></span>`; }
  } else {
    LAB_STATE.quizStreak = 0;
    btn.classList.add('er');
    cur.opts.forEach((o, i) => { if (o.id === cur.target.id && btns[i]) btns[i].classList.add('ok'); });
    if (msg) { msg.className = 'sim-msg er'; msg.innerHTML = `<span class="row" style="gap:6px">${iconSvg('x', 'ico ico-sm')}<span>Era ${cur.target.name} (${cur.target.ar} — ${cur.target.sound}).</span></span>`; }
  }
  updLabScore();
  updateQuizCrit();
}

function updateQuizCrit() {
  const pct = LAB_STATE.quizTot ? Math.round((LAB_STATE.quizOk / LAB_STATE.quizTot) * 100) : 0;
  renderCritCards('labCrit', [
    { k: 'Acertos', v: `${LAB_STATE.quizOk}/${LAB_STATE.quizTot}`, sub: 'Sessão atual', tone: 'ok' },
    { k: 'Precisão', v: `${pct}%`, sub: 'Meta: ≥ 85%', tone: pct >= 85 ? 'ok' : 'ac' },
    { k: 'Sequência', v: `${LAB_STATE.quizStreak}`, sub: 'Acertos seguidos', tone: 'wn' }
  ], { title: 'Desempenho do Quiz', badge: LAB_STATE.quizFilter.toUpperCase() });
}

// ==================== 3. LEITURA COM / SEM HARAKAT ====================
function getReadPool() {
  if (LAB_STATE.readLevel === 'all') return READ_DECK;
  return READ_DECK.filter(v => String(v.level) === String(LAB_STATE.readLevel));
}

function renderLabReading() {
  $('labCtrls').innerHTML = `
    <label><span>Nível</span><select onchange="LAB_STATE.readLevel=this.value;LAB_STATE.readIdx=0;renderLabReading()">
      <option value="all" ${LAB_STATE.readLevel === 'all' ? 'selected' : ''}>Todos</option>
      <option value="1" ${LAB_STATE.readLevel === '1' ? 'selected' : ''}>Nível 1 (Básico)</option>
      <option value="2" ${LAB_STATE.readLevel === '2' ? 'selected' : ''}>Nível 2 (Intermediário)</option>
    </select></label>
    <label class="inline-chk"><input type="checkbox" ${LAB_STATE.readShowHarak ? 'checked' : ''} onchange="LAB_STATE.readShowHarak=this.checked;updateReadingCard()"/><span>Mostrar Harakat</span></label>
    <label class="inline-chk"><input type="checkbox" ${LAB_STATE.readShowTr ? 'checked' : ''} onchange="LAB_STATE.readShowTr=this.checked;updateReadingCard()"/><span>Mostrar Transliteração</span></label>
    <label class="inline-chk"><input type="checkbox" ${LAB_STATE.readShowSpoken ? 'checked' : ''} onchange="LAB_STATE.readShowSpoken=this.checked;updateReadingCard()"/><span>Mostrar Nota de Fala</span></label>
    <div class="ctrl-actions">
      <button type="button" class="bs" onclick="stepReading(-1)">Anterior</button>
      <button type="button" class="bp" onclick="stepReading(1)">Próxima</button>
    </div>`;
  updateReadingCard();
}

function stepReading(d) {
  const pool = getReadPool();
  if (!pool.length) return;
  LAB_STATE.readIdx = (LAB_STATE.readIdx + d + pool.length) % pool.length;
  updateReadingCard();
}

function toggleReadMastered(plain) {
  const m = getReadMastered();
  m[plain] = !m[plain];
  try { localStorage.setItem('hub_ar_read_v1', JSON.stringify(m)); } catch (e) {}
  updateReadingCard();
}

function updateReadingCard() {
  const pool = getReadPool();
  const item = pool[LAB_STATE.readIdx % pool.length] || READ_DECK[0];
  const mast = getReadMastered();
  const isM = !!mast[item.plain];
  const doneCount = Object.values(mast).filter(Boolean).length;

  $('labBanner').className = 'val-banner ok';
  $('labBanner').textContent = 'Tente ler em voz alta SEM harakat primeiro; depois ative os controles à esquerda para conferir.';

  $('labStage').innerHTML = `
    <div class="word-stage">
      <div class="stage-hd"><span>Cartão ${(LAB_STATE.readIdx % pool.length) + 1} de ${pool.length} · ${item.cat}</span>${audioBtn(item.ar, 'Ouvir')}</div>
      <div class="stage-hero">
        <div class="ar ar-xl">${LAB_STATE.readShowHarak ? item.ar : item.plain}</div>
        ${LAB_STATE.readShowTr ? `<div class="tr">${item.tr}</div>` : '<div class="tr" style="opacity:.45">transliteração oculta</div>'}
        <div class="stage-pt">${item.pt}</div>
      </div>
      ${LAB_STATE.readShowSpoken ? `<div class="spoke-box"><span class="spoke-hd">Na conversação (dia a dia)</span><span>${item.spoken}</span></div>` : ''}
      <div class="row" style="justify-content:center">
        <button type="button" class="${isM ? 'bs' : 'bp'}" onclick="toggleReadMastered('${escAttr(item.plain)}')">${isM ? `<span class="row" style="gap:5px">${iconSvg('check', 'ico ico-xs')}<span>Dominada (desmarcar)</span></span>` : 'Marcar como Dominada'}</button>
        <button type="button" class="ba" onclick="stepReading(1)">Próxima →</button>
      </div>
    </div>`;

  renderCritCards('labCrit', [
    { k: 'Dominadas', v: `${doneCount}/${READ_DECK.length}`, sub: 'Salvo neste navegador', tone: 'ok' },
    { k: 'Modo Atual', v: LAB_STATE.readShowHarak ? 'Com Harakat' : 'Sem Harakat', sub: 'Transição para leitura real', tone: LAB_STATE.readShowHarak ? 'ac' : 'wn' },
    { k: 'Nível', v: `Nível ${item.level}`, sub: item.cat, tone: 'ac' }
  ], { title: 'Progresso de Leitura', badge: isM ? 'Dominada' : 'Em treino' });
}

// ==================== 4. CADERNO DE CALIGRAFIA (RTL) ====================
function renderLabDraw() {
  const opts = AR_LETTERS.map((l, i) => `<option value="${i}" ${i === LAB_STATE.drawLetterIdx ? 'selected' : ''}>${i + 1}. ${l.ar} — ${l.name}</option>`).join('');
  $('labCtrls').innerHTML = `
    <label><span>Letra</span><select id="drLet" onchange="LAB_STATE.drawLetterIdx=parseInt(this.value,10);renderLabDraw()">${opts}</select></label>
    <label><span>Posição</span><select id="drFrm" onchange="LAB_STATE.drawForm=this.value;drawGuideCanvas()">
      <option value="iso" ${LAB_STATE.drawForm === 'iso' ? 'selected' : ''}>Isolada</option>
      <option value="init" ${LAB_STATE.drawForm === 'init' ? 'selected' : ''}>Inicial</option>
      <option value="med" ${LAB_STATE.drawForm === 'med' ? 'selected' : ''}>Medial</option>
      <option value="fin" ${LAB_STATE.drawForm === 'fin' ? 'selected' : ''}>Final</option>
    </select></label>
    <label class="inline-chk"><input type="checkbox" ${LAB_STATE.drawGuide ? 'checked' : ''} onchange="LAB_STATE.drawGuide=this.checked;drawGuideCanvas()"/><span>Mostrar guia de contorno</span></label>
    <div class="ctrl-actions">
      <button type="button" class="bp" onclick="validateDrawing()">Validar traço</button>
      <button type="button" class="bs" onclick="drawGuideCanvas()">Limpar</button>
      <button type="button" class="bs" onclick="LAB_STATE.drawLetterIdx=(LAB_STATE.drawLetterIdx+1)%AR_LETTERS.length;renderLabDraw()">Próxima</button>
    </div>`;

  const l = AR_LETTERS[LAB_STATE.drawLetterIdx];
  $('labBanner').className = 'val-banner ok';
  $('labBanner').textContent = `${l.name} (${l.sound})${l.nonConn ? ' — Letra teimosa (não liga à esquerda)' : ''}. Comece pelo ponto dourado e siga para a esquerda.`;

  $('labStage').innerHTML = `
    <div class="word-stage">
      <div class="stage-hd"><span>Traçado — ${l.name} (${l.ipa})</span>${audioBtn(l.soundAr || l.ar, 'Ouvir som')}</div>
      <div class="draw-wrap">
        <canvas id="drawCanvas" width="1200" height="560" aria-label="Área de caligrafia árabe"></canvas>
        <div class="draw-hint">← Comece no ponto dourado à direita • ${l.tip}</div>
        <div id="drawFeedback" class="draw-fb" role="status" aria-live="polite"></div>
      </div>
    </div>`;

  initDrawCanvas();
  drawGuideCanvas();
  renderCritCards('labCrit', [
    { k: 'Letra', v: `${l.ar}  ${l.name}`, sub: `Som: ${l.sound}`, tone: 'ac' },
    { k: 'Conexão', v: l.nonConn ? 'Só à direita' : 'Dois lados', sub: l.nonConn ? 'Teimosa' : 'Conecta normal', tone: l.nonConn ? 'wn' : 'ok' },
    { k: 'Exemplo', v: `${l.ex.ar}`, sub: `${l.ex.tr} — ${l.ex.pt}`, tone: 'ok' }
  ], { title: 'Ficha da Letra', badge: l.sun ? 'Solar' : 'Lunar' });
}

function _findGlyphStartGuide(glyph) {
  // Calcula o ponto inicial real (topo para hastes verticais, topo-direito para traços RTL) a partir dos pixels do glifo
  try {
    const off = document.createElement('canvas');
    off.width = 300; off.height = 140;
    const octx = off.getContext('2d');
    octx.fillStyle = '#fff';
    octx.font = '600 70px "Noto Naskh Arabic", "Traditional Arabic", serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText(glyph, 150, 71);
    const data = octx.getImageData(0, 0, 300, 140).data;
    let minX = 300, maxX = 0, minY = 140, maxY = 0, found = false;
    for (let y = 0; y < 140; y++) {
      for (let x = 0; x < 300; x++) {
        if (data[(y * 300 + x) * 4 + 3] > 35) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          found = true;
        }
      }
    }
    if (!found) return { sx: 740, sy: 175, ex: 650, ey: 175 };
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    const isVertical = h > w * 1.45;
    if (isVertical) {
      // Haste vertical (ex.: ا, ل): começa no topo da haste e desce
      let topXSum = 0, topCnt = 0;
      for (let y = minY; y <= Math.min(maxY, minY + 8); y++) {
        for (let x = minX; x <= maxX; x++) {
          if (data[(y * 300 + x) * 4 + 3] > 35) { topXSum += x; topCnt++; }
        }
      }
      const cx = (topCnt ? topXSum / topCnt : (minX + maxX) / 2) * 4;
      const sy = Math.max(58, minY * 4 - 16);
      return { sx: cx + 34, sy, ex: cx + 34, ey: sy + 76 };
    }
    // Traço horizontal/curvo RTL: encontra a altura média da extremidade direita do glifo
    let rightYSum = 0, rightCnt = 0;
    for (let x = Math.max(minX, maxX - 10); x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        if (data[(y * 300 + x) * 4 + 3] > 35) { rightYSum += y; rightCnt++; }
      }
    }
    const sx = Math.min(1100, maxX * 4 + 14);
    const sy = Math.max(70, (rightCnt ? rightYSum / rightCnt : (minY + maxY) / 2) * 4 - 38);
    return { sx, sy, ex: sx - 86, ey: sy };
  } catch (e) {
    return { sx: 740, sy: 175, ex: 650, ey: 175 };
  }
}

function drawGuideCanvas() {
  const cv = $('drawCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const light = document.documentElement.getAttribute('data-theme') === 'light';
  ctx.clearRect(0, 0, cv.width, cv.height);

  // Linhas-guia (altura e descendente) na paleta Verde Andaluz & Latão
  ctx.strokeStyle = light ? 'rgba(19,36,30,.12)' : 'rgba(201,162,75,.14)';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.moveTo(40, 140); ctx.lineTo(1160, 140); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(40, 420); ctx.lineTo(1160, 420); ctx.stroke();
  ctx.setLineDash([]);
  // Baseline principal em latão suave
  ctx.strokeStyle = light ? 'rgba(154,115,34,.40)' : 'rgba(201,162,75,.38)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(40, 340); ctx.lineTo(1160, 340); ctx.stroke();

  if (LAB_STATE.drawGuide) {
    const l = AR_LETTERS[LAB_STATE.drawLetterIdx];
    const glyph = LAB_STATE.drawForm === 'iso' ? l.ar : l[LAB_STATE.drawForm];
    ctx.fillStyle = light ? 'rgba(19,36,30,.13)' : 'rgba(242,238,227,.14)';
    ctx.font = '600 280px "Noto Naskh Arabic", "Traditional Arabic", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(glyph, cv.width / 2, 285);
    // Ponto inicial adaptativo em latão + seta direcional
    const g = _findGlyphStartGuide(glyph);
    const guideColor = light ? '#9a7322' : '#e0c57e';
    ctx.strokeStyle = guideColor;
    ctx.fillStyle = guideColor;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(g.sx, g.sy); ctx.lineTo(g.ex, g.ey); ctx.stroke();
    const ang = Math.atan2(g.ey - g.sy, g.ex - g.sx);
    ctx.beginPath();
    ctx.moveTo(g.ex, g.ey);
    ctx.lineTo(g.ex - 18 * Math.cos(ang - 0.55), g.ey - 18 * Math.sin(ang - 0.55));
    ctx.lineTo(g.ex - 18 * Math.cos(ang + 0.55), g.ey - 18 * Math.sin(ang + 0.55));
    ctx.closePath();
    ctx.fill();
    ctx.beginPath(); ctx.arc(g.sx, g.sy, 10, 0, Math.PI * 2); ctx.fill();
  }
  LAB_STATE.drawPts = [];
  const fb = $('drawFeedback');
  if (fb) { fb.className = 'draw-fb'; fb.textContent = ''; }
}

function initDrawCanvas() {
  const cv = $('drawCanvas');
  if (!cv) return;
  let drawing = false;
  LAB_STATE.drawPts = [];
  const ctx = cv.getContext('2d');
  const getPt = e => {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) };
  };
  cv.onpointerdown = e => {
    drawing = true;
    const p = getPt(e);
    LAB_STATE.drawPts.push(p);
    const light = document.documentElement.getAttribute('data-theme') === 'light';
    ctx.strokeStyle = light ? '#165e46' : '#2bb585';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
  };
  cv.onpointermove = e => {
    if (!drawing) return;
    const p = getPt(e);
    LAB_STATE.drawPts.push(p);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };
  const stop = () => { drawing = false; };
  cv.onpointerup = stop;
  cv.onpointercancel = stop;
}

function validateDrawing() {
  const fb = $('drawFeedback');
  const cv = $('drawCanvas');
  if (!fb || !cv) return;
  const pts = LAB_STATE.drawPts || [];
  if (pts.length < 6) {
    fb.className = 'draw-fb er';
    fb.textContent = 'Desenhe a letra sobre o guia antes de validar.';
    return;
  }
  // Avaliação geométrica rápida: proximidade da tinta do aluno com a máscara do glifo
  const l = AR_LETTERS[LAB_STATE.drawLetterIdx];
  const glyph = LAB_STATE.drawForm === 'iso' ? l.ar : l[LAB_STATE.drawForm];
  let score = 70;
  try {
    const off = document.createElement('canvas');
    off.width = 300; off.height = 140;
    const octx = off.getContext('2d');
    octx.fillStyle = '#fff';
    octx.font = '600 70px "Noto Naskh Arabic", "Traditional Arabic", serif';
    octx.textAlign = 'center'; octx.textBaseline = 'middle';
    octx.fillText(glyph, 150, 71);
    const img = octx.getImageData(0, 0, 300, 140).data;
    let hits = 0;
    for (const p of pts) {
      const gx = Math.round(p.x * (300 / cv.width));
      const gy = Math.round(p.y * (140 / cv.height));
      let near = false;
      for (let dx = -8; dx <= 8 && !near; dx += 4) {
        for (let dy = -8; dy <= 8 && !near; dy += 4) {
          const x = gx + dx, y = gy + dy;
          if (x >= 0 && x < 300 && y >= 0 && y < 140 && img[(y * 300 + x) * 4 + 3] > 20) near = true;
        }
      }
      if (near) hits++;
    }
    score = Math.min(100, Math.round((hits / pts.length) * 100));
  } catch (e) { score = 72; }

  const ok = score >= 50;
  fb.className = `draw-fb ${ok ? 'ok' : 'er'}`;
  if (ok) {
    fb.textContent = `Ótimo traço! Precisão aproximada: ${score}%. Maestria de ${l.name} atualizada!`;
    if (typeof playChime === 'function') playChime(true);
    if (typeof bumpLetterMastery === 'function') bumpLetterMastery(l.ar, 1);
  } else {
    fb.textContent = `Precisão aproximada: ${score}%. Tente seguir mais perto do contorno guia (limpe e refaça).`;
    if (typeof playChime === 'function') playChime(false);
  }
}

// ==================== 5. EXPLORADOR DE RAÍZES ====================
function renderLabRoots() {
  const opts = AR_ROOTS.map(r => `<option value="${r.id}" ${r.id === LAB_STATE.rootId ? 'selected' : ''}>${r.tr} — ${r.meaning}</option>`).join('');
  $('labCtrls').innerHTML = `
    <label><span>Raiz Triconsonantal</span><select onchange="LAB_STATE.rootId=this.value;renderLabRoots()">${opts}</select></label>
    <div class="row">${AR_ROOTS.map(r => `<button type="button" class="bs${r.id === LAB_STATE.rootId ? ' on' : ''}" onclick="LAB_STATE.rootId='${r.id}';renderLabRoots()">${r.letters.join(' - ')}</button>`).join('')}</div>`;

  const root = AR_ROOTS.find(r => r.id === LAB_STATE.rootId) || AR_ROOTS[0];
  $('labBanner').className = 'val-banner ok';
  $('labBanner').textContent = `Raiz ${root.tr} (${root.letters.join(' - ')}) — ${root.meaning}.`;

  $('labStage').innerHTML = `
    <div class="word-stage">
      <div class="stage-hd"><span>Família da raiz ${root.tr}</span><span>5 palavras derivadas</span></div>
      <div class="root-letters">${root.letters.map(ch => `<div class="root-pill">${ch}</div>`).join('')}</div>
      <div class="stage-pt" style="text-align:center">Ideia central: <b>${root.meaning}</b></div>
    </div>
    <div class="doc-block">
      <div class="tbl-wrap">
        <table>
          <thead><tr><th class="th-ar-lg">Palavra</th><th>Transliteração</th><th>Significado</th><th>Molde</th><th>Na Conversação</th><th>Áudio</th></tr></thead>
          <tbody>${root.words.map(w => `
            <tr>
              <td class="td-ar-lg">${w.ar}</td>
              <td><span class="tr">${w.tr}</span></td>
              <td><b>${w.pt}</b></td>
              <td><span class="pill">${w.pattern}</span></td>
              <td class="muted-txt">${w.spoken}</td>
              <td>${audioBtn(w.ar, '')}</td>
            </tr>`).join('')}</tbody>
        </table>
      </div>
    </div>`;

  renderCritCards('labCrit', [
    { k: 'Consoantes', v: root.letters.join(' · '), sub: root.tr, tone: 'ac' },
    { k: 'Derivadas', v: `${root.words.length}`, sub: 'Com o mesmo núcleo de sentido', tone: 'ok' },
    { k: 'Dica', v: 'm- = lugar / agente', sub: 'Retire prefixos para achar a raiz', tone: 'wn' }
  ], { title: 'Resumo da Raiz', badge: '3 Letras' });
}
