/* ============================================================================
 * 数电题库 · Airy Editorial Digital Logic Single-Choice Practice Studio (v2)
 * ============================================================================ */
(function () {
  "use strict";

  const STORAGE_KEY = "cumt_dld_studio_v1";
  const QUESTIONS = window.QUESTIONS || [];
  const CHAPTERS = window.CHAPTER_META || [];
  const DIAGRAMS = window.DIAGRAMS || {};
  const Q_BY_ID = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

  // ==================== PERSISTENT STATE ====================
  function defaultState() {
    return {
      answers: {},
      wrongIds: [],
      favIds: [],
      mockHistory: [],
      prefs: {
        theme: "light",
        layout: "grid",
        autoNext: false,
        studyMode: "quiz",
      },
      lastSession: null,
      v2Migrated: true,
    };
  }

  let state = loadState();
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const merged = {
        ...defaultState(),
        ...parsed,
        prefs: { ...defaultState().prefs, ...(parsed.prefs || {}) },
      };
      if (!parsed.v2Migrated) {
        merged.prefs.layout = "grid";
        merged.v2Migrated = true;
      }
      return merged;
    } catch {
      return defaultState();
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Save failed:", e);
    }
  }

  // ==================== RUNTIME SESSION STATE ====================
  const ui = {
    view: "plaza",
    tagFilter: "all",
    searchQuery: "",
    sortBy: "order",
    sheetFilter: "all",
    sheetVisible: true,
    autoNextTimer: null,
    toastTimer: null,
    session: {
      title: "全部题库",
      ids: QUESTIONS.map((q) => q.id),
      index: 0,
      activeChapter: "all",
      isCustomQueue: false,
      isMockReview: false,
      mockReviewAnswers: null,
      isWrongRedo: false,
      redoAnswers: {},
    },
    mock: {
      active: false,
      name: "",
      ids: [],
      answers: {},
      totalSecs: 900,
      remainSecs: 900,
      maxScore: 20,
      paused: false,
      timerId: null,
      lastReport: null,
    },
  };

  // ==================== HELPERS ====================
  const $ = (id) => document.getElementById(id);

  function stripHtml(html) {
    return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function fmtTime(secs) {
    const s = Math.max(0, Math.floor(secs));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function showToast(msg) {
    const box = $("toastBox");
    box.textContent = msg;
    box.classList.remove("hidden");
    clearTimeout(ui.toastTimer);
    ui.toastTimer = setTimeout(() => box.classList.add("hidden"), 2300);
  }

  function applyTheme() {
    const dark = state.prefs.theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    $("themeToggleBtn").textContent = dark ? "浅色" : "深色";
  }

  function updateNavCounts() {
    const wEl = $("navWrongCount");
    const fEl = $("navFavCount");
    wEl.textContent = state.wrongIds.length;
    wEl.classList.toggle("hidden", state.wrongIds.length === 0);
    fEl.textContent = state.favIds.length;
    fEl.classList.toggle("hidden", state.favIds.length === 0);
  }

  function openModal(id) { $(id).classList.remove("hidden"); }
  function closeModal(id) { $(id).classList.add("hidden"); }
  function closeAllModals() {
    ["mockSetupModal", "submitConfirmModal", "helpModal"].forEach(closeModal);
  }

  // ==================== VIEW ROUTER ====================
  function switchView(viewName) {
    if (ui.mock.active && viewName !== "practice") {
      showToast("模考进行中，请先交卷或退出模考");
      return;
    }
    clearTimeout(ui.autoNextTimer);
    ui.view = viewName;

    ["plaza", "practice", "report", "wrong", "favorites", "stats"].forEach((v) => {
      $(`view-${v}`).classList.toggle("hidden", v !== viewName);
    });

    document.querySelectorAll("#mainNav .nav-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    document.querySelectorAll("#mobileBottomNav .mb-btn[data-view]").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });

    if (viewName === "plaza") renderPlaza();
    else if (viewName === "practice") renderPracticeWorkspace();
    else if (viewName === "wrong") renderWrongView();
    else if (viewName === "favorites") renderFavView();
    else if (viewName === "stats") renderStatsView();
    else if (viewName === "report") renderReportView();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== PLAZA ====================
  function getFilteredQuestions() {
    const q = ui.searchQuery.trim().toLowerCase();
    return QUESTIONS.filter((item) => {
      if (ui.tagFilter === "diagram" && !item.diagram) return false;
      if (ui.tagFilter !== "all" && ui.tagFilter !== "diagram" && item.tag !== ui.tagFilter) return false;
      if (q) {
        const hay = [
          `#${item.id}`,
          item.chapterName,
          item.topic,
          stripHtml(item.stem),
          stripHtml(item.opts.A),
          stripHtml(item.opts.B),
          stripHtml(item.opts.C),
          stripHtml(item.opts.D),
          stripHtml(item.explain.point),
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function chapterStats(chId, subset) {
    const pool = subset.filter((q) => q.chapter === chId);
    let done = 0, ok = 0;
    pool.forEach((q) => {
      const a = state.answers[q.id];
      if (a) {
        done++;
        if (a.correct) ok++;
      }
    });
    return {
      total: pool.length,
      done,
      todo: pool.length - done,
      ok,
      pct: pool.length ? Math.round((done / pool.length) * 100) : 0,
      acc: done ? Math.round((ok / done) * 100) : null,
    };
  }

  function renderPlaza() {
    const total = QUESTIONS.length;
    const ansVals = Object.values(state.answers);
    const done = ansVals.length;
    const ok = ansVals.filter((a) => a.correct).length;
    const acc = done > 0 ? `${Math.round((ok / done) * 100)}%` : "--%";

    $("heroTotalNum").textContent = total;
    $("heroDoneNum").textContent = done;
    $("heroAccSpan").textContent = `正确率 ${acc}`;
    $("quickResumeBtn").textContent = state.lastSession && done > 0 ? "继续刷题 →" : "开始刷题 →";

    // Filter chip counts
    $("cntAll").textContent = total;
    $("cntReal").textContent = QUESTIONS.filter((q) => q.tag === "真题同型").length;
    $("cntHot").textContent = QUESTIONS.filter((q) => q.tag === "高频必考").length;
    $("cntTrap").textContent = QUESTIONS.filter((q) => q.tag === "易错陷阱").length;
    $("cntDiag").textContent = QUESTIONS.filter((q) => Boolean(q.diagram)).length;

    const filtered = getFilteredQuestions();
    const isFiltering = ui.searchQuery.trim().length > 0 || ui.tagFilter !== "all";
    $("plazaSearchClear").classList.toggle("hidden", ui.searchQuery.trim().length === 0);
    $("filteredTotalCount").textContent = filtered.length;
    $("launchFilteredBtn").classList.toggle("hidden", !isFiltering || filtered.length === 0);

    // Layout class
    const container = $("chapterBankList");
    container.className = `bank-container layout-${state.prefs.layout}`;
    document.querySelectorAll(".layout-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.layout === state.prefs.layout);
    });

    // Sort chapters
    const chList = CHAPTERS.map((ch) => ({
      ch,
      st: chapterStats(ch.id, filtered),
      fullSt: chapterStats(ch.id, QUESTIONS),
    }));
    if (ui.sortBy === "remaining") {
      chList.sort((a, b) => b.fullSt.todo - a.fullSt.todo);
    } else if (ui.sortBy === "weak") {
      chList.sort((a, b) => (a.fullSt.acc ?? 101) - (b.fullSt.acc ?? 101));
    }

    container.innerHTML = "";
    const visibleChapters = isFiltering ? chList.filter(({ st }) => st.total > 0) : chList;

    if (visibleChapters.length === 0) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">没有找到匹配的题目，换个关键词试试</div>`;
      return;
    }

    visibleChapters.forEach(({ ch, st, fullSt }) => {
      const countTxt = isFiltering ? `命中 ${st.total} 题` : `${fullSt.total} 题`;
      const accBadge = fullSt.acc === null
        ? ""
        : `<span class="bank-acc-tag ${fullSt.acc < 60 ? "acc-low" : ""}">${fullSt.acc}%</span>`;
      const fillCls = fullSt.pct === 100 ? "done-all" : "";

      const card = document.createElement("div");
      card.className = "bank-card";
      card.dataset.chCard = ch.id;
      card.innerHTML = `
        <div class="bank-top">
          <div class="bank-title-group">
            <span class="bank-num">${ch.code}</span>
            <span class="bank-title">${ch.name}</span>
          </div>
          <span class="bank-qcount">${countTxt}</span>
        </div>
        <div class="bank-prog-track"><div class="bank-prog-fill ${fillCls}" style="width:${fullSt.pct}%;"></div></div>
        <div class="bank-foot">
          <div class="bank-stat-left">
            <span>已刷 ${fullSt.done} / ${fullSt.total}</span>
            ${accBadge}
          </div>
          <div class="bank-foot-right">
            <button class="bank-rand-btn" data-act="rand" data-ch="${ch.id}">随机</button>
            <span class="bank-arrow" aria-hidden="true">→</span>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // ==================== LAUNCH PRACTICE SESSIONS ====================
  function startPracticeSession({
    title,
    ids,
    activeChapter = "all",
    index = 0,
    isCustomQueue = false,
    isMockReview = false,
    mockReviewAnswers = null,
    isWrongRedo = false,
  }) {
    if (!ids || ids.length === 0) {
      showToast("当前条件下暂无题目");
      return;
    }
    ui.session = {
      title,
      ids: ids.slice(),
      index: Math.min(index, ids.length - 1),
      activeChapter,
      isCustomQueue,
      isMockReview,
      mockReviewAnswers,
      isWrongRedo,
      redoAnswers: {},
    };
    ui.sheetFilter = "all";
    if (!isMockReview && !isWrongRedo) {
      state.lastSession = { title, ids: ids.slice(), index: ui.session.index, activeChapter, isCustomQueue };
      saveState();
    }
    switchView("practice");
  }

  function launchChapter(chId, mode) {
    const pool = getFilteredQuestions().filter((q) => q.chapter === chId);
    const ch = CHAPTERS.find((c) => c.id === chId);
    if (!pool.length) return;

    const isFiltering = ui.searchQuery.trim().length > 0 || ui.tagFilter !== "all";
    let ids = pool.map((q) => q.id);
    let startIdx = 0;

    if (mode === "rand") {
      ids = shuffleArr(ids);
    } else if (mode === "smart" && !isFiltering) {
      // Jump straight to first unanswered question in chapter (keeps full chapter in answer sheet!)
      const firstTodo = ids.findIndex((id) => !state.answers[id]);
      if (firstTodo !== -1) startIdx = firstTodo;
    }

    startPracticeSession({
      title: `${ch.code} ${ch.name}`,
      ids,
      index: startIdx,
      activeChapter: chId,
      isCustomQueue: isFiltering || mode === "rand",
    });
  }

  // ==================== PRACTICE WORKSPACE ====================
  function populatePracticeChapterSelect() {
    const sel = $("practiceChapterSelect");
    const showSelect = !ui.mock.active && !ui.session.isMockReview && !ui.session.isWrongRedo && !ui.session.isCustomQueue;
    sel.classList.toggle("hidden", !showSelect);
    $("sessionTitle").classList.toggle("hidden", showSelect);
    $("sessionTitle").textContent = ui.session.title;

    if (showSelect) {
      sel.innerHTML = `<option value="all">全部题库 (${QUESTIONS.length})</option>` +
        CHAPTERS.map((c) => `<option value="${c.id}">${c.code} ${c.name}</option>`).join("");
      sel.value = ui.session.activeChapter || "all";
    }
  }

  function renderPracticeWorkspace() {
    const inMock = ui.mock.active;
    $("mainHeader").classList.toggle("hidden", inMock);
    $("mockTopBar").classList.toggle("hidden", !inMock);
    $("practiceSubHeader").classList.toggle("hidden", inMock);
    $("mobileBottomNav").classList.toggle("hidden", inMock);

    $("autoNextToggle").checked = !!state.prefs.autoNext;
    document.querySelectorAll("#studyModeToggle .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.study === state.prefs.studyMode);
    });
    $("workspaceGrid").classList.toggle("sheet-hidden", !ui.sheetVisible);

    populatePracticeChapterSelect();
    renderCurrentQuestion();
    renderAnswerSheet();
  }

  function getActiveAnswerFor(qid) {
    if (ui.mock.active) {
      const ch = ui.mock.answers[qid];
      return ch ? { choice: ch, correct: null } : null;
    }
    if (ui.session.isMockReview && ui.session.mockReviewAnswers) {
      const ch = ui.session.mockReviewAnswers[qid];
      return { choice: ch || null, correct: ch === Q_BY_ID[qid].ans, reviewed: true };
    }
    if (ui.session.isWrongRedo) {
      return ui.session.redoAnswers[qid] || null;
    }
    return state.answers[qid] || null;
  }

  function renderCurrentQuestion() {
    const ids = ui.mock.active ? ui.mock.ids : ui.session.ids;
    const idx = ui.session.index;
    const qid = ids[idx];
    const item = Q_BY_ID[qid];
    if (!item) return;

    if (!ui.mock.active && !ui.session.isMockReview && !ui.session.isWrongRedo && state.lastSession) {
      state.lastSession.index = idx;
      saveState();
    }

    const inMock = ui.mock.active;
    const inReview = ui.session.isMockReview;
    const rec = getActiveAnswerFor(qid);
    const isRecite = !inMock && !inReview && state.prefs.studyMode === "recite";
    const showSolution = !inMock && (inReview || isRecite || Boolean(rec));

    $("sessionProgressFill").style.width = `${Math.round(((idx + 1) / ids.length) * 100)}%`;

    const card = $("questionCard");
    card.classList.remove("state-correct", "state-wrong");
    if (showSolution && rec && rec.choice) {
      card.classList.add(rec.choice === item.ans ? "state-correct" : "state-wrong");
    }

    $("qIndexText").textContent = `${idx + 1} / ${ids.length}`;
    $("qIdTag").textContent = `#${String(item.id).padStart(3, "0")}`;
    $("qTopicTxt").textContent = `${item.chapterShort} · ${item.topic}`;

    const resBadge = $("qResultBadge");
    if (showSolution) {
      resBadge.classList.remove("hidden", "ok", "err");
      if (rec && rec.choice) {
        const ok = rec.choice === item.ans;
        resBadge.classList.add(ok ? "ok" : "err");
        resBadge.textContent = ok ? `✓ 正确 (${item.ans})` : `✗ 选 ${rec.choice} · 答案 ${item.ans}`;
      } else {
        resBadge.classList.add("ok");
        resBadge.textContent = inReview ? `未答 · 答案 ${item.ans}` : `答案 ${item.ans}`;
      }
    } else {
      resBadge.classList.add("hidden");
    }

    const isFav = state.favIds.includes(qid);
    const favBtn = $("qFavBtn");
    favBtn.textContent = isFav ? "★ 已收藏" : "☆ 收藏";
    favBtn.classList.toggle("starred", isFav);
    $("qRedoBtn").classList.toggle("hidden", inMock || inReview || !rec);

    $("qStem").innerHTML = item.stem;

    const diagBox = $("qDiagramBox");
    if (item.diagram && DIAGRAMS[item.diagram]) {
      diagBox.classList.remove("hidden");
      diagBox.innerHTML = `${DIAGRAMS[item.diagram].svg}<div class="q-diag-cap">${DIAGRAMS[item.diagram].caption}</div>`;
    } else {
      diagBox.classList.add("hidden");
      diagBox.innerHTML = "";
    }

    const optsWrap = $("qOptions");
    optsWrap.innerHTML = "";
    ["A", "B", "C", "D"].forEach((key) => {
      const btn = document.createElement("button");
      btn.className = "opt-btn";
      btn.dataset.opt = key;
      let icon = "";

      if (inMock) {
        if (rec && rec.choice === key) btn.classList.add("selected");
      } else if (showSolution) {
        btn.classList.add("locked");
        if (key === item.ans) {
          btn.classList.add("opt-correct");
          icon = "✓";
        } else if (rec && rec.choice === key && key !== item.ans) {
          btn.classList.add("opt-wrong");
          icon = "✗";
        }
      }

      btn.innerHTML = `
        <span class="opt-letter">${key}</span>
        <span class="opt-text">${item.opts[key]}</span>
        <span class="opt-state-icon">${icon}</span>
      `;
      btn.addEventListener("click", () => handleSelectOption(key));
      optsWrap.appendChild(btn);
    });

    const expBox = $("qExplain");
    if (showSolution) {
      expBox.classList.remove("hidden");
      const summary = rec && rec.choice
        ? (rec.choice === item.ans
            ? `<span class="green-txt">✓ 回答正确 · 答案 ${item.ans}</span>`
            : `<span class="red-txt">✗ 误选 ${rec.choice} · 正确答案 ${item.ans}</span>`)
        : `<span class="green-txt">参考答案 ${item.ans}</span>`;
      $("explainAnsSummary").innerHTML = summary;
      $("expPoint").innerHTML = item.explain.point;
      $("expLogic").innerHTML = item.explain.logic;
      $("expTrap").innerHTML = item.explain.trap;
    } else {
      expBox.classList.add("hidden");
    }

    $("prevQBtn").disabled = idx === 0;
    const isLast = idx === ids.length - 1;
    $("nextQBtn").textContent = isLast ? (inMock ? "去交卷 →" : "已完成 ✓") : "下一题 →";
  }

  function handleSelectOption(key) {
    const ids = ui.mock.active ? ui.mock.ids : ui.session.ids;
    const qid = ids[ui.session.index];
    const item = Q_BY_ID[qid];

    if (ui.mock.active) {
      ui.mock.answers[qid] = key;
      updateMockBarStats();
      renderCurrentQuestion();
      renderAnswerSheet();
      return;
    }

    if (ui.session.isMockReview || state.prefs.studyMode === "recite") return;
    if (ui.session.isWrongRedo) {
      if (ui.session.redoAnswers[qid]) return;
    } else if (state.answers[qid]) {
      return;
    }

    const ok = key === item.ans;
    const rec = { choice: key, correct: ok, ts: Date.now() };
    if (ui.session.isWrongRedo) {
      ui.session.redoAnswers[qid] = rec;
    }
    state.answers[qid] = rec;
    if (!ok && !state.wrongIds.includes(qid)) {
      state.wrongIds.unshift(qid);
    }
    saveState();
    updateNavCounts();
    renderCurrentQuestion();
    renderAnswerSheet();

    if (ok && state.prefs.autoNext && ui.session.index < ids.length - 1) {
      clearTimeout(ui.autoNextTimer);
      ui.autoNextTimer = setTimeout(() => {
        if (ui.view === "practice" && !ui.mock.active) {
          ui.session.index++;
          renderCurrentQuestion();
          renderAnswerSheet();
        }
      }, 650);
    }
  }

  function renderAnswerSheet() {
    const inMock = ui.mock.active;
    const ids = inMock ? ui.mock.ids : ui.session.ids;
    let okCnt = 0, errCnt = 0, answeredCnt = 0;

    ids.forEach((id) => {
      const rec = getActiveAnswerFor(id);
      if (inMock) {
        if (rec && rec.choice) answeredCnt++;
      } else if (rec && rec.choice) {
        answeredCnt++;
        if (rec.choice === Q_BY_ID[id].ans) okCnt++;
        else errCnt++;
      }
    });

    $("sheetProgressStat").textContent = `${answeredCnt} / ${ids.length}`;
    if (inMock) {
      $("sheetSummaryLine").innerHTML = `<span>已答 <b>${answeredCnt}</b></span><span class="dot-sep">·</span><span>未答 <b>${ids.length - answeredCnt}</b></span><span class="sheet-acc-right">模考中</span>`;
    } else {
      const acc = answeredCnt > 0 ? `${Math.round((okCnt / answeredCnt) * 100)}%` : "--%";
      $("sheetSummaryLine").innerHTML = `<span class="green-txt">对 <b>${okCnt}</b></span><span class="dot-sep">·</span><span class="red-txt">错 <b>${errCnt}</b></span><span class="dot-sep">·</span><span>未做 <b>${ids.length - answeredCnt}</b></span><span class="sheet-acc-right">${acc}</span>`;
    }

    const grid = $("sheetGrid");
    grid.innerHTML = "";
    ids.forEach((qid, idx) => {
      const rec = getActiveAnswerFor(qid);
      const isFav = state.favIds.includes(qid);
      const hasAns = Boolean(rec && rec.choice);
      const isOk = hasAns && rec.choice === Q_BY_ID[qid].ans;

      if (ui.sheetFilter === "todo" && hasAns) return;
      if (ui.sheetFilter === "wrong" && (!hasAns || isOk || inMock)) return;
      if (ui.sheetFilter === "fav" && !isFav) return;

      const tile = document.createElement("button");
      tile.className = "tile-btn";
      if (inMock && hasAns) tile.classList.add("tile-sel");
      else if (!inMock && hasAns) tile.classList.add(isOk ? "tile-ok" : "tile-err");
      if (idx === ui.session.index) tile.classList.add("tile-cur");
      if (isFav) tile.classList.add("tile-fav");
      tile.textContent = idx + 1;
      tile.title = `第 ${idx + 1} 题（#${qid} ${Q_BY_ID[qid].topic}）`;
      tile.addEventListener("click", () => {
        clearTimeout(ui.autoNextTimer);
        ui.session.index = idx;
        renderCurrentQuestion();
        renderAnswerSheet();
      });
      grid.appendChild(tile);
    });
  }

  // ==================== TIMED MOCK EXAM ====================
  function sampleStratified(count) {
    if (count >= QUESTIONS.length) return shuffleArr(QUESTIONS.map((q) => q.id));
    const chosen = [];
    const byCh = {};
    CHAPTERS.forEach((c) => {
      byCh[c.id] = shuffleArr(QUESTIONS.filter((q) => q.chapter === c.id).map((q) => q.id));
    });
    if (count >= CHAPTERS.length) {
      CHAPTERS.forEach((c) => {
        if (byCh[c.id].length) chosen.push(byCh[c.id].pop());
      });
    }
    const remainingPool = shuffleArr(Object.values(byCh).flat());
    while (chosen.length < count && remainingPool.length) {
      chosen.push(remainingPool.pop());
    }
    return shuffleArr(chosen);
  }

  function startMockExam(count, mins, maxScore, name) {
    closeAllModals();
    const ids = sampleStratified(count);
    clearInterval(ui.mock.timerId);
    ui.mock = {
      active: true,
      name,
      ids,
      answers: {},
      totalSecs: mins * 60,
      remainSecs: mins * 60,
      maxScore,
      paused: false,
      timerId: null,
      lastReport: null,
    };
    ui.session = {
      title: name,
      ids,
      index: 0,
      activeChapter: "all",
      isCustomQueue: true,
      isMockReview: false,
      mockReviewAnswers: null,
      isWrongRedo: false,
      redoAnswers: {},
    };
    ui.sheetFilter = "all";
    $("mockSessionName").textContent = `${name}（${ids.length} 题）`;
    $("mockPauseBtn").textContent = "暂停";
    updateMockBarStats();

    ui.mock.timerId = setInterval(() => {
      if (!ui.mock.active || ui.mock.paused) return;
      ui.mock.remainSecs--;
      $("mockTimerDigits").textContent = fmtTime(ui.mock.remainSecs);
      if (ui.mock.remainSecs <= 0) {
        clearInterval(ui.mock.timerId);
        showToast("时间到，已自动交卷");
        finishMockExam();
      }
    }, 1000);

    ui.view = "practice";
    ["plaza", "practice", "report", "wrong", "favorites", "stats"].forEach((v) => {
      $(`view-${v}`).classList.toggle("hidden", v !== "practice");
    });
    renderPracticeWorkspace();
  }

  function updateMockBarStats() {
    const done = Object.keys(ui.mock.answers).length;
    $("mockTimerDigits").textContent = fmtTime(ui.mock.remainSecs);
    $("mockAnsweredStat").textContent = `${done} / ${ui.mock.ids.length}`;
  }

  function requestSubmitMock() {
    const done = Object.keys(ui.mock.answers).length;
    const total = ui.mock.ids.length;
    const unans = total - done;
    $("submitConfirmText").textContent = unans > 0
      ? `已答 ${done} / ${total} 题，尚有 ${unans} 题未答。交卷后将立即阅卷并收录错题。`
      : `全部 ${total} 题已完成，确认交卷阅卷吗？`;
    openModal("submitConfirmModal");
  }

  function finishMockExam() {
    closeAllModals();
    clearInterval(ui.mock.timerId);

    const ids = ui.mock.ids.slice();
    const ansMap = { ...ui.mock.answers };
    const secsUsed = ui.mock.totalSecs - ui.mock.remainSecs;
    let correct = 0;
    const wrongInMock = [];

    ids.forEach((qid) => {
      const ch = ansMap[qid];
      const item = Q_BY_ID[qid];
      const isOk = ch === item.ans;
      if (isOk) {
        correct++;
      } else {
        wrongInMock.push(qid);
        if (!state.wrongIds.includes(qid)) state.wrongIds.unshift(qid);
      }
      if (ch) {
        state.answers[qid] = { choice: ch, correct: isOk, ts: Date.now() };
      }
    });

    const total = ids.length;
    const score = Math.round((correct / total) * ui.mock.maxScore * 10) / 10;
    const acc = Math.round((correct / total) * 100);
    const nowStr = new Date().toLocaleString("zh-CN", { hour12: false }).slice(0, 16);

    const report = {
      name: ui.mock.name,
      ids,
      ansMap,
      wrongInMock,
      total,
      correct,
      score,
      maxScore: ui.mock.maxScore,
      acc,
      secsUsed,
      date: nowStr,
      count: total,
      mins: Math.round(ui.mock.totalSecs / 60),
    };

    state.mockHistory.unshift({
      name: report.name,
      total,
      correct,
      score,
      maxScore: report.maxScore,
      acc,
      secsUsed,
      date: nowStr,
    });
    if (state.mockHistory.length > 20) state.mockHistory.length = 20;
    saveState();
    updateNavCounts();

    ui.mock.active = false;
    ui.mock.lastReport = report;

    $("mainHeader").classList.remove("hidden");
    $("mockTopBar").classList.add("hidden");
    $("mobileBottomNav").classList.remove("hidden");
    switchView("report");
  }

  function renderReportView() {
    const rep = ui.mock.lastReport;
    if (!rep) return switchView("plaza");

    $("reportExamName").textContent = rep.name;
    $("reportExamMeta").textContent = `${rep.date} · 共 ${rep.total} 题 · 用时 ${fmtTime(rep.secsUsed)}`;
    $("reportScoreNum").textContent = rep.score;
    $("reportScoreMax").textContent = `/ ${rep.maxScore}`;

    $("repAcc").textContent = `${rep.acc}%`;
    $("repRight").textContent = `${rep.correct} / ${rep.total}`;
    $("repWrong").textContent = rep.wrongInMock.length;
    $("repTime").textContent = fmtTime(rep.secsUsed);
    $("reportReviewWrongBtn").classList.toggle("hidden", rep.wrongInMock.length === 0);

    const tiles = $("reportTiles");
    tiles.innerHTML = "";
    rep.ids.forEach((qid, idx) => {
      const ch = rep.ansMap[qid] || "—";
      const ans = Q_BY_ID[qid].ans;
      const ok = ch === ans;
      const btn = document.createElement("button");
      btn.className = `rep-tile ${ok ? "ok" : "err"}`;
      btn.innerHTML = `<span class="rep-tile-num">Q${idx + 1}</span><span class="rep-tile-ans">${ch}/${ans}</span>`;
      btn.addEventListener("click", () => {
        startPracticeSession({
          title: `${rep.name} · 解析`,
          ids: rep.ids,
          index: idx,
          isCustomQueue: true,
          isMockReview: true,
          mockReviewAnswers: rep.ansMap,
        });
      });
      tiles.appendChild(btn);
    });

    const bars = $("reportChapterBars");
    bars.innerHTML = "";
    CHAPTERS.forEach((c) => {
      const sub = rep.ids.filter((id) => Q_BY_ID[id].chapter === c.id);
      if (sub.length === 0) return;
      const ok = sub.filter((id) => rep.ansMap[id] === Q_BY_ID[id].ans).length;
      const pct = Math.round((ok / sub.length) * 100);
      bars.innerHTML += `
        <div class="cb-row">
          <div class="cb-head"><span>${c.code} ${c.name}</span><span>${ok} / ${sub.length} (${pct}%)</span></div>
          <div class="cb-track"><div class="cb-fill ${pct >= 80 ? "good" : ""}" style="width:${pct}%"></div></div>
        </div>
      `;
    });
  }

  // ==================== WRONG BOOK & FAVORITES ====================
  function populateChapterSelect(selectEl) {
    const prev = selectEl.value || "all";
    selectEl.innerHTML = `<option value="all">全部章节</option>` +
      CHAPTERS.map((c) => `<option value="${c.id}">${c.code} ${c.name}</option>`).join("");
    selectEl.value = prev;
  }

  function renderWrongView() {
    populateChapterSelect($("wrongChapterFilter"));
    const chFilter = $("wrongChapterFilter").value;
    const list = state.wrongIds.filter((id) => Q_BY_ID[id] && (chFilter === "all" || Q_BY_ID[id].chapter === chFilter));
    $("wrongPageTotal").textContent = state.wrongIds.length;

    const wrap = $("wrongListContainer");
    if (list.length === 0) {
      wrap.innerHTML = `<div class="empty-state">${state.wrongIds.length === 0 ? "目前暂无错题" : "该章节暂无错题"}</div>`;
      return;
    }
    wrap.innerHTML = "";
    list.forEach((qid) => {
      const item = Q_BY_ID[qid];
      const rec = state.answers[qid];
      const card = document.createElement("div");
      card.className = "col-card";
      card.innerHTML = `
        <div class="col-head">
          <div class="col-crumb">
            <span class="q-id-tag">#${String(qid).padStart(3, "0")}</span>
            <span>${item.chapterShort} · ${item.topic}</span>
          </div>
          <div class="col-status">
            ${rec && rec.choice ? `<span class="red-txt">误选 ${rec.choice}</span> · ` : ""}
            <span class="green-txt">答案 ${item.ans}</span>
          </div>
        </div>
        <div class="col-stem">${item.stem}</div>
        <div class="col-exp">${item.explain.logic}</div>
        <div class="col-actions">
          <button class="btn-outline-sm" data-jump="${qid}">重做</button>
          <button class="btn-ghost-sm" data-remove-wrong="${qid}">移出</button>
        </div>
      `;
      wrap.appendChild(card);
    });
  }

  function renderFavView() {
    populateChapterSelect($("favChapterFilter"));
    const chFilter = $("favChapterFilter").value;
    const list = state.favIds.filter((id) => Q_BY_ID[id] && (chFilter === "all" || Q_BY_ID[id].chapter === chFilter));
    $("favPageTotal").textContent = state.favIds.length;

    const wrap = $("favListContainer");
    if (list.length === 0) {
      wrap.innerHTML = `<div class="empty-state">暂无收藏题目（刷题时按 <code>S</code> 可快速收藏）</div>`;
      return;
    }
    wrap.innerHTML = "";
    list.forEach((qid) => {
      const item = Q_BY_ID[qid];
      const card = document.createElement("div");
      card.className = "col-card";
      card.innerHTML = `
        <div class="col-head">
          <div class="col-crumb">
            <span class="q-id-tag">#${String(qid).padStart(3, "0")}</span>
            <span>${item.chapterShort} · ${item.topic}</span>
          </div>
          <div class="col-status"><span class="green-txt">答案 ${item.ans}</span></div>
        </div>
        <div class="col-stem">${item.stem}</div>
        <div class="col-exp">${item.explain.logic}</div>
        <div class="col-actions">
          <button class="btn-outline-sm" data-jump-fav="${qid}">进入</button>
          <button class="btn-ghost-sm" data-remove-fav="${qid}">取消收藏</button>
        </div>
      `;
      wrap.appendChild(card);
    });
  }

  // ==================== STATS ====================
  function renderStatsView() {
    const total = QUESTIONS.length;
    const ansVals = Object.values(state.answers);
    const done = ansVals.length;
    const ok = ansVals.filter((a) => a.correct).length;
    const acc = done > 0 ? Math.round((ok / done) * 100) : null;

    $("stDone").textContent = `${done} / ${total}`;
    $("stAcc").textContent = acc === null ? "--%" : `${acc}%`;
    $("stMastered").textContent = ok;
    $("stWrongFav").textContent = `${state.wrongIds.length} / ${state.favIds.length}`;

    const bars = $("statsChapterBars");
    bars.innerHTML = "";
    CHAPTERS.forEach((c) => {
      const st = chapterStats(c.id, QUESTIONS);
      const accTxt = st.acc === null ? "未刷" : `${st.acc}%`;
      bars.innerHTML += `
        <div class="cb-row">
          <div class="cb-head">
            <span>${c.code} ${c.name}</span>
            <span>${st.done}/${st.total} · <b>${accTxt}</b></span>
          </div>
          <div class="cb-track"><div class="cb-fill ${(st.acc ?? 0) >= 80 ? "good" : ""}" style="width:${st.pct}%"></div></div>
        </div>
      `;
    });

    const hist = $("mockHistoryList");
    if (state.mockHistory.length === 0) {
      hist.innerHTML = `<div class="empty-state" style="padding:30px 12px;">暂无模考记录</div>`;
    } else {
      hist.innerHTML = state.mockHistory
        .map((m) => `
          <div class="mh-item">
            <div>
              <div class="mh-name">${m.name}</div>
              <div class="mh-meta">${m.date} · 对 ${m.correct}/${m.total} (${m.acc}%) · ${fmtTime(m.secsUsed)}</div>
            </div>
            <div class="mh-score">${m.score}<span style="font-size:12px;color:var(--ink-muted)">/${m.maxScore}</span></div>
          </div>
        `).join("");
    }
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $("brandHome").addEventListener("click", () => switchView("plaza"));
    document.querySelectorAll("#mainNav .nav-pill, #mobileBottomNav .mb-btn[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    $("mobileMockBtn").addEventListener("click", () => openModal("mockSetupModal"));

    $("themeToggleBtn").addEventListener("click", () => {
      state.prefs.theme = state.prefs.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });
    $("helpModalBtn").addEventListener("click", () => openModal("helpModal"));
    $("openMockModalBtn").addEventListener("click", () => openModal("mockSetupModal"));
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.add("hidden");
      });
    });

    document.querySelectorAll(".preset-card").forEach((card) => {
      card.addEventListener("click", () => {
        startMockExam(
          Number(card.dataset.count),
          Number(card.dataset.mins),
          Number(card.dataset.points),
          card.querySelector(".preset-name").textContent
        );
      });
    });

    // Plaza Search
    const sInput = $("plazaSearchInput");
    sInput.addEventListener("input", () => {
      ui.searchQuery = sInput.value;
      renderPlaza();
    });
    sInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const matched = getFilteredQuestions();
        startPracticeSession({
          title: ui.searchQuery.trim() ? `搜索：${ui.searchQuery.trim()}` : "筛选题库",
          ids: matched.map((q) => q.id),
          isCustomQueue: true,
        });
      }
    });
    $("plazaSearchClear").addEventListener("click", () => {
      sInput.value = "";
      ui.searchQuery = "";
      renderPlaza();
    });
    $("launchFilteredBtn").addEventListener("click", () => {
      const matched = getFilteredQuestions();
      const label = ui.searchQuery.trim()
        ? `搜索：${ui.searchQuery.trim()}`
        : (ui.tagFilter === "diagram" ? "含图题专练" : ui.tagFilter);
      startPracticeSession({ title: label, ids: matched.map((q) => q.id), isCustomQueue: true });
    });

    // Plaza Hero Actions
    $("quickResumeBtn").addEventListener("click", () => {
      if (state.lastSession && state.lastSession.ids && state.lastSession.ids.length) {
        startPracticeSession(state.lastSession);
      } else {
        startPracticeSession({ title: "全部题库", ids: QUESTIONS.map((q) => q.id), activeChapter: "all" });
      }
    });
    $("quickRandomBtn").addEventListener("click", () => {
      startPracticeSession({
        title: `随机刷题 (${QUESTIONS.length} 题)`,
        ids: shuffleArr(QUESTIONS.map((q) => q.id)),
        isCustomQueue: true,
      });
    });

    // Filters, Sort, Layout
    $("tagFilterGroup").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip-btn");
      if (!btn) return;
      ui.tagFilter = btn.dataset.tag;
      document.querySelectorAll("#tagFilterGroup .chip-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderPlaza();
    });
    $("chapterSortSelect").addEventListener("change", (e) => {
      ui.sortBy = e.target.value;
      renderPlaza();
    });
    document.querySelectorAll(".layout-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.prefs.layout = btn.dataset.layout;
        saveState();
        renderPlaza();
      });
    });

    // Chapter Card Click (button or whole card!)
    $("chapterBankList").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-act]");
      if (btn) {
        if (!btn.disabled) launchChapter(btn.dataset.ch, btn.dataset.act);
        return;
      }
      const card = e.target.closest(".bank-card");
      if (card && !card.classList.contains("is-empty")) {
        launchChapter(card.dataset.chCard, "smart");
      }
    });

    // Practice Controls
    $("backToPlazaBtn").addEventListener("click", () => switchView("plaza"));
    $("practiceChapterSelect").addEventListener("change", (e) => {
      const chId = e.target.value;
      if (chId === "all") {
        startPracticeSession({ title: "全部题库", ids: QUESTIONS.map((q) => q.id), activeChapter: "all" });
      } else {
        const ch = CHAPTERS.find((c) => c.id === chId);
        const ids = QUESTIONS.filter((q) => q.chapter === chId).map((q) => q.id);
        const firstTodo = ids.findIndex((id) => !state.answers[id]);
        startPracticeSession({
          title: `${ch.code} ${ch.name}`,
          ids,
          index: firstTodo === -1 ? 0 : firstTodo,
          activeChapter: chId,
        });
      }
    });
    $("studyModeToggle").addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      state.prefs.studyMode = btn.dataset.study;
      saveState();
      document.querySelectorAll("#studyModeToggle .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderCurrentQuestion();
    });
    $("autoNextToggle").addEventListener("change", (e) => {
      state.prefs.autoNext = e.target.checked;
      saveState();
    });
    $("toggleSheetBtn").addEventListener("click", () => {
      ui.sheetVisible = !ui.sheetVisible;
      $("workspaceGrid").classList.toggle("sheet-hidden", !ui.sheetVisible);
    });
    $("resetSessionBtn").addEventListener("click", () => {
      if (!confirm("确定清空本组作答记录并重新开始吗？")) return;
      if (ui.session.isWrongRedo) {
        ui.session.redoAnswers = {};
      } else {
        ui.session.ids.forEach((id) => delete state.answers[id]);
        saveState();
      }
      ui.session.index = 0;
      renderCurrentQuestion();
      renderAnswerSheet();
      showToast("已重置本组记录");
    });

    $("qFavBtn").addEventListener("click", toggleCurrentFav);
    $("qRedoBtn").addEventListener("click", redoCurrentQuestion);
    $("prevQBtn").addEventListener("click", () => moveQuestion(-1));
    $("nextQBtn").addEventListener("click", () => {
      const ids = ui.mock.active ? ui.mock.ids : ui.session.ids;
      if (ui.session.index === ids.length - 1) {
        if (ui.mock.active) requestSubmitMock();
        else showToast("已到达最后一题");
      } else {
        moveQuestion(1);
      }
    });

    $("sheetFilterBtns").addEventListener("click", (e) => {
      const btn = e.target.closest(".sf-btn");
      if (!btn) return;
      ui.sheetFilter = btn.dataset.sf;
      document.querySelectorAll("#sheetFilterBtns .sf-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderAnswerSheet();
    });

    // Mock Bar
    $("mockPauseBtn").addEventListener("click", () => {
      ui.mock.paused = !ui.mock.paused;
      $("mockPauseBtn").textContent = ui.mock.paused ? "继续" : "暂停";
    });
    $("mockSubmitBtn").addEventListener("click", requestSubmitMock);
    $("confirmSubmitExecBtn").addEventListener("click", finishMockExam);
    $("mockExitBtn").addEventListener("click", () => {
      if (!confirm("确定退出当前模考吗？")) return;
      clearInterval(ui.mock.timerId);
      ui.mock.active = false;
      $("mainHeader").classList.remove("hidden");
      $("mockTopBar").classList.add("hidden");
      $("mobileBottomNav").classList.remove("hidden");
      switchView("plaza");
    });

    // Report
    $("reportReviewWrongBtn").addEventListener("click", () => {
      const rep = ui.mock.lastReport;
      if (!rep || rep.wrongInMock.length === 0) return;
      startPracticeSession({
        title: `${rep.name} · 错题复盘`,
        ids: rep.wrongInMock,
        isCustomQueue: true,
        isMockReview: true,
        mockReviewAnswers: rep.ansMap,
      });
    });
    $("reportReviewAllBtn").addEventListener("click", () => {
      const rep = ui.mock.lastReport;
      if (!rep) return;
      startPracticeSession({
        title: `${rep.name} · 全卷解析`,
        ids: rep.ids,
        isCustomQueue: true,
        isMockReview: true,
        mockReviewAnswers: rep.ansMap,
      });
    });
    $("reportRetryBtn").addEventListener("click", () => {
      const rep = ui.mock.lastReport;
      if (rep) startMockExam(rep.count, rep.mins, rep.maxScore, rep.name);
      else openModal("mockSetupModal");
    });
    $("reportHomeBtn").addEventListener("click", () => switchView("plaza"));

    // Wrong & Favorites
    $("wrongChapterFilter").addEventListener("change", renderWrongView);
    $("favChapterFilter").addEventListener("change", renderFavView);
    $("practiceAllWrongBtn").addEventListener("click", () => {
      const chF = $("wrongChapterFilter").value;
      const ids = state.wrongIds.filter((id) => Q_BY_ID[id] && (chF === "all" || Q_BY_ID[id].chapter === chF));
      if (!ids.length) return showToast("当前没有错题");
      startPracticeSession({ title: `错题重刷 (${ids.length} 题)`, ids: shuffleArr(ids), isCustomQueue: true, isWrongRedo: true });
    });
    $("clearAllWrongBtn").addEventListener("click", () => {
      if (!state.wrongIds.length || !confirm("确定清空错题本吗？")) return;
      state.wrongIds = [];
      saveState();
      updateNavCounts();
      renderWrongView();
    });
    $("wrongListContainer").addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump]");
      if (jump) {
        const qid = Number(jump.dataset.jump);
        startPracticeSession({ title: `错题重做 #${qid}`, ids: [qid], isCustomQueue: true, isWrongRedo: true });
        return;
      }
      const rem = e.target.closest("[data-remove-wrong]");
      if (rem) {
        const qid = Number(rem.dataset.removeWrong);
        state.wrongIds = state.wrongIds.filter((x) => x !== qid);
        saveState();
        updateNavCounts();
        renderWrongView();
      }
    });

    $("practiceAllFavBtn").addEventListener("click", () => {
      const chF = $("favChapterFilter").value;
      const ids = state.favIds.filter((id) => Q_BY_ID[id] && (chF === "all" || Q_BY_ID[id].chapter === chF));
      if (!ids.length) return showToast("当前没有收藏题");
      startPracticeSession({ title: `收藏专练 (${ids.length} 题)`, ids, isCustomQueue: true });
    });
    $("clearAllFavBtn").addEventListener("click", () => {
      if (!state.favIds.length || !confirm("确定清空收藏夹吗？")) return;
      state.favIds = [];
      saveState();
      updateNavCounts();
      renderFavView();
    });
    $("favListContainer").addEventListener("click", (e) => {
      const jump = e.target.closest("[data-jump-fav]");
      if (jump) {
        const qid = Number(jump.dataset.jumpFav);
        const idx = state.favIds.indexOf(qid);
        startPracticeSession({ title: "收藏专练", ids: state.favIds.slice(), index: Math.max(0, idx), isCustomQueue: true });
        return;
      }
      const rem = e.target.closest("[data-remove-fav]");
      if (rem) {
        const qid = Number(rem.dataset.removeFav);
        state.favIds = state.favIds.filter((x) => x !== qid);
        saveState();
        updateNavCounts();
        renderFavView();
      }
    });

    // Stats
    $("practiceWeakestBtn").addEventListener("click", () => {
      const ranked = CHAPTERS.map((c) => ({ c, st: chapterStats(c.id, QUESTIONS) }))
        .sort((a, b) => (a.st.acc ?? -1) - (b.st.acc ?? -1));
      launchChapter(ranked[0].c.id, "rand");
    });
    $("exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dld_progress_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("备份已导出");
    });
    $("importDataBtn").addEventListener("click", () => $("importFileInput").click());
    $("importFileInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...defaultState(), ...parsed, prefs: { ...defaultState().prefs, ...(parsed.prefs || {}) } };
          saveState();
          applyTheme();
          updateNavCounts();
          renderStatsView();
          showToast("进度已导入");
        } catch {
          showToast("JSON 格式无效");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
    $("resetAllDataBtn").addEventListener("click", () => {
      if (!confirm("确定重置所有学习记录吗？")) return;
      const keepTheme = state.prefs.theme;
      state = defaultState();
      state.prefs.theme = keepTheme;
      saveState();
      updateNavCounts();
      renderStatsView();
      showToast("已重置");
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "Escape") return closeAllModals();
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        return openModal("helpModal");
      }
      const k = e.key.toLowerCase();
      if (k === "d") return $("themeToggleBtn").click();
      if (k === "f" && !ui.mock.active) return openModal("mockSetupModal");

      if (ui.view !== "practice") return;
      if (!["mockSetupModal", "submitConfirmModal", "helpModal"].every((m) => $(m).classList.contains("hidden"))) return;

      const optMap = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
      if (optMap[k]) {
        e.preventDefault();
        handleSelectOption(optMap[k]);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveQuestion(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        moveQuestion(1);
      } else if (k === "s") {
        e.preventDefault();
        toggleCurrentFav();
      } else if (k === "r") {
        e.preventDefault();
        redoCurrentQuestion();
      } else if (k === "n") {
        e.preventDefault();
        $("toggleSheetBtn").click();
      }
    });
  }

  function moveQuestion(delta) {
    clearTimeout(ui.autoNextTimer);
    const ids = ui.mock.active ? ui.mock.ids : ui.session.ids;
    const next = ui.session.index + delta;
    if (next >= 0 && next < ids.length) {
      ui.session.index = next;
      renderCurrentQuestion();
      renderAnswerSheet();
    }
  }

  function toggleCurrentFav() {
    const ids = ui.mock.active ? ui.mock.ids : ui.session.ids;
    const qid = ids[ui.session.index];
    if (!qid) return;
    if (state.favIds.includes(qid)) {
      state.favIds = state.favIds.filter((x) => x !== qid);
      showToast("已取消收藏");
    } else {
      state.favIds.unshift(qid);
      showToast("★ 已收藏");
    }
    saveState();
    updateNavCounts();
    renderCurrentQuestion();
    renderAnswerSheet();
  }

  function redoCurrentQuestion() {
    if (ui.mock.active || ui.session.isMockReview) return;
    const qid = ui.session.ids[ui.session.index];
    if (ui.session.isWrongRedo) {
      if (!ui.session.redoAnswers[qid]) return;
      delete ui.session.redoAnswers[qid];
    } else {
      if (!state.answers[qid]) return;
      delete state.answers[qid];
      saveState();
    }
    renderCurrentQuestion();
    renderAnswerSheet();
  }

  function init() {
    applyTheme();
    updateNavCounts();
    bindEvents();
    renderPlaza();
  }

  init();
})();
