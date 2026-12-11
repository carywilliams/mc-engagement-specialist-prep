/* MC Engagement Specialist 3-Day Sprint: single-page app. No build step, no external dependencies. */
(function () {
  'use strict';
  const C = window.COURSE, LESSONS = window.LESSONS || [], FC = window.FLASHCARDS || [],
    EX = window.EXERCISES || [], QS = window.QUESTIONS || [];
  const main = document.getElementById('main');
  const DOM = {}; C.domains.forEach(d => DOM[d.id] = d);
  const QBY = {}; QS.forEach(q => QBY[q.id] = q);

  /* ---------- storage (per browser; safe if unavailable) ---------- */
  const KEY = 'mces-sprint-v1';
  let S = { lessons: {}, drills: {}, mocks: [], missed: {}, fc: {}, ex: {}, th: {}, exam: null };
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) { /* storage blocked */ }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }

  /* ---------- helpers ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const L = 'ABCDEFGH';
  const dchip = id => { const d = DOM[id]; return d ? `<span class="dchip" style="--dc:var(--d${id})">${esc(d.short)} · ${d.weight}%</span>` : '<span class="dchip">Foundations</span>'; };
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
  const fmtTime = s => { s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60), r = s % 60; return `${m}:${String(r).padStart(2, '0')}`; };
  const setHTML = (html, keep) => { const y = window.scrollY; main.innerHTML = html; main.focus({ preventScroll: true }); window.scrollTo(0, keep ? y : 0); };
  const passMark = n => Math.ceil(n * C.exam.passPct / 100 - 1e-9);

  /* ---------- countdown ---------- */
  (function () {
    const el = document.getElementById('countdown');
    const exam = new Date(C.exam.date + 'T00:00:00');
    const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((exam - today) / 86400000);
    el.textContent = days > 1 ? `${days} days to exam` : days === 1 ? 'Exam is tomorrow' : days === 0 ? 'Exam day: good luck!' : 'Exam date passed';
  })();

  /* ---------- nav ---------- */
  const menuBtn = document.getElementById('menuBtn'), sidebar = document.getElementById('sidebar');
  menuBtn.addEventListener('click', () => { const o = sidebar.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o); });
  sidebar.addEventListener('click', e => { if (e.target.tagName === 'A') sidebar.classList.remove('open'); });
  function markNav(name) { document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === name)); }

  /* ---------- router ---------- */
  let cleanup = null;
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/');
    const [p, a] = parts;
    const views = {
      '': home, plan, lessons: () => a ? lesson(a) : lessonList(), exercises: () => a ? exercise(a) : exerciseList(),
      flashcards, drills: () => a ? drill(a) : drillList(), mocks: () => a ? mock(a) : mockList(), review, cheatsheet, strategy, progress
    };
    (views[p] || home)();
    markNav(p === '' ? 'home' : p);
  }
  window.addEventListener('hashchange', route);

  /* ================= HOME ================= */
  function home() {
    const e = C.exam;
    const doneLessons = LESSONS.filter(l => S.lessons[l.id]).length;
    const best = S.mocks.length ? Math.max(...S.mocks.map(m => m.pct)) : null;
    setHTML(`
      <h1>${esc(e.title)}: 3-Day Exam Sprint</h1>
      <p class="lede">${esc(e.blurb)}</p>
      <div class="grid c3">
        <div class="card"><div class="stat">${e.questions}</div><div class="stat-label">scored questions (+ up to ${e.unscored} unscored)</div></div>
        <div class="card"><div class="stat">${e.minutes} min</div><div class="stat-label">time limit, about 1.5 min per question</div></div>
        <div class="card"><div class="stat">${e.passPct}%</div><div class="stat-label">to pass (${passMark(e.questions)} of ${e.questions} correct)</div></div>
      </div>
      <div class="callout warn"><strong>Take the right exam version</strong>${e.versionNote}</div>
      <h2>What's on the exam (Summer '23 outline)</h2>
      <div class="card">
        <div class="table-wrap"><table><thead><tr><th>Domain</th><th>Weight</th><th>≈ Questions</th><th>Official objectives</th></tr></thead><tbody>
        ${C.domains.map(d => `<tr><td>${dchip(d.id)}<br><strong>${esc(d.name)}</strong></td><td>${d.weight}%</td><td>${d.count}</td><td><ul class="objectives">${d.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul></td></tr>`).join('')}
        </tbody></table></div>
        <p class="small muted">Source: Salesforce exam guide (help article 005298950). The trailmix labels Insights &amp; Analytics as 16%, but the exam guide says 14%, and 14% is the figure that brings the five weights to 100%.</p>
      </div>
      <h2>How to use this course</h2>
      <div class="grid c2">
        ${C.howTo.map(h => `<a class="card" style="text-decoration:none;color:inherit" href="${h.href}"><strong>${esc(h.title)}</strong><p class="small muted" style="margin:4px 0 0">${esc(h.text)}</p></a>`).join('')}
      </div>
      <h2>Your progress</h2>
      <div class="grid c3">
        <div class="card"><div class="stat">${doneLessons}/${LESSONS.length}</div><div class="stat-label">lessons completed</div><div class="bar" style="margin-top:8px"><span style="width:${pct(doneLessons, LESSONS.length)}%"></span></div></div>
        <div class="card"><div class="stat">${best === null ? '—' : best + '%'}</div><div class="stat-label">best mock exam score</div></div>
        <div class="card"><div class="stat">${Object.keys(S.missed).length}</div><div class="stat-label">questions in your "missed" queue</div></div>
      </div>
      <div class="btn-row"><a class="btn" href="#/plan">Open the 3-day plan</a><a class="btn ghost" href="#/lessons/d0">Start Lesson 0</a></div>
    `);
  }

  /* ================= PLAN ================= */
  function plan() {
    const th = C.trailhead;
    const thTotal = (pri) => th.filter(t => t.priority === pri).reduce((s, t) => s + t.mins, 0);
    setHTML(`
      <h1>3-day plan</h1>
      <p class="lede">${esc(C.planIntro)}</p>
      ${C.schedule.map(day => `
        <section class="day">
          <h2 style="margin-top:0">${esc(day.day)}: ${esc(day.title)}</h2>
          <p class="muted small">${esc(day.hours)}</p>
          ${day.blocks.map(b => `<div class="block"><div class="t">${esc(b.t)}</div><div>${b.html}</div></div>`).join('')}
        </section>`).join('')}
      <h2 id="trailhead">Official Trailhead trailmix, triaged</h2>
      <p>Every item in the official trailmix <a href="${C.trailmixUrl}" target="_blank" rel="noopener">Prepare for your Marketing Cloud Engagement Specialist Certification</a>, with a priority and the day to do it. <span class="pill must">Must</span> ≈ ${Math.round(thTotal('must') / 6) / 10} h total, <span class="pill skim">Skim</span> ≈ ${Math.round(thTotal('skim') / 6) / 10} h, <span class="pill optional">Optional</span> only if you're ahead. Trailhead units have no Marketing Cloud playground, so read them; there's nothing hands-on to complete. Tick items off as you go.</p>
      ${['Fri', 'Sat', 'Sun', 'Mon'].map(day => {
        const items = th.filter(t => t.day === day); if (!items.length) return '';
        return `<h3>${esc(C.dayNames[day])}</h3><div class="card" style="padding:6px 18px">${items.map((t, i) => {
          const id = 'th-' + th.indexOf(t);
          return `<div class="th-row"><div><a href="${t.url}" target="_blank" rel="noopener"><strong>${esc(t.title)}</strong></a> <span class="pill ${t.priority}">${t.priority === 'must' ? 'Must' : t.priority === 'skim' ? 'Skim' : 'Optional'}</span><div class="meta">${dchip(t.d)} · ${esc(t.type)} · ~${t.mins} min</div><div class="small">${esc(t.note)}</div></div><input type="checkbox" aria-label="Done" data-th="${id}" ${S.th[id] ? 'checked' : ''}></div>`;
        }).join('')}</div>`;
      }).join('')}
    `);
    main.querySelectorAll('[data-th]').forEach(cb => cb.addEventListener('change', () => { S.th[cb.dataset.th] = cb.checked; save(); }));
  }

  /* ================= LESSONS ================= */
  function lessonList() {
    setHTML(`<h1>Lessons</h1><p class="lede">Do them in order. Lesson 0 assumes zero Salesforce experience and teaches the vocabulary the rest depends on. Each lesson ends with a link to its drill.</p>
      <div class="lesson-list">${LESSONS.map(l => `<a class="card" href="#/lessons/${l.id}"><div class="q-head"><strong>${esc(l.title)}</strong>${S.lessons[l.id] ? '<span class="pill good">Done</span>' : `<span class="pill">~${l.mins} min</span>`}</div>${l.d ? dchip(l.d) : '<span class="dchip">Foundations</span>'}<p class="small muted" style="margin:6px 0 0">${esc(l.summary)}</p></a>`).join('')}</div>`);
  }
  function lesson(id) {
    const i = LESSONS.findIndex(l => l.id === id); if (i < 0) return lessonList();
    const l = LESSONS[i], next = LESSONS[i + 1], prev = LESSONS[i - 1];
    setHTML(`<article class="lesson">
      <p class="small"><a href="#/lessons">← All lessons</a></p>
      <h1>${esc(l.title)}</h1>
      <p>${l.d ? dchip(l.d) : '<span class="dchip">Foundations</span>'} <span class="pill">~${l.mins} min</span></p>
      <div class="card"><strong>By the end you can:</strong><ul class="objectives">${l.objectives.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>
      ${l.html}
      <div class="btn-row no-print">
        <button class="btn" id="markDone">${S.lessons[l.id] ? '✓ Completed' : 'Mark lesson complete'}</button>
        ${l.d ? `<a class="btn ghost" href="#/drills/${l.d}">Take the ${esc(DOM[l.d].short)} drill</a>` : ''}
        ${prev ? `<a class="btn ghost" href="#/lessons/${prev.id}">← ${esc(prev.title)}</a>` : ''}
        ${next ? `<a class="btn ghost" href="#/lessons/${next.id}">${esc(next.title)} →</a>` : ''}
      </div></article>`);
    document.getElementById('markDone').addEventListener('click', e => { S.lessons[l.id] = true; save(); e.target.textContent = '✓ Completed'; });
  }

  /* ================= PRACTICE ENGINE (drills + review) ================= */
  function practice(qs, opts) {
    let idx = 0, correct = 0; const results = [];
    const order = qs.map(q => shuffle(q.o.map((_, i) => i)));
    function renderQ() {
      if (cleanup) { cleanup(); cleanup = null; }
      if (idx >= qs.length) return finish();
      const q = qs[idx], perm = order[idx], multi = q.a.length > 1; let sel = [];
      setHTML(`<p class="small"><a href="${opts.back}">← ${esc(opts.backLabel)}</a></p>
        <div class="q-head"><h1 style="font-size:22px">${esc(opts.title)}</h1><span class="muted small">Question ${idx + 1} of ${qs.length} · ${correct} correct so far</span></div>
        <div class="bar"><span style="width:${pct(idx, qs.length)}%"></span></div>
        <div class="card">${dchip(q.d)}
          <div class="q-text">${q.q}</div>${multi ? `<div class="q-choose">Choose ${q.a.length}.</div>` : ''}
          <div class="opts">${perm.map((oi, j) => `<button class="opt" data-oi="${oi}"><span class="key">${L[j]}</span><span>${q.o[oi]}</span></button>`).join('')}</div>
          <div id="fb"></div>
          <div class="btn-row">${multi ? '<button class="btn" id="check" disabled>Check answer</button>' : ''}<button class="btn" id="next" style="display:none">${idx + 1 < qs.length ? 'Next question →' : 'See results'}</button></div>
        </div>`);
      const btns = [...main.querySelectorAll('.opt')], fb = main.querySelector('#fb'), check = main.querySelector('#check'), next = main.querySelector('#next');
      let answered = false;
      function grade() {
        answered = true; const ok = sameSet(sel, q.a); if (ok) correct++;
        results.push({ id: q.id, ok });
        if (ok) { delete S.missed[q.id]; } else { S.missed[q.id] = true; }
        if (opts.onAnswer) opts.onAnswer(q, ok); save();
        btns.forEach(b => { const oi = +b.dataset.oi; b.disabled = true; if (q.a.includes(oi)) b.classList.add(sel.includes(oi) ? 'correct' : 'missed'); else if (sel.includes(oi)) b.classList.add('wrong'); });
        fb.innerHTML = `<div class="explain ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct.' : 'Not quite. Correct answer' + (q.a.length > 1 ? 's are' : ' is') + ' highlighted.'}</b>${q.x}</div>`;
        if (check) check.style.display = 'none'; next.style.display = ''; next.focus();
      }
      btns.forEach(b => b.addEventListener('click', () => {
        if (answered) return; const oi = +b.dataset.oi;
        if (!multi) { sel = [oi]; b.classList.add('sel'); grade(); return; }
        if (sel.includes(oi)) sel = sel.filter(x => x !== oi); else if (sel.length < q.a.length) sel.push(oi);
        btns.forEach(x => x.classList.toggle('sel', sel.includes(+x.dataset.oi)));
        check.disabled = sel.length !== q.a.length;
      }));
      if (check) check.addEventListener('click', grade);
      next.addEventListener('click', () => { idx++; renderQ(); });
      const onKey = e => {
        if (e.target.tagName === 'INPUT' || e.metaKey || e.ctrlKey) return;
        const k = e.key.toUpperCase(), j = L.indexOf(k);
        if (j >= 0 && j < btns.length && !answered) btns[j].click();
        else if (e.key === 'Enter' && answered) next.click();
      };
      document.addEventListener('keydown', onKey); cleanup = () => document.removeEventListener('keydown', onKey);
    }
    function finish() {
      if (cleanup) { cleanup(); cleanup = null; }
      if (opts.onFinish) opts.onFinish(correct, qs.length);
      const wrong = results.filter(r => !r.ok).length;
      setHTML(`<p class="small"><a href="${opts.back}">← ${esc(opts.backLabel)}</a></p>
        <div class="card result-hero"><div class="big ${pct(correct, qs.length) >= C.exam.passPct ? 'pass' : 'fail'}">${pct(correct, qs.length)}%</div>
        <p>${correct} of ${qs.length} correct in <strong>${esc(opts.title)}</strong>.</p>
        <p class="muted small">${wrong ? `${wrong} missed question${wrong > 1 ? 's were' : ' was'} added to <a href="#/review">Review my misses</a>.` : 'Clean sweep. Nothing added to your missed queue.'}</p>
        <div class="btn-row" style="justify-content:center"><button class="btn" id="again">Retry (reshuffled)</button><a class="btn ghost" href="${opts.back}">${esc(opts.backLabel)}</a></div></div>`);
      document.getElementById('again').addEventListener('click', () => practice(shuffle(qs), opts));
    }
    renderQ();
  }

  function drillList() {
    setHTML(`<h1>Domain drills</h1><p class="lede">Untimed practice with instant feedback and an explanation after every question. Use a drill right after its lesson. Misses go into your review queue automatically.</p>
      ${C.domains.map(d => { const n = QS.filter(q => q.set === 'drill' && q.d === d.id).length; const b = S.drills[d.id];
        return `<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/drills/${d.id}"><div class="q-head"><strong>${esc(d.name)}</strong><span class="pill">${n} questions</span></div>${dchip(d.id)}${b ? ` <span class="pill ${b >= C.exam.passPct ? 'good' : 'must'}">Best ${b}%</span>` : ''}</a>`; }).join('')}
      <a class="card" style="display:block;text-decoration:none;color:inherit" href="#/drills/all"><strong>Mixed drill: all domains, shuffled</strong><p class="small muted" style="margin:4px 0 0">Every drill question in random order. Good for a last pass on Sunday night.</p></a>`);
  }
  function drill(d) {
    const all = d === 'all';
    const qs = shuffle(QS.filter(q => q.set === 'drill' && (all || q.d === +d)));
    if (!qs.length) return drillList();
    practice(qs, { title: all ? 'Mixed drill' : DOM[+d].name + ' drill', back: '#/drills', backLabel: 'All drills',
      onFinish: (c, n) => { if (!all) { S.drills[d] = Math.max(S.drills[d] || 0, pct(c, n)); save(); } } });
  }
  function review() {
    const ids = Object.keys(S.missed).filter(id => QBY[id]);
    if (!ids.length) { setHTML(`<h1>Review my misses</h1><div class="card"><p>Your missed queue is empty. Questions you get wrong in drills or mock exams show up here. Answer one correctly here and it leaves the queue.</p><div class="btn-row"><a class="btn" href="#/drills">Go to drills</a><a class="btn ghost" href="#/mocks">Take a mock exam</a></div></div>`); return; }
    const byD = {}; ids.forEach(id => { const d = QBY[id].d; byD[d] = (byD[d] || 0) + 1; });
    setHTML(`<h1>Review my misses</h1><p class="lede">${ids.length} question${ids.length > 1 ? 's' : ''} you've missed. Get one right here and it leaves the queue.</p>
      <div class="card"><table><tbody>${C.domains.map(d => `<tr><td>${dchip(d.id)}</td><td>${byD[d.id] || 0} missed</td><td><a href="#/lessons/${LESSONS.find(l => l.d === d.id)?.id || ''}">Re-read lesson</a></td></tr>`).join('')}</tbody></table>
      <div class="btn-row"><button class="btn" id="go">Start review (${ids.length})</button><button class="btn ghost" id="clear">Clear queue</button></div></div>`);
    document.getElementById('go').addEventListener('click', () => practice(shuffle(ids.map(id => QBY[id])), { title: 'Review: missed questions', back: '#/review', backLabel: 'Review home' }));
    document.getElementById('clear').addEventListener('click', () => { S.missed = {}; save(); review(); });
  }

  /* ================= MOCK EXAMS ================= */
  function buildRandomMock() {
    const out = [];
    C.domains.forEach(d => { out.push(...shuffle(QS.filter(q => q.d === d.id)).slice(0, d.count)); });
    return out.map(q => q.id);
  }
  function mockList() {
    const sets = [
      { id: 'A', title: 'Mock Exam A', text: 'Fixed set of 60, weighted like the real exam. Take it Sunday afternoon under real conditions.' },
      { id: 'B', title: 'Mock Exam B', text: 'A second fixed set of 60 with no overlap with A. Take it Sunday night or Monday morning.' },
      { id: 'R', title: 'Random Mock', text: '60 questions drawn from the whole bank (drills + A + B) at exam weights. Different every time.' }
    ];
    const inprog = S.exam && !S.exam.submitted ? S.exam : null;
    setHTML(`<h1>Mock exams</h1><p class="lede">Real conditions: ${C.exam.questions} questions, ${C.exam.minutes}-minute timer, no feedback until you submit, pass at ${C.exam.passPct}% (${passMark(C.exam.questions)} correct). Flag questions to revisit. Your answers survive a page refresh.</p>
      ${inprog ? `<div class="callout warn"><strong>You have an exam in progress</strong>${esc(inprog.title)}, ${Object.keys(inprog.ans).length} answered. <a href="#/mocks/resume">Resume it</a> or start a new one (that discards it).</div>` : ''}
      ${sets.map(s => { const hist = S.mocks.filter(m => m.set === s.id); const best = hist.length ? Math.max(...hist.map(m => m.pct)) : null;
        return `<div class="card"><div class="q-head"><strong>${s.title}</strong>${best !== null ? `<span class="pill ${best >= C.exam.passPct ? 'good' : 'must'}">Best ${best}% · ${hist.length} attempt${hist.length > 1 ? 's' : ''}</span>` : ''}</div><p class="small muted">${s.text}</p><a class="btn" href="#/mocks/${s.id}">Start ${s.title}</a></div>`; }).join('')}
      ${S.mocks.length ? `<h2>Attempt history</h2><div class="card table-wrap"><table><thead><tr><th>When</th><th>Exam</th><th>Score</th>${C.domains.map(d => `<th>${esc(d.short)}</th>`).join('')}</tr></thead><tbody>
        ${S.mocks.slice().reverse().map(m => `<tr><td class="small">${new Date(m.at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</td><td>${m.set === 'R' ? 'Random' : 'Mock ' + m.set}</td><td><strong class="${m.pct >= C.exam.passPct ? 'pass' : 'fail'}">${m.pct}%</strong></td>${C.domains.map(d => `<td>${m.byD[d.id] ? pct(m.byD[d.id][0], m.byD[d.id][1]) + '%' : '—'}</td>`).join('')}</tr>`).join('')}
      </tbody></table></div>` : ''}`);
  }
  function mock(setId) {
    if (setId === 'result') return results();
    if (setId === 'resume' && S.exam && !S.exam.submitted) return runExam();
    if (!['A', 'B', 'R'].includes(setId)) return mockList();
    const ids = setId === 'R' ? buildRandomMock() : shuffle(QS.filter(q => q.set === setId).map(q => q.id));
    S.exam = { set: setId, title: setId === 'R' ? 'Random Mock' : 'Mock Exam ' + setId, ids,
      perm: ids.map(id => shuffle(QBY[id].o.map((_, i) => i))), ans: {}, flags: {}, cur: 0,
      end: Date.now() + C.exam.minutes * 60000, submitted: false };
    save(); history.replaceState(null, '', '#/mocks/resume'); runExam();
  }
  function runExam() {
    const X = S.exam; let timerId = null;
    let lastCur = -1;
    function render() {
      const keep = lastCur === X.cur; lastCur = X.cur;
      const id = X.ids[X.cur], q = QBY[id], perm = X.perm[X.cur], multi = q.a.length > 1, sel = X.ans[X.cur] || [];
      const answered = Object.keys(X.ans).filter(k => X.ans[k].length).length;
      setHTML(`<div class="exam-bar"><strong>${esc(X.title)}</strong><span class="timer" id="timer">--:--</span><span class="small muted">${answered}/${X.ids.length} answered · ${Object.keys(X.flags).filter(k => X.flags[k]).length} flagged</span>
          <button class="btn small" id="submit" style="margin-left:auto">Submit exam</button></div>
        <div class="card"><div class="q-head"><span class="muted small">Question ${X.cur + 1} of ${X.ids.length}</span>
          <button class="btn ghost small" id="flag">${X.flags[X.cur] ? '★ Flagged' : '☆ Flag for review'}</button></div>
          <div class="q-text">${q.q}</div>${multi ? `<div class="q-choose">Choose ${q.a.length}.</div>` : ''}
          <div class="opts">${perm.map((oi, j) => `<button class="opt ${sel.includes(oi) ? 'sel' : ''}" data-oi="${oi}"><span class="key">${L[j]}</span><span>${q.o[oi]}</span></button>`).join('')}</div>
          <div class="btn-row"><button class="btn ghost" id="prev" ${X.cur === 0 ? 'disabled' : ''}>← Previous</button><button class="btn" id="nextq" ${X.cur === X.ids.length - 1 ? 'disabled' : ''}>Next →</button></div>
        </div>
        <div class="card"><strong class="small">Jump to question</strong> <span class="small muted">(blue = answered, dot = flagged)</span>
          <div class="palette">${X.ids.map((_, i) => `<button data-go="${i}" class="${(X.ans[i] || []).length ? 'ans' : ''} ${X.flags[i] ? 'flag' : ''} ${i === X.cur ? 'cur' : ''}">${i + 1}</button>`).join('')}</div></div>`, keep);
      main.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
        const oi = +b.dataset.oi; let s = (X.ans[X.cur] || []).slice();
        if (!multi) s = [oi]; else if (s.includes(oi)) s = s.filter(x => x !== oi); else if (s.length < q.a.length) s.push(oi); else { s.shift(); s.push(oi); }
        X.ans[X.cur] = s; save(); render();
      }));
      main.querySelector('#flag').addEventListener('click', () => { X.flags[X.cur] = !X.flags[X.cur]; save(); render(); });
      main.querySelector('#prev').addEventListener('click', () => { X.cur--; save(); render(); });
      main.querySelector('#nextq').addEventListener('click', () => { X.cur++; save(); render(); });
      main.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { X.cur = +b.dataset.go; save(); render(); }));
      main.querySelector('#submit').addEventListener('click', () => {
        const un = X.ids.length - answered, fl = Object.keys(X.flags).filter(k => X.flags[k]).length;
        const box = document.createElement('div'); box.className = 'callout warn';
        box.innerHTML = `<strong>Submit now?</strong>${un ? un + ' unanswered (they count as wrong). ' : ''}${fl ? fl + ' flagged. ' : ''}<div class="btn-row"><button class="btn small" id="yes">Yes, submit</button><button class="btn ghost small" id="no">Keep working</button></div>`;
        main.prepend(box); box.querySelector('#yes').addEventListener('click', submit); box.querySelector('#no').addEventListener('click', () => box.remove());
      });
      tick();
    }
    function tick() {
      const left = (X.end - Date.now()) / 1000, el = document.getElementById('timer');
      if (left <= 0) return submit();
      if (el) { el.textContent = fmtTime(left); el.classList.toggle('low', left < 600); }
    }
    function submit() {
      clearInterval(timerId); cleanup = null;
      let correct = 0; const byD = {};
      X.ids.forEach((id, i) => { const q = QBY[id], ok = sameSet(X.ans[i] || [], q.a); byD[q.d] = byD[q.d] || [0, 0]; byD[q.d][1]++; if (ok) { correct++; byD[q.d][0]++; delete S.missed[id]; } else S.missed[id] = true; });
      const used = Math.min(C.exam.minutes * 60, Math.round((Date.now() - (X.end - C.exam.minutes * 60000)) / 1000));
      X.submitted = true; X.score = correct; X.byD = byD; X.used = used;
      S.mocks.push({ set: X.set, at: Date.now(), score: correct, n: X.ids.length, pct: pct(correct, X.ids.length), byD, used });
      save(); history.replaceState(null, '', '#/mocks/result'); results();
    }
    timerId = setInterval(tick, 1000); cleanup = () => clearInterval(timerId);
    render();
  }
  function results(filter) {
    const X = S.exam; if (!X || !X.submitted) return mockList();
    const n = X.ids.length, p = pct(X.score, n), passed = X.score >= passMark(n);
    const weak = C.domains.filter(d => X.byD[d.id] && pct(X.byD[d.id][0], X.byD[d.id][1]) < 70);
    const rows = X.ids.map((id, i) => ({ i, q: QBY[id], ok: sameSet(X.ans[i] || [], QBY[id].a) }));
    const shown = filter === 'all' ? rows : rows.filter(r => !r.ok);
    setHTML(`<p class="small"><a href="#/mocks">← Mock exams</a></p>
      <div class="card result-hero"><div class="big ${passed ? 'pass' : 'fail'}">${p}%</div>
        <p><strong>${passed ? 'PASS' : 'Not yet'}</strong>: ${X.score} of ${n} correct (pass = ${passMark(n)}). Time used ${fmtTime(X.used)} of ${C.exam.minutes}:00.</p>
        <p class="small muted">${passed ? (p < 75 ? 'Passing, but with a thin margin. Aim for 75%+ on practice to absorb exam-day nerves and unfamiliar wording.' : 'Solid. Keep the margin by reviewing every miss below.') : 'Use the domain breakdown to decide what to re-study, then review every miss below.'}</p>
        <div class="btn-row" style="justify-content:center"><button class="btn small" id="copy">Copy result summary</button><a class="btn ghost small" href="#/review">Drill my misses</a></div></div>
      <h2>By domain</h2><div class="card"><table><thead><tr><th>Domain</th><th>Score</th><th></th></tr></thead><tbody>
        ${C.domains.map(d => { const b = X.byD[d.id] || [0, 0]; const pp = pct(b[0], b[1]); return `<tr><td>${dchip(d.id)}</td><td>${b[0]}/${b[1]} (${pp}%)</td><td style="width:40%"><div class="bar"><span style="width:${pp}%;background:var(--d${d.id})"></span></div></td></tr>`; }).join('')}
      </tbody></table>${weak.length ? `<p class="small">Re-study first: ${weak.map(d => `<a href="#/lessons/${LESSONS.find(l => l.d === d.id).id}">${esc(d.short)}</a>`).join(', ')}.</p>` : ''}</div>
      <h2>Answer review</h2>
      <div class="filters"><button class="${filter === 'all' ? '' : 'on'}" data-f="miss">Misses only (${rows.filter(r => !r.ok).length})</button><button class="${filter === 'all' ? 'on' : ''}" data-f="all">All ${n}</button></div>
      ${shown.map(r => { const q = r.q, mine = X.ans[r.i] || [];
        return `<div class="card">${dchip(q.d)} <span class="pill ${r.ok ? 'good' : 'must'}">Q${r.i + 1} · ${r.ok ? 'Correct' : 'Missed'}</span>
          <div class="q-text">${q.q}</div>
          <div class="opts">${X.perm[r.i].map((oi, j) => `<div class="opt ${q.a.includes(oi) ? (mine.includes(oi) ? 'correct' : 'missed') : (mine.includes(oi) ? 'wrong' : '')}"><span class="key">${L[j]}</span><span>${q.o[oi]}</span></div>`).join('')}</div>
          <div class="explain ${r.ok ? 'ok' : 'no'}">${q.x}</div></div>`; }).join('')}`);
    main.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => results(b.dataset.f)));
    document.getElementById('copy').addEventListener('click', e => {
      const txt = `${X.title}: ${p}% (${X.score}/${n}) ${passed ? 'PASS' : 'below pass'}\n` + C.domains.map(d => { const b = X.byD[d.id] || [0, 0]; return `${d.short}: ${b[0]}/${b[1]}`; }).join('\n');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => e.target.textContent = 'Copied ✓', () => { e.target.textContent = 'Copy failed'; });
    });
  }

  /* ================= FLASHCARDS ================= */
  function flashcards() {
    let filt = 'all', onlyNew = false, deck = [], i = 0;
    function build() { deck = shuffle(FC.map((c, k) => Object.assign({ k }, c)).filter(c => (filt === 'all' || c.d === +filt) && (!onlyNew || !S.fc[c.k]))); i = 0; }
    function render() {
      if (cleanup) { cleanup(); cleanup = null; }
      const known = FC.filter((c, k) => S.fc[k]).length;
      const c = deck[i];
      setHTML(`<h1>Flashcards</h1><p class="lede">${FC.length} cards on the terms and facts the exam leans on. Click a card (or press Space) to flip it. Mark the ones you know so you can focus on the rest. You know ${known} of ${FC.length}.</p>
        <div class="filters">${['all', ...C.domains.map(d => d.id)].map(f => `<button data-f="${f}" class="${String(filt) === String(f) ? 'on' : ''}">${f === 'all' ? 'All' : esc(DOM[f].short)}</button>`).join('')}
          <button data-n class="${onlyNew ? 'on' : ''}">Hide known</button></div>
        ${c ? `<div class="fc-stage"><div class="fc" id="card" tabindex="0" role="button" aria-label="Flip card">
          <div class="fc-face"><div class="term">${c.f}</div><div class="fc-hint">${dchip(c.d)} · card ${i + 1} of ${deck.length} · click to flip</div></div>
          <div class="fc-face back"><div class="def">${c.b}</div></div></div></div>
          <div class="btn-row" style="justify-content:center"><button class="btn ghost" id="prev" ${i === 0 ? 'disabled' : ''}>←</button>
          <button class="btn ghost" id="learning">Still learning</button><button class="btn" id="know">${S.fc[c.k] ? '✓ Known' : 'I know this'}</button>
          <button class="btn ghost" id="nextc">→</button></div>`
          : `<div class="card"><p>No cards left in this filter. ${onlyNew ? 'Turn off "Hide known" or ' : ''}pick another domain.</p><button class="btn ghost" id="resetfc">Reset known cards</button></div>`}`);
      main.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { filt = b.dataset.f; build(); render(); }));
      main.querySelector('[data-n]').addEventListener('click', () => { onlyNew = !onlyNew; build(); render(); });
      const rs = main.querySelector('#resetfc'); if (rs) rs.addEventListener('click', () => { S.fc = {}; save(); build(); render(); });
      if (!c) return;
      const card = main.querySelector('#card'); const flip = () => card.classList.toggle('flip');
      card.addEventListener('click', flip);
      const go = d => { i = Math.min(deck.length - 1, Math.max(0, i + d)); render(); };
      main.querySelector('#prev').addEventListener('click', () => go(-1));
      main.querySelector('#nextc').addEventListener('click', () => { if (i === deck.length - 1) { build(); render(); } else go(1); });
      main.querySelector('#know').addEventListener('click', () => { S.fc[c.k] = true; save(); if (onlyNew) { deck.splice(i, 1); if (i >= deck.length) i = Math.max(0, deck.length - 1); render(); } else go(1); });
      main.querySelector('#learning').addEventListener('click', () => { delete S.fc[c.k]; save(); go(1); });
      const onKey = e => { if (e.key === ' ') { e.preventDefault(); flip(); } else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); };
      document.addEventListener('keydown', onKey); cleanup = () => document.removeEventListener('keydown', onKey);
    }
    build(); render();
  }

  /* ================= EXERCISES ================= */
  function exerciseList() {
    setHTML(`<h1>Interactive exercises</h1><p class="lede">Scenario sorting and calculations that build the "which tool / which setting" reflex the exam tests. Each takes 5 to 10 minutes.</p>
      ${EX.map(x => `<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/exercises/${x.id}"><div class="q-head"><strong>${esc(x.title)}</strong>${S.ex[x.id] !== undefined ? `<span class="pill ${S.ex[x.id] >= 80 ? 'good' : 'must'}">Best ${S.ex[x.id]}%</span>` : `<span class="pill">${x.items.length} items</span>`}</div>${dchip(x.d)}<p class="small muted" style="margin:6px 0 0">${esc(x.intro)}</p></a>`).join('')}`);
  }
  function exercise(id) {
    const x = EX.find(e => e.id === id); if (!x) return exerciseList();
    const items = x.type === 'calc' ? x.items : shuffle(x.items);
    setHTML(`<p class="small"><a href="#/exercises">← All exercises</a></p><h1>${esc(x.title)}</h1><p>${dchip(x.d)}</p><p class="lede">${esc(x.intro)}</p>
      ${x.context ? `<div class="card">${x.context}</div>` : ''}
      <div id="items">${items.map((it, k) => `<div class="ex-item" data-k="${k}"><p>${k + 1}. ${it.p}</p>
        ${x.type === 'calc' ? `<input type="number" step="any" inputmode="decimal" placeholder="Your answer${it.unit ? ' (' + esc(it.unit) + ')' : ''}" aria-label="Answer">`
          : `<select aria-label="Answer"><option value="">Choose…</option>${(it.choices || x.choices).map(c => `<option>${esc(c)}</option>`).join('')}</select>`}
        <div class="ex-fb"></div></div>`).join('')}</div>
      <div class="btn-row"><button class="btn" id="checkAll">Check answers</button><button class="btn ghost" id="redo">Reset</button><span id="exScore" class="muted"></span></div>`);
    document.getElementById('checkAll').addEventListener('click', () => {
      let ok = 0;
      main.querySelectorAll('.ex-item').forEach(el => {
        const it = items[+el.dataset.k], inp = el.querySelector('select,input'); let good;
        if (x.type === 'calc') { const v = parseFloat(inp.value); good = !isNaN(v) && Math.abs(v - it.a) <= (it.tol ?? 0.1); }
        else good = inp.value === it.a;
        if (good) ok++;
        el.classList.toggle('ok', good); el.classList.toggle('no', !good);
        el.querySelector('.ex-fb').innerHTML = `${good ? '<strong>Correct.</strong> ' : `<strong>Answer: ${esc(String(it.a))}${it.unit ? ' ' + esc(it.unit) : ''}.</strong> `}${it.x}`;
      });
      const sc = pct(ok, items.length); S.ex[x.id] = Math.max(S.ex[x.id] || 0, sc); save();
      document.getElementById('exScore').textContent = `${ok}/${items.length} correct (${sc}%)`;
    });
    document.getElementById('redo').addEventListener('click', () => exercise(id));
  }

  /* ================= STATIC PAGES ================= */
  function cheatsheet() { setHTML(`<div class="cheat"><div class="q-head"><h1>Cheat sheet</h1><button class="btn ghost small no-print" onclick="window.print()">Print</button></div><p class="lede">Read this in the last 30 minutes before the exam. Everything here is tested or is a common distractor.</p>${C.cheatsheet}</div>`); }
  function strategy() { setHTML(`<h1>Test-taking strategy</h1>${C.strategy}`); }
  function progress() {
    const thDone = Object.values(S.th).filter(Boolean).length;
    setHTML(`<h1>My progress</h1><p class="lede">Stored only in this browser on this device. Clearing browser data erases it.</p>
      <div class="card"><table><tbody>
        <tr><td>Lessons completed</td><td>${LESSONS.filter(l => S.lessons[l.id]).length} / ${LESSONS.length}</td></tr>
        <tr><td>Trailhead items ticked</td><td>${thDone} / ${C.trailhead.length}</td></tr>
        ${C.domains.map(d => `<tr><td>Best drill: ${esc(d.short)}</td><td>${S.drills[d.id] !== undefined ? S.drills[d.id] + '%' : '—'}</td></tr>`).join('')}
        <tr><td>Mock attempts</td><td>${S.mocks.length}${S.mocks.length ? ' (best ' + Math.max(...S.mocks.map(m => m.pct)) + '%)' : ''}</td></tr>
        <tr><td>Flashcards known</td><td>${Object.keys(S.fc).length} / ${FC.length}</td></tr>
        <tr><td>Missed-question queue</td><td>${Object.keys(S.missed).length}</td></tr>
      </tbody></table></div>
      <div class="callout"><strong>Readiness rule of thumb</strong>You're in good shape when you score 75% or better on two different mock exams and no domain is below 65%.</div>
      <div class="btn-row"><button class="btn ghost" id="reset">Reset all progress</button></div>`);
    document.getElementById('reset').addEventListener('click', e => {
      if (e.target.dataset.confirm) { try { localStorage.removeItem(KEY); } catch (er) { } S = { lessons: {}, drills: {}, mocks: [], missed: {}, fc: {}, ex: {}, th: {}, exam: null }; progress(); }
      else { e.target.dataset.confirm = 1; e.target.textContent = 'Click again to erase everything'; }
    });
  }

  route();
})();
