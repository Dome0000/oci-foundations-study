/* OCI Certification Study Hub — Root Portal Behavior
   Vanilla classic script, zero dependencies, works on https:// and file:// */
'use strict';

(function () {
  var THEME_KEY = 'oci-study-theme';
  var FONT_KEY = 'oci-study-font-scale';
  var STREAK_KEY = 'oci-study-streak-v1';

  var ALL_BACKUP_KEYS = [
    'oci-study-theme',
    'oci-study-font-scale',
    'oci-study-streak-v1',
    'oci-study-progress-v1',
    'oci-study-leitner-v1',
    'oci-study-wrong-ids',
    'oci-study-exam-session-v1',
    'oci-arch-progress-v1',
    'oci-arch-leitner-v1',
    'oci-arch-wrong-ids',
    'oci-arch-exam-session-v1'
  ];

  var memoryStore = {};
  var storageOK = (function () {
    try {
      var k = '__oci_hub_test__';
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
  function storeSet(key, val) {
    try {
      if (storageOK) window.localStorage.setItem(key, val);
      else memoryStore[key] = val;
      return true;
    } catch (e) { memoryStore[key] = val; return false; }
  }
  function storeRemove(key) {
    try {
      if (storageOK) window.localStorage.removeItem(key);
      else delete memoryStore[key];
    } catch (e) { delete memoryStore[key]; }
  }
  function parseJSON(raw, fallback) {
    if (!raw) return fallback;
    try { return JSON.parse(raw); } catch (e) { return fallback; }
  }

  function toast(msg) {
    var el = document.getElementById('hub-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'hub-toast';
      el.setAttribute('role', 'status');
      el.style.cssText = 'position:fixed;bottom:1.25rem;left:50%;transform:translateX(-50%);' +
        'background:var(--ink);color:var(--bg);padding:.45rem 1rem;border-radius:6px;' +
        'font-size:.85rem;z-index:70;box-shadow:var(--shadow);transition:opacity .2s ease;';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.opacity = '1';
    window.clearTimeout(el._t);
    el._t = window.setTimeout(function () { el.style.opacity = '0'; }, 2800);
  }

  /* ---------- theme & font ---------- */
  function applyTheme(theme) {
    if (theme === 'dark' || theme === 'light') document.documentElement.setAttribute('data-theme', theme);
    else document.documentElement.removeAttribute('data-theme');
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

  applyTheme(storeGet(THEME_KEY) || '');
  applyFontScale(storeGet(FONT_KEY) || 'md');

  document.addEventListener('click', function (e) {
    var tBtn = e.target.closest('[data-theme-toggle]');
    if (tBtn) {
      var cur = document.documentElement.getAttribute('data-theme');
      var next = cur === 'dark' ? 'light' : (cur === 'light' ? '' : 'dark');
      if (next) storeSet(THEME_KEY, next);
      else storeRemove(THEME_KEY);
      applyTheme(next);
      return;
    }
    var fBtn = e.target.closest('[data-font-scale]');
    if (fBtn) {
      var scale = fBtn.getAttribute('data-font-scale');
      storeSet(FONT_KEY, scale);
      applyFontScale(scale);
    }
  });

  /* ---------- course live stats ---------- */
  function readCourseStats(progressKey, leitnerKey, totalObjectives, passPct) {
    var prog = parseJSON(storeGet(progressKey), {}) || {};
    var objs = (prog.objectives && typeof prog.objectives === 'object') ? prog.objectives : {};
    var objDone = Object.keys(objs).length;

    var qStats = (prog.quizStats && typeof prog.quizStats === 'object') ? prog.quizStats : {};
    var qCorrect = 0;
    var qTotal = 0;
    Object.keys(qStats).forEach(function (d) {
      var s = qStats[d];
      if (s && s.total) {
        qCorrect += Number(s.correct) || 0;
        qTotal += Number(s.total) || 0;
      }
    });
    var quizAcc = qTotal ? Math.round((qCorrect / qTotal) * 100) + '%' : '—';

    var leitner = parseJSON(storeGet(leitnerKey), null);
    var fcMastered = 0;
    if (leitner && typeof leitner === 'object') {
      Object.keys(leitner).forEach(function (id) {
        var entry = leitner[id];
        var box = typeof entry === 'number' ? entry : (entry && typeof entry.box === 'number' ? entry.box : 1);
        if (box >= 4) fcMastered++;
      });
    } else if (prog.flashcardBoxes && typeof prog.flashcardBoxes === 'object') {
      Object.keys(prog.flashcardBoxes).forEach(function (id) {
        if ((Number(prog.flashcardBoxes[id]) || 1) >= 4) fcMastered++;
      });
    }

    var exams = Array.isArray(prog.examHistory) ? prog.examHistory : [];
    var latest = exams.length ? exams[exams.length - 1] : null;
    var examText = '—';
    var examPass = null;
    if (latest && typeof latest.pct === 'number') {
      examPass = latest.pct >= passPct;
      examText = latest.pct + '% (' + (examPass ? 'ผ่าน' : 'ไม่ผ่าน') + ')';
    }

    return {
      objDone: objDone,
      totalObjectives: totalObjectives,
      objPct: totalObjectives ? Math.min(100, Math.round((objDone / totalObjectives) * 100)) : 0,
      quizAcc: quizAcc,
      fcMastered: fcMastered,
      examText: examText,
      examPass: examPass
    };
  }

  function renderHub() {
    var streak = parseJSON(storeGet(STREAK_KEY), { lastDate: '', count: 0 }) || { lastDate: '', count: 0 };
    var streakEl = document.getElementById('hub-streak');
    if (streakEl) {
      var count = Number(streak.count) || 0;
      streakEl.innerHTML = '🔥 Streak: <strong>' + count + '</strong> วัน';
      if (streak.lastDate) streakEl.title = 'อัปเดตล่าสุด: ' + streak.lastDate;
    }

    var fnd = readCourseStats('oci-study-progress-v1', 'oci-study-leitner-v1', 10, 65);
    document.getElementById('fnd-obj-text').textContent = fnd.objDone + '/' + fnd.totalObjectives;
    document.getElementById('fnd-obj-bar').style.width = fnd.objPct + '%';
    document.getElementById('fnd-quiz-acc').textContent = fnd.quizAcc;
    document.getElementById('fnd-fc-mastered').textContent = fnd.fcMastered + ' ใบ';
    var fndExam = document.getElementById('fnd-exam-latest');
    fndExam.textContent = fnd.examText;
    fndExam.className = fnd.examPass === true ? 'pass' : (fnd.examPass === false ? 'fail' : '');

    var arch = readCourseStats('oci-arch-progress-v1', 'oci-arch-leitner-v1', 16, 68);
    document.getElementById('arch-obj-text').textContent = arch.objDone + '/' + arch.totalObjectives;
    document.getElementById('arch-obj-bar').style.width = arch.objPct + '%';
    document.getElementById('arch-quiz-acc').textContent = arch.quizAcc;
    document.getElementById('arch-fc-mastered').textContent = arch.fcMastered + ' ใบ';
    var archExam = document.getElementById('arch-exam-latest');
    archExam.textContent = arch.examText;
    archExam.className = arch.examPass === true ? 'pass' : (arch.examPass === false ? 'fail' : '');

    var note = document.getElementById('hub-storage-note');
    if (note) {
      note.textContent = storageOK
        ? 'สถานะ localStorage พร้อมใช้งาน · เก็บข้อมูลเฉพาะบนเครื่องนี้'
        : 'คำเตือน: เบราว์เซอร์ปิดกั้น localStorage ข้อมูลจะเก็บชั่วคราวระหว่างเปิดหน้า';
    }
  }

  /* ---------- global backup & restore ---------- */
  function buildGlobalBackup() {
    var data = {};
    ALL_BACKUP_KEYS.forEach(function (key) {
      var val = storeGet(key);
      if (val !== null && val !== undefined) data[key] = val;
    });
    return JSON.stringify({
      app: 'oci-study-hub',
      version: 2,
      exportedAt: new Date().toISOString(),
      keys: data
    }, null, 2);
  }

  function restoreGlobalBackup(jsonText) {
    var parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') throw new Error('รูปแบบไฟล์ไม่ถูกต้อง');
    var bag = (parsed.keys && typeof parsed.keys === 'object') ? parsed.keys : parsed;
    var restoredCount = 0;
    ALL_BACKUP_KEYS.forEach(function (key) {
      if (Object.prototype.hasOwnProperty.call(bag, key) && bag[key] !== null && bag[key] !== undefined) {
        var val = typeof bag[key] === 'string' ? bag[key] : JSON.stringify(bag[key]);
        storeSet(key, val);
        restoredCount++;
      }
    });
    if (!restoredCount) throw new Error('ไม่พบคีย์ข้อมูล OCI Study ในไฟล์นี้');
    applyTheme(storeGet(THEME_KEY) || '');
    applyFontScale(storeGet(FONT_KEY) || 'md');
    renderHub();
    return restoredCount;
  }

  var exportBtn = document.getElementById('hub-export-all');
  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      var blob = new Blob([buildGlobalBackup()], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'oci-study-hub-backup.json';
      a.click();
      URL.revokeObjectURL(a.href);
      toast('ส่งออกไฟล์ Backup ทั้งหมดเรียบร้อยแล้ว');
    });
  }

  var importBtn = document.getElementById('hub-import-trigger');
  var importFile = document.getElementById('hub-import-file');
  if (importBtn && importFile) {
    importBtn.addEventListener('click', function () {
      importFile.value = '';
      importFile.click();
    });
    importFile.addEventListener('change', function () {
      var file = importFile.files && importFile.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var count = restoreGlobalBackup(String(reader.result));
          toast('นำเข้าข้อมูลสำเร็จ (' + count + ' รายการ)');
        } catch (err) {
          toast('นำเข้าไม่สำเร็จ: ' + err.message);
        }
      };
      reader.readAsText(file);
    });
  }

  window.addEventListener('storage', renderHub);
  renderHub();
})();
