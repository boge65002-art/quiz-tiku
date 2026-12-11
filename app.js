/* 刷题题库 · 前端交互逻辑（无依赖，可直接双击 index.html 运行） */
'use strict';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const KEYS = {
  answers: 'qt_answers_v1',
  submitted: 'qt_submitted_v1',
  fav: 'qt_favorites_v1',
  notes: 'qt_notes_v1',
  stats: 'qt_stats_v1',
  settings: 'qt_settings_v1',
  encourage: 'qt_encourage_v1'
};
const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 无痕模式忽略 */ } }
};

let answers = store.get(KEYS.answers, {});
let submitted = store.get(KEYS.submitted, {});
let favorites = store.get(KEYS.fav, {});
let notes = store.get(KEYS.notes, {});
let stats = Object.assign({ answered: 0, correct: 0, minutes: 0, visits: 0, perSubject: {}, groups: {} }, store.get(KEYS.stats, {}));
let settings = Object.assign({ encourage: true, interval: 10, autoNext: false }, store.get(KEYS.settings, {}));
let encourageState = Object.assign({ minutes: 0 }, store.get(KEYS.encourage, {}));

stats.visits += 1;
store.set(KEYS.stats, stats);

const QUOTES = [
  { text: '不积跬步，无以至千里；不积小流，无以成江海。', author: '《荀子·劝学》' },
  { text: '业精于勤，荒于嬉；行成于思，毁于随。', author: '韩愈' },
  { text: '学不可以已。', author: '《荀子·劝学》' },
  { text: '吾尝终日而思矣，不如须臾之所学也。', author: '《荀子·劝学》' },
  { text: '人一能之，己百之；人十能之，己千之。', author: '《礼记·中庸》' },
  { text: '博学之，审问之，慎思之，明辨之，笃行之。', author: '《礼记·中庸》' },
  { text: '千里之行，始于足下。', author: '《道德经》' },
  { text: '每一天都是一个新的开始，每一次练习都在靠近目标。', author: '题库寄语' }
];

const state = {
  subjectKey: 'med',
  data: null,
  filters: { chapter: '全部章节', source: '全部来源', type: '全部题型' },
  keyword: '',
  visibleCount: 60,
  groupId: null,
  isSubmitted: false,
  results: null,
  lectureOpen: false,
  sidebarCollapsed: false
};

/* ============ 科目加载 ============ */
function renderTabs() {
  $('subjectTabs').innerHTML = window.QUIZ_SUBJECTS.map(s =>
    `<button class="subject-tab ${s.key === state.subjectKey ? 'active' : ''}" data-subject="${s.key}">${esc(s.label)}</button>`
  ).join('');
  $('subjectTabs').querySelectorAll('[data-subject]').forEach(btn => {
    btn.onclick = () => switchSubject(btn.dataset.subject);
  });
}

function switchSubject(key) {
  if (key === state.subjectKey && state.data) return Promise.resolve();
  state.subjectKey = key;
  state.groupId = null;
  state.isSubmitted = false;
  state.keyword = '';
  state.visibleCount = 60;
  $('searchInput').value = '';
  $('searchClear').hidden = true;
  state.filters = { chapter: '全部章节', source: '全部来源', type: '全部题型' };
  renderTabs();
  return loadCurrentSubject();
}

function loadCurrentSubject() {
  const subject = window.QUIZ_SUBJECTS.find(s => s.key === state.subjectKey);
  $('loading').hidden = false;
  $('content').hidden = true;
  $('bottombar').hidden = true;
  $('loadingText').textContent = `正在加载${subject.label}题库…`;
  return window.loadSubjectData(subject).then(data => {
    state.data = data;
    $('loading').hidden = true;
    $('content').hidden = false;
    renderFilters();
    renderLibrary();
    $('lectureBody').innerHTML = '<div class="lecture-empty">进入题组后，这里会显示相关讲义速查。</div>';
    $('lectureSub').textContent = '与本题组相关';
  }).catch(err => {
    $('loading').innerHTML = `<div class="empty-state"><span class="big">!</span><p>${esc(err.message)}</p><p class="small muted">请确认 data/ 目录下的题库文件与 index.html 放在一起。</p></div>`;
  });
}

