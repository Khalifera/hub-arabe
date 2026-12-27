// Ferramentas — Vocabulário, Harakat, Analisador RTL & Checklist
function setScope(s) {
  ['vocab', 'cult', 'harak', 'anlz'].forEach(k => {
    const p = $('t' + k[0].toUpperCase() + k.slice(1));
    const b = $('b' + k[0].toUpperCase() + k.slice(1));
    const active = k === s;
    if (p) { p.classList.toggle('is-hidden', !active); p.style.display = active ? 'flex' : 'none'; }
    if (b) { b.classList.toggle('on', active); b.setAttribute('aria-selected', String(active)); }
  });
  if (s === 'vocab') renderVocabTable();
  if (s === 'cult' && typeof renderCultureTab === 'function') renderCultureTab();
  if (s === 'harak') renderHarakGrid();
  if (s === 'anlz') renderAnalyzerPresets();
}

function renderVocabTable() {
  const q = ($('vocabSearch')?.value || '').trim().toLowerCase();
  const cat = $('vocabCat')?.value || 'all';
  const showH = $('vocabHarak')?.checked !== false;
  const rows = AR_VOCAB.filter(v => {
    if (cat !== 'all' && v.cat !== cat) return false;
    if (!q) return true;
    return [v.ar, v.plain, v.tr, v.pt, v.spoken, v.cat].join(' ').toLowerCase().includes(q);
  });
  const cnt = $('vocabCount');
  if (cnt) cnt.textContent = `${rows.length} de ${AR_VOCAB.length} itens`;
  $('vocabTbl').innerHTML = rows.map(v => `
    <tr>
      <td class="td-ar-lg">${showH ? v.ar : v.plain}</td>
      <td><span class="tr">${v.tr}</span></td>
      <td><b>${v.pt}</b></td>
      <td class="muted-txt" style="font-size:12.5px">${v.spoken}</td>
      <td>${audioBtn(v.ar, '')}</td>
    </tr>`).join('') || '<tr><td colspan="5"><div class="empty-state">Nenhuma palavra encontrada.</div></td></tr>';
}

function renderHarakGrid() {
  $('harakGrid').innerHTML = AR_HARAKAT.map(h => `
    <div class="sc">
      <div class="card-hd"><h4>${h.name}</h4><span class="pill">${h.sound}</span></div>
      <div class="hk-demo">${h.demo}</div>
      <p class="muted-txt" style="font-size:12.5px">${h.desc}</p>
      <div class="tr">${h.ex}</div>
    </div>`).join('');
}

function renderAnalyzerPresets() {
  const box = $('anlzPresets');
  if (!box) return;
  const list = ['كِتَابٌ', 'مَرْحَبًا', 'مَدْرَسَةٌ', 'قَهْوَةٌ', 'السَّلَامُ', 'بَيْتِي'];
  box.innerHTML = list.map(w => `<button type="button" class="bs" onclick="$('anlzInput').value='${w}';runAnalyzer()"><span class="ar ar-inline">${w}</span></button>`).join('');
  runAnalyzer();
}

function runAnalyzer() {
  const val = $('anlzInput')?.value || '';
  const an = analyzeArabicWord(val);
  const out = $('anlzOut');
  if (!out) return;
  if (!an.letters.length) {
    out.innerHTML = '<div class="empty-state">Digite ou cole uma palavra em árabe acima.</div>';
    return;
  }
  out.innerHTML = `
    <div class="word-stage">
      <div class="stage-hd"><span>Decomposição posicional (${an.letters.length} letras)</span>${audioBtn(an.joined, 'Ouvir')}</div>
      <div class="stage-hero">
        <div class="ar ar-xl">${an.joined}</div>
        <div class="tr">${an.tr}</div>
        <div class="stage-pt">Sem harakat: <span class="ar ar-inline">${an.plain}</span></div>
      </div>
      ${renderDecompCards(an)}
    </div>`;
}

const AR_CHKS = [
  ['a1', 'Identificar a direção RTL e as 6 letras teimosas (ا د ذ ر ز و).', 'Unidade 1'],
  ['a2', 'Diferenciar a família dos barcos (ب ت ث ن ي) pelos pontos.', 'Unidade 2'],
  ['a3', 'Reconhecer e pronunciar ج ح خ e د ذ ر ز.', 'Unidade 2'],
  ['a4', 'Sentir a diferença entre leves (س ت د ذ) e enfáticas (ص ط ض ظ).', 'Unidade 3'],
  ['a5', 'Treinar sons guturais (ع غ ف ق ك) e a variação de ق na fala.', 'Unidade 3'],
  ['a6', 'Reconhecer ligadura لا, Tāʾ marbūṭa (ة), ى e Hamza (ء).', 'Unidade 4'],
  ['h1', 'Ler palavras simples com Fatḥa, Kasra e Ḍamma.', 'Unidade 5'],
  ['h2', 'Distinguir vogais curtas × vogais longas (ا و ي).', 'Unidade 5'],
  ['h3', 'Aplicar Sukūn, Shadda e diferenciar letras solares × lunares em الـ.', 'Unidade 6'],
  ['c1', 'Cumprimentar, agradecer e se apresentar (MSA + fala).', 'Unidade 10'],
  ['c2', 'Formar posse com sufixos (ـِي، ـكَ، ـهُ، ـهَا) e frases nominais.', 'Unidade 9'],
  ['g1', 'Extrair a raiz triconsonantal e usar negação (لَا / مَا / مِش).', 'Unidade 14–18']
];

