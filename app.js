/* ==========================================================================
   APP.JS - Logic hoàn chỉnh KHTN 7 (Bài 3 - Bài 13)
   + Hộp thoại Changelog tự động mỗi lần vào web (đọc từ changelog.js)
   + Đăng nhập auto-format Tiếng Việt & lưu localStorage
   + Trình xem Nguyên tử 3D xoay 360° cho đủ 20 nguyên tố (H -> K -> Ca)
   + Tự tối ưu mượt 100% cho máy mạnh / máy yếu & mọi kích cỡ màn hình
   + Đầy đủ lộ trình 4 Cấp độ từ Dễ thuộc -> Nâng cao
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.KHTN_DATA;
  const CHANGELOG = window.KHTN_CHANGELOG;
  const PROFILE_KEY = "khtn7_profile_v1";
  const PROGRESS_KEY = "khtn7_progress_v1";
  const PERF_KEY = "khtn7_perf_v1";
  const FSCALE_KEY = "khtn7_fscale_v1";

  /* ------------------------------------------------------------------------
     1. ADAPTIVE PERFORMANCE & DISPLAY MANAGER (Máy yếu <-> Máy mạnh & Cỡ chữ)
     ------------------------------------------------------------------------ */
  const perfSelect = document.getElementById("perf-mode-select");
  const perfNote = document.getElementById("perf-status-note");

  let perfState = {
    mode: localStorage.getItem(PERF_KEY) || "auto",
    isLite: false,
    dpr: 1,
    slowFrameCount: 0
  };

  function detectWeakDevice() {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return reduced || cores <= 2 || mem <= 2;
  }

  function applyPerfMode(mode, autoDowngraded) {
    perfState.mode = mode;
    perfState.slowFrameCount = 0;
    try { localStorage.setItem(PERF_KEY, mode); } catch {}
    const weak = detectWeakDevice() || !!autoDowngraded;
    if (mode === "lite" || (mode === "auto" && weak)) {
      perfState.isLite = true;
      perfState.dpr = 1;
      document.body.classList.add("perf-lite");
      if (perfNote) {
        perfNote.textContent = autoDowngraded
          ? "Đã tự chuyển sang Tiết kiệm để giữ mượt khung hình."
          : mode === "auto"
            ? "Tự động bật Tiết kiệm (tối ưu cho thiết bị nhẹ)."
            : "Đang bật Chế độ Máy yếu / Tiết kiệm pin.";
      }
    } else {
      perfState.isLite = false;
      const screenSmall = window.innerWidth < 640;
      perfState.dpr = Math.min(window.devicePixelRatio || 1, screenSmall ? 1.5 : 1.75);
      document.body.classList.remove("perf-lite");
      if (perfNote) {
        perfNote.textContent = mode === "auto"
          ? "Tự động: Mượt 60fps & tự nghỉ khi chuyển mục."
          : "Đang bật Đồ họa Mượt tối đa.";
      }
    }
    if (typeof resizeAtomCanvas === "function") resizeAtomCanvas();
  }

  if (perfSelect) {
    perfSelect.value = perfState.mode;
    perfSelect.addEventListener("change", (e) => applyPerfMode(e.target.value, false));
  }

  function applyFontScale(scale) {
    const isLarge = scale === "large";
    document.body.classList.toggle("font-large", isLarge);
    try { localStorage.setItem(FSCALE_KEY, isLarge ? "large" : "normal"); } catch {}
    document.querySelectorAll("#font-scale-group .seg-mini-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.fscale === (isLarge ? "large" : "normal"));
    });
  }

  document.querySelectorAll("#font-scale-group .seg-mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyFontScale(btn.dataset.fscale));
  });
  applyFontScale(localStorage.getItem(FSCALE_KEY) || "normal");

  /* ------------------------------------------------------------------------
     2. CHANGELOG MODAL (Mỗi lần vào web đều hiện từ changelog.js)
     ------------------------------------------------------------------------ */
  const clModal = document.getElementById("changelog-modal");
  const clList = document.getElementById("changelog-list");

  function renderChangelog() {
    if (!CHANGELOG || !Array.isArray(CHANGELOG.entries) || !clList) return;
    const subEl = document.getElementById("cl-modal-subtitle");
    if (subEl && CHANGELOG.subtitle) subEl.textContent = CHANGELOG.subtitle;
    const verEl = document.getElementById("sidebar-cl-ver");
    if (verEl && CHANGELOG.entries[0]) verEl.textContent = CHANGELOG.entries[0].version;

    clList.innerHTML = CHANGELOG.entries
      .map((item, idx) => {
        const isLatest = idx === 0;
        const dtText = [item.weekday, item.date, item.time ? `lúc ${item.time}` : ""].filter(Boolean).join(" · ");
        return `
          <article class="cl-entry ${isLatest ? "is-latest" : ""}">
            <div class="cl-entry-top">
              <div class="cl-badges">
                <span class="cl-ver-badge">${item.version}</span>
                ${item.tag ? `<span class="cl-tag-badge">${item.tag}</span>` : ""}
                ${isLatest ? `<span class="cl-latest-pill">Mới nhất</span>` : ""}
              </div>
              <span class="cl-datetime">🕒 ${dtText}</span>
            </div>
            <h3 class="cl-entry-title">${item.title}</h3>
            <ul class="cl-entry-list">
              ${(item.highlights || []).map((line) => `<li>${line}</li>`).join("")}
            </ul>
          </article>
        `;
      })
      .join("");
  }

  function openChangelogModal() {
    if (!clModal) return;
    renderChangelog();
    clModal.classList.remove("hidden");
  }

  function closeChangelogModal() {
    if (!clModal) return;
    clModal.classList.add("hidden");
  }

  if (clModal) {
    document.getElementById("cl-close-btn").addEventListener("click", closeChangelogModal);
    document.getElementById("cl-close-x").addEventListener("click", closeChangelogModal);
    document.getElementById("cl-backdrop").addEventListener("click", closeChangelogModal);
    document.querySelectorAll(".cl-open-trigger").forEach((btn) => {
      btn.addEventListener("click", openChangelogModal);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !clModal.classList.contains("hidden")) {
        closeChangelogModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. AUTO-FORMATTING TIẾNG VIỆT CHO HỌ TÊN - LỚP - TRƯỜNG
     ------------------------------------------------------------------------ */
  function collapseSpaces(str) {
    return (str || "").replace(/\s+/g, " ").trim();
  }

  function toVietnameseTitleCase(str) {
    const clean = collapseSpaces(str);
    if (!clean) return "";
    return clean
      .split(" ")
      .map((word) => {
        const lower = word.toLocaleLowerCase("vi-VN");
        return lower.charAt(0).toLocaleUpperCase("vi-VN") + lower.slice(1);
      })
      .join(" ");
  }

  function formatFullName(raw) {
    const cleaned = collapseSpaces(String(raw || "").replace(/[0-9!@#$%^&*()_+=\[\]{};:"\\|,.<>/?~`]/g, ""));
    return toVietnameseTitleCase(cleaned);
  }

  function formatClassName(raw) {
    let s = collapseSpaces(String(raw || ""))
      .replace(/^(lớp|lop)\s+/i, "")
      .replace(/\s+/g, "")
      .toLocaleUpperCase("vi-VN");
    s = s.replace(/^(\d+)-([A-ZÀ-Ỹ])/i, "$1$2");
    return s;
  }

  function formatSchoolName(raw) {
    let s = collapseSpaces(String(raw || ""));
    if (!s) return "";
    const tokens = s.split(" ").map((tok) => {
      const low = tok.toLocaleLowerCase("vi-VN");
      if (low === "truong" || low === "trường") return "Trường";
      if (low === "thcs") return "THCS";
      if (low === "thpt") return "THPT";
      if (low === "th") return "TH";
      if (low === "ptth") return "PTTH";
      if (low === "ptcs") return "PTCS";
      return low.charAt(0).toLocaleUpperCase("vi-VN") + low.slice(1);
    });
    let formatted = tokens.join(" ");
    formatted = formatted.replace(/\bTiểu Học\b/gi, "Tiểu học");
    formatted = formatted.replace(/\bTieu Hoc\b/gi, "Tiểu học");
    if (!/^Trường\b/i.test(formatted)) {
      formatted = "Trường " + formatted;
    }
    return formatted;
  }

  function getInitials(fullName) {
    const parts = collapseSpaces(fullName).split(" ").filter(Boolean);
    if (parts.length === 0) return "HS";
    if (parts.length === 1) return parts[0].charAt(0).toLocaleUpperCase("vi-VN");
    return (
      parts[0].charAt(0).toLocaleUpperCase("vi-VN") +
      parts[parts.length - 1].charAt(0).toLocaleUpperCase("vi-VN")
    );
  }

  /* ------------------------------------------------------------------------
     4. STATE & STORAGE
     ------------------------------------------------------------------------ */
  function defaultProgress() {
    return {
      xp: 0,
      fcRatings: {},
      elQuizMastered: {},
      fillDone: {},
      sprintBest: 0,
      mcqPractice: {},
      tfChecked: {},
      essayDone: {},
      essayDrafts: {},
      essayChecks: {},
      mistakes: []
    };
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  let profile = loadJSON(PROFILE_KEY, null);
  let progress = Object.assign(defaultProgress(), loadJSON(PROGRESS_KEY, {}));

  function saveProfile(p) {
    profile = p;
    try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch {}
  }

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch {}
    refreshDashboardStats();
  }

  function addXP(amount) {
    progress.xp = (progress.xp || 0) + amount;
    document.getElementById("user-xp").textContent = progress.xp;
    const mobXp = document.getElementById("mobile-xp");
    if (mobXp) mobXp.textContent = progress.xp;
    saveProgress();
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  /* ------------------------------------------------------------------------
     5. CONFETTI CELEBRATION (Tôn trọng chế độ máy yếu)
     ------------------------------------------------------------------------ */
  function launchConfetti() {
    if (perfState.isLite) return;
    const canvas = document.getElementById("confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#2563EB", "#0D9488", "#D97706", "#E11D48", "#16A34A", "#FACC15"];
    const pieces = Array.from({ length: 68 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 8 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vrot;
        if (p.y < canvas.height + 30) alive = true;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (alive && frame < 120) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     6. LOGIN & PROFILE GATE
     ------------------------------------------------------------------------ */
  const authGate = document.getElementById("auth-gate");
  const appShell = document.getElementById("app-shell");
  const loginForm = document.getElementById("login-form");
  const inputName = document.getElementById("input-fullname");
  const inputClass = document.getElementById("input-class");
  const inputSchool = document.getElementById("input-school");
  const previewVal = document.getElementById("preview-value");
  const loginErr = document.getElementById("login-error");

  function updateFormatPreview() {
    const fn = formatFullName(inputName.value);
    const cls = formatClassName(inputClass.value);
    const sch = formatSchoolName(inputSchool.value);
    if (!fn && !cls && !sch) {
      previewVal.textContent = "Nhập thông tin để xem bản chuẩn hóa...";
      return;
    }
    previewVal.textContent = `${fn || "[Họ và tên]"} • Lớp ${cls || "[Lớp]"} • ${sch || "[Trường]"}`;
  }

  [inputName, inputClass, inputSchool].forEach((inp) => {
    inp.addEventListener("input", () => {
      loginErr.textContent = "";
      updateFormatPreview();
    });
  });

  inputName.addEventListener("blur", () => { inputName.value = formatFullName(inputName.value); updateFormatPreview(); });
  inputClass.addEventListener("blur", () => { inputClass.value = formatClassName(inputClass.value); updateFormatPreview(); });
  inputSchool.addEventListener("blur", () => { inputSchool.value = formatSchoolName(inputSchool.value); updateFormatPreview(); });

  document.getElementById("quick-school-btn").addEventListener("click", () => {
    inputSchool.value = "Trường THCS Phong Phú";
    updateFormatPreview();
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fullName = formatFullName(inputName.value);
    const className = formatClassName(inputClass.value);
    const schoolName = formatSchoolName(inputSchool.value);

    inputName.value = fullName;
    inputClass.value = className;
    inputSchool.value = schoolName;
    updateFormatPreview();

    if (fullName.length < 3 || !fullName.includes(" ")) {
      loginErr.textContent = "Vui lòng nhập đầy đủ Họ và tên (ít nhất 2 từ, VD: Nguyễn Văn An).";
      inputName.focus();
      return;
    }
    if (!className || className.length < 2) {
      loginErr.textContent = "Vui lòng nhập tên Lớp hợp lệ (VD: 7A1 hoặc 7/2).";
      inputClass.focus();
      return;
    }
    if (schoolName.replace(/^Trường\s+/i, "").trim().length < 2) {
      loginErr.textContent = "Vui lòng nhập tên Trường (VD: THCS Phong Phú).";
      inputSchool.focus();
      return;
    }

    saveProfile({ fullName, className, schoolName, updatedAt: new Date().toISOString() });
    enterApp();
    showToast(`Chào ${fullName} (Lớp ${className})! Thông tin đã được lưu tự động.`);
  });

  function applyProfileToUI() {
    if (!profile) return;
    document.getElementById("display-name").textContent = profile.fullName;
    document.getElementById("display-meta").textContent = `Lớp ${profile.className} · ${profile.schoolName}`;
    document.getElementById("user-avatar").textContent = getInitials(profile.fullName);
    document.getElementById("user-xp").textContent = progress.xp || 0;
    const mobXp = document.getElementById("mobile-xp");
    if (mobXp) mobXp.textContent = progress.xp || 0;
    document.getElementById("hero-greeting").textContent =
      `Chào ${profile.fullName} (Lớp ${profile.className})!`;
  }

  function enterApp() {
    applyProfileToUI();
    authGate.classList.add("hidden");
    appShell.classList.remove("hidden");
    refreshDashboardStats();
  }

  document.getElementById("edit-profile-btn").addEventListener("click", () => {
    if (profile) {
      inputName.value = profile.fullName;
      inputClass.value = profile.className;
      inputSchool.value = profile.schoolName;
      updateFormatPreview();
    }
    authGate.classList.remove("hidden");
  });

  /* ------------------------------------------------------------------------
     7. NAVIGATION SYNC (Sidebar + Topbar + Mobile Bottom Bar + Mode Stepper)
     ------------------------------------------------------------------------ */
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const VIEW_TITLES = {
    dashboard: "Tổng quan",
    atoms3d: "Nguyên tử 3D (20 NT)",
    level1: "Cấp 1 · Dễ thuộc",
    level2: "Cấp 2 · Ghi nhớ",
    level3: "Cấp 3 · Đề 40 câu",
    level4: "Cấp 4 · Nâng cao",
    mistakes: "Sổ tay lỗi sai"
  };

  function closeMobileSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.add("hidden");
  }

  document.getElementById("open-sidebar-btn").addEventListener("click", () => {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.remove("hidden");
  });

  document.getElementById("close-sidebar-btn").addEventListener("click", closeMobileSidebar);
  sidebarBackdrop.addEventListener("click", closeMobileSidebar);

  function switchView(viewId) {
    document.querySelectorAll(".side-nav-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewId);
    });
    document.querySelectorAll(".ql-pill").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewId);
    });
    document.querySelectorAll(".mob-nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewId);
    });
    const mobTitle = document.getElementById("mobile-view-title");
    if (mobTitle) mobTitle.textContent = VIEW_TITLES[viewId] || "Ôn tập KHTN 7";

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === "view-" + viewId);
    });
    closeMobileSidebar();

    if (viewId !== "level1") stopFcAutoplay();

    if (viewId === "mistakes") renderMistakes();
    if (viewId === "atoms3d") {
      resizeAtomCanvas();
      startAtomLoop();
    }
    if (viewId === "level4") {
      drawSoundWave();
      drawMotionLab();
      if (document.getElementById("l4-labs").classList.contains("active")) {
        startSoundLoop();
      }
    }
    window.scrollTo({ top: 0, behavior: perfState.isLite ? "auto" : "smooth" });
  }

  document.querySelectorAll(".side-nav-item, .ql-pill, .mob-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("brand-home").addEventListener("click", () => switchView("dashboard"));
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => switchView(el.dataset.goto));
  });

  function bindSubtabs(attrName, panelPrefix) {
    document.querySelectorAll(`[${attrName}]`).forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute(attrName);
        btn.parentElement.querySelectorAll(".mode-step").forEach((s) => s.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(`.${panelPrefix}-panel`).forEach((p) => {
          p.classList.toggle("active", p.id === `${panelPrefix}-${key}`);
        });
        if (panelPrefix === "l1" && key !== "flashcards") stopFcAutoplay();
        if (key === "labs") {
          drawSoundWave();
          drawMotionLab();
          startSoundLoop();
        }
      });
    });
  }

  bindSubtabs("data-l1tab", "l1");
  bindSubtabs("data-l2tab", "l2");
  bindSubtabs("data-l3tab", "l3");
  bindSubtabs("data-l4tab", "l4");

  /* ------------------------------------------------------------------------
     8. DASHBOARD STATS & COUNTDOWN
     ------------------------------------------------------------------------ */
  function updateCountdown() {
    const now = new Date();
    const exam = new Date(DATA.meta.examDate + "T07:30:00");
    const diffDays = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
    const chip = document.getElementById("countdown-chip");
    if (diffDays > 0) chip.textContent = `Còn ${diffDays} ngày tới kì kiểm tra 23/12/2026`;
    else if (diffDays === 0) chip.textContent = "Hôm nay là ngày kiểm tra 23/12/2026 — Chúc thi tốt!";
    else chip.textContent = "Đề cương ôn tập chuẩn HK1 · NH 2026–2027";
  }

  function refreshDashboardStats() {
    const totalFc = DATA.flashcards.length;
    const masteredFc = DATA.flashcards.filter((f) => progress.fcRatings[f.id] === "mastered").length;
    const totalMcq = DATA.mcqs.length;
    const correctMcq = DATA.mcqs.filter((q) => progress.mcqPractice[q.id]?.correct).length;
    const totalTf = DATA.trueFalse.reduce((acc, q) => acc + q.items.length, 0);
    let correctTf = 0;
    DATA.trueFalse.forEach((q) => {
      const saved = progress.tfChecked[q.id];
      if (saved) correctTf += saved.score || 0;
    });
    const totalEssay = DATA.essays.length;
    const doneEssay = DATA.essays.filter((e) => progress.essayDone[e.id]).length;

    document.getElementById("stat-fc").textContent = `${masteredFc}/${totalFc}`;
    document.getElementById("stat-mcq").textContent = `${correctMcq}/${totalMcq}`;
    document.getElementById("stat-tf").textContent = `${correctTf}/${totalTf}`;
    document.getElementById("stat-essay").textContent = `${doneEssay}/${totalEssay}`;

    const totalItems = totalFc + totalMcq + totalTf + totalEssay;
    const doneItems = masteredFc + correctMcq + correctTf + doneEssay;
    const pct = Math.round((doneItems / totalItems) * 100);

    document.getElementById("overall-pct").textContent = `${pct}%`;
    const circumference = 2 * Math.PI * 50;
    document.getElementById("overall-ring").style.strokeDashoffset = circumference * (1 - pct / 100);

    document.getElementById("mistake-count-badge").textContent = progress.mistakes.length;
    document.getElementById("user-xp").textContent = progress.xp || 0;
    const mobXp = document.getElementById("mobile-xp");
    if (mobXp) mobXp.textContent = progress.xp || 0;

    const container = document.getElementById("dashboard-topics");
    container.innerHTML = DATA.topics
      .map((t) => {
        const tMcqs = DATA.mcqs.filter((m) => m.topic === t.id);
        const tMcqOk = tMcqs.filter((m) => progress.mcqPractice[m.id]?.correct).length;
        const tFcs = DATA.flashcards.filter((f) => f.topic === t.id);
        const tFcOk = tFcs.filter((f) => progress.fcRatings[f.id] === "mastered").length;
        const tPct = Math.round(((tMcqOk + tFcOk) / (tMcqs.length + tFcs.length)) * 100);
        return `
          <div class="topic-card" data-jump-topic="${t.id}">
            <div class="topic-card-head">
              <span class="topic-pill" style="background:${t.softBg};color:${t.color};">${t.short}</span>
              <strong style="font-family:var(--font-mono);font-size:0.82rem;color:${t.color};">${tPct}%</strong>
            </div>
            <h4>${t.title}</h4>
            <small>${t.lessons} · ${tMcqOk}/${tMcqs.length} TN · ${tFcOk}/${tFcs.length} thẻ</small>
            <div class="bar-track"><div class="bar-fill" style="width:${tPct}%;background:${t.color};"></div></div>
          </div>
        `;
      })
      .join("");

    container.querySelectorAll(".topic-card").forEach((card) => {
      card.addEventListener("click", () => {
        const tid = card.dataset.jumpTopic;
        switchView("level3");
        const mcqStep = document.querySelector('[data-l3tab="mcq"]');
        if (mcqStep) mcqStep.click();
        const filterBtn = document.querySelector(`#mcq-topic-filters [data-topic="${tid}"]`);
        if (filterBtn) filterBtn.click();
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. TRÌNH XEM NGUYÊN TỬ 3D XOAY 360° (ĐỦ 20 NGUYÊN TỐ H -> K -> Ca)
     ------------------------------------------------------------------------ */
  const atomCanvas = document.getElementById("atom3d-canvas");
  let selectedAtomZ = 19; // Mặc định Potassium (K, Z=19)
  let elTypeFilter = "all";
  let elSearchQuery = "";
  let elBlindMode = false;
  let elLayoutMode = "grid"; // "grid" | "ptable"
  let highlightedShellIdx = -1; // -1 = all shells normal

  const atomCam = {
    yaw: 0.48,
    pitch: 0.36,
    velYaw: 0,
    velPitch: 0,
    zoom: 1,
    speed: 1,
    orbitStyle: "3d", // "3d" (Đan xen) | "flat" (Đồng phẳng dễ đếm lớp)
    autoRotate: true,
    paused: false,
    dragging: false,
    lastX: 0,
    lastY: 0,
    orbitPhase: 0,
    nucleusCache: [],
    nucleusZ: -1,
    rafId: null
  };

  function buildNucleusParticles(z, nCount) {
    const total = z + nCount;
    const list = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const layer = Math.cbrt((i + 0.5) / total);
      const y = 1 - (i / Math.max(1, total - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const scale = total === 1 ? 0 : 12 + Math.cbrt(total) * 5.2;
      list.push({
        x: Math.cos(theta) * rAtY * layer * scale,
        y: y * layer * scale,
        z: Math.sin(theta) * rAtY * layer * scale,
        isProton: i < z
      });
    }
    return list;
  }

  function resizeAtomCanvas() {
    if (!atomCanvas) return;
    const wrap = atomCanvas.parentElement;
    if (!wrap) return;
    const w = Math.max(260, Math.min(580, wrap.clientWidth || 520));
    const h = Math.round(w * 0.74);
    const dpr = perfState.dpr;
    atomCanvas.width = Math.round(w * dpr);
    atomCanvas.height = Math.round(h * dpr);
    atomCanvas.style.height = h + "px";
  }

  function project3D(x, y, z, yaw, pitch, cx, cy, scale) {
    const cyaw = Math.cos(yaw), syaw = Math.sin(yaw);
    const x1 = x * cyaw - z * syaw;
    const z1 = x * syaw + z * cyaw;

    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;

    const fov = 460;
    const persp = fov / (fov - z2);
    return {
      sx: cx + x1 * persp * scale,
      sy: cy + y2 * persp * scale,
      depth: z2,
      p: persp * scale
    };
  }

  function drawAtom3DFrame() {
    if (!atomCanvas) return;
    const el = DATA.elements20.find((x) => x.z === selectedAtomZ) || DATA.elements20[18];
    if (atomCam.nucleusZ !== el.z) {
      atomCam.nucleusCache = buildNucleusParticles(el.z, el.n);
      atomCam.nucleusZ = el.z;
    }

    const ctx = atomCanvas.getContext("2d");
    const W = atomCanvas.width;
    const H = atomCanvas.height;
    if (!W || !H) return;
    const cx = W / 2;
    const cy = H / 2;
    const baseScale = (Math.min(W, H) / 405) * atomCam.zoom;

    ctx.clearRect(0, 0, W, H);

    if (!perfState.isLite) {
      const bgGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.min(W, H) * 0.48);
      bgGlow.addColorStop(0, "rgba(56, 189, 248, 0.16)");
      bgGlow.addColorStop(1, "rgba(9, 15, 27, 0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, W, H);
    }

    const numShells = el.shells.length;
    const maxRadius = 158;
    const minRadius = 56;
    const shellStep = numShells > 1 ? (maxRadius - minRadius) / (numShells - 1) : 0;
    const drawables = [];

    for (const part of atomCam.nucleusCache) {
      const pr = project3D(part.x, part.y, part.z, atomCam.yaw, atomCam.pitch, cx, cy, baseScale);
      drawables.push({
        kind: part.isProton ? "proton" : "neutron",
        depth: pr.depth,
        sx: pr.sx,
        sy: pr.sy,
        r: Math.max(3, 5.3 * pr.p)
      });
    }

    el.shells.forEach((eCount, sIdx) => {
      const radius = numShells === 1 ? 82 : minRadius + sIdx * shellStep;
      const isFlat = atomCam.orbitStyle === "flat";
      const tiltX = isFlat ? 0.18 : (sIdx % 2 === 0 ? 1 : -1) * (0.3 + sIdx * 0.12);
      const tiltZ = isFlat ? 0 : sIdx * 0.46;
      const isOuter = sIdx === numShells - 1;
      const isHighlighted = highlightedShellIdx === sIdx;
      const isDimmed = highlightedShellIdx !== -1 && !isHighlighted;

      const segs = perfState.isLite ? 36 : 64;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const lx = Math.cos(a) * radius;
        const ly = Math.sin(a) * radius;
        const ry = ly * Math.cos(tiltX);
        const rz = ly * Math.sin(tiltX);
        const rx2 = lx * Math.cos(tiltZ) - ry * Math.sin(tiltZ);
        const ry2 = lx * Math.sin(tiltZ) + ry * Math.cos(tiltZ);
        const p = project3D(rx2, ry2, rz, atomCam.yaw, atomCam.pitch, cx, cy, baseScale);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      if (isHighlighted) {
        ctx.strokeStyle = "rgba(250, 204, 21, 0.85)";
        ctx.lineWidth = 2.4 * perfState.dpr;
      } else if (isDimmed) {
        ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
        ctx.lineWidth = 0.9 * perfState.dpr;
      } else {
        ctx.strokeStyle = isOuter ? "rgba(250, 204, 21, 0.4)" : "rgba(56, 189, 248, 0.25)";
        ctx.lineWidth = (isOuter ? 1.6 : 1.1) * perfState.dpr;
      }
      ctx.stroke();

      const speedMult = (1.3 - sIdx * 0.18) * atomCam.speed;
      for (let ei = 0; ei < eCount; ei++) {
        const angle = (ei / eCount) * Math.PI * 2 + atomCam.orbitPhase * speedMult * (sIdx % 2 === 0 ? 1 : -1);
        const lx = Math.cos(angle) * radius;
        const ly = Math.sin(angle) * radius;
        const ry = ly * Math.cos(tiltX);
        const rz = ly * Math.sin(tiltX);
        const rx2 = lx * Math.cos(tiltZ) - ry * Math.sin(tiltZ);
        const ry2 = lx * Math.sin(tiltZ) + ry * Math.cos(tiltZ);
        const p = project3D(rx2, ry2, rz, atomCam.yaw, atomCam.pitch, cx, cy, baseScale);
        drawables.push({
          kind: isOuter ? "e-outer" : "e-inner",
          highlighted: isHighlighted,
          dimmed: isDimmed,
          depth: p.depth,
          sx: p.sx,
          sy: p.sy,
          r: Math.max(3.4, (isOuter || isHighlighted ? 6.3 : 4.8) * p.p)
        });
      }
    });

    drawables.sort((a, b) => a.depth - b.depth);

    for (const d of drawables) {
      ctx.save();
      if (d.dimmed) ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(d.sx, d.sy, d.r, 0, Math.PI * 2);
      if (d.kind === "proton") {
        ctx.fillStyle = "#F43F5E";
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.arc(d.sx - d.r * 0.3, d.sy - d.r * 0.3, d.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.kind === "neutron") {
        ctx.fillStyle = "#94A3B8";
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.beginPath();
        ctx.arc(d.sx - d.r * 0.28, d.sy - d.r * 0.28, d.r * 0.26, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.kind === "e-outer" || d.highlighted) {
        ctx.fillStyle = "#FACC15";
        ctx.fill();
        if (!perfState.isLite) {
          ctx.beginPath();
          ctx.arc(d.sx, d.sy, d.r * 1.75, 0, Math.PI * 2);
          ctx.fillStyle = d.highlighted ? "rgba(250, 204, 21, 0.36)" : "rgba(250, 204, 21, 0.22)";
          ctx.fill();
        }
      } else {
        ctx.fillStyle = "#38BDF8";
        ctx.fill();
      }
      ctx.restore();
    }
  }

  let lastAtomTick = 0;
  function atomAnimationLoop(ts) {
    atomCam.rafId = null;
    const viewActive = document.getElementById("view-atoms3d").classList.contains("active");
    if (!viewActive || document.hidden) return;

    const minInterval = perfState.isLite ? 40 : 16;
    if (ts - lastAtomTick >= minInterval) {
      const elapsed = ts - lastAtomTick;
      if (perfState.mode === "auto" && !perfState.isLite && lastAtomTick > 0 && elapsed > 55) {
        perfState.slowFrameCount++;
        if (perfState.slowFrameCount >= 18) applyPerfMode("auto", true);
      } else {
        perfState.slowFrameCount = Math.max(0, perfState.slowFrameCount - 1);
      }

      const dt = Math.min(0.05, elapsed / 1000 || 0.016);
      lastAtomTick = ts;
      if (!atomCam.dragging) {
        if (Math.abs(atomCam.velYaw) > 0.001 || Math.abs(atomCam.velPitch) > 0.001) {
          atomCam.yaw += atomCam.velYaw;
          atomCam.pitch += atomCam.velPitch;
          atomCam.velYaw *= 0.92;
          atomCam.velPitch *= 0.92;
        } else if (atomCam.autoRotate) {
          atomCam.yaw += 0.35 * dt;
        }
      }
      if (!atomCam.paused) {
        atomCam.orbitPhase += 1.1 * dt;
      }
      drawAtom3DFrame();
    }
    atomCam.rafId = requestAnimationFrame(atomAnimationLoop);
  }

  function startAtomLoop() {
    if (!atomCam.rafId) {
      lastAtomTick = performance.now();
      atomCam.rafId = requestAnimationFrame(atomAnimationLoop);
    }
  }

  // Kéo chuột / vuốt ngón tay xoay 360 độ toàn phần + phóng to/thu nhỏ
  if (atomCanvas) {
    const startDrag = (x, y) => {
      atomCam.dragging = true;
      atomCam.lastX = x;
      atomCam.lastY = y;
      atomCam.velYaw = 0;
      atomCam.velPitch = 0;
    };
    const moveDrag = (x, y) => {
      if (!atomCam.dragging) return;
      const dx = x - atomCam.lastX;
      const dy = y - atomCam.lastY;
      atomCam.velYaw = dx * 0.01;
      atomCam.velPitch = dy * 0.01;
      atomCam.yaw += atomCam.velYaw;
      atomCam.pitch += atomCam.velPitch; // Cho phép xoay 360 độ tự do cả 2 trục!
      atomCam.lastX = x;
      atomCam.lastY = y;
      drawAtom3DFrame();
    };
    const endDrag = () => { atomCam.dragging = false; };

    atomCanvas.addEventListener("mousedown", (e) => startDrag(e.clientX, e.clientY));
    window.addEventListener("mousemove", (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener("mouseup", endDrag);

    atomCanvas.addEventListener("touchstart", (e) => {
      if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
      if (atomCam.dragging && e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchend", endDrag);

    atomCanvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      setAtomZoom(atomCam.zoom - e.deltaY * 0.001);
    }, { passive: false });
  }

  function setAtomZoom(next) {
    atomCam.zoom = Math.max(0.65, Math.min(1.55, Number(next)));
    document.getElementById("atom-zoom").value = atomCam.zoom.toFixed(2);
    drawAtom3DFrame();
  }

  document.getElementById("atom-zoom").addEventListener("input", (e) => setAtomZoom(e.target.value));
  document.getElementById("atom-zoom-in-btn").addEventListener("click", () => setAtomZoom(atomCam.zoom + 0.12));
  document.getElementById("atom-zoom-out-btn").addEventListener("click", () => setAtomZoom(atomCam.zoom - 0.12));
  document.getElementById("atom-speed").addEventListener("input", (e) => {
    atomCam.speed = Number(e.target.value);
  });

  document.getElementById("atom-orbit-style-btn").addEventListener("click", (e) => {
    atomCam.orbitStyle = atomCam.orbitStyle === "3d" ? "flat" : "3d";
    e.currentTarget.textContent = atomCam.orbitStyle === "3d"
      ? "Quỹ đạo: 3D Đan xen"
      : "Quỹ đạo: Đồng phẳng (Dễ đếm)";
    drawAtom3DFrame();
  });

  document.getElementById("atom-autorotate-btn").addEventListener("click", (e) => {
    atomCam.autoRotate = !atomCam.autoRotate;
    e.currentTarget.textContent = atomCam.autoRotate ? "Tự xoay: BẬT" : "Tự xoay: TẮT";
  });

  document.getElementById("atom-pause-btn").addEventListener("click", (e) => {
    atomCam.paused = !atomCam.paused;
    e.currentTarget.textContent = atomCam.paused ? "Chạy tiếp e⁻" : "Tạm dừng e⁻";
  });

  document.getElementById("atom-reset-view-btn").addEventListener("click", () => {
    atomCam.yaw = 0.48;
    atomCam.pitch = 0.36;
    atomCam.velYaw = 0;
    atomCam.velPitch = 0;
    highlightedShellIdx = -1;
    setAtomZoom(1);
    renderShellsBar();
  });

  document.getElementById("atom-focus-k-btn").addEventListener("click", () => selectAtom3D(19));
  document.getElementById("atom-prev-el-btn").addEventListener("click", () => {
    selectAtom3D(selectedAtomZ <= 1 ? 20 : selectedAtomZ - 1);
  });
  document.getElementById("atom-next-el-btn").addEventListener("click", () => {
    selectAtom3D(selectedAtomZ >= 20 ? 1 : selectedAtomZ + 1);
  });

  function renderShellsBar() {
    const bar = document.getElementById("atom-shells-bar");
    const el = DATA.elements20.find((x) => x.z === selectedAtomZ) || DATA.elements20[18];
    const shellNames = ["K", "L", "M", "N"];
    bar.innerHTML = el.shells
      .map((cnt, idx) => {
        const isOuter = idx === el.shells.length - 1;
        const isHi = highlightedShellIdx === idx;
        const isDim = highlightedShellIdx !== -1 && !isHi;
        return `
          <button type="button" class="shell-pill ${isOuter ? "outer" : ""} ${isHi ? "highlighted" : ""} ${isDim ? "dimmed" : ""}" data-sidx="${idx}" title="Nhấn để tô sáng lớp vỏ này trên mô hình 3D">
            Lớp ${idx + 1} (${shellNames[idx] || ""}): <strong>${cnt}e</strong>${isOuter ? " · Ngoài cùng" : ""}
          </button>
        `;
      })
      .join("");

    bar.querySelectorAll(".shell-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.sidx);
        highlightedShellIdx = highlightedShellIdx === idx ? -1 : idx;
        renderShellsBar();
        drawAtom3DFrame();
      });
    });
  }

  function selectAtom3D(z) {
    selectedAtomZ = z;
    highlightedShellIdx = -1;
    const el = DATA.elements20.find((x) => x.z === z) || DATA.elements20[0];
    document.getElementById("atom3d-z-badge").textContent = `Z = ${el.z}`;
    document.getElementById("atom3d-title").textContent = `${el.name} (${el.symbol})`;

    const typeText = el.type === "kim-loai" ? "Kim loại" : el.type === "phi-kim" ? "Phi kim" : "Khí hiếm";
    const outerE = el.shells[el.shells.length - 1];
    document.getElementById("atom3d-details").innerHTML = `
      <div class="atom-detail-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:1.08rem;">${el.z}. ${el.name} (${el.symbol})</strong>
          <span class="tier-tag c1">${typeText}</span>
        </div>
        <div class="atom-stat-pills">
          <span class="atom-stat-pill">KLNT: ${el.mass} amu</span>
          <span class="atom-stat-pill">${el.z}p · ${el.n}n · ${el.z}e</span>
          <span class="atom-stat-pill">Chu kì ${el.period} (${el.shells.length} lớp)</span>
          <span class="atom-stat-pill">Nhóm ${el.group} (${outerE}e ngoài)</span>
          <span class="atom-stat-pill">Lớp e: ${el.shells.join(" - ")}</span>
        </div>
        <div style="font-size:0.84rem;color:var(--ink-2);">${el.tip}</div>
      </div>
    `;
    renderShellsBar();
    renderElements20();
    drawAtom3DFrame();
  }

  const GROUP_COL_MAP = { IA: 1, IIA: 2, IIIA: 3, IVA: 4, VA: 5, VIA: 6, VIIA: 7, VIIIA: 8 };

  function renderElements20() {
    const grid = document.getElementById("elements-grid");
    const q = elSearchQuery.trim().toLowerCase();
    const matchesFilter = (el) => {
      if (elTypeFilter !== "all" && el.type !== elTypeFilter) return false;
      if (!q) return true;
      return el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q) || String(el.z) === q;
    };

    const makeTile = (el, extraStyle) => `
      <div class="el-tile ${el.type} ${elBlindMode ? "blind" : ""} ${el.z === selectedAtomZ ? "active-el" : ""}" data-z="${el.z}" style="${extraStyle || ""}">
        <div class="el-top"><span>Z=${el.z}</span><span class="el-mass">${el.mass}</span></div>
        <div class="el-symbol">${el.symbol}</div>
        <div class="el-name">${el.name}</div>
      </div>
    `;

    if (elLayoutMode === "ptable") {
      grid.classList.add("ptable-mode");
      const headers = ["IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"]
        .map((g) => `<div class="pt-header-cell">${g}</div>`)
        .join("");

      const cells = [];
      for (let p = 1; p <= 4; p++) {
        for (let c = 1; c <= 8; c++) {
          const el = DATA.elements20.find((x) => x.period === p && GROUP_COL_MAP[x.group] === c);
          if (!el) {
            cells.push(`<div class="pt-spacer" aria-hidden="true"></div>`);
          } else {
            const visible = matchesFilter(el);
            cells.push(makeTile(el, visible ? "" : "opacity:0.25;"));
          }
        }
      }
      grid.innerHTML = headers + cells.join("");
    } else {
      grid.classList.remove("ptable-mode");
      const list = DATA.elements20.filter(matchesFilter);
      grid.innerHTML = list.map((el) => makeTile(el)).join("");
    }

    grid.querySelectorAll(".el-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        if (elBlindMode) tile.classList.toggle("revealed");
        selectAtom3D(Number(tile.dataset.z));
      });
    });
  }

  document.querySelectorAll("#el-layout-toggle .seg-mini-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#el-layout-toggle .seg-mini-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      elLayoutMode = btn.dataset.ellayout;
      renderElements20();
    });
  });

  document.getElementById("el-search").addEventListener("input", (e) => {
    elSearchQuery = e.target.value;
    renderElements20();
  });

  document.querySelectorAll("#el-type-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#el-type-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      elTypeFilter = chip.dataset.eltype;
      renderElements20();
    });
  });

  document.getElementById("el-blind-mode").addEventListener("change", (e) => {
    elBlindMode = e.target.checked;
    renderElements20();
  });

  /* ------------------------------------------------------------------------
     10. LEVEL 1: CHEAT-SHEETS, THEORY & FLASHCARDS 3D (CÓ TỰ TRÌNH CHIẾU)
     ------------------------------------------------------------------------ */
  let theoryFilter = "all";
  let fcFilter = "all";
  let fcDeck = [...DATA.flashcards];
  let fcIndex = 0;
  let fcAutoTimer = null;
  let fcAutoPlaying = false;

  const fcCard3d = document.getElementById("flashcard-3d");
  const fcScene = document.getElementById("flashcard-scene");

  function stopFcAutoplay() {
    fcAutoPlaying = false;
    clearTimeout(fcAutoTimer);
    const btn = document.getElementById("fc-autoplay-btn");
    if (btn) {
      btn.textContent = "▶ Tự trình chiếu";
      btn.classList.remove("fc-autoplay-active");
    }
  }

  function stepFcAutoplay() {
    if (!fcAutoPlaying) return;
    fcCard3d.classList.add("is-flipped");
    fcAutoTimer = setTimeout(() => {
      if (!fcAutoPlaying) return;
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderFlashcard();
      fcAutoTimer = setTimeout(stepFcAutoplay, 2200);
    }, 2800);
  }

  document.getElementById("fc-autoplay-btn").addEventListener("click", () => {
    if (fcAutoPlaying) {
      stopFcAutoplay();
    } else {
      fcAutoPlaying = true;
      const btn = document.getElementById("fc-autoplay-btn");
      btn.textContent = "⏸ Dừng trình chiếu";
      btn.classList.add("fc-autoplay-active");
      fcCard3d.classList.remove("is-flipped");
      fcAutoTimer = setTimeout(stepFcAutoplay, 2000);
    }
  });

  function rebuildFcDeck() {
    if (fcFilter === "all") fcDeck = [...DATA.flashcards];
    else if (fcFilter === "unmastered") {
      fcDeck = DATA.flashcards.filter((f) => progress.fcRatings[f.id] !== "mastered");
      if (fcDeck.length === 0) {
        fcDeck = [...DATA.flashcards];
        showToast("Tuyệt vời! Bạn đã thuộc hết toàn bộ 34 thẻ!");
      }
    } else fcDeck = DATA.flashcards.filter((f) => f.topic === fcFilter);
    fcIndex = 0;
    renderFlashcard();
  }

  function renderFlashcard() {
    document.getElementById("fc-mastered-count").textContent =
      DATA.flashcards.filter((f) => progress.fcRatings[f.id] === "mastered").length;
    document.getElementById("fc-learning-count").textContent =
      DATA.flashcards.filter((f) => progress.fcRatings[f.id] === "learning").length;
    document.getElementById("fc-hard-count").textContent =
      DATA.flashcards.filter((f) => progress.fcRatings[f.id] === "hard").length;

    if (fcDeck.length === 0) return;
    const card = fcDeck[fcIndex];
    const topicObj = DATA.topics.find((t) => t.id === card.topic);
    const status = progress.fcRatings[card.id];
    const statusLabel =
      status === "mastered" ? "Đã thuộc" : status === "learning" ? "Tạm nhớ" : status === "hard" ? "Chưa thuộc" : "Thẻ mới";

    fcCard3d.classList.remove("is-flipped");
    document.getElementById("fc-counter").textContent = `Thẻ ${fcIndex + 1} / ${fcDeck.length}`;
    document.getElementById("fc-front-tag").textContent = card.tag;
    document.getElementById("fc-front-topic").textContent = topicObj ? topicObj.short : "";
    document.getElementById("fc-front-text").innerHTML = card.front;
    document.getElementById("fc-back-text").innerHTML = card.back;
    document.getElementById("fc-back-status").textContent = statusLabel;
  }

  fcScene.addEventListener("click", () => {
    stopFcAutoplay();
    fcCard3d.classList.toggle("is-flipped");
  });
  document.getElementById("fc-prev-btn").addEventListener("click", () => {
    stopFcAutoplay();
    fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
    renderFlashcard();
  });
  document.getElementById("fc-next-btn").addEventListener("click", () => {
    stopFcAutoplay();
    fcIndex = (fcIndex + 1) % fcDeck.length;
    renderFlashcard();
  });

  document.querySelectorAll(".rate-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopFcAutoplay();
      const card = fcDeck[fcIndex];
      if (!card) return;
      const prev = progress.fcRatings[card.id];
      const next = btn.dataset.rate;
      progress.fcRatings[card.id] = next;
      if (next === "mastered" && prev !== "mastered") {
        addXP(5);
        if (DATA.flashcards.filter((f) => progress.fcRatings[f.id] === "mastered").length === DATA.flashcards.length) {
          launchConfetti();
          showToast("Chúc mừng! Bạn đã thuộc 100% bộ Flashcard!");
        }
      } else saveProgress();
      fcIndex = (fcIndex + 1) % fcDeck.length;
      renderFlashcard();
    });
  });

  document.querySelectorAll("#fc-topic-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      stopFcAutoplay();
      document.querySelectorAll("#fc-topic-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      fcFilter = chip.dataset.topic;
      rebuildFcDeck();
    });
  });

  document.getElementById("fc-shuffle-btn").addEventListener("click", () => {
    stopFcAutoplay();
    for (let i = fcDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
    }
    fcIndex = 0;
    renderFlashcard();
    showToast("Đã trộn thẻ ngẫu nhiên!");
  });

  document.getElementById("fc-reset-btn").addEventListener("click", () => {
    stopFcAutoplay();
    progress.fcRatings = {};
    saveProgress();
    rebuildFcDeck();
    showToast("Đã đặt lại trạng thái Flashcards.");
  });

  document.addEventListener("keydown", (e) => {
    const l1Active = document.getElementById("view-level1").classList.contains("active");
    const fcPanelActive = document.getElementById("l1-flashcards").classList.contains("active");
    if (!l1Active || !fcPanelActive) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.code === "Space") { e.preventDefault(); stopFcAutoplay(); fcCard3d.classList.toggle("is-flipped"); }
    else if (e.code === "ArrowRight") document.getElementById("fc-next-btn").click();
    else if (e.code === "ArrowLeft") document.getElementById("fc-prev-btn").click();
    else if (e.key === "1") document.querySelector('[data-rate="hard"]').click();
    else if (e.key === "2") document.querySelector('[data-rate="learning"]').click();
    else if (e.key === "3") document.querySelector('[data-rate="mastered"]').click();
  });

  function renderCheatSheets() {
    document.getElementById("cheatsheet-grid").innerHTML = DATA.cheatSheets
      .map(
        (cs) => `
      <div class="cheat-card" style="border-top: 4px solid ${cs.color};">
        <h3>${cs.title}</h3>
        <ul>${cs.items.map((it) => `<li>${it}</li>`).join("")}</ul>
      </div>
    `
      )
      .join("");
  }

  function renderTheory() {
    const blocks = theoryFilter === "all"
      ? DATA.theory
      : DATA.theory.filter((b) => b.topicId === theoryFilter);

    document.getElementById("theory-container").innerHTML = blocks
      .map((block) => {
        const t = DATA.topics.find((x) => x.id === block.topicId);
        return `
        <div class="theory-topic-block">
          <h3 class="theory-topic-title">
            <span class="topic-pill" style="background:${t.softBg};color:${t.color};">${t.short}</span>
            <span>${t.title}</span>
          </h3>
          <div class="theory-lessons-grid">
            ${block.lessons
              .map(
                (ls) => `
              <div class="lesson-card">
                <h4>${ls.code}: ${ls.title}</h4>
                ${ls.points.map((pt) => `<div class="lesson-point"><span class="pt-lbl">${pt.label}:</span> ${pt.text}</div>`).join("")}
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
      })
      .join("");
  }

  document.querySelectorAll("#theory-topic-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#theory-topic-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      theoryFilter = chip.dataset.topic;
      renderTheory();
    });
  });

  /* ------------------------------------------------------------------------
     11. LEVEL 2: SĂN 20 NGUYÊN TỐ, ĐIỀN KHUYẾT, GHÉP THẺ & PHẢN XẠ 60S
     ------------------------------------------------------------------------ */
  let elQuizMode = "symbol"; // "symbol" | "mass" | "position"
  let elQuizStreak = 0;

  function pickElementQuizTarget() {
    const notMastered = DATA.elements20.filter((e) => !progress.elQuizMastered[e.z]);
    const pool = notMastered.length > 0 ? notMastered : DATA.elements20;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function renderElementQuiz() {
    const stage = document.getElementById("elquiz-stage");
    if (!stage) return;

    const masteredCount = Object.keys(progress.elQuizMastered || {}).filter((z) => progress.elQuizMastered[z]).length;
    document.getElementById("elquiz-streak").textContent = elQuizStreak;
    document.getElementById("elquiz-mastered").textContent = `${masteredCount}/20`;

    const el = pickElementQuizTarget();
    let questionText = "";
    let options = [];
    let ansText = "";

    if (elQuizMode === "symbol") {
      questionText = `Nguyên tố <strong>${el.name}</strong> (Z = ${el.z}) có Kí hiệu hóa học là gì?`;
      ansText = `${el.symbol}`;
      const others = DATA.elements20.filter((x) => x.z !== el.z).sort(() => Math.random() - 0.5).slice(0, 3);
      options = [el.symbol, ...others.map((x) => x.symbol)].sort(() => Math.random() - 0.5);
    } else if (elQuizMode === "mass") {
      questionText = `Nguyên tố <strong>${el.name} (${el.symbol})</strong> có Khối lượng nguyên tử (amu) là bao nhiêu?`;
      ansText = `${String(el.mass).replace(".", ",")} amu`;
      const set = new Set([ansText]);
      const candidates = DATA.elements20.map((x) => `${String(x.mass).replace(".", ",")} amu`).sort(() => Math.random() - 0.5);
      for (const c of candidates) {
        if (set.size >= 4) break;
        set.add(c);
      }
      options = [...set].sort(() => Math.random() - 0.5);
    } else {
      questionText = `Nguyên tố <strong>${el.name} (${el.symbol}, lớp e: ${el.shells.join("-")})</strong> nằm ở Chu kì &amp; Nhóm nào?`;
      ansText = `Chu kì ${el.period}, nhóm ${el.group}`;
      const set = new Set([ansText]);
      const gs = ["IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"];
      while (set.size < 4) {
        const p = 1 + Math.floor(Math.random() * 4);
        const g = gs[Math.floor(Math.random() * gs.length)];
        set.add(`Chu kì ${p}, nhóm ${g}`);
      }
      options = [...set].sort(() => Math.random() - 0.5);
    }

    stage.innerHTML = `
      <div style="font-size:1.08rem;font-weight:600;text-align:center;max-width:620px;">${questionText}</div>
      <div class="sprint-options">
        ${options.map((opt) => `<button type="button" class="opt-btn eq-opt" data-val="${opt}">${opt}</button>`).join("")}
      </div>
      <div id="elquiz-fb" class="fill-feedback hidden" style="max-width:580px;width:100%;text-align:center;"></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
        <button type="button" class="btn-outline btn-sm" id="eq-view3d-btn">🌐 Xem ${el.symbol} ở mô hình 3D</button>
        <button type="button" class="btn-ghost btn-sm" id="eq-next-btn">Câu khác →</button>
      </div>
    `;

    let locked = false;
    stage.querySelectorAll(".eq-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const chosen = btn.dataset.val;
        const fb = document.getElementById("elquiz-fb");
        if (chosen === ansText) {
          btn.classList.add("correct");
          elQuizStreak++;
          const wasMastered = !!progress.elQuizMastered[el.z];
          progress.elQuizMastered[el.z] = true;
          fb.className = "fill-feedback ok";
          fb.innerHTML = `Chính xác! <strong>${el.z}. ${el.name} (${el.symbol})</strong> · KLNT ${String(el.mass).replace(".", ",")} · ${el.tip}`;
          if (!wasMastered) addXP(8);
          else saveProgress();
          const nowMastered = Object.keys(progress.elQuizMastered).filter((z) => progress.elQuizMastered[z]).length;
          if (!wasMastered && nowMastered === 20) {
            launchConfetti();
            showToast("Xuất sắc! Bạn đã săn thuộc toàn bộ 20 nguyên tố đầu tiên!");
          }
          setTimeout(renderElementQuiz, 1250);
        } else {
          btn.classList.add("wrong");
          stage.querySelectorAll(".eq-opt").forEach((b) => {
            if (b.dataset.val === ansText) b.classList.add("correct");
          });
          elQuizStreak = 0;
          fb.className = "fill-feedback err";
          fb.innerHTML = `Chưa đúng! Đáp án chuẩn: <strong>${ansText}</strong>. (${el.tip})`;
          document.getElementById("elquiz-streak").textContent = "0";
        }
      });
    });

    document.getElementById("eq-view3d-btn").addEventListener("click", () => {
      selectAtom3D(el.z);
      switchView("atoms3d");
    });
    document.getElementById("eq-next-btn").addEventListener("click", renderElementQuiz);
  }

  document.querySelectorAll("#elquiz-mode-chips .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#elquiz-mode-chips .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      elQuizMode = chip.dataset.eqmode;
      renderElementQuiz();
    });
  });

  function normalizeVN(str) {
    return collapseSpaces(str).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }

  function renderFillBlanks() {
    const wrap = document.getElementById("fill-wrapper");
    wrap.innerHTML = DATA.fillBlanks
      .map((item, idx) => {
        const t = DATA.topics.find((x) => x.id === item.topic);
        const promptHtml = item.prompt.replace("[___]", `<span class="fill-blank-slot">_____</span>`);
        const isDone = !!progress.fillDone[item.id];
        return `
        <div class="fill-card" data-fbid="${item.id}">
          <div class="q-head">
            <span class="q-num">Câu ${idx + 1}</span>
            <span class="topic-pill" style="background:${t.softBg};color:${t.color};">${t.short}</span>
          </div>
          <div class="fill-prompt">${promptHtml}</div>
          <div class="fill-input-row">
            <input type="text" class="fb-input" placeholder="Nhập đáp án..." value="${isDone ? item.answers[0] : ""}" />
            <button class="btn-primary btn-sm fb-check-btn">Kiểm tra</button>
            <button class="btn-ghost btn-sm fb-hint-btn">Gợi ý</button>
          </div>
          <div class="fill-feedback ${isDone ? "ok" : "hidden"}">${isDone ? `Chính xác! ${item.explain}` : ""}</div>
        </div>
      `;
      })
      .join("");

    wrap.querySelectorAll(".fill-card").forEach((card) => {
      const id = card.dataset.fbid;
      const item = DATA.fillBlanks.find((x) => x.id === id);
      const inp = card.querySelector(".fb-input");
      const fb = card.querySelector(".fill-feedback");

      function check() {
        const val = normalizeVN(inp.value);
        if (!val) { fb.className = "fill-feedback err"; fb.textContent = "Hãy nhập câu trả lời trước nhé!"; return; }
        if (item.answers.some((ans) => normalizeVN(ans) === val)) {
          fb.className = "fill-feedback ok";
          fb.textContent = `Chính xác 100%! ${item.explain}`;
          if (!progress.fillDone[id]) { progress.fillDone[id] = true; addXP(10); }
        } else {
          fb.className = "fill-feedback err";
          fb.textContent = `Chưa đúng rồi. Thử bấm "Gợi ý" nhé!`;
          card.classList.add("shake");
          setTimeout(() => card.classList.remove("shake"), 340);
        }
      }

      card.querySelector(".fb-check-btn").addEventListener("click", check);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
      card.querySelector(".fb-hint-btn").addEventListener("click", () => {
        fb.className = "fill-feedback hint";
        fb.textContent = `Gợi ý: ${item.hint}`;
      });
    });
  }

  // Match Game
  let matchTimerId = null, matchSeconds = 0, matchSelected = null, matchCombo = 0, matchMatchedCount = 0;

  function initMatchSelect() {
    const sel = document.getElementById("match-set-select");
    sel.innerHTML = DATA.matchSets.map((s) => `<option value="${s.id}">${s.title}</option>`).join("");
    sel.addEventListener("change", startMatchGame);
    document.getElementById("match-restart-btn").addEventListener("click", startMatchGame);
  }

  function startMatchGame() {
    clearInterval(matchTimerId);
    matchSeconds = 0; matchSelected = null; matchCombo = 0; matchMatchedCount = 0;
    const setId = document.getElementById("match-set-select").value || DATA.matchSets[0].id;
    const setObj = DATA.matchSets.find((s) => s.id === setId) || DATA.matchSets[0];

    document.getElementById("match-timer").textContent = "00:00";
    document.getElementById("match-combo").textContent = "0x";
    document.getElementById("match-done").textContent = `0/${setObj.pairs.length}`;
    document.getElementById("match-banner").classList.add("hidden");

    const cards = [];
    setObj.pairs.forEach((pair, pid) => {
      cards.push({ pid, side: "L", text: pair[0] });
      cards.push({ pid, side: "R", text: pair[1] });
    });
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    const board = document.getElementById("match-board");
    board.innerHTML = cards.map((c, idx) => `<div class="match-tile" data-idx="${idx}" data-pid="${c.pid}" data-side="${c.side}">${c.text}</div>`).join("");

    matchTimerId = setInterval(() => {
      matchSeconds++;
      document.getElementById("match-timer").textContent = `${String(Math.floor(matchSeconds / 60)).padStart(2, "0")}:${String(matchSeconds % 60).padStart(2, "0")}`;
    }, 1000);

    board.querySelectorAll(".match-tile").forEach((tile) => {
      tile.addEventListener("click", () => {
        if (tile.classList.contains("matched") || tile.classList.contains("selected")) return;
        if (!matchSelected) { matchSelected = tile; tile.classList.add("selected"); return; }
        const first = matchSelected;
        matchSelected = null;

        if (first.dataset.pid === tile.dataset.pid && first.dataset.side !== tile.dataset.side) {
          first.classList.remove("selected"); first.classList.add("matched"); tile.classList.add("matched");
          matchCombo++; matchMatchedCount++;
          document.getElementById("match-combo").textContent = `${matchCombo}x`;
          document.getElementById("match-done").textContent = `${matchMatchedCount}/${setObj.pairs.length}`;
          if (matchMatchedCount === setObj.pairs.length) {
            clearInterval(matchTimerId);
            addXP(30);
            launchConfetti();
            const banner = document.getElementById("match-banner");
            banner.textContent = `Hoàn thành xuất sắc trong ${document.getElementById("match-timer").textContent}! (+30 XP)`;
            banner.classList.remove("hidden");
          }
        } else {
          matchCombo = 0;
          document.getElementById("match-combo").textContent = "0x";
          first.classList.remove("selected"); first.classList.add("wrong"); tile.classList.add("wrong");
          setTimeout(() => { first.classList.remove("wrong"); tile.classList.remove("wrong"); }, 340);
        }
      });
    });
  }

  // 60s Lightning Sprint
  let sprintTimerId = null, sprintTimeLeft = 60, sprintScore = 0, sprintStreak = 0;
  document.getElementById("sprint-best").textContent = `${progress.sprintBest || 0} điểm`;

  function buildSprintQuestion() {
    const mode = Math.floor(Math.random() * 3);
    if (mode === 0) {
      const el = DATA.elements20[Math.floor(Math.random() * DATA.elements20.length)];
      const others = DATA.elements20.filter((x) => x.z !== el.z).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [el, ...others].sort(() => Math.random() - 0.5);
      return {
        q: `Kí hiệu hóa học của nguyên tố "${el.name}" là gì?`,
        options: opts.map((x) => `${x.symbol} (KLNT ${x.mass})`),
        ansIdx: opts.findIndex((x) => x.z === el.z)
      };
    } else if (mode === 1) {
      const el = DATA.elements20[Math.floor(Math.random() * DATA.elements20.length)];
      const correct = `Chu kì ${el.period}, nhóm ${el.group}`;
      const fakes = new Set([correct]);
      while (fakes.size < 4) {
        const p = 1 + Math.floor(Math.random() * 4);
        const gs = ["IA", "IIA", "IIIA", "IVA", "VA", "VIA", "VIIA", "VIIIA"];
        fakes.add(`Chu kì ${p}, nhóm ${gs[Math.floor(Math.random() * gs.length)]}`);
      }
      const opts = [...fakes].sort(() => Math.random() - 0.5);
      return {
        q: `Nguyên tố ${el.name} (${el.symbol}, cấu hình ${el.shells.join("-")}) nằm ở đâu?`,
        options: opts,
        ansIdx: opts.indexOf(correct)
      };
    } else {
      const q = DATA.mcqs[Math.floor(Math.random() * DATA.mcqs.length)];
      return { q: q.question, options: q.options, ansIdx: q.answer };
    }
  }

  function renderNextSprintQ() {
    const body = document.getElementById("sprint-body");
    const item = buildSprintQuestion();
    body.innerHTML = `
      <div style="font-size:1.05rem;font-weight:700;text-align:center;max-width:600px;">${item.q}</div>
      <div class="sprint-options">
        ${item.options.map((o, i) => `<button class="opt-btn sprint-opt" data-idx="${i}">${o}</button>`).join("")}
      </div>
    `;
    body.querySelectorAll(".sprint-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (Number(btn.dataset.idx) === item.ansIdx) {
          sprintStreak++;
          sprintScore += 10 + Math.min(10, sprintStreak * 2);
        } else {
          sprintStreak = 0;
        }
        document.getElementById("sprint-score").textContent = sprintScore;
        document.getElementById("sprint-streak").textContent = `${sprintStreak}x`;
        renderNextSprintQ();
      });
    });
  }

  document.getElementById("sprint-start-btn").addEventListener("click", startSprint);
  function startSprint() {
    clearInterval(sprintTimerId);
    sprintTimeLeft = 60; sprintScore = 0; sprintStreak = 0;
    document.getElementById("sprint-time").textContent = "60s";
    document.getElementById("sprint-score").textContent = "0";
    document.getElementById("sprint-streak").textContent = "0x";
    renderNextSprintQ();

    sprintTimerId = setInterval(() => {
      sprintTimeLeft--;
      document.getElementById("sprint-time").textContent = `${sprintTimeLeft}s`;
      if (sprintTimeLeft <= 0) {
        clearInterval(sprintTimerId);
        let newRecordMsg = "";
        if (sprintScore > (progress.sprintBest || 0)) {
          progress.sprintBest = sprintScore;
          document.getElementById("sprint-best").textContent = `${sprintScore} điểm`;
          newRecordMsg = " 🏆 KỶ LỤC MỚI!";
          launchConfetti();
        }
        const xpGain = Math.min(50, Math.round(sprintScore / 4));
        if (xpGain > 0) addXP(xpGain);
        else saveProgress();

        document.getElementById("sprint-body").innerHTML = `
          <div style="text-align:center;">
            <strong style="font-size:1.2rem;color:var(--c2);">Hết giờ! Bạn đạt ${sprintScore} điểm (+${xpGain} XP)${newRecordMsg}</strong>
            <div style="margin-top:12px;"><button class="btn-primary" id="sprint-retry-btn">Chơi lại 60 giây</button></div>
          </div>
        `;
        document.getElementById("sprint-retry-btn").addEventListener("click", startSprint);
      }
    }, 1000);
  }

  /* ------------------------------------------------------------------------
     12. LEVEL 3: 40 MCQS + NAVIGATOR, 4 TRUE/FALSE & MIXED MOCK EXAM (15:00)
     ------------------------------------------------------------------------ */
  let mcqTopicFilter = "all", quizMode = "practice", examSelections = {}, examSubmitted = false, examTimerId = null, examSecondsLeft = 1800;

  function addMistake(entry) {
    if (!progress.mistakes.some((m) => m.key === entry.key)) {
      progress.mistakes.push(entry);
      saveProgress();
    }
  }

  function getFilteredMcqs() {
    if (mcqTopicFilter === "all") return DATA.mcqs;
    if (mcqTopicFilter === "todo") {
      return DATA.mcqs.filter((q) => !progress.mcqPractice[q.id]?.correct);
    }
    return DATA.mcqs.filter((q) => q.topic === mcqTopicFilter);
  }

  function renderMcqs() {
    const list = getFilteredMcqs();
    const container = document.getElementById("mcq-list");
    const nav = document.getElementById("mcq-navigator");
    const letters = ["A", "B", "C", "D"];

    document.getElementById("exam-total").textContent = list.length;
    document.getElementById("exam-answered").textContent = Object.keys(examSelections).length;

    if (list.length === 0) {
      nav.innerHTML = "";
      container.innerHTML = `
        <div class="empty-state">
          <h3 style="margin:0 0 8px;">Tuyệt vời! Không còn câu nào chưa đúng!</h3>
          <p style="margin:0;">Bạn đã làm đúng hết toàn bộ 40 câu trắc nghiệm. Chọn "Tất cả (40 câu)" để ôn lại hoặc chuyển sang Thi thử.</p>
        </div>
      `;
      return;
    }

    nav.innerHTML = list
      .map((q) => {
        let cls = "q-nav-dot";
        if (quizMode === "practice" && progress.mcqPractice[q.id]) {
          cls += progress.mcqPractice[q.id].correct ? " ok" : " bad";
        } else if (quizMode === "exam") {
          if (examSubmitted) cls += examSelections[q.id] === q.answer ? " ok" : " bad";
          else if (examSelections[q.id] !== undefined) cls += " sel";
        }
        return `<button class="${cls}" data-jumpq="${q.id}" title="Tới câu ${q.id}">${q.id}</button>`;
      })
      .join("");

    nav.querySelectorAll(".q-nav-dot").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = container.querySelector(`[data-qid="${btn.dataset.jumpq}"]`);
        if (target) target.scrollIntoView({ behavior: perfState.isLite ? "auto" : "smooth", block: "center" });
      });
    });

    container.innerHTML = list
      .map((q) => {
        const t = DATA.topics.find((x) => x.id === q.topic);
        const savedPrac = progress.mcqPractice[q.id];
        const examSel = examSelections[q.id];

        return `
        <article class="q-card" data-qid="${q.id}">
          <div class="q-head">
            <span class="q-num">Câu ${q.id}</span>
            <span class="topic-pill" style="background:${t.softBg};color:${t.color};">${t.short}</span>
          </div>
          <p class="q-text">${q.question}</p>
          <div class="options-grid">
            ${q.options
              .map((opt, idx) => {
                let cls = "opt-btn";
                if (quizMode === "practice" && savedPrac) {
                  if (idx === q.answer) cls += " correct";
                  else if (idx === savedPrac.selected && idx !== q.answer) cls += " wrong";
                } else if (quizMode === "exam") {
                  if (!examSubmitted && examSel === idx) cls += " selected";
                  if (examSubmitted) {
                    if (idx === q.answer) cls += " correct";
                    else if (examSel === idx && idx !== q.answer) cls += " wrong";
                  }
                }
                return `<button class="${cls}" data-opt="${idx}"><span class="opt-letter">${letters[idx]}</span><span>${opt}</span></button>`;
              })
              .join("")}
          </div>
          ${
            (quizMode === "practice" && savedPrac) || (quizMode === "exam" && examSubmitted)
              ? `<div class="q-explain"><strong>Đáp án đúng: ${letters[q.answer]}.</strong> ${q.explain}</div>`
              : ""
          }
        </article>
      `;
      })
      .join("");

    container.querySelectorAll(".q-card").forEach((card) => {
      const qid = Number(card.dataset.qid);
      const qObj = DATA.mcqs.find((x) => x.id === qid);
      card.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const optIdx = Number(btn.dataset.opt);
          if (quizMode === "practice") {
            const isOk = optIdx === qObj.answer;
            const prevOk = progress.mcqPractice[qid]?.correct;
            progress.mcqPractice[qid] = { selected: optIdx, correct: isOk };
            if (isOk && !prevOk) addXP(10);
            else if (!isOk) {
              addMistake({
                key: `mcq_${qid}`,
                kind: "Trắc nghiệm",
                refId: qid,
                title: `Câu ${qid}: ${qObj.question}`,
                detail: `Đáp án đúng: ${letters[qObj.answer]}. ${qObj.options[qObj.answer]}`,
                explain: qObj.explain
              });
              saveProgress();
            } else saveProgress();
            renderMcqs();
          } else {
            if (examSubmitted) return;
            examSelections[qid] = optIdx;
            renderMcqs();
          }
        });
      });
    });
  }

  document.querySelectorAll("#mcq-topic-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#mcq-topic-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      mcqTopicFilter = chip.dataset.topic;
      if (quizMode === "exam") resetExamMode();
      else renderMcqs();
    });
  });

  function startExamTimer() {
    clearInterval(examTimerId);
    examSecondsLeft = Math.max(5, getFilteredMcqs().length) * 45;
    const tick = () => {
      document.getElementById("exam-timer").textContent =
        `${String(Math.floor(examSecondsLeft / 60)).padStart(2, "0")}:${String(examSecondsLeft % 60).padStart(2, "0")}`;
    };
    tick();
    examTimerId = setInterval(() => {
      examSecondsLeft--;
      tick();
      if (examSecondsLeft <= 0) { clearInterval(examTimerId); submitExam(); }
    }, 1000);
  }

  function resetExamMode() {
    examSelections = {};
    examSubmitted = false;
    document.getElementById("exam-result-banner").classList.add("hidden");
    startExamTimer();
    renderMcqs();
  }

  function submitExam() {
    clearInterval(examTimerId);
    examSubmitted = true;
    const list = getFilteredMcqs();
    if (list.length === 0) return;
    let okCount = 0;
    const letters = ["A", "B", "C", "D"];
    list.forEach((q) => {
      if (examSelections[q.id] === q.answer) {
        okCount++;
        progress.mcqPractice[q.id] = { selected: examSelections[q.id], correct: true };
      } else {
        addMistake({
          key: `mcq_${q.id}`,
          kind: "Trắc nghiệm",
          refId: q.id,
          title: `Câu ${q.id}: ${q.question}`,
          detail: `Đáp án đúng: ${letters[q.answer]}. ${q.options[q.answer]}`,
          explain: q.explain
        });
      }
    });
    const score10 = ((okCount / list.length) * 10).toFixed(2);
    addXP(okCount * 5);
    const banner = document.getElementById("exam-result-banner");
    banner.innerHTML = `
      <div>
        <strong style="font-size:1.12rem;">Kết quả Thi thử: ${score10} / 10 điểm</strong>
        <div style="color:var(--ink-2);font-size:0.88rem;margin-top:4px;">Đúng <strong>${okCount}/${list.length}</strong> câu (+${okCount * 5} XP).</div>
      </div>
      <button class="btn-primary btn-sm" id="retry-exam-btn">Làm lại bài thi</button>
    `;
    banner.classList.remove("hidden");
    document.getElementById("retry-exam-btn").addEventListener("click", resetExamMode);
    if (okCount === list.length) launchConfetti();
    renderMcqs();
  }

  document.getElementById("mode-practice-btn").addEventListener("click", () => {
    quizMode = "practice";
    clearInterval(examTimerId);
    document.getElementById("mode-practice-btn").classList.add("active");
    document.getElementById("mode-exam-btn").classList.remove("active");
    document.getElementById("exam-hud").classList.add("hidden");
    document.getElementById("exam-result-banner").classList.add("hidden");
    renderMcqs();
  });
  document.getElementById("mode-exam-btn").addEventListener("click", () => {
    quizMode = "exam";
    document.getElementById("mode-exam-btn").classList.add("active");
    document.getElementById("mode-practice-btn").classList.remove("active");
    document.getElementById("exam-hud").classList.remove("hidden");
    resetExamMode();
  });
  document.getElementById("exam-submit-btn").addEventListener("click", submitExam);

  // Phần III: 4 Câu Đúng - Sai
  function checkSingleTrueFalse(tfid) {
    const qObj = DATA.trueFalse.find((x) => x.id === tfid);
    if (!qObj) return false;
    const rec = progress.tfChecked[tfid];
    if (!rec || Object.keys(rec.selections).length < 4) return false;
    let sc = 0;
    qObj.items.forEach((it) => {
      if (rec.selections[it.key] === it.answer) sc++;
      else {
        addMistake({
          key: `tf_${tfid}_${it.key}`,
          kind: "Đúng – Sai",
          refId: `${tfid}-${it.key}`,
          title: `${qObj.title} — Ý ${it.key}) ${it.text}`,
          detail: `Đáp án chuẩn: ${it.answer ? "ĐÚNG" : "SAI"}`,
          explain: it.explain
        });
      }
    });
    const prevScore = rec.score || 0;
    rec.score = sc;
    rec.checked = true;
    if (sc > prevScore) addXP((sc - prevScore) * 5);
    else saveProgress();
    return true;
  }

  function renderTrueFalse() {
    const container = document.getElementById("tf-list");
    container.innerHTML = DATA.trueFalse
      .map((q) => {
        const t = DATA.topics.find((x) => x.id === q.topic);
        const saved = progress.tfChecked[q.id];
        return `
        <article class="q-card" data-tfid="${q.id}">
          <div class="q-head">
            <strong>${q.title}</strong>
            <span class="topic-pill" style="background:${t.softBg};color:${t.color};">${t.short}</span>
          </div>
          ${q.items
            .map((it) => {
              const chosen = saved?.selections?.[it.key];
              const isChecked = saved?.checked;
              let trueCls = "tf-choice", falseCls = "tf-choice";
              if (chosen === true && !isChecked) trueCls += " active-true";
              if (chosen === false && !isChecked) falseCls += " active-false";
              if (isChecked) {
                if (it.answer === true) trueCls += " ok";
                else if (chosen === true) trueCls += " bad";
                if (it.answer === false) falseCls += " ok";
                else if (chosen === false) falseCls += " bad";
              }
              return `
              <div class="tf-item-row" data-key="${it.key}">
                <div><strong>${it.key})</strong> ${it.text}</div>
                <div class="tf-btns">
                  <button class="${trueCls}" data-val="true">Đúng</button>
                  <button class="${falseCls}" data-val="false">Sai</button>
                </div>
                ${isChecked ? `<div class="tf-sub-explain">${it.explain}</div>` : ""}
              </div>
            `;
            })
            .join("")}
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;gap:10px;flex-wrap:wrap;">
            <span style="font-size:0.84rem;color:var(--ink-2);">
              ${saved?.checked ? `Kết quả: <strong>${saved.score}/4</strong> ý chính xác.` : "Chọn Đúng hoặc Sai cho cả 4 ý rồi nhấn Kiểm tra."}
            </span>
            <button class="btn-primary btn-sm tf-check-btn">Kiểm tra đáp án</button>
          </div>
        </article>
      `;
      })
      .join("");

    container.querySelectorAll(".q-card").forEach((card) => {
      const tfid = card.dataset.tfid;
      if (!progress.tfChecked[tfid]) progress.tfChecked[tfid] = { selections: {}, checked: false, score: 0 };

      card.querySelectorAll(".tf-item-row").forEach((row) => {
        const key = row.dataset.key;
        row.querySelectorAll(".tf-choice").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (progress.tfChecked[tfid].checked) progress.tfChecked[tfid].checked = false;
            progress.tfChecked[tfid].selections[key] = btn.dataset.val === "true";
            saveProgress();
            renderTrueFalse();
          });
        });
      });

      card.querySelector(".tf-check-btn").addEventListener("click", () => {
        if (!checkSingleTrueFalse(tfid)) {
          showToast("Hãy chọn đủ cả 4 ý a, b, c, d trước nhé!");
          return;
        }
        renderTrueFalse();
      });
    });
  }

  document.getElementById("tf-check-all-btn").addEventListener("click", () => {
    let checkedAny = 0;
    let incomplete = 0;
    DATA.trueFalse.forEach((q) => {
      if (checkSingleTrueFalse(q.id)) checkedAny++;
      else incomplete++;
    });
    renderTrueFalse();
    if (incomplete > 0 && checkedAny === 0) {
      showToast("Hãy chọn đủ 4 ý a, b, c, d cho ít nhất 1 câu trước khi chấm!");
    } else if (incomplete > 0) {
      showToast(`Đã chấm ${checkedAny} câu đủ ý (còn ${incomplete} câu chưa chọn đủ 4 ý).`);
    } else {
      showToast("Đã chấm xong cả 4 câu Đúng – Sai!");
    }
  });

  // Mixed Mock Exam (15:00 Timer)
  let mixedTimerId = null;
  let mixedSecondsLeft = 900;

  function generateMixedExam() {
    clearInterval(mixedTimerId);
    mixedSecondsLeft = 900;
    const timerEl = document.getElementById("mixed-timer");
    const updateMixedTimer = () => {
      if (timerEl) {
        timerEl.textContent = `${String(Math.floor(mixedSecondsLeft / 60)).padStart(2, "0")}:${String(mixedSecondsLeft % 60).padStart(2, "0")}`;
      }
    };
    updateMixedTimer();

    const body = document.getElementById("mixed-exam-body");
    const pickedMcqs = [...DATA.mcqs].sort(() => Math.random() - 0.5).slice(0, 12);
    const pickedTfs = [...DATA.trueFalse].sort(() => Math.random() - 0.5).slice(0, 2);
    const ansMcq = {};
    const ansTf = {};
    let submitted = false;

    function submitMixed() {
      if (submitted) return;
      submitted = true;
      clearInterval(mixedTimerId);
      let pts = 0;
      const maxPts = 12 + 8;
      pickedMcqs.forEach((q) => { if (ansMcq[q.id] === q.answer) pts++; });
      pickedTfs.forEach((tf) => tf.items.forEach((it) => { if (ansTf[`${tf.id}_${it.key}`] === it.answer) pts++; }));
      const score10 = ((pts / maxPts) * 10).toFixed(2);
      addXP(pts * 3);
      draw();
      document.getElementById("mixed-score-txt").textContent =
        `Điểm Đề Tổng Hợp: ${score10} / 10 (Đúng ${pts}/${maxPts} ý · +${pts * 3} XP)`;
      if (pts >= 18) launchConfetti();
    }

    mixedTimerId = setInterval(() => {
      if (submitted) { clearInterval(mixedTimerId); return; }
      const l3Active = document.getElementById("view-level3").classList.contains("active");
      const mixedActive = document.getElementById("l3-mixed").classList.contains("active");
      if (!l3Active || !mixedActive || document.hidden) return;
      mixedSecondsLeft--;
      updateMixedTimer();
      if (mixedSecondsLeft <= 0) submitMixed();
    }, 1000);

    function draw() {
      const letters = ["A", "B", "C", "D"];
      body.innerHTML = `
        <div style="margin-top:14px;display:flex;flex-direction:column;gap:12px;">
          ${pickedMcqs
            .map(
              (q, idx) => `
            <div class="lesson-card" data-mq="${q.id}">
              <strong>Câu ${idx + 1} (TN #${q.id}):</strong> ${q.question}
              <div class="options-grid" style="margin-top:8px;">
                ${q.options
                  .map((op, oi) => {
                    let cls = "opt-btn";
                    if (!submitted && ansMcq[q.id] === oi) cls += " selected";
                    if (submitted) {
                      if (oi === q.answer) cls += " correct";
                      else if (ansMcq[q.id] === oi) cls += " wrong";
                    }
                    return `<button class="${cls}" data-oi="${oi}"><span class="opt-letter">${letters[oi]}</span><span>${op}</span></button>`;
                  })
                  .join("")}
              </div>
              ${submitted ? `<div class="q-explain">${q.explain}</div>` : ""}
            </div>
          `
            )
            .join("")}

          ${pickedTfs
            .map(
              (tf, idx) => `
            <div class="lesson-card" data-mtf="${tf.id}">
              <strong>Câu ${13 + idx} (Đúng–Sai): ${tf.title}</strong>
              <div style="margin-top:8px;">
                ${tf.items
                  .map((it) => {
                    const ch = ansTf[`${tf.id}_${it.key}`];
                    let tc = "tf-choice", fc = "tf-choice";
                    if (!submitted && ch === true) tc += " active-true";
                    if (!submitted && ch === false) fc += " active-false";
                    if (submitted) {
                      if (it.answer === true) tc += " ok"; else if (ch === true) tc += " bad";
                      if (it.answer === false) fc += " ok"; else if (ch === false) fc += " bad";
                    }
                    return `
                    <div class="tf-item-row">
                      <div><strong>${it.key})</strong> ${it.text}</div>
                      <div class="tf-btns">
                        <button class="${tc}" data-tfk="${tf.id}_${it.key}" data-v="true">Đúng</button>
                        <button class="${fc}" data-tfk="${tf.id}_${it.key}" data-v="false">Sai</button>
                      </div>
                      ${submitted ? `<div class="tf-sub-explain">${it.explain}</div>` : ""}
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            </div>
          `
            )
            .join("")}

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <span id="mixed-score-txt" style="font-weight:700;color:var(--c3);">
              ${submitted ? "" : "Hoàn thành 12 câu TN + 8 ý Đúng/Sai rồi nhấn Nộp đề tổng hợp."}
            </span>
            <button class="btn-primary" id="mixed-submit-btn" ${submitted ? "disabled" : ""}>Nộp Đề Tổng Hợp</button>
          </div>
        </div>
      `;

      body.querySelectorAll("[data-mq]").forEach((card) => {
        const qid = Number(card.dataset.mq);
        card.querySelectorAll("[data-oi]").forEach((btn) => {
          btn.addEventListener("click", () => {
            if (submitted) return;
            ansMcq[qid] = Number(btn.dataset.oi);
            draw();
          });
        });
      });

      body.querySelectorAll("[data-tfk]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (submitted) return;
          ansTf[btn.dataset.tfk] = btn.dataset.v === "true";
          draw();
        });
      });

      body.querySelector("#mixed-submit-btn").addEventListener("click", submitMixed);
    }
    draw();
  }

  document.getElementById("mixed-generate-btn").addEventListener("click", generateMixedExam);

  /* ------------------------------------------------------------------------
     13. LEVEL 4: 16 TỰ LUẬN + SVG + 3 LABS + INFINITE PROBLEM DRILL (4 DẠNG)
     ------------------------------------------------------------------------ */
  let essayGroupFilter = "all";

  function buildSvgGraph(tableData) {
    const W = 380, H = 240, padL = 48, padR = 24, padT = 22, padB = 38;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const pts = tableData.points;
    const maxX = pts[pts.length - 1][0], maxY = pts[pts.length - 1][1];
    const toSvgX = (x) => padL + (x / maxX) * plotW;
    const toSvgY = (y) => padT + plotH - (y / maxY) * plotH;

    let gridLines = "", ticks = "";
    pts.forEach(([x, y]) => {
      const sx = toSvgX(x), sy = toSvgY(y);
      gridLines += `<line x1="${sx}" y1="${padT}" x2="${sx}" y2="${padT + plotH}" stroke="#E2E8F0" stroke-dasharray="3 3" />`;
      gridLines += `<line x1="${padL}" y1="${sy}" x2="${padL + plotW}" y2="${sy}" stroke="#E2E8F0" stroke-dasharray="3 3" />`;
      ticks += `<text x="${sx}" y="${padT + plotH + 16}" font-size="10" text-anchor="middle" fill="#475569">${x}</text>`;
      ticks += `<text x="${padL - 8}" y="${sy + 3}" font-size="10" text-anchor="end" fill="#475569">${y}</text>`;
    });

    const linePath = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${toSvgX(x)},${toSvgY(y)}`).join(" ");
    const dots = pts.map(([x, y]) => `<circle cx="${toSvgX(x)}" cy="${toSvgY(y)}" r="4.5" fill="#D97706" stroke="#FFF" stroke-width="1.5"><title>(${x} ${tableData.xUnit}; ${y} ${tableData.yUnit})</title></circle>`).join("");

    return `
      <div class="svg-graph-box">
        <div style="font-size:0.78rem;font-weight:700;color:var(--ink-2);margin-bottom:6px;">Đồ thị s – t chuẩn minh họa:</div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;background:#FFF;border-radius:8px;border:1px solid var(--border);">
          ${gridLines}
          <line x1="${padL}" y1="${padT + plotH}" x2="${padL + plotW + 10}" y2="${padT + plotH}" stroke="#1E293B" stroke-width="1.6" />
          <line x1="${padL}" y1="${padT + plotH}" x2="${padL}" y2="${padT - 8}" stroke="#1E293B" stroke-width="1.6" />
          ${ticks}
          <text x="${padL + plotW - 8}" y="${padT + plotH + 30}" font-size="10.5" font-weight="700" text-anchor="end" fill="#0F172A">${tableData.xLabel}</text>
          <text x="${padL + 6}" y="${padT - 2}" font-size="10.5" font-weight="700" fill="#0F172A">${tableData.yLabel}</text>
          <path d="${linePath}" fill="none" stroke="#D97706" stroke-width="2.6" />
          ${dots}
        </svg>
      </div>
    `;
  }

  function renderEssays() {
    const container = document.getElementById("essay-list");
    const list = essayGroupFilter === "all" ? DATA.essays : DATA.essays.filter((e) => e.group === essayGroupFilter);

    container.innerHTML = list
      .map((e) => {
        const t = DATA.topics.find((x) => x.id === e.topic);
        const draft = progress.essayDrafts[e.id] || "";
        const checks = progress.essayChecks[e.id] || [];
        const isDone = !!progress.essayDone[e.id];
        let tableHtml = "";
        if (e.tableData) {
          tableHtml = `
            <div class="table-scroll">
              <table class="data-table">
                <tr><th>${e.tableData.xLabel}</th>${e.tableData.points.map((p) => `<td>${p[0]}</td>`).join("")}</tr>
                <tr><th>${e.tableData.yLabel}</th>${e.tableData.points.map((p) => `<td>${p[1]}</td>`).join("")}</tr>
              </table>
            </div>
          `;
        }

        return `
        <article class="essay-card" data-eid="${e.id}">
          <div class="q-head">
            <div><span class="q-num">${e.group} · ${e.num}</span> <span style="font-size:0.82rem;color:var(--ink-muted);margin-left:6px;">${e.groupTitle}</span></div>
            <span class="topic-pill" style="background:${t.softBg};color:${t.color};">${t.short}</span>
          </div>
          <div class="essay-prompt">${e.prompt}</div>
          ${tableHtml}
          <div class="essay-workspace">
            <div>
              <label style="display:block;font-size:0.78rem;font-weight:700;margin-bottom:5px;color:var(--ink-2);">Nháp bài làm (tự động lưu):</label>
              <textarea class="essay-draft" placeholder="Viết hướng giải hoặc phép tính tại đây...">${draft}</textarea>
            </div>
            ${
              e.tableData
                ? buildSvgGraph(e.tableData)
                : `<div class="checklist-box">
                    <strong style="font-size:0.8rem;display:block;margin-bottom:6px;">Checklist tự chấm đủ ý:</strong>
                    ${e.checklist.map((c, ci) => `<label><input type="checkbox" class="essay-chk" data-ci="${ci}" ${checks.includes(ci) ? "checked" : ""} /><span>${c}</span></label>`).join("")}
                  </div>`
            }
          </div>
          ${
            e.tableData
              ? `<div class="checklist-box">
                  <strong style="font-size:0.8rem;display:block;margin-bottom:6px;">Checklist tự chấm đủ ý:</strong>
                  ${e.checklist.map((c, ci) => `<label><input type="checkbox" class="essay-chk" data-ci="${ci}" ${checks.includes(ci) ? "checked" : ""} /><span>${c}</span></label>`).join("")}
                </div>`
              : ""
          }
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:12px;">
            <button class="btn-outline btn-sm toggle-sol-btn">Xem đáp án chi tiết 100%</button>
            <button class="btn-sm ${isDone ? "btn-outline" : "btn-primary"} mark-essay-btn">${isDone ? "✓ Đã ôn xong câu này" : "Đánh dấu hoàn thành (+15 XP)"}</button>
          </div>
          <div class="essay-sol-wrap hidden">${e.solutionHtml}</div>
        </article>
      `;
      })
      .join("");

    container.querySelectorAll(".essay-card").forEach((card) => {
      const eid = card.dataset.eid;
      const textarea = card.querySelector(".essay-draft");
      textarea.addEventListener("input", () => { progress.essayDrafts[eid] = textarea.value; saveProgress(); });
      card.querySelectorAll(".essay-chk").forEach((chk) => {
        chk.addEventListener("change", () => {
          const ci = Number(chk.dataset.ci);
          const arr = new Set(progress.essayChecks[eid] || []);
          if (chk.checked) arr.add(ci); else arr.delete(ci);
          progress.essayChecks[eid] = [...arr];
          saveProgress();
        });
      });
      card.querySelector(".toggle-sol-btn").addEventListener("click", (ev) => {
        const sol = card.querySelector(".essay-sol-wrap");
        const willShow = sol.classList.contains("hidden");
        sol.classList.toggle("hidden");
        ev.currentTarget.textContent = willShow ? "Ẩn đáp án chi tiết" : "Xem đáp án chi tiết 100%";
      });
      card.querySelector(".mark-essay-btn").addEventListener("click", () => {
        if (!progress.essayDone[eid]) { progress.essayDone[eid] = true; addXP(15); showToast("Hoàn thành bài tự luận (+15 XP)!"); }
        else { delete progress.essayDone[eid]; saveProgress(); }
        renderEssays();
      });
    });
  }

  document.querySelectorAll("#essay-group-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#essay-group-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      essayGroupFilter = chip.dataset.group;
      renderEssays();
    });
  });

  // Lab 1: Sound Oscilloscope + Web Audio
  let soundPhase = 0, audioCtx = null, oscNode = null, gainNode = null, isPlayingAudio = false;
  let lastSoundTick = 0, soundRafId = null;

  function drawSoundWave() {
    const canvas = document.getElementById("sound-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const freq = Number(document.getElementById("sound-freq").value);
    const amp = Number(document.getElementById("sound-amp").value);

    document.getElementById("sound-freq-val").textContent = `${freq} Hz`;
    document.getElementById("sound-amp-val").textContent = `${amp}% (~${Math.round(30 + amp * 0.65)} dB)`;

    const tag = document.getElementById("sound-hearing-tag");
    if (freq < 20) {
      tag.textContent = "Hạ âm (< 20 Hz) — Tai người KHÔNG nghe được!";
      tag.style.background = "var(--danger-soft)"; tag.style.color = "var(--danger)";
    } else if (freq < 200) {
      tag.textContent = "Nghe được — Âm trầm (tần số thấp)";
      tag.style.background = "var(--c3-soft)"; tag.style.color = "var(--warn)";
    } else if (freq < 600) {
      tag.textContent = "Nghe được — Âm trung";
      tag.style.background = "var(--c1-soft)"; tag.style.color = "var(--c1)";
    } else {
      tag.textContent = "Nghe được — Âm cao / bổng (tần số lớn)";
      tag.style.background = "var(--c4-soft)"; tag.style.color = "var(--c4)";
    }

    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.strokeStyle = "rgba(148, 163, 184, 0.4)";
    ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke();

    const cycles = Math.max(1.2, (freq / 120) * 3.5);
    const ampPx = (amp / 100) * (H * 0.4);
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    const step = perfState.isLite ? 4 : 2;
    for (let x = 0; x <= W; x += step) {
      const y = H / 2 - Math.sin((x / W) * cycles * Math.PI * 2 - soundPhase) * ampPx;
      if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (oscNode && gainNode && audioCtx) {
      oscNode.frequency.setTargetAtTime(freq, audioCtx.currentTime, 0.02);
      gainNode.gain.setTargetAtTime(freq < 20 ? 0 : (amp / 100) * 0.08, audioCtx.currentTime, 0.02);
    }
  }

  function animateSoundLoop(ts) {
    soundRafId = null;
    const l4 = document.getElementById("view-level4").classList.contains("active");
    const lab = document.getElementById("l4-labs").classList.contains("active");
    if (!l4 || !lab || document.hidden) return;

    const minInt = perfState.isLite ? 45 : 20;
    if (ts - lastSoundTick >= minInt) {
      lastSoundTick = ts;
      const freq = Number(document.getElementById("sound-freq").value);
      soundPhase += 0.05 + (freq / 1500) * 0.14;
      drawSoundWave();
    }
    soundRafId = requestAnimationFrame(animateSoundLoop);
  }

  function startSoundLoop() {
    if (!soundRafId) {
      lastSoundTick = performance.now();
      soundRafId = requestAnimationFrame(animateSoundLoop);
    }
  }

  document.getElementById("sound-freq").addEventListener("input", drawSoundWave);
  document.getElementById("sound-amp").addEventListener("input", drawSoundWave);
  document.querySelectorAll(".preset-sound").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("sound-freq").value = btn.dataset.freq;
      document.getElementById("sound-amp").value = btn.dataset.amp;
      drawSoundWave();
    });
  });

  document.getElementById("sound-toggle-btn").addEventListener("click", (e) => {
    if (!isPlayingAudio) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) { showToast("Trình duyệt không hỗ trợ Web Audio API."); return; }
      audioCtx = audioCtx || new AudioContext();
      if (audioCtx.state === "suspended") audioCtx.resume();
      oscNode = audioCtx.createOscillator();
      gainNode = audioCtx.createGain();
      oscNode.type = "sine";
      const freq = Number(document.getElementById("sound-freq").value);
      const amp = Number(document.getElementById("sound-amp").value);
      oscNode.frequency.value = freq;
      gainNode.gain.value = freq < 20 ? 0 : (amp / 100) * 0.08;
      oscNode.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscNode.start();
      isPlayingAudio = true;
      e.currentTarget.textContent = "■ Tắt âm thanh";
    } else {
      if (oscNode) { oscNode.stop(); oscNode.disconnect(); oscNode = null; }
      isPlayingAudio = false;
      e.currentTarget.textContent = "▶ Nghe âm thanh này";
    }
  });

  // Lab 2: Motion & s-t Simulator (2 comparison vehicles!)
  let motionT = 0, motionRunning = false;
  function calcDistanceAt(t, speed, pauseMid) {
    if (!pauseMid) return speed * t;
    if (t <= 1) return speed * t;
    if (t <= 2) return speed * 1;
    return speed * 1 + speed * (t - 2);
  }

  function drawMotionLab() {
    const canvas = document.getElementById("motion-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const speedA = Number(document.getElementById("motion-speed").value);
    const speedB = Number(document.getElementById("motion-speed-b").value);
    const pauseMid = document.getElementById("motion-pause-mid").checked;
    document.getElementById("motion-speed-val").textContent = `${speedA} km/h (${(speedA / 3.6).toFixed(2)} m/s)`;
    document.getElementById("motion-speed-b-val").textContent = `${speedB} km/h (${(speedB / 3.6).toFixed(2)} m/s)`;

    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // 2 làn đường trên đầu canvas
    ctx.fillStyle = "#1E293B";
    ctx.fillRect(24, 22, W - 48, 42);
    ctx.strokeStyle = "#94A3B8";
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.moveTo(30, 43); ctx.lineTo(W - 30, 43); ctx.stroke();
    ctx.setLineDash([]);

    const maxDist = Math.max(speedA * 3, speedB * 3, 30);
    const curSA = calcDistanceAt(motionT, speedA, pauseMid);
    const curSB = speedB * motionT;

    const carAX = 34 + (curSA / maxDist) * (W - 96);
    const carBX = 34 + (curSB / maxDist) * (W - 96);

    ctx.fillStyle = "#FACC15";
    ctx.fillRect(carAX, 26, 26, 12);
    ctx.fillStyle = "#FB7185";
    ctx.fillRect(carBX, 48, 26, 12);

    ctx.fillStyle = "#F8FAFC";
    ctx.font = "11px JetBrains Mono, monospace";
    ctx.fillText(`t=${motionT.toFixed(2)}h | Xe A (vàng): ${curSA.toFixed(0)}km | Xe B (hồng): ${curSB.toFixed(0)}km`, 24, 15);

    const gx = 62, gy = 78, gw = W - 92, gh = 122;
    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
    ctx.fillStyle = "#CBD5E1";
    ctx.font = "11px sans-serif";
    ctx.fillText("s (km)", gx - 42, gy + 10);
    ctx.fillText("t (h)", gx + gw - 24, gy + gh + 18);
    [0, 1, 2, 3].forEach((tm) => ctx.fillText(String(tm), gx + (tm / 3) * gw - 3, gy + gh + 14));

    // Đường Xe B (hồng)
    ctx.strokeStyle = "#FB7185";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const tt = (i / 50) * motionT, ss = speedB * tt;
      const px = gx + (tt / 3) * gw, py = gy + gh - (ss / maxDist) * gh;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Đường Xe A (vàng)
    ctx.strokeStyle = "#FACC15";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 50; i++) {
      const tt = (i / 50) * motionT, ss = calcDistanceAt(tt, speedA, pauseMid);
      const px = gx + (tt / 3) * gw, py = gy + gh - (ss / maxDist) * gh;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();

    if (motionRunning) {
      motionT += 0.016;
      if (motionT >= 3) { motionT = 3; motionRunning = false; document.getElementById("motion-play-btn").textContent = "▶ Chạy lại"; }
      else requestAnimationFrame(drawMotionLab);
    }
  }

  document.getElementById("motion-speed").addEventListener("input", drawMotionLab);
  document.getElementById("motion-speed-b").addEventListener("input", drawMotionLab);
  document.getElementById("motion-pause-mid").addEventListener("change", drawMotionLab);
  document.getElementById("motion-play-btn").addEventListener("click", () => {
    if (motionT >= 3) motionT = 0;
    motionRunning = true;
    document.getElementById("motion-play-btn").textContent = "Đang chạy...";
    drawMotionLab();
  });
  document.getElementById("motion-reset-btn").addEventListener("click", () => {
    motionRunning = false; motionT = 0;
    document.getElementById("motion-play-btn").textContent = "▶ Chạy mô phỏng";
    drawMotionLab();
  });

  // Lab 3: Chem Valence & %Mass (Presets + Custom Builder)
  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function toSub(n) { return n === 1 ? "" : String(n).replace(/[0-9]/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[d]); }
  function formatPart(sym, idx) {
    const sub = toSub(idx);
    const hasMulti = /[A-Z].*[A-Z]|[0-9]/.test(sym) && sym !== "Cl";
    const niceSym = sym.replace(/([0-9]+)/g, (m) => toSub(Number(m)));
    return idx > 1 && hasMulti ? `(${niceSym})${sub}` : `${niceSym}${sub}`;
  }

  function computeChemPair(p1, p2) {
    const [s1, v1s, m1s] = p1.split(","), [s2, v2s, m2s] = p2.split(",");
    const v1 = Number(v1s), v2 = Number(v2s), m1 = Number(m1s), m2 = Number(m2s);
    const g = gcd(v1, v2), x = v2 / g, y = v1 / g;
    const formula = formatPart(s1, x) + formatPart(s2, y);
    const klpt = x * m1 + y * m2;
    const disp1 = s1.replace(/([0-9]+)/g, (m) => toSub(Number(m)));
    const disp2 = s2.replace(/([0-9]+)/g, (m) => toSub(Number(m)));

    document.getElementById("chem-output").innerHTML = `
      <div><strong>1. Lập CTHH theo quy tắc hóa trị:</strong></div>
      <div style="margin:6px 0;">
        Đặt công thức: <code>${disp1}ₓ ${disp2}ᵧ</code> → Theo quy tắc: <code>x × ${v1} = y × ${v2}</code> ⇒ <code>x / y = ${x} / ${y}</code>
      </div>
      <div style="margin-bottom:10px;">⇒ Công thức hóa học: <strong style="font-size:1.12rem;color:var(--c2);">${formula}</strong></div>
      <div><strong>2. Khối lượng phân tử &amp; Phần trăm khối lượng:</strong></div>
      <div style="margin-top:6px;">
        • <code>KLPT(${formula}) = ${x}×${m1} + ${y}×${m2} = <strong>${klpt} amu</strong></code><br/>
        • <code>%${disp1} = <strong>${(((x * m1) / klpt) * 100).toFixed(2)}%</strong></code> &nbsp;|&nbsp;
        <code>%${disp2} = <strong>${(((y * m2) / klpt) * 100).toFixed(2)}%</strong></code>
      </div>
    `;
  }

  function renderChemLab() {
    const [p1, p2] = document.getElementById("chem-preset").value.split("|");
    computeChemPair(p1, p2);
  }
  function renderChemCustom() {
    const p1 = document.getElementById("chem-custom-a").value;
    const p2 = document.getElementById("chem-custom-b").value;
    computeChemPair(p1, p2);
  }

  document.getElementById("chem-preset").addEventListener("change", renderChemLab);
  document.getElementById("chem-custom-a").addEventListener("change", renderChemCustom);
  document.getElementById("chem-custom-b").addEventListener("change", renderChemCustom);

  // Infinite Problem Drill Generator (Cấp 4 - Đủ 4 dạng + Trộn)
  let drillTypeFilter = "mix";

  function generateDrillProblem() {
    const type = drillTypeFilter === "mix" ? Math.floor(Math.random() * 4) : Number(drillTypeFilter);
    let qText = "", ansNum = 0, unit = "", solution = "";

    if (type === 0) {
      const vMs = 5 + Math.floor(Math.random() * 20);
      const vKmh = Number((vMs * 3.6).toFixed(1));
      const tH = 1 + Math.floor(Math.random() * 4);
      const sKm = Number((vKmh * tH).toFixed(1));
      qText = `Một xe ô tô chạy đều hết quãng đường ${sKm} km trong ${tH} giờ. Tính tốc độ của xe ra đơn vị <strong>m/s</strong> (nhập số nguyên hoặc thập phân, VD: 10).`;
      ansNum = vMs;
      unit = "m/s";
      solution = `Tốc độ theo km/h: <code>v = s / t = ${sKm} / ${tH} = ${vKmh} km/h</code>.<br>Đổi sang m/s: <code>${vKmh} : 3,6 = <strong>${vMs} m/s</strong></code>.`;
    } else if (type === 1) {
      const useMin = Math.random() > 0.5;
      const f = 20 + Math.floor(Math.random() * 180);
      const secs = useMin ? 60 : 5 + Math.floor(Math.random() * 16);
      const N = f * secs;
      qText = useMin
        ? `Một nguồn âm thực hiện được <strong>${N} dao động trong 1 phút</strong>. Tính tần số dao động của nguồn âm (đơn vị Hz).`
        : `Một lá thép thực hiện được <strong>${N} dao động trong ${secs} giây</strong>. Tính tần số dao động của lá thép (đơn vị Hz).`;
      ansNum = f;
      unit = "Hz";
      solution = `${useMin ? "Đổi <code>1 phút = 60 giây</code>.<br>" : ""}Áp dụng <code>f = N / t = ${N} / ${secs} = <strong>${f} Hz</strong></code>. ${f >= 20 ? "(Tai người nghe được vì nằm trong khoảng 20–20 000 Hz)" : ""}`;
    } else if (type === 2) {
      const pairs = [
        { f: "Fe₂O₃", val: 3, x: 2, y: 3 },
        { f: "CuO", val: 2, x: 1, y: 1 },
        { f: "Na₂O", val: 1, x: 2, y: 1 },
        { f: "SO₂", val: 4, x: 1, y: 2 },
        { f: "SO₃", val: 6, x: 1, y: 3 },
        { f: "P₂O₅", val: 5, x: 2, y: 5 },
        { f: "Al₂O₃", val: 3, x: 2, y: 3 }
      ];
      const p = pairs[Math.floor(Math.random() * pairs.length)];
      qText = `Trong công thức hóa học <strong>${p.f}</strong>, biết Oxygen (O) có hóa trị II. Hãy xác định hóa trị của nguyên tố còn lại (nhập số thường, VD: 3).`;
      ansNum = p.val;
      unit = "";
      solution = `Theo quy tắc hóa trị: <code>${p.x} × a = ${p.y} × II</code> ⇒ <code>a = (${p.y} × 2) / ${p.x} = <strong>${p.val}</strong></code>.`;
    } else {
      const compounds = [
        { name: "Fe₂O₃", target: "Fe", x: 2, mA: 56, y: 3, mB: 16, o: "O" },
        { name: "CaO", target: "Ca", x: 1, mA: 40, y: 1, mB: 16, o: "O" },
        { name: "CO₂", target: "C", x: 1, mA: 12, y: 2, mB: 16, o: "O" },
        { name: "H₂O", target: "O", x: 1, mA: 16, y: 2, mB: 1, o: "H" },
        { name: "Al₂O₃", target: "Al", x: 2, mA: 27, y: 3, mB: 16, o: "O" },
        { name: "SO₃", target: "S", x: 1, mA: 32, y: 3, mB: 16, o: "O" }
      ];
      const c = compounds[Math.floor(Math.random() * compounds.length)];
      const klpt = c.x * c.mA + c.y * c.mB;
      const pct = Number((((c.x * c.mA) / klpt) * 100).toFixed(2));
      qText = `Tính phần trăm khối lượng của nguyên tố <strong>${c.target}</strong> trong hợp chất <strong>${c.name}</strong> (Cho ${c.target} = ${c.mA} amu, ${c.o} = ${c.mB} amu; làm tròn 2 chữ số thập phân, VD: 70 hoặc 27,27).`;
      ansNum = pct;
      unit = "%";
      solution = `<code>KLPT(${c.name}) = ${c.x}×${c.mA} + ${c.y}×${c.mB} = ${klpt} amu</code>.<br><code>%${c.target} = (${c.x * c.mA} / ${klpt}) × 100% ≈ <strong>${String(pct).replace(".", ",")}%</strong></code>.`;
    }

    const box = document.getElementById("drill-box");
    box.innerHTML = `
      <div style="font-size:1rem;font-weight:600;margin-bottom:12px;">${qText}</div>
      <div class="fill-input-row" style="max-width:420px;">
        <input type="text" id="drill-inp" placeholder="Nhập kết quả số (${unit || "hóa trị"})..." />
        <button class="btn-primary btn-sm" id="drill-check">Kiểm tra</button>
      </div>
      <div id="drill-fb" class="fill-feedback hidden" style="margin-top:10px;"></div>
    `;
    const check = () => {
      const raw = document.getElementById("drill-inp").value.replace(",", ".").replace("%", "").trim();
      const val = Number(raw);
      const fb = document.getElementById("drill-fb");
      if (!raw || Number.isNaN(val)) {
        fb.className = "fill-feedback err";
        fb.textContent = "Hãy nhập giá trị số hợp lệ!";
        return;
      }
      if (Math.abs(val - ansNum) <= 0.15) {
        fb.className = "fill-feedback ok";
        fb.innerHTML = `<strong>Chính xác (+15 XP)!</strong><br>${solution}`;
        addXP(15);
      } else {
        fb.className = "fill-feedback err";
        fb.innerHTML = `Chưa chính xác (Đáp án đúng: <strong>${String(ansNum).replace(".", ",")} ${unit}</strong>).<br>${solution}`;
      }
    };
    document.getElementById("drill-check").addEventListener("click", check);
    document.getElementById("drill-inp").addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
  }

  document.getElementById("drill-new-btn").addEventListener("click", generateDrillProblem);
  document.querySelectorAll("#drill-type-filters .filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#drill-type-filters .filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      drillTypeFilter = chip.dataset.dtype;
      generateDrillProblem();
    });
  });

  /* ------------------------------------------------------------------------
     14. MISTAKE NOTEBOOK
     ------------------------------------------------------------------------ */
  function renderMistakes() {
    const container = document.getElementById("mistakes-container");
    if (progress.mistakes.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3 style="margin:0 0 8px;">Chưa có câu sai nào trong sổ tay!</h3>
          <p style="margin:0;">Khi làm sai câu Trắc nghiệm hoặc Đúng – Sai ở Cấp độ 3, hệ thống sẽ tự động gom vào đây để bạn ôn kỹ lại.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = `<div class="mcq-list">${progress.mistakes
      .map(
        (m) => `
      <div class="q-card">
        <div class="q-head">
          <span class="tier-tag warn">${m.kind}</span>
          <button class="btn-ghost btn-sm remove-mistake-btn" data-key="${m.key}">✓ Đã nhớ, xóa khỏi sổ</button>
        </div>
        <p class="q-text">${m.title}</p>
        <div class="q-explain"><strong>${m.detail}</strong><br/>${m.explain}</div>
      </div>
    `
      )
      .join("")}</div>`;
    container.querySelectorAll(".remove-mistake-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        progress.mistakes = progress.mistakes.filter((x) => x.key !== btn.dataset.key);
        saveProgress();
        renderMistakes();
      });
    });
  }
  document.getElementById("clear-mistakes-btn").addEventListener("click", () => {
    progress.mistakes = [];
    saveProgress();
    renderMistakes();
    showToast("Đã dọn sạch sổ tay lỗi sai.");
  });

  /* ------------------------------------------------------------------------
     15. BOOTSTRAP & VISIBILITY OPTIMIZER
     ------------------------------------------------------------------------ */
  window.addEventListener("resize", () => {
    if (document.getElementById("view-atoms3d").classList.contains("active")) resizeAtomCanvas();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      if (document.getElementById("view-atoms3d").classList.contains("active")) startAtomLoop();
      if (document.getElementById("view-level4").classList.contains("active") &&
          document.getElementById("l4-labs").classList.contains("active")) startSoundLoop();
    }
  });

  applyPerfMode(perfState.mode, false);
     /* ===== Ô CHỌN HIỆU NĂNG TRONG THANH CẤP ĐỘ (mobile) — đã làm đẹp ===== */
  (function initMobilePerfInline() {
    if (window.innerWidth > 900) return;
    const pill = document.querySelector(".ql-pill");
    if (!pill || !pill.parentElement) return;
    if (document.getElementById("mobile-perf-inline")) return;

    pill.parentElement.style.flexWrap = "wrap";

    const wrap = document.createElement("span");
    wrap.id = "mobile-perf-inline";
    wrap.style.cssText =
      "position:relative;display:inline-flex;align-items:center;margin:3px 4px;";

    wrap.innerHTML =
      '<select id="mobile-perf-select" aria-label="Chế độ hiệu năng" style="' +
        'appearance:none;-webkit-appearance:none;-moz-appearance:none;' +
        'padding:6px 28px 6px 11px;' +
        'border:1.5px solid #CBD5E1;' +
        'border-radius:999px;' +
        'background:#FFFFFF;' +
        'color:#0F172A;' +
        'font-family:inherit;' +
        'font-size:0.74rem;' +
        'font-weight:700;' +
        'line-height:1;' +
        'cursor:pointer;' +
        'outline:none;' +
        'box-shadow:0 1px 3px rgba(15,23,42,0.06);' +
        'transition:border-color .15s ease, box-shadow .15s ease, background .15s ease;' +
      '">' +
        '<option value="auto">⚙️ Tự động</option>' +
        '<option value="lite">🔋 Tiết kiệm</option>' +
        '<option value="smooth">✨ Mượt tối đa</option>' +
      '</select>' +
      '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="' +
        'position:absolute;right:10px;top:50%;transform:translateY(-50%);' +
        'pointer-events:none;color:#475569;' +
      '">' +
        '<path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.5" ' +
          'stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';

    pill.parentElement.appendChild(wrap);

    const sel = wrap.querySelector("#mobile-perf-select");
    if (typeof perfState !== "undefined") sel.value = perfState.mode;
         const paintSel = (v) => {
      const map = { auto: "#2563EB", lite: "#D97706", smooth: "#0D9488" };
      sel.style.borderColor = map[v] || "#CBD5E1";
      sel.style.color = map[v] || "#0F172A";
    };
    paintSel(sel.value);

    sel.addEventListener("focus", () => {
      sel.style.borderColor = "#2563EB";
      sel.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.18)";
    });
    sel.addEventListener("blur", () => {
      sel.style.borderColor = "#CBD5E1";
      sel.style.boxShadow = "0 1px 3px rgba(15,23,42,0.06)";
    });
    sel.addEventListener("change", (e) => {
      applyPerfMode(e.target.value, false);
      if (perfSelect) perfSelect.value = e.target.value;
    });
  })();
  updateCountdown();
  selectAtom3D(19); // Mở sẵn Potassium (K, Z=19)
  rebuildFcDeck();
  renderCheatSheets();
  renderTheory();
  renderElementQuiz();
  renderFillBlanks();
  initMatchSelect();
  startMatchGame();
  renderMcqs();
  renderTrueFalse();
  generateMixedExam();
  renderEssays();
  renderChemLab();
  generateDrillProblem();

  if (profile && profile.fullName && profile.className && profile.schoolName) {
    enterApp();
  }

  // Luôn hiển thị Changelog (Nhật kí thay đổi từ changelog.js) mỗi lần vào web!
  openChangelogModal();
})();