/* ============ 筛选与搜索 ============ */
function groupTypes(data) {
  const set = new Set();
  data.groups.forEach(g => g.stems.forEach(s => set.add(typeLabel(s.type))));
  return [...set];
}
function typeLabel(type) {
  return ({ single: '单项选择', multi: '多项选择', blank: '填空题', judge: '判断题' })[type] || type;
}
function renderFilters() {
  const d = state.data;
  const groups = d.groups;
  const build = (label, items, selected) => `
    <div class="filter-list">
      ${items.map(item => `<button class="filter-item ${item.value === selected ? 'active' : ''}" data-filter="${label}" data-value="${esc(item.value)}">
        <span>${esc(item.value)}</span><span class="count">${item.count}</span></button>`).join('')}
    </div>`;
  const countBy = (attr, value) => groups.filter(g => g[attr] === value).length;
  const uniq = (attr) => [...new Set(groups.map(g => g[attr]))];
  $('chapterFilter').innerHTML = build('chapter', [{ value: '全部章节', count: groups.length }, ...uniq('chapter').map(v => ({ value: v, count: countBy('chapter', v) }))], state.filters.chapter);
  $('sourceFilter').innerHTML = build('source', [{ value: '全部来源', count: groups.length }, ...uniq('source').map(v => ({ value: v, count: countBy('source', v) }))], state.filters.source);
  const typeCounts = {};
  groups.forEach(g => g.stems.forEach(s => { const t = typeLabel(s.type); typeCounts[t] = (typeCounts[t] || 0) + 1; }));
  $('typeFilter').innerHTML = build('type', [{ value: '全部题型', count: groups.reduce((n, g) => n + g.stems.length, 0) }, ...Object.entries(typeCounts).map(([value, count]) => ({ value, count }))], state.filters.type);
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.onclick = () => {
      state.filters[btn.dataset.filter] = btn.dataset.value;
      state.visibleCount = 60;
      renderFilters();
      renderLibrary();
    };
  });
  renderSideProgress();
}

