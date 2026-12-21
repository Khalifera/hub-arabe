// Ferramentas — Alfabeto 28, Vocabulário, Harakat, Analisador & Checklist
function openTool(s) {
  setTab('tools');
  setScope(s);
  togNav(false);
}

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

function renderAlphaTable() {
  const q = ($('alphaSearch')?.value || '').trim().toLowerCase();
  const flt = $('alphaFlt')?.value || 'all';
  const rows = AR_LETTERS.filter(l => {
    if (flt === 'nonconn' && !l.nonConn) return false;
    if (flt === 'sun' && !l.sun) return false;
    if (flt === 'moon' && l.sun) return false;
    if (flt === 'enfatica' && l.group !== 'enfatica') return false;
    if (flt === 'gutural' && l.group !== 'gutural') return false;
    if (!q) return true;
    return [l.name, l.ar, l.sound, l.group, l.tip, l.spoken, l.nonConn ? 'teimosa' : '', l.sun ? 'solar' : 'lunar'].join(' ').toLowerCase().includes(q);
  });
  const cnt = $('alphaCount');
  if (cnt) cnt.textContent = `${rows.length} de ${AR_LETTERS.length} letras`;
  $('alphaTbl').innerHTML = rows.map(l => `
    <tr>
      <td>${l.id}</td>
      <td>
        <b>${l.name}</b>
        <div class="row" style="gap:4px;margin-top:2px">
          ${l.nonConn ? '<span class="badge-stub">Teimosa</span>' : ''}
          <span class="badge-stub ${l.sun ? 'badge-sun' : 'badge-moon'}">${l.sun ? 'Solar' : 'Lunar'}</span>
        </div>
      </td>
      <td class="td-ar">${l.ar}</td>
      <td class="td-ar">${l.init}</td>
      <td class="td-ar">${l.med}</td>
      <td class="td-ar">${l.fin}</td>
      <td>
        <div><span class="tr">${l.sound}</span> <span class="q-src">${l.ipa}</span></div>
        <div class="muted-txt" style="font-size:12px">${l.spoken}</div>
      </td>
      <td>${audioBtn(l.ex.ar, '')}</td>
    </tr>`).join('') || '<tr><td colspan="8"><div class="empty-state">Nenhuma letra encontrada para esse filtro.</div></td></tr>';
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
  ['a1', 'Identificar a direção RTL e as 6 letras teimosas (ا د ذ ر ز و).'],
  ['a2', 'Diferenciar a família dos barcos (ب ت ث ن ي) pelos pontos.'],
  ['a3', 'Reconhecer e pronunciar ج ح خ e د ذ ر ز.'],
  ['a4', 'Sentir a diferença entre leves (س ت د ذ) e enfáticas (ص ط ض ظ).'],
  ['a5', 'Treinar sons guturais (ع غ ف ق ك) e a variação de ق na fala.'],
  ['a6', 'Reconhecer ligadura لا, Tāʾ marbūṭa (ة), ى e Hamza (ء).'],
  ['h1', 'Ler palavras simples com Fatḥa, Kasra e Ḍamma.'],
  ['h2', 'Distinguir vogais curtas × vogais longas (ا و ي).'],
  ['h3', 'Aplicar Sukūn, Shadda e diferenciar letras solares × lunares em الـ.'],
  ['c1', 'Cumprimentar, agradecer e se apresentar (MSA + fala).'],
  ['c2', 'Formar posse com sufixos (ـِي، ـكَ، ـهُ، ـهَا) e frases nominais.'],
  ['g1', 'Extrair a raiz triconsonantal e usar negação (لَا / مَا / مِش).']
];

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
  document.querySelectorAll('#chkBox input').forEach(b => { b.checked = false; });
  updChk();
  closeResetDlg();
}

function mountChecklist() {
  const sv = getChkStore();
  const box = $('chkBox');
  if (!box) return;
  box.innerHTML = AR_CHKS.map(([k, t]) => `<li><label class="inline-chk" style="color:var(--tx);font-size:14px;gap:10px"><input type="checkbox" data-k="${k}" ${sv[k] ? 'checked' : ''}/><span>${t}</span></label></li>`).join('');
  box.querySelectorAll('input').forEach(cb => cb.addEventListener('change', () => {
    const c = getChkStore();
    c[cb.dataset.k] = cb.checked;
    try { localStorage.setItem('hub_ar_chk_v1', JSON.stringify(c)); } catch (e) {}
    updChk();
  }));
  updChk();
}
mountChecklist();