function getAutoChkMap() {
  const doneMap = typeof loadDoneLessons === 'function' ? loadDoneLessons() : {};
  const letterMast = typeof loadLetterMastery === 'function' ? loadLetterMastery() : {};
  const storiesDone = typeof loadStoriesDone === 'function' ? loadStoriesDone() : {};
  const countUnitDone = uid => {
    if (typeof UNITS === 'undefined' || !Array.isArray(UNITS)) return 0;
    const u = UNITS.find(x => x.id === uid);
    return u ? u.lessons.filter(l => doneMap[l.id]).length : 0;
  };
  const mastLetters = Object.values(letterMast).filter(v => v >= 3).length;
  const storiesCnt = Object.values(storiesDone).filter(Boolean).length;
  return {
    a1: countUnitDone(1) >= 6,
    a2: countUnitDone(2) >= 5,
    a3: countUnitDone(2) >= 12,
    a4: countUnitDone(3) >= 6,
    a5: countUnitDone(3) >= 12,
    a6: countUnitDone(4) >= 12 || mastLetters >= 14,
    h1: countUnitDone(5) >= 5,
    h2: countUnitDone(5) >= 12,
    h3: countUnitDone(6) >= 4,
    c1: countUnitDone(10) >= 6 || storiesCnt >= 1,
    c2: countUnitDone(9) >= 6,
    g1: countUnitDone(14) >= 6 || countUnitDone(18) >= 6
  };
}

function getChkStore() {
  try { return JSON.parse(localStorage.getItem('hub_ar_chk_v1') || '{}'); }
  catch (e) { return {}; }
}

function updChk() {
  const bs = [...document.querySelectorAll('#chkBox input')];
  if (!bs.length) return;
  const d = bs.filter(b => b.checked).length;
  const p = Math.round((d / bs.length) * 100);
  if ($('pTxt')) $('pTxt').textContent = `${p}% (${d}/${bs.length})`;
  if ($('mProg')) $('mProg').textContent = `${p}%`;
  if ($('pFill')) $('pFill').style.transform = `scaleX(${p / 100})`;
}

let _lastDlgOpener = null;
function openResetDlg() {
  const d = $('dlgReset');
  if (!d) return;
  _lastDlgOpener = document.activeElement;
  if (typeof d.showModal === 'function') d.showModal();
  else d.setAttribute('open', '');
}
function closeResetDlg() {
  const d = $('dlgReset');
  if (d && typeof d.close === 'function') d.close();
  if (_lastDlgOpener && typeof _lastDlgOpener.focus === 'function') { _lastDlgOpener.focus(); _lastDlgOpener = null; }
}
function confirmRstChk() {
  try { localStorage.removeItem('hub_ar_chk_v1'); } catch (e) {}
  mountChecklist();
  closeResetDlg();
}

function mountChecklist() {
  const sv = getChkStore();
  const autoMap = getAutoChkMap();
  const box = $('chkBox');
  if (!box) return;
  box.innerHTML = AR_CHKS.map(([k, t, tag]) => {
    const isAuto = !!autoMap[k];
    const isDone = isAuto || !!sv[k];
    return `<li class="chk-item${isDone ? ' done' : ''}">
      <label class="inline-chk" style="color:var(--tx);font-size:13.5px;gap:10px;flex:1">
        <input type="checkbox" data-k="${k}" ${isDone ? 'checked' : ''} ${isAuto ? 'disabled' : ''}/>
        <span>${t}</span>
      </label>
      <span class="${isAuto ? 'badge-stub' : 'pill'}">${isAuto ? 'Conquistado' : tag}</span>
    </li>`;
  }).join('');
  box.querySelectorAll('input').forEach(cb => cb.addEventListener('change', () => {
    const c = getChkStore();
    c[cb.dataset.k] = cb.checked;
    try { localStorage.setItem('hub_ar_chk_v1', JSON.stringify(c)); } catch (e) {}
    const li = cb.closest ? cb.closest('.chk-item') : null;
    if (li) li.classList.toggle('done', cb.checked);
    updChk();
  }));
  updChk();
}
mountChecklist();