function filteredGroups() {
  const f = state.filters;
  const kw = state.keyword.trim().toLowerCase();
  return state.data.groups.filter(g => {
    if (f.chapter !== '全部章节' && g.chapter !== f.chapter) return false;
    if (f.source !== '全部来源' && g.source !== f.source) return false;
    if (f.type !== '全部题型' && !g.stems.some(s => typeLabel(s.type) === f.type)) return false;
    if (kw) {
      const hay = [g.title, g.chapter, g.source, (g.tags || []).join(' '), g.stem || '',
        g.stems.map(s => s.text + (s.options || []).map(o => o.text).join(' ')).join(' ')].join(' ').toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });
}

function renderSideProgress() {
  const d = state.data;
  if (!d) return;
  const ids = d.groups.map(g => g.id);
  const done = ids.filter(id => submitted[id]).length;
  const totalStems = d.groups.reduce((n, g) => n + g.stems.length, 0);
  const answeredStems = d.groups.reduce((n, g) => n + g.stems.filter(s => answers[s.id] && answers[s.id].length).length, 0);
  $('sideProgress').innerHTML = `
    <h4>本科目进度</h4>
    <div class="progress-row"><span>题组完成</span><span>${done} / ${ids.length}</span></div>
    <div class="progress-bar"><i style="width:${ids.length ? done / ids.length * 100 : 0}%"></i></div>
    <div class="progress-row"><span>小题作答</span><span>${answeredStems} / ${totalStems}</span></div>
    <div class="progress-bar"><i style="width:${totalStems ? answeredStems / totalStems * 100 : 0}%"></i></div>`;
}

/* ============ 题库首页 ============ */
function renderLibrary() {
  const d = state.data;
  const groups = filteredGroups();
  const totalStems = d.groups.reduce((n, g) => n + g.stems.length, 0);
  const done = d.groups.filter(g => submitted[g.id]).length;
  const quote = QUOTES[stats.visits % QUOTES.length];
  const keywordHtml = state.keyword ? `<p class="small muted">搜索「${esc(state.keyword)}」：找到 ${groups.length} 个题组</p>` : '';
  const shown = groups.slice(0, state.visibleCount);
  const moreHtml = groups.length > shown.length
    ? `<div style="text-align:center;margin:18px 0"><button class="btn" id="loadMoreBtn">显示更多题组（已显示 ${shown.length} / ${groups.length}）</button></div>`
    : '';
  $('content').innerHTML = `
    <div class="bank-hero">
      <h1>${esc(d.meta.title)}</h1>
      <p>${esc(d.meta.desc)}</p>
      <div class="hero-stats">
        <div class="hero-stat"><strong>${d.groups.length}</strong><span>题组</span></div>
        <div class="hero-stat"><strong>${totalStems}</strong><span>小题</span></div>
        <div class="hero-stat"><strong>${done}</strong><span>已完成</span></div>
        <div class="hero-stat"><strong>${stats.answered}</strong><span>累计作答</span></div>
      </div>
    </div>
    <div class="encourage-strip">✦ ${esc(quote.text)} <span class="muted">— ${esc(quote.author)}</span></div>
    <div class="section-title"><h2>题组列表</h2><span>点击题组开始练习 · ← → 切换题组</span></div>
    ${keywordHtml}
    <div class="group-grid">
      ${shown.map(g => groupCardHtml(g)).join('') || `<div class="empty-state" style="grid-column:1/-1"><span class="big">⌕</span><p>当前筛选下没有题组</p><p class="small">试试更换章节、来源或清除搜索词</p></div>`}
    </div>
    ${moreHtml}
    <div class="card small muted" style="margin-top:18px">
      题库数据来自参考站公开题库 · 所有作答、收藏与笔记仅保存在本浏览器中
    </div>`;
  $('content').querySelectorAll('[data-group]').forEach(btn => btn.onclick = () => startGroup(btn.dataset.group));
  if ($('loadMoreBtn')) $('loadMoreBtn').onclick = () => {
    state.visibleCount += 60;
    renderLibrary();
    $('loadMoreBtn')?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };
}

function groupCardHtml(g) {
  const st = stats.groups[g.id];
  const done = !!submitted[g.id];
  const fav = !!favorites[g.id];
  const types = [...new Set(g.stems.map(s => typeLabel(s.type)))];
  return `<button class="group-card" data-group="${esc(g.id)}">
    <div class="group-card-head">
      <h3>${highlight(g.title)}</h3>
      ${done ? `<span class="badge green">✓ 已完成</span>` : fav ? `<span class="badge" style="color:var(--orange)">☆ 收藏</span>` : ''}
    </div>
    <div class="group-card-meta">${esc(g.chapter)} · ${esc(g.source)} · ${g.stems.length} 个小题</div>
    <div class="group-tags">
      ${types.map(t => `<span class="tag blue">${esc(t)}</span>`).join('')}
      ${(g.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}
      ${(g.lectureIds || []).length ? `<span class="tag purple">📖 ${g.lectureIds.length} 份讲义</span>` : ''}
    </div>
    ${done && st ? `<div class="group-progress"><div class="bar"><i style="width:${st.total ? st.correct / st.total * 100 : 0}%"></i></div><small>上次正确 ${st.correct} / ${st.total}</small></div>` : ''}
  </button>`;
}
function highlight(text) {
  const s = esc(text);
  const kw = state.keyword.trim();
  if (!kw) return s;
  return s.replace(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
}

/* ============ 刷题界面 ============ */
function startGroup(id) {
  if (!state.data.groups.some(g => g.id === id)) return;
  state.groupId = id;
  state.isSubmitted = !!submitted[id];
  state.results = null;
  renderQuiz();
  renderLecture();
  $('bottombar').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function currentGroup() { return state.data.groups.find(g => g.id === state.groupId); }
function currentList() { return filteredGroups(); }

function navigateGroup(delta) {
  const list = currentList();
  if (!list.length) return;
  let idx = list.findIndex(g => g.id === state.groupId);
  idx = (idx + delta + list.length) % list.length;
  startGroup(list[idx].id);
}

function renderQuiz() {
  const g = currentGroup();
  const list = currentList();
  const idx = list.findIndex(x => x.id === g.id);
  const savedAnswers = answers;
  const r = state.results;
  $('content').innerHTML = `
    <div class="quiz-head">
      <div class="quiz-head-top">
        <div>
          <button class="link-btn" id="backToList" style="padding:0;margin-bottom:6px">← 返回题组列表</button>
          <h1>${esc(g.title)}</h1>
          <div class="sub">${esc(g.chapter)} · ${esc(g.source)} · ${g.stems.length} 个小题 · ${(g.tags || []).join(' / ')}</div>
        </div>
        <div class="quiz-head-actions">
          <button class="btn btn-sm" id="lectureToggle">${state.lectureOpen ? '收起讲义' : '📖 讲义'}</button>
          ${state.isSubmitted ? `<button class="btn btn-sm" id="redoBtn">修改作答</button>` : ''}
        </div>
      </div>
      <div class="quiz-progress-line">
        <div class="bar"><i style="width:${list.length ? (idx + 1) / list.length * 100 : 0}%"></i></div>
        <span>第 ${idx + 1} / ${list.length} 组</span>
      </div>
    </div>
    ${state.isSubmitted && r ? resultBannerHtml(r) : ''}
    ${g.stem ? `<div class="shared-stem"><div class="stem-label">共用题干 · ${g.stems.length} 个小题共用</div><div>${highlight(g.stem)}</div></div>` : ''}
    ${g.stems.map((s, i) => stemHtml(s, i, savedAnswers, r)).join('')}
    <div class="card small muted" style="text-align:center;padding:12px">
      快捷键：← / → 切换题组 · Enter 提交 · S 开关讲义 · Esc 关闭弹窗
    </div>`;

  $('backToList').onclick = backToList;
  $('lectureToggle').onclick = toggleLecture;
  if ($('redoBtn')) $('redoBtn').onclick = redoGroup;
  bindStemEvents(g);
  updateBottomBar();
  renderSideProgress();
}

function resultBannerHtml(r) {
  const rate = r.total ? Math.round(r.correct / r.total * 100) : 0;
  return `<div class="result-banner">
    <div><strong>${rate >= 80 ? '做得漂亮！' : rate >= 60 ? '继续保持！' : '再复盘一遍～'}</strong>
      <div class="small muted">${r.correct === r.total ? '全部答对' : `正确率 ${rate}%`} · 作答已保存到本机</div></div>
    <div class="result-stats">
      <span>正确 <b class="green">${r.correct}</b></span>
      <span>部分正确 <b class="orange">${r.partial}</b></span>
      <span>错误 <b class="red">${r.wrong}</b></span>
      <span>共 ${r.total} 题</span>
    </div>
  </div>`;
}

function stemHtml(s, index, savedAnswers, result) {
  const val = savedAnswers[s.id] || [];
  const res = result && result.details[s.id];
  const type = s.type;
  let body = '';
  if (type === 'blank') {
    body = `<div>${(s.blanks || ['']).map((label, i) => `
      <div class="blank-row"><label>${esc(label || `第 ${i + 1} 空`)}：</label>
        <input class="blank-input" data-blank="${i}" data-stem="${esc(s.id)}" value="${esc(val[i] || '')}" placeholder="填写答案" ${state.isSubmitted ? 'readonly' : ''} />
        ${res && res.blankOk && res.blankOk[i] === false ? `<span class="red small">参考答案：${esc(s.answer[i] || '')}</span>` : ''}
      </div>`).join('')}</div>`;
  } else {
    body = `<div class="${type === 'judge' ? 'judge-options' : 'options'}">
      ${(s.options || []).map(o => {
        const selected = val.includes(o.key);
        let cls = selected ? 'selected' : '';
        if (res) {
          const isAnswer = s.answer.includes(o.key);
          if (isAnswer && selected) cls = 'correct';
          else if (isAnswer && !selected) cls = 'missed';
          else if (!isAnswer && selected) cls = 'wrong';
        }
        const note = res && s.answer.includes(o.key) ? '<span class="opt-note">✓ 正确答案</span>' : '';
        return `<button type="button" class="option ${cls}" data-option="${esc(o.key)}" data-stem="${esc(s.id)}" ${state.isSubmitted ? 'disabled' : ''}>
          <span class="key">${esc(o.key)}</span><span>${highlight(o.text)}</span>${note}</button>`;
      }).join('')}
    </div>`;
  }
  let exp = '';
  if (state.isSubmitted && res) {
    const cls = res.status === 'right' ? 'right' : res.status === 'partial' ? 'partial' : 'wrong';
    const title = res.status === 'right' ? '✓ 回答正确' : res.status === 'partial' ? '◐ 部分正确（橙色 = 漏选）' : '✗ 回答有误';
    const ansText = type === 'blank' ? (s.answer || []).join(' / ') : (s.answer || []).join('、');
    exp = `<div class="explanation ${cls}">
      <div class="ans-line">${title}　<span class="muted">正确答案：${esc(ansText)}</span></div>
      <p><span class="exp-label">解析：</span>${esc(s.explanation || '暂无解析')}</p>
      ${((s.lectureIds || currentGroup().lectureIds || [])).length ? `<div class="lecture-ref">📖 相关讲义：${(s.lectureIds || currentGroup().lectureIds || []).map(id => {
        const lec = (state.data.lectures || []).find(l => l.id === id);
        return lec ? `<button class="lecture-ref-link" data-lecture="${esc(id)}">${esc(lec.title)}</button>` : esc(id);
      }).join(' · ')}</div>` : ''}
    </div>`;
  }
  return `<div class="stem-card" id="stem-${esc(s.id)}">
    <div class="stem-head"><span class="stem-num">${index + 1}</span><span class="badge blue">${esc(typeLabel(type))}</span>
      ${res ? `<span class="badge ${res.status === 'right' ? 'green' : res.status === 'partial' ? 'orange' : 'red'}">${res.status === 'right' ? '正确' : res.status === 'partial' ? '部分' : '错误'}</span>` : ''}
    </div>
    <div class="stem-text">${highlight(s.text)}</div>
    ${body}${exp}
  </div>`;
}

function bindStemEvents(g) {
  document.querySelectorAll('[data-option]').forEach(btn => {
    btn.onclick = () => {
      if (state.isSubmitted) return;
      const stemId = btn.dataset.stem;
      const key = btn.dataset.option;
      const stem = g.stems.find(s => s.id === stemId);
      const cur = answers[stemId] || [];
      let next;
      if (stem.type === 'multi') next = cur.includes(key) ? cur.filter(k => k !== key) : [...cur, key];
      else next = [key];
      answers[stemId] = next;
      store.set(KEYS.answers, answers);
      btn.parentElement.querySelectorAll('[data-option]').forEach(b => b.classList.toggle('selected', next.includes(b.dataset.option)));
      renderSideProgress();
    };
  });
  document.querySelectorAll('[data-blank]').forEach(input => {
    input.oninput = () => {
      const id = input.dataset.stem;
      const idx = Number(input.dataset.blank);
      const cur = answers[id] || [];
      cur[idx] = input.value;
      answers[id] = cur;
      store.set(KEYS.answers, answers);
      renderSideProgress();
    };
  });
  document.querySelectorAll('[data-lecture]').forEach(btn => {
    btn.onclick = () => { state.lectureOpen = true; renderLecture(true); };
  });
}

function normalize(s) { return String(s == null ? '' : s).replace(/\s+/g, '').replace(/[，,。．.；;]/g, '').toLowerCase(); }

function submitGroup() {
  const g = currentGroup();
  if (state.isSubmitted) { redoGroup(); return; }
  const unanswered = g.stems.filter(s => !(answers[s.id] || []).some(v => String(v).trim() !== '')).length;
  if (unanswered && !confirm(`还有 ${unanswered} 个小题未作答，确定提交吗？`)) return;
  const details = {};
  let correct = 0, partial = 0, wrong = 0;
  g.stems.forEach(s => {
    const given = answers[s.id] || [];
    let status, blankOk;
    if (s.type === 'blank') {
      blankOk = (s.blanks || []).map((_, i) => normalize(given[i]) === normalize(s.answer[i]));
      status = blankOk.every(Boolean) ? 'right' : blankOk.some(Boolean) ? 'partial' : 'wrong';
    } else {
      const rightSet = new Set(s.answer);
      const givenSet = new Set(given.filter(Boolean));
      const hitAll = [...rightSet].every(k => givenSet.has(k));
      const noExtra = [...givenSet].every(k => rightSet.has(k));
      status = hitAll && noExtra ? 'right' : hitAll && givenSet.size > rightSet.size ? 'partial' : hitAll ? 'partial' : 'wrong';
      if (status === 'right') correct++; else if (status === 'partial') partial++; else wrong++;
    }
    if (s.type === 'blank') { if (status === 'right') correct++; else if (status === 'partial') partial++; else wrong++; }
    details[s.id] = { status, blankOk };
  });
  state.results = { correct, partial, wrong, total: g.stems.length, details };
  state.isSubmitted = true;
  submitted[g.id] = true;
  stats.groups[g.id] = { correct, total: g.stems.length };
  stats.answered += g.stems.length;
  stats.correct += correct;
  stats.perSubject[state.subjectKey] = (stats.perSubject[state.subjectKey] || 0) + g.stems.length;
  store.set(KEYS.answers, answers);
  store.set(KEYS.submitted, submitted);
  store.set(KEYS.stats, stats);
  renderQuiz();
  showToast(`已提交：正确 ${correct} / ${g.stems.length}`);
  if (settings.autoNext) setTimeout(() => navigateGroup(1), 1200);
}

function redoGroup() {
  state.isSubmitted = false;
  state.results = null;
  submitted[state.groupId] = false;
  store.set(KEYS.submitted, submitted);
  renderQuiz();
  showToast('已改为可作答状态，可修改后重新提交');
}

function backToList() {
  state.groupId = null;
  state.isSubmitted = false;
  state.results = null;
  $('bottombar').hidden = true;
  $('lectureBody').innerHTML = '<div class="lecture-empty">进入题组后，这里会显示相关讲义速查。</div>';
  renderLibrary();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateBottomBar() {
  const g = currentGroup();
  $('prevGroupBtn').disabled = $('nextGroupBtn').disabled = currentList().length < 2;
  $('submitBtn').textContent = state.isSubmitted ? '↻ 修改作答' : '提交本题组';
  $('favBtn').textContent = favorites[g.id] ? '★ 已收藏' : '☆ 收藏本题组';
  $('bottomInfo').innerHTML = `${esc(g.chapter)} · ${esc(g.title)} · ${Object.values(answers).filter(v => v && v.length).length} 项已选`;
}

/* ============ 讲义侧栏 ============ */
function toggleLecture() {
  state.lectureOpen = !state.lectureOpen;
  renderLecture();
}
function renderLecture(force) {
  const panel = $('lecturePanel');
  panel.hidden = !state.lectureOpen;
  if (!state.lectureOpen) return;
  const g = currentGroup();
  if (!g) {
    $('lectureBody').innerHTML = '<div class="lecture-empty">进入题组后，这里会显示相关讲义速查。</div>';
    return;
  }
  const lecs = (state.data.lectures || []).filter(l => (g.lectureIds || []).includes(l.id));
  $('lectureSub').textContent = lecs.length ? `为「${g.title}」关联` : '本题组暂未关联讲义';
  $('lectureBody').innerHTML = lecs.length
    ? lecs.map(l => `<div class="lecture-card"><h4>${esc(l.title)}</h4><div class="page">${esc(l.page || '')}</div>${l.html || ''}</div>`).join('')
    : '<div class="lecture-empty">本题组暂未关联讲义。<br>可在题库数据中通过 lectureIds 字段添加。</div>';
}

/* ============ 收藏 / 笔记 ============ */
function toggleFavorite() {
  const g = currentGroup();
  if (favorites[g.id]) { delete favorites[g.id]; showToast('已从收藏本移除'); }
  else { favorites[g.id] = true; showToast('已收藏本题组'); }
  store.set(KEYS.fav, favorites);
  updateBottomBar();
  if (!state.groupId) renderLibrary();
}

function openNotes() {
  const g = currentGroup();
  const text = notes[g.id] || '';
  openModal(`笔记 · ${g.title}`, `
    <div class="note-item">
      <div class="row"><strong>我的复盘笔记</strong><span class="small muted">自动保存到本机</span></div>
      <textarea id="noteText" placeholder="写下你的易错点或记忆口诀…">${esc(text)}</textarea>
      <div class="note-actions"><button class="btn btn-primary btn-sm" id="noteSave">保存笔记</button></div>
    </div>
    <div class="notice" style="margin-top:14px">笔记按题组保存，切换题组不会丢失。</div>`);
  $('noteSave').onclick = () => {
    const value = $('noteText').value.trim();
    if (value) notes[g.id] = value; else delete notes[g.id];
    store.set(KEYS.notes, notes);
    showToast(value ? '笔记已保存' : '笔记已清空');
    closeModal();
  };
}

/* ============ 弹窗：设置 / 统计 / 收藏 ============ */
function openModal(title, html) {
  $('modalTitle').textContent = title;
  $('modalBody').innerHTML = html;
  $('modalBackdrop').hidden = false;
}
function closeModal() { $('modalBackdrop').hidden = true; }

function openSettings() {
  openModal('学习设置', `
    <div class="setting-row">
      <div><div class="label">学习鼓励弹窗</div><div class="desc">累计学习达到设定时长后，弹出一句话鼓励</div></div>
      <label class="switch"><input type="checkbox" id="setEncourage" ${settings.encourage ? 'checked' : ''}><span></span></label>
    </div>
    <div class="setting-row">
      <div><div class="label">提醒间隔（分钟）</div><div class="desc">当前：每 ${settings.interval} 分钟一次</div></div>
      <input type="number" id="setInterval" min="1" max="120" value="${settings.interval}" />
    </div>
    <div class="setting-row">
      <div><div class="label">提交后自动进入下一组</div><div class="desc">关闭时可自行查看解析后点击下一组</div></div>
      <label class="switch"><input type="checkbox" id="setAutoNext" ${settings.autoNext ? 'checked' : ''}><span></span></label>
    </div>
    <h3>数据管理</h3>
    <div class="setting-row">
      <div><div class="label">清空本科目作答记录</div><div class="desc">仅清空「${esc(state.data.meta.label)}」的作答与完成状态，收藏和笔记保留</div></div>
      <button class="btn btn-danger btn-sm" id="clearSubject">清空</button>
    </div>
    <div class="setting-row">
      <div><div class="label">恢复演示数据</div><div class="desc">弹出一次学习鼓励卡片</div></div>
      <button class="btn btn-sm" id="showQuote">查看鼓励</button>
    </div>`);
  $('setEncourage').onchange = e => { settings.encourage = e.target.checked; store.set(KEYS.settings, settings); };
  $('setAutoNext').onchange = e => { settings.autoNext = e.target.checked; store.set(KEYS.settings, settings); };
  $('setInterval').onchange = e => {
    settings.interval = Math.max(1, Math.min(120, Number(e.target.value) || 10));
    e.target.value = settings.interval;
    store.set(KEYS.settings, settings);
  };
  $('clearSubject').onclick = () => {
    if (!confirm(`确定清空「${state.data.meta.label}」的全部作答记录吗？此操作不可撤销。`)) return;
    state.data.groups.forEach(g => {
      g.stems.forEach(s => delete answers[s.id]);
      delete submitted[g.id];
      delete stats.groups[g.id];
    });
    store.set(KEYS.answers, answers);
    store.set(KEYS.submitted, submitted);
    store.set(KEYS.stats, stats);
    closeModal();
    if (state.groupId) startGroup(state.groupId); else renderLibrary();
    renderSideProgress();
    showToast('本科目作答记录已清空');
  };
  $('showQuote').onclick = () => { closeModal(); showEncouragement(true); };
}

function openStats() {
  const per = window.QUIZ_SUBJECTS.map(s => {
    const n = stats.perSubject[s.key] || 0;
    const d = window.QUIZ_DATA[s.key];
    const totalStems = d ? d.groups.reduce((x, g) => x + g.stems.length, 0) : 0;
    return { label: s.label, n, total: totalStems };
  });
  const rate = stats.answered ? Math.round(stats.correct / stats.answered * 100) : 0;
  openModal('学习统计', `
    <div class="notice">统计仅记录当前浏览器本机数据，不会上传。</div>
    <div class="stat-grid">
      <div class="stat-cell"><strong>${stats.answered}</strong><span>累计作答小题</span></div>
      <div class="stat-cell"><strong>${stats.correct}</strong><span>答对小题</span></div>
      <div class="stat-cell"><strong>${rate}%</strong><span>总正确率</span></div>
      <div class="stat-cell"><strong>${stats.minutes}</strong><span>学习分钟</span></div>
      <div class="stat-cell"><strong>${stats.visits}</strong><span>本机访问次数</span></div>
      <div class="stat-cell"><strong>${Object.keys(favorites).length}</strong><span>收藏题组</span></div>
    </div>
    <h3>各科目作答</h3>
    <table class="stat-table"><thead><tr><th>科目</th><th>已作答</th><th>题库总量</th><th>进度</th></tr></thead><tbody>
      ${per.map(p => `<tr><td>${esc(p.label)}</td><td>${p.n}</td><td>${p.total || '—'}</td><td>${p.total ? Math.min(100, Math.round(p.n / p.total * 100)) + '%' : '未加载'}</td></tr>`).join('')}
    </tbody></table>`);
}

function openFavorites() {
  const subjects = window.QUIZ_SUBJECTS;
  const items = [];
  subjects.forEach(s => {
    const d = window.QUIZ_DATA[s.key];
    if (!d) return;
    d.groups.forEach(g => { if (favorites[g.id]) items.push({ subject: s, group: g }); });
  });
  openModal(`我的收藏 · ${items.length} 组`, `
    ${items.length ? `<div class="fav-list">${items.map(it => `
      <div class="fav-item"><div class="row">
        <div><strong>${esc(it.group.title)}</strong><div class="small muted">${esc(it.subject.label)} · ${esc(it.group.chapter)} · ${it.group.stems.length} 小题</div></div>
        <div><button class="btn btn-sm" data-fav-go="${esc(it.subject.key)}|${esc(it.group.id)}">前往</button>
             <button class="btn btn-danger btn-sm" data-fav-del="${esc(it.group.id)}">移除</button></div>
      </div></div>`).join('')}</div>` : `<div class="empty-state"><span class="big">☆</span><p>还没有收藏的题组</p><p class="small">进入题组后点击底部「收藏本题组」</p></div>`}`);
  document.querySelectorAll('[data-fav-go]').forEach(btn => {
    btn.onclick = () => {
      const [key, id] = btn.dataset.favGo.split('|');
      closeModal();
      if (key !== state.subjectKey) {
        switchSubject(key).then(() => startGroup(id));
      } else startGroup(id);
    };
  });
  document.querySelectorAll('[data-fav-del]').forEach(btn => {
    btn.onclick = () => {
      delete favorites[btn.dataset.favDel];
      store.set(KEYS.fav, favorites);
      openFavorites();
      if (state.groupId) updateBottomBar();
      showToast('已移除收藏');
    };
  });
}

/* ============ 鼓励弹窗 / Toast ============ */
function showEncouragement(manual) {
  const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  $('encourageQuote').textContent = q.text;
  $('encourageAuthor').textContent = '— ' + q.author;
  $('encourageMeta').textContent = manual ? '送给你，继续加油' : `已经专注学习 ${stats.minutes} 分钟了，休息一下吧`;
  $('encourageModal').hidden = false;
}
function showToast(text) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  $('toastLayer').appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

/* ============ 事件绑定 ============ */
function bindEvents() {
  $('resetFilterBtn').onclick = () => {
    state.filters = { chapter: '全部章节', source: '全部来源', type: '全部题型' };
    state.visibleCount = 60;
    state.keyword = '';
    $('searchInput').value = '';
    $('searchClear').hidden = true;
    renderFilters();
    renderLibrary();
  };
  $('searchInput').oninput = e => {
    state.keyword = e.target.value;
    state.visibleCount = 60;
    $('searchClear').hidden = !state.keyword;
    if (state.groupId) backToList();
    renderLibrary();
  };
  $('searchClear').onclick = () => {
    state.keyword = '';
    state.visibleCount = 60;
    $('searchInput').value = '';
    $('searchClear').hidden = true;
    renderLibrary();
  };
  $('sidebarToggle').onclick = () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    $('sidebar').classList.toggle('collapsed', state.sidebarCollapsed);
    if (state.sidebarCollapsed && !$('restoreSide')) {
      const btn = document.createElement('button');
      btn.id = 'restoreSide'; btn.className = 'restore-side'; btn.title = '展开侧栏'; btn.textContent = '⇥';
      btn.onclick = () => {
        state.sidebarCollapsed = false;
        $('sidebar').classList.remove('collapsed');
        btn.remove();
      };
      document.body.appendChild(btn);
    } else if (!state.sidebarCollapsed && $('restoreSide')) $('restoreSide').remove();
  };
  $('prevGroupBtn').onclick = () => navigateGroup(-1);
  $('nextGroupBtn').onclick = () => navigateGroup(1);
  $('submitBtn').onclick = submitGroup;
  $('noteBtn').onclick = openNotes;
  $('favBtn').onclick = toggleFavorite;
  $('lectureClose').onclick = toggleLecture;
  $('settingsBtn').onclick = openSettings;
  $('statsBtn').onclick = openStats;
  $('favNavBtn').onclick = openFavorites;
  $('modalClose').onclick = closeModal;
  $('modalBackdrop').onclick = e => { if (e.target === $('modalBackdrop')) closeModal(); };
  $('encourageClose').onclick = () => { $('encourageModal').hidden = true; encourageState.minutes = 0; store.set(KEYS.encourage, encourageState); };

  document.addEventListener('keydown', e => {
    if (!$('encourageModal').hidden) { if (e.key === 'Escape') $('encourageClose').click(); return; }
    if (!$('modalBackdrop').hidden) { if (e.key === 'Escape') closeModal(); return; }
    const tag = document.activeElement.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';
    if (typing) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); navigateGroup(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); navigateGroup(1); }
    else if (e.key === 'Enter' && state.groupId) submitGroup();
    else if (e.key.toLowerCase() === 's' && state.groupId) toggleLecture();
  });
}

/* ============ 学习计时 ============ */
function startTimer() {
  setInterval(() => {
    if (document.hidden) return;
    stats.minutes += 1;
    encourageState.minutes += 1;
    store.set(KEYS.stats, stats);
    store.set(KEYS.encourage, encourageState);
    if (settings.encourage && encourageState.minutes >= settings.interval && $('encourageModal').hidden) {
      encourageState.minutes = 0;
      store.set(KEYS.encourage, encourageState);
      showEncouragement(false);
    }
  }, 60000);
}

/* ============ 启动 ============ */
function init() {
  renderTabs();
  bindEvents();
  loadCurrentSubject();
  startTimer();
}
init();
