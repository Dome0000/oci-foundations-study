/* OCI Certification Study — shared app behavior
   Vanilla classic script, zero dependencies, works on https:// and file:// */
'use strict';

(function () {
  /* ---------- course config ---------- */
  var DEFAULT_CONFIG = {
    id: 'foundations',
    code: '1Z0-1085-26',
    name: 'OCI Foundations Associate',
    progressKey: 'oci-study-progress-v1',
    leitnerKey: 'oci-study-leitner-v1',
    wrongIdsKey: 'oci-study-wrong-ids',
    examSessionKey: 'oci-study-exam-session-v1',
    exportFilename: 'oci-study-progress.json',
    totalObjectives: 10,
    passPct: 65,
    domains: {
      '1': { name: 'D1 · Getting Started', page: 'd1-getting-started.html', totalObj: 2 },
      '2': { name: 'D2 · Core Services', page: 'd2a-compute-cloud-native.html', totalObj: 3 },
      '3': { name: 'D3 · Security', page: 'd3a-shared-security-services.html', totalObj: 3 },
      '4': { name: 'D4 · Governance & Cost', page: 'd4-governance-cost.html', totalObj: 2 }
    }
  };
  var userCfg = (typeof window.OCI_COURSE_CONFIG === 'object' && window.OCI_COURSE_CONFIG) ? window.OCI_COURSE_CONFIG : {};
  var CFG = Object.assign({}, DEFAULT_CONFIG, userCfg);
  if (!CFG.domains || typeof CFG.domains !== 'object') CFG.domains = DEFAULT_CONFIG.domains;

  /* ---------- storage with fallback ---------- */
  var memoryStore = {};
  var storageOK = (function () {
    try {
      var k = '__oci_test__';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  })();

  function storeGet(key) {
    try {
      if (storageOK) return window.localStorage.getItem(key);
      return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
    } catch (e) { return null; }
  }
  function storeSet(key, value) {
    try {
      if (storageOK) window.localStorage.setItem(key, value);
      else memoryStore[key] = value;
      return true;
    } catch (e) { memoryStore[key] = value; return false; }
  }
  function storeRemove(key) {
    try {
      if (storageOK) window.localStorage.removeItem(key);
      else delete memoryStore[key];
    } catch (e) { delete memoryStore[key]; }
  }

  var PROGRESS_KEY = CFG.progressKey;
  var THEME_KEY = 'oci-study-theme';
  var FONT_KEY = 'oci-study-font-scale';
  var STREAK_KEY = 'oci-study-streak-v1';

  function defaultProgress() {
    return { objectives: {}, bookmarks: [], examHistory: [], flashcardBoxes: {}, quizStats: {} };
  }
  function getProgress() {
    var raw = storeGet(PROGRESS_KEY);
    if (!raw) return defaultProgress();
    try {
      var p = JSON.parse(raw);
      return Object.assign(defaultProgress(), p);
    } catch (e) { return defaultProgress(); }
  }
  function saveProgress(p) { storeSet(PROGRESS_KEY, JSON.stringify(p)); }

  /* ---------- daily streak ---------- */
  function localDateStr(dateObj) {
    var d = dateObj || new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    return y + '-' + (m.length < 2 ? '0' + m : m) + '-' + (day.length < 2 ? '0' + day : day);
  }
  function getStreak() {
    var raw = storeGet(STREAK_KEY);
    if (!raw) return { lastDate: '', count: 0 };
    try {
      var s = JSON.parse(raw);
      return { lastDate: String(s.lastDate || ''), count: Number(s.count) || 0 };
    } catch (e) { return { lastDate: '', count: 0 }; }
  }
  function touchStreak() {
    var today = localDateStr(new Date());
    var yest = new Date();
    yest.setDate(yest.getDate() - 1);
    var yesterday = localDateStr(yest);
    var cur = getStreak();
    var next;
    if (cur.lastDate === today) {
      next = { lastDate: today, count: Math.max(1, cur.count) };
    } else if (cur.lastDate === yesterday) {
      next = { lastDate: today, count: (cur.count || 0) + 1 };
    } else {
      next = { lastDate: today, count: 1 };
    }
    storeSet(STREAK_KEY, JSON.stringify(next));
    return next;
  }

  /* ---------- wrong ids & session helpers ---------- */
  function getWrongIds() {
    try {
      var arr = JSON.parse(storeGet(CFG.wrongIdsKey) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function setWrongIds(ids) {
    storeSet(CFG.wrongIdsKey, JSON.stringify(Array.isArray(ids) ? ids : []));
  }
  function getLeitnerData() {
    try {
      var obj = JSON.parse(storeGet(CFG.leitnerKey) || '{}');
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) { return {}; }
  }
  function saveLeitnerData(data) {
    storeSet(CFG.leitnerKey, JSON.stringify(data || {}));
  }
  function getExamSession() {
    try {
      var raw = storeGet(CFG.examSessionKey);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function saveExamSession(session) {
    storeSet(CFG.examSessionKey, JSON.stringify(session));
  }
  function clearExamSession() {
    storeRemove(CFG.examSessionKey);
  }

  /* ---------- font scale ---------- */
  function getFontScale() {
    var v = storeGet(FONT_KEY);
    return (v === 'sm' || v === 'lg') ? v : 'md';
  }
  function applyFontScale(scale) {
    var s = (scale === 'sm' || scale === 'lg') ? scale : 'md';
    if (s === 'md') document.documentElement.removeAttribute('data-font');
    else document.documentElement.setAttribute('data-font', s);
    document.querySelectorAll('[data-font-scale]').forEach(function (btn) {
      var active = btn.getAttribute('data-font-scale') === s;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }
  function setFontScale(scale) {
    var s = (scale === 'sm' || scale === 'lg') ? scale : 'md';
    storeSet(FONT_KEY, s);
    applyFontScale(s);
  }

  /* ---------- public API ---------- */
  var OCIStudy = {
    storageAvailable: storageOK,
    config: CFG,
    getProgress: getProgress,
    markObjective: function (id, done) {
      var p = getProgress();
      if (done) p.objectives[id] = true; else delete p.objectives[id];
      saveProgress(p);
      touchStreak();
      refreshProgressUI();
    },
    isObjectiveDone: function (id) { return !!getProgress().objectives[id]; },
    toggleBookmark: function (id) {
      var p = getProgress();
      var i = p.bookmarks.indexOf(id);
      if (i >= 0) p.bookmarks.splice(i, 1); else p.bookmarks.push(id);
      saveProgress(p);
      return p.bookmarks.indexOf(id) >= 0;
    },
    getBookmarks: function () { return getProgress().bookmarks.slice(); },
    recordExam: function (entry) {
      var p = getProgress();
      p.examHistory.push(entry);
      if (p.examHistory.length > 50) p.examHistory = p.examHistory.slice(-50);
      saveProgress(p);
      touchStreak();
      renderReadinessDashboard();
    },
    getExamHistory: function () { return getProgress().examHistory.slice(); },
    getFlashcardBox: function (id) {
      var b = getProgress().flashcardBoxes[id];
      return typeof b === 'number' ? b : 1;
    },
    setFlashcardBox: function (id, box) {
      var p = getProgress();
      p.flashcardBoxes[id] = box;
      saveProgress(p);
    },
    recordQuizResult: function (domain, correct, total) {
      var p = getProgress();
      var d = p.quizStats[domain] || { correct: 0, total: 0 };
      d.correct += correct; d.total += total;
      p.quizStats[domain] = d;
      saveProgress(p);
      touchStreak();
    },
    getQuizStats: function () { return getProgress().quizStats; },
    getWrongIds: getWrongIds,
    setWrongIds: setWrongIds,
    getLeitnerData: getLeitnerData,
    saveLeitnerData: saveLeitnerData,
    getExamSession: getExamSession,
    saveExamSession: saveExamSession,
    clearExamSession: clearExamSession,
    getStreak: getStreak,
    touchStreak: touchStreak,
    getFontScale: getFontScale,
    setFontScale: setFontScale,
    exportProgress: function () {
      return JSON.stringify(getProgress(), null, 2);
    },
    importProgress: function (json) {
      var p = JSON.parse(json);
      if (typeof p !== 'object' || !p) throw new Error('ไฟล์ไม่ถูกต้อง');
      saveProgress(Object.assign(defaultProgress(), p));
      refreshProgressUI();
    },
    resetProgress: function () {
      saveProgress(defaultProgress());
      storeRemove(CFG.wrongIdsKey);
      storeRemove(CFG.examSessionKey);
      refreshProgressUI();
    },
    renderReadinessDashboard: renderReadinessDashboard
  };
  window.OCIStudy = OCIStudy;

  /* ---------- toast ---------- */
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;bottom:1.25rem;left:50%;transform:translateX(-50%);' +
        'background:var(--ink);color:var(--bg);padding:.45rem 1rem;border-radius:6px;' +
        'font-size:.85rem;z-index:70;box-shadow:var(--shadow);transition:opacity .2s ease;';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    window.clearTimeout(el._t);
    el._t = window.setTimeout(function () { el.style.opacity = '0'; }, 2600);
  }
  window.ociToast = toast;

  /* ---------- theme & font init ---------- */
  function applyTheme(theme) {
    if (theme === 'dark' || theme === 'light') document.documentElement.setAttribute('data-theme', theme);
    else document.documentElement.removeAttribute('data-theme');
  }
  applyTheme(storeGet(THEME_KEY) || '');
  applyFontScale(getFontScale());
  touchStreak();

  document.addEventListener('click', function (e) {
    var themeBtn = e.target.closest('[data-theme-toggle]');
    if (themeBtn) {
      var current = document.documentElement.getAttribute('data-theme');
      var next;
      if (current === 'dark') next = 'light';
      else if (current === 'light') next = '';
      else next = 'dark';
      if (next) storeSet(THEME_KEY, next);
      else storeRemove(THEME_KEY);
      applyTheme(next);
      return;
    }
    var fontBtn = e.target.closest('[data-font-scale]');
    if (fontBtn) {
      setFontScale(fontBtn.getAttribute('data-font-scale'));
    }
  });

  /* ---------- drawer (mobile) ---------- */
  var backdrop = document.querySelector('.drawer-backdrop');
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-drawer-toggle]')) {
      document.body.classList.toggle('drawer-open');
      return;
    }
    if (e.target === backdrop || e.target.closest('.sidebar a')) {
      document.body.classList.remove('drawer-open');
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.body.classList.remove('drawer-open');
  });

  /* ---------- scrollspy ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.sidebar a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    tocLinks.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var target = document.getElementById(id);
      if (target) map[id] = a;
    });
    var currentSpy = null;
    var setActiveSpy = function (id) {
      if (currentSpy === id) return;
      currentSpy = id;
      tocLinks.forEach(function (a) { a.classList.remove('active'); });
      if (map[id]) map[id].classList.add('active');
    };
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveSpy(entry.target.id);
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: 0 });
    Object.keys(map).forEach(function (id) { observer.observe(document.getElementById(id)); });
  }

  /* ---------- reading progress & back-to-top ---------- */
  var progressBar = document.getElementById('reading-progress-bar');
  var backToTop = document.getElementById('back-to-top');
  if (!backToTop && document.body) {
    backToTop = document.createElement('button');
    backToTop.id = 'back-to-top';
    backToTop.type = 'button';
    backToTop.className = 'back-to-top no-print';
    backToTop.setAttribute('aria-label', 'กลับขึ้นด้านบน');
    backToTop.setAttribute('title', 'กลับขึ้นด้านบน');
    backToTop.textContent = '↑';
    document.body.appendChild(backToTop);
  }
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  function updateScrollUI() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    if (progressBar) {
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollTop > 360);
    }
  }
  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        updateScrollUI();
        scrollTicking = false;
      });
    }
  }, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---------- readiness dashboard ---------- */
  function createReadinessCard(label, value, sub, linkHref, linkText) {
    var card = document.createElement('div');
    card.className = 'readiness-card';

    var lbl = document.createElement('div');
    lbl.className = 'rc-label';
    lbl.textContent = label;
    card.appendChild(lbl);

    var val = document.createElement('div');
    val.className = 'rc-value';
    val.textContent = value;
    card.appendChild(val);

    var subEl = document.createElement('div');
    subEl.className = 'rc-sub';
    subEl.textContent = sub;
    card.appendChild(subEl);

    if (linkHref && linkText) {
      var a = document.createElement('a');
      a.className = 'rc-link';
      a.href = linkHref;
      a.textContent = linkText;
      card.appendChild(a);
    }
    return card;
  }

  function renderReadinessDashboard() {
    var host = document.getElementById('readiness-dashboard');
    if (!host) return;
    host.innerHTML = '';

    var p = getProgress();
    var objDone = Object.keys(p.objectives || {}).length;
    var totalObj = Number(CFG.totalObjectives) || 10;
    var objPct = totalObj ? Math.min(100, Math.round((objDone / totalObj) * 100)) : 0;

    var quizStats = p.quizStats || {};
    var qCorrect = 0;
    var qTotal = 0;
    var weakDom = null;
    var weakPct = 101;
    Object.keys(quizStats).forEach(function (d) {
      var st = quizStats[d];
      if (!st || !st.total) return;
      qCorrect += st.correct || 0;
      qTotal += st.total || 0;
      var dPct = Math.round(((st.correct || 0) / st.total) * 100);
      if (dPct < weakPct) {
        weakPct = dPct;
        weakDom = d;
      }
    });
    var qAcc = qTotal ? Math.round((qCorrect / qTotal) * 100) + '%' : '—';
    var weakInfo = CFG.domains[weakDom];
    var quizSub = qTotal
      ? ('ตอบถูก ' + qCorrect + '/' + qTotal + ' ข้อ' + (weakInfo ? ' · อ่อนสุด: ' + weakInfo.name.split('·')[0].trim() + ' (' + weakPct + '%)' : ''))
      : 'ยังไม่มีประวัติทำแบบฝึกหัด';
    var quizLink = weakInfo ? weakInfo.page : 'quiz.html';
    var quizLinkText = weakInfo ? ('ทบทวน ' + weakInfo.name.split('·')[0].trim() + ' →') : 'เริ่มทำ Quiz →';

    var leitner = getLeitnerData();
    var mastered = 0;
    var seenCards = 0;
    Object.keys(leitner).forEach(function (id) {
      seenCards++;
      var entry = leitner[id];
      var b = typeof entry === 'number' ? entry : (entry && typeof entry.box === 'number' ? entry.box : 1);
      if (b >= 4) mastered++;
    });

    var exams = p.examHistory || [];
    var latestExam = exams.length ? exams[exams.length - 1] : null;
    var passPct = Number(CFG.passPct) || 65;
    var examVal = latestExam ? (latestExam.pct + '%') : '—';
    var examSub = latestExam
      ? (latestExam.correct + '/' + latestExam.total + ' ข้อ · ' + (latestExam.pct >= passPct ? 'ผ่านเกณฑ์ ' + passPct + '%' : 'ยังไม่ถึง ' + passPct + '%'))
      : 'เกณฑ์ผ่าน ' + passPct + '% · ยังไม่เคยสอบ';

    var streak = getStreak();

    host.appendChild(createReadinessCard(
      'ความคืบหน้าบทเรียน',
      objPct + '%',
      'จบแล้ว ' + objDone + '/' + totalObj + ' objectives',
      '#progress',
      'ดูรายการ objectives ↓'
    ));
    host.appendChild(createReadinessCard(
      'ความแม่นยำ Quiz',
      qAcc,
      quizSub,
      quizLink,
      quizLinkText
    ));
    host.appendChild(createReadinessCard(
      'Flashcards (Box 4–5)',
      mastered + ' ใบ',
      seenCards ? ('จำได้แม่นจากทั้งหมด ' + seenCards + ' ใบที่เคยเปิด') : 'เริ่มทบทวนแบบ Leitner',
      'flashcards.html',
      'ฝึก Flashcards →'
    ));
    host.appendChild(createReadinessCard(
      'ผลสอบจำลองล่าสุด',
      examVal,
      examSub,
      'exam.html',
      latestExam ? 'สอบจำลองอีกครั้ง →' : 'เริ่มจำลองสอบ →'
    ));
    host.appendChild(createReadinessCard(
      'วินัยการอ่าน (Streak)',
      streak.count + ' วัน',
      streak.lastDate ? ('อัปเดตล่าสุด ' + streak.lastDate) : 'เริ่มสะสมวันต่อเนื่อง',
      null,
      null
    ));
  }

  /* ---------- objective checkboxes & progress bars ---------- */
  function refreshProgressUI() {
    var p = getProgress();
    var boxes = document.querySelectorAll('[data-objective-id]');
    boxes.forEach(function (box) {
      box.checked = !!p.objectives[box.getAttribute('data-objective-id')];
    });
    document.querySelectorAll('[data-progress-for]').forEach(function (bar) {
      var domain = bar.getAttribute('data-progress-for');
      var owned = Object.keys(p.objectives).filter(function (k) { return k.indexOf(domain + '.') === 0; });
      var domCfg = CFG.domains[domain];
      var defaultTotal = domCfg && domCfg.totalObj ? String(domCfg.totalObj) : '2';
      var total = parseInt(bar.getAttribute('data-total') || defaultTotal, 10);
      var pct = total ? Math.min(100, Math.round((owned.length / total) * 100)) : 0;
      bar.style.width = pct + '%';
      var label = bar.closest('[data-progress-block]');
      if (label) {
        var out = label.querySelector('[data-progress-label]');
        if (out) out.textContent = owned.length + '/' + total + ' objectives';
      }
    });
    var all = document.querySelectorAll('[data-progress-total]');
    all.forEach(function (el) {
      var keys = Object.keys(p.objectives);
      el.textContent = keys.length;
    });
    document.querySelectorAll('.sidebar a[data-objective-link]').forEach(function (a) {
      if (p.objectives[a.getAttribute('data-objective-link')]) a.classList.add('done');
      else a.classList.remove('done');
    });
    renderReadinessDashboard();
  }

  document.addEventListener('change', function (e) {
    var box = e.target.closest('[data-objective-id]');
    if (!box) return;
    OCIStudy.markObjective(box.getAttribute('data-objective-id'), box.checked);
    toast(box.checked ? 'บันทึกว่าอ่านจบหัวข้อนี้แล้ว' : 'ยกเลิกการติ๊กจบ');
  });

  /* ---------- export / import / reset ---------- */
  document.addEventListener('click', function (e) {
    if (e.target.closest('#export-progress')) {
      var blob = new Blob([OCIStudy.exportProgress()], { type: 'application/json' });
      var aEl = document.createElement('a');
      aEl.href = URL.createObjectURL(blob);
      aEl.download = CFG.exportFilename || 'oci-study-progress.json';
      aEl.click();
      URL.revokeObjectURL(aEl.href);
      return;
    }
    if (e.target.closest('#import-progress-trigger')) {
      var input = document.getElementById('import-progress-file');
      if (input) input.click();
      return;
    }
    if (e.target.closest('#reset-progress')) {
      if (window.confirm('ล้างความคืบหน้า ประวัติสอบ และกล่อง flashcard ของคอร์สนี้ทั้งหมด?')) {
        OCIStudy.resetProgress();
        toast('ล้างข้อมูลแล้ว');
      }
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'import-progress-file') return;
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        OCIStudy.importProgress(String(reader.result));
        toast('นำเข้าความคืบหน้าแล้ว');
      } catch (err) {
        toast('นำเข้าไม่สำเร็จ: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  /* ---------- check yourself toggles + Expand/Collapse All ---------- */
  function enhanceCheckGroups() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.check-item'));
    if (!items.length) return;
    var visited = [];
    items.forEach(function (item) {
      if (visited.indexOf(item) >= 0) return;
      var group = [item];
      var next = item.nextElementSibling;
      while (next && next.classList.contains('check-item')) {
        group.push(next);
        next = next.nextElementSibling;
      }
      group.forEach(function (g) { visited.push(g); });
      if (group.length < 2) return;
      var prev = item.previousElementSibling;
      if (prev && prev.classList.contains('check-controls')) return;

      var bar = document.createElement('div');
      bar.className = 'check-controls no-print';
      var hint = document.createElement('span');
      hint.style.cssText = 'font-size:.82rem;color:var(--muted)';
      hint.textContent = 'ทบทวนความเข้าใจ (' + group.length + ' ข้อ)';
      var btns = document.createElement('div');
      btns.className = 'check-controls-btns';

      var openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn btn-sm';
      openBtn.textContent = 'เปิดเฉลยทั้งหมด';
      openBtn.addEventListener('click', function () {
        group.forEach(function (el) {
          el.classList.add('open');
          var qBtn = el.querySelector('.check-q');
          if (qBtn) {
            qBtn.setAttribute('aria-expanded', 'true');
            var th = qBtn.querySelector('.check-toggle-hint');
            if (th) th.textContent = 'ซ่อนเฉลย';
          }
        });
      });

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'btn btn-sm btn-ghost';
      closeBtn.textContent = 'ซ่อนทั้งหมด';
      closeBtn.addEventListener('click', function () {
        group.forEach(function (el) {
          el.classList.remove('open');
          var qBtn = el.querySelector('.check-q');
          if (qBtn) {
            qBtn.setAttribute('aria-expanded', 'false');
            var th = qBtn.querySelector('.check-toggle-hint');
            if (th) th.textContent = 'ดูเฉลย';
          }
        });
      });

      btns.appendChild(openBtn);
      btns.appendChild(closeBtn);
      bar.appendChild(hint);
      bar.appendChild(btns);
      item.parentNode.insertBefore(bar, item);
    });
  }
  enhanceCheckGroups();

  document.addEventListener('click', function (e) {
    var q = e.target.closest('.check-q');
    if (!q) return;
    var item = q.closest('.check-item');
    item.classList.toggle('open');
    var expanded = item.classList.contains('open');
    q.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    var hint = q.querySelector('.check-toggle-hint');
    if (hint) hint.textContent = expanded ? 'ซ่อนเฉลย' : 'ดูเฉลย';
  });

  /* ---------- auto Copy button on every <pre> ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function enhanceCodeBlocks() {
    var pres = Array.prototype.slice.call(document.querySelectorAll('pre'));
    pres.forEach(function (pre) {
      if (pre.closest('.code-block-wrap') || pre.classList.contains('no-copy')) return;
      var wrap = document.createElement('div');
      wrap.className = 'code-block-wrap';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn no-print';
      btn.textContent = 'คัดลอก';
      btn.setAttribute('aria-label', 'คัดลอกโค้ด');
      btn.addEventListener('click', function () {
        var codeText = pre.textContent || '';
        var onDone = function (success) {
          if (success) {
            btn.textContent = 'คัดลอกแล้ว ✓';
            btn.classList.add('copied');
            window.clearTimeout(btn._t);
            btn._t = window.setTimeout(function () {
              btn.textContent = 'คัดลอก';
              btn.classList.remove('copied');
            }, 1800);
          } else {
            toast('ไม่สามารถคัดลอกได้');
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(codeText).then(function () { onDone(true); }, function () { onDone(fallbackCopy(codeText)); });
        } else {
          onDone(fallbackCopy(codeText));
        }
      });
      wrap.appendChild(btn);
    });
  }
  enhanceCodeBlocks();

  /* ---------- keyboard shortcuts modal ---------- */
  var shortcutModal = document.getElementById('shortcut-modal');
  function ensureShortcutModal() {
    if (shortcutModal) return shortcutModal;
    shortcutModal = document.createElement('div');
    shortcutModal.id = 'shortcut-modal';
    shortcutModal.className = 'shortcut-modal no-print';
    shortcutModal.setAttribute('role', 'dialog');
    shortcutModal.setAttribute('aria-modal', 'true');
    shortcutModal.setAttribute('aria-label', 'คีย์ลัดการใช้งาน');

    var panel = document.createElement('div');
    panel.className = 'shortcut-panel';

    var head = document.createElement('div');
    head.className = 'shortcut-head';
    var h2 = document.createElement('h2');
    h2.textContent = 'คีย์ลัด (Keyboard Shortcuts)';
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-sm';
    closeBtn.setAttribute('data-shortcuts-close', '');
    closeBtn.textContent = 'ปิด (Esc)';
    head.appendChild(h2);
    head.appendChild(closeBtn);
    panel.appendChild(head);

    var rows = [
      ['เปิดค้นหาทั้งเว็บ', '/ หรือ Ctrl+K'],
      ['เปิด/ปิดหน้าต่างคีย์ลัด', '?'],
      ['ปิดหน้าต่าง / เมนู', 'Esc'],
      ['Quiz · เลือกตัวเลือก', '1 – 6'],
      ['Quiz · ตรวจคำตอบ / ข้อถัดไป', 'Enter'],
      ['Quiz · Bookmark ข้อปัจจุบัน', 'B'],
      ['Exam Sim · เลือกตัวเลือก / เปลี่ยนข้อ', '1 – 6 · ← / →'],
      ['Exam Sim · ปักธง (Flag)', 'F'],
      ['Flashcards · พลิกการ์ด', 'Space / Enter'],
      ['Flashcards · ยังจำไม่ได้ / จำได้แล้ว / ข้าม', '1 · 2 · →']
    ];
    var list = document.createElement('div');
    list.className = 'shortcut-list';
    rows.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'shortcut-row';
      var lbl = document.createElement('span');
      lbl.textContent = r[0];
      var kbd = document.createElement('kbd');
      kbd.className = 'kbd';
      kbd.textContent = r[1];
      row.appendChild(lbl);
      row.appendChild(kbd);
      list.appendChild(row);
    });
    panel.appendChild(list);
    shortcutModal.appendChild(panel);
    document.body.appendChild(shortcutModal);
    return shortcutModal;
  }

  function toggleShortcutModal(force) {
    var m = ensureShortcutModal();
    var open = typeof force === 'boolean' ? force : !m.classList.contains('open');
    m.classList.toggle('open', open);
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-shortcuts-open]')) {
      e.preventDefault();
      toggleShortcutModal(true);
      return;
    }
    if (e.target.closest('[data-shortcuts-close]') || (shortcutModal && e.target === shortcutModal)) {
      toggleShortcutModal(false);
    }
  });

  /* ---------- site search (SEARCH_INDEX + GLOSSARY_DATA + <mark>) ---------- */
  var overlay = document.getElementById('search-overlay');
  function buildSearchCorpus() {
    var base = Array.isArray(window.SEARCH_INDEX) ? window.SEARCH_INDEX.map(function (it) {
      return Object.assign({ group: 'เนื้อหาและหัวข้อ' }, it);
    }) : [];
    if (Array.isArray(window.GLOSSARY_DATA) && window.GLOSSARY_DATA.length) {
      window.GLOSSARY_DATA.forEach(function (g) {
        if (!g || !g.term) return;
        base.push({
          group: 'Glossary',
          title: g.term + (g.th && g.th !== '—' ? ' (' + g.th + ')' : ''),
          url: 'glossary.html',
          section: 'Glossary' + (g.domain ? ' · D' + g.domain : ''),
          tags: g.term + ' ' + (g.th || '') + ' ' + (g.def || ''),
          excerpt: (g.def || '').slice(0, 120)
        });
      });
    }
    return base;
  }

  function appendHighlighted(parent, text, query) {
    var str = String(text || '');
    var q = (query || '').trim();
    if (!q) {
      parent.textContent = str;
      return;
    }
    var tokens = q.split(/\s+/).filter(Boolean).map(function (t) {
      return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    if (!tokens.length) {
      parent.textContent = str;
      return;
    }
    var re = new RegExp('(' + tokens.join('|') + ')', 'ig');
    var last = 0;
    var match;
    while ((match = re.exec(str)) !== null) {
      if (match.index > last) {
        parent.appendChild(document.createTextNode(str.slice(last, match.index)));
      }
      var mark = document.createElement('mark');
      mark.textContent = match[0];
      parent.appendChild(mark);
      last = re.lastIndex;
      if (match.index === re.lastIndex) re.lastIndex++;
    }
    if (last < str.length) {
      parent.appendChild(document.createTextNode(str.slice(last)));
    }
  }

  if (overlay) {
    var input = overlay.querySelector('input[type="search"]');
    var results = overlay.querySelector('.search-results');
    var selected = -1;

    var renderSearch = function (items, query) {
      results.innerHTML = '';
      selected = -1;
      if (!items.length) {
        var empty = document.createElement('div');
        empty.style.cssText = 'padding:.75rem 1rem;color:var(--muted);font-size:.9rem';
        empty.textContent = query ? 'ไม่พบผลลัพธ์สำหรับ "' + query + '"' : 'พิมพ์เพื่อค้นหาทั้งเว็บ… (รองรับ / และ Ctrl+K)';
        results.appendChild(empty);
        return;
      }
      var shown = items.slice(0, 30);
      var lastGroup = null;
      shown.forEach(function (item) {
        var grp = item.group || 'เนื้อหาและหัวข้อ';
        if (grp !== lastGroup) {
          lastGroup = grp;
          var gTitle = document.createElement('div');
          gTitle.className = 'search-group-title';
          gTitle.textContent = grp;
          results.appendChild(gTitle);
        }
        var a = document.createElement('a');
        a.href = item.url;
        var titleSpan = document.createElement('span');
        appendHighlighted(titleSpan, item.title, query);
        var subSmall = document.createElement('small');
        var subText = (item.section || '') + (item.excerpt ? ' — ' + item.excerpt : '');
        appendHighlighted(subSmall, subText, query);
        a.appendChild(titleSpan);
        a.appendChild(subSmall);
        results.appendChild(a);
      });
    };

    var runSearch = function (query) {
      var q = query.trim().toLowerCase();
      if (!q) { renderSearch([], ''); return; }
      var corpus = buildSearchCorpus();
      var scored = [];
      for (var i = 0; i < corpus.length; i++) {
        var it = corpus[i];
        var hay = ((it.title || '') + ' ' + (it.tags || '') + ' ' + (it.excerpt || '')).toLowerCase();
        var score = 0;
        var idx = hay.indexOf(q);
        if (idx >= 0) score = 10 - Math.min(idx, 9);
        else {
          var words = q.split(/\s+/);
          var hit = words.filter(function (w) { return hay.indexOf(w) >= 0; }).length;
          if (hit) score = hit;
        }
        if (score > 0) scored.push({ item: it, score: score });
      }
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return (a.item.group || '').localeCompare(b.item.group || '');
      });
      renderSearch(scored.map(function (s) { return s.item; }), query);
    };

    var openSearch = function () {
      toggleShortcutModal(false);
      overlay.classList.add('open');
      input.value = '';
      renderSearch([], '');
      window.setTimeout(function () { input.focus(); }, 30);
    };
    var closeSearch = function () { overlay.classList.remove('open'); };

    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-search-open]')) { e.preventDefault(); openSearch(); }
      if (e.target === overlay) closeSearch();
    });
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        openSearch();
        return;
      }
      if (e.key === '/' && !typing) { e.preventDefault(); openSearch(); return; }
      if (e.key === '?' && !typing) {
        e.preventDefault();
        if (overlay.classList.contains('open')) closeSearch();
        toggleShortcutModal();
        return;
      }
      if (e.key === 'Escape') {
        if (shortcutModal && shortcutModal.classList.contains('open')) { toggleShortcutModal(false); }
        if (overlay.classList.contains('open')) { closeSearch(); }
        return;
      }
      if (!overlay.classList.contains('open')) return;
      var links = Array.prototype.slice.call(results.querySelectorAll('a'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        selected = e.key === 'ArrowDown'
          ? Math.min(links.length - 1, selected + 1)
          : Math.max(0, selected - 1);
        links.forEach(function (l, i) { l.classList.toggle('active', i === selected); });
        if (links[selected]) links[selected].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && selected >= 0 && links[selected]) {
        window.location.href = links[selected].getAttribute('href');
      }
    });
    input.addEventListener('input', function () { runSearch(input.value); });
  } else {
    document.addEventListener('keydown', function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || e.target.isContentEditable;
      if (e.key === '?' && !typing) {
        e.preventDefault();
        toggleShortcutModal();
      } else if (e.key === 'Escape' && shortcutModal && shortcutModal.classList.contains('open')) {
        toggleShortcutModal(false);
      }
    });
  }

  /* ---------- init ---------- */
  refreshProgressUI();
})();
