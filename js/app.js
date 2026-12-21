// Navegação, Tema, Stepper & Bootstrap — Hub de Árabe v1.0
let mod = 1, les = 0, EX_CUR = 0, EX_MAX = 0;

function togNav(on) {
  const s = $('sideNav'), b = $('navBd'), t = $('navTrigger');
  if (!s || !b) return;
  const open = typeof on === 'boolean' ? on : !s.classList.contains('open');
  s.classList.toggle('open', open);
  s.setAttribute('aria-hidden', String(!open));
  b.classList.toggle('on', open);
  if (t) {
    t.setAttribute('aria-expanded', String(open));
    if (!open) t.focus();
  }
}

function togQ(btn, id) {
  tog(id);
  const el = $(id);
  if (btn && el) btn.setAttribute('aria-expanded', String(el.style.display === 'block'));
}

function setStudyPane(p) {
  document.querySelectorAll('.study-pane').forEach(el => el.classList.toggle('on', el.id === 'sp_' + p));
  document.querySelectorAll('#vStudy .subtabs .st').forEach(b => {
    const active = b.dataset.sp === p;
    b.classList.toggle('on', active);
    b.setAttribute('aria-selected', String(active));
  });
}

function setTab(t) {
  ['path', 'study', 'lab', 'tools'].forEach(k => {
    const tb = $('t' + k[0].toUpperCase() + k.slice(1));
    const panel = $('v' + k[0].toUpperCase() + k.slice(1));
    const active = k === t;
    if (tb) { tb.classList.toggle('on', active); tb.setAttribute('aria-selected', String(active)); }
    if (panel) { panel.classList.toggle('is-hidden', !active); panel.style.display = active ? 'flex' : 'none'; }
  });
  if (t === 'path' && typeof renderPath === 'function') renderPath();
  if (t === 'lab') renderLab();
  if (t === 'tools') setScope('alpha');
}

function openPathLesson(mId, lIdx) {
  mod = mId;
  les = lIdx;
  const m = MODS.find(x => x.id === mId) || MODS[0];
  renderSide();
  $('modTag').textContent = m.tag;
  $('modHeading').textContent = m.title;
  renderLessons();
  setTab('study');
  togNav(false);
}

function renderSide() {
  $('modList').innerHTML = MODS.map(m => `
    <button class="mb ${m.id === mod ? 'on' : ''}" type="button" aria-current="${m.id === mod ? 'page' : 'false'}" onclick="selMod(${m.id})">
      <b>${m.tag}: ${m.title}</b>
      <span>${m.desc}</span>
    </button>`).join('');
}

function selMod(id) {
  mod = id;
  les = 0;
  const m = MODS.find(x => x.id === id) || MODS[0];
  renderSide();
  $('modTag').textContent = m.tag;
  $('modHeading').textContent = m.title;
  renderLessons();
  togNav(false);
}

function renderLessons() {
  const m = MODS.find(x => x.id === mod) || MODS[0];
  $('lessonBar').innerHTML = m.lessons.map((l, i) => `
    <button class="lp ${i === les ? 'on' : ''}" type="button" aria-current="${i === les ? 'true' : 'false'}" onclick="openLes(${i})">${l.t}</button>`).join('');
  openLes(les);
}

function setExStep(k) {
  EX_CUR = Math.max(0, Math.min(EX_MAX, k));
  const sol = $('exSol');
  if (sol) {
    sol.style.display = EX_CUR > 0 ? 'flex' : 'none';
    sol.querySelectorAll('.ex-step').forEach((card, idx) => {
      const sn = idx + 1;
      card.style.display = sn <= EX_CUR ? 'flex' : 'none';
      card.classList.toggle('on', sn === EX_CUR);
      card.classList.toggle('dim', sn < EX_CUR);
      card.setAttribute('aria-current', sn === EX_CUR ? 'step' : 'false');
    });
  }
  const lbl = $('exStepLbl'), pr = $('exPrev'), nx = $('exNext');
  if (lbl) lbl.textContent = EX_CUR === 0 ? `Início (0/${EX_MAX})` : `Passo ${EX_CUR} de ${EX_MAX}`;
  if (pr) pr.disabled = EX_CUR <= 0;
  if (nx) {
    nx.disabled = EX_CUR >= EX_MAX;
    nx.textContent = EX_CUR === 0 ? 'Iniciar Passo 1' : (EX_CUR < EX_MAX ? `Passo ${EX_CUR + 1}` : 'Concluído');
  }
}

function stepEx(d) { setExStep(EX_CUR + d); }
function togExSol() { if (EX_MAX > 0) setExStep(EX_CUR > 0 ? 0 : EX_MAX); }

function openLes(i) {
  les = i;
  const l = (MODS.find(x => x.id === mod) || MODS[0]).lessons[i];
  document.querySelectorAll('#lessonBar .lp').forEach((b, k) => {
    b.classList.toggle('on', k === i);
    b.setAttribute('aria-current', String(k === i));
  });
  setStudyPane('concept');
  $('lTitle').textContent = l.t;
  $('lVisual').innerHTML = typeof l.visual === 'function' ? l.visual() : (l.visual || '');
  $('lBody').innerHTML = l.b;
  $('lSpoken').innerHTML = `<span class="spoke-hd">Na conversação (dia a dia)</span><span>${l.spoken}</span>`;
  $('tTxt').innerHTML = l.tr;
  $('fBox').innerHTML = (l.f || []).map(x => `<div class="eq-card">${x}</div>`).join('');
  $('sList').innerHTML = (l.s || []).map(x => `<li>${x}</li>`).join('');
  $('exEn').innerHTML = l.en || '';
  $('exVisual').innerHTML = typeof l.exVisual === 'function' ? l.exVisual() : (l.exVisual || '');
  if (l.exSteps && l.exSteps.length) {
    EX_MAX = l.exSteps.length;
    $('exSol').innerHTML = l.exSteps.map((st, idx) => `
      <button type="button" class="ex-step" onclick="setExStep(${idx + 1})">
        <div class="step-hd">Passo ${idx + 1} — ${st.hd}</div>
        <div class="ex-why"><b>Por quê:</b> ${st.why}</div>
        <div class="ex-body">${st.eq}</div>
        <div class="ex-phys"><b>Dica prática:</b> ${st.phys}</div>
      </button>`).join('');
    setExStep(0);
  }
  renderPractice(mod, i);
}

function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  const m = $('metaTheme'), l = $('themeLbl');
  if (m) m.setAttribute('content', t === 'light' ? '#ffffff' : '#0e0f12');
  if (l) l.textContent = t === 'light' ? 'Escuro' : 'Claro';
  try { localStorage.setItem('hub_ar_theme_v1', t); } catch (e) {}
  if (LAB_STATE.mode === 'draw' && $('drawCanvas')) drawGuideCanvas();
}

function togTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

(function init() {
  let saved = 'dark';
  try { saved = localStorage.getItem('hub_ar_theme_v1') || 'dark'; } catch (e) {}
  applyTheme(saved);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('sideNav')?.classList.contains('open')) togNav(false);
  });
  selMod(1);
  if (typeof updHud === 'function') updHud();
  setTab('path');
})();
