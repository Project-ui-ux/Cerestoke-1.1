/**
 * LOGIKA APLIKASI SERIOUS GAME: EDUKASI STROKE PADA REMAJA
 * Fitur:
 * 1. Manajemen Sesi Partisipan & Sinkronisasi Google Sheets Web App
 * 2. Navigasi Antarmuka (Login, Dashboard, Menu Level, TTS Board, Word Search Board)
 * 3. Mesin TTS: Grid Generator, Navigasi Panah/Keyboard, Validasi Real-time, Clues Tracker
 * 4. Mesin Cari Kata: Generator Matriks Huruf Acak, Drag & Click Selection, Word Checking
 * 5. Timer, Skor Otomatis, Edu-Feedback Modal, dan Ekspor/Simpan Data Penelitian
 */

// Konfigurasi URL Google Apps Script Web App (Otomatis)
const DEFAULT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyVzuZKVuM0pZ_O4iIXutDvCqdmOFO43BloWUK0LQIsabV1uU3bP0GSpi8XDoK_Cz1ROQ/exec";

const AppState = {
  user: null, // { nama, usia, jenisKelamin, sekolah, id }
  scriptUrl: DEFAULT_APPS_SCRIPT_URL,
  currentGame: null, // "tts" atau "wordsearch"
  currentLevel: 1,
  gameTimer: null,
  timerSeconds: 0,
  initialTimeSeconds: 180,
  score: 0,
  completedLevels: {},

  // Jatah waktu hitungan mundur (semakin tinggi level semakin berkurang)
  levelTimeLimits: {
    1: 180, // Level 1: 3 menit (180 detik)
    2: 150, // Level 2: 2.5 menit (150 detik)
    3: 120, // Level 3: 2 menit (120 detik)
    4: 90   // Level 4: 1.5 menit (90 detik)
  },

  // TTS State
  ttsGrid: [],
  ttsActiveCell: null,
  ttsActiveClue: null,
  ttsActiveDirection: "across",

  // Word Search State
  wsGrid: [],
  wsGridSize: 10,
  wsFoundWords: [],
  wsIsSelecting: false,
  wsSelectionStart: null,
  wsSelectedCells: []
};

// ==========================================
// INISIALISASI SAAT HALAMAN DIBUKA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initSidebar();
  initUserSession();
  setupEventListeners();
  updateUIBadges();
  initAOS();
  init3DHoverEffect();
  initBGM();
  const currentActiveView = document.querySelector(".view-screen.active");
  if (currentActiveView) triggerAOSInContainer(currentActiveView);
});

// ==========================================
// ANIMASI DATA-AOS & EFEK HOVER 3D
// ==========================================
function initAOS() {
  if (window.AOS) {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      offset: 20
    });
  }
}

function triggerAOSInContainer(container) {
  if (!container) return;
  const elements = container.querySelectorAll("[data-aos]");
  elements.forEach((el, idx) => {
    const rawDelay = el.getAttribute("data-aos-delay");
    const delay = rawDelay ? parseInt(rawDelay, 10) : Math.min(idx * 50, 300);
    setTimeout(() => {
      el.classList.add("aos-animate");
    }, Math.min(delay, 400));
  });

  if (window.AOS) {
    try {
      AOS.refreshHard();
    } catch (e) {
      if (typeof AOS.refresh === "function") AOS.refresh();
    }
  }
}

function init3DHoverEffect() {
  // Efek 3D Hover & Perspective Tilt khusus pada setiap tombol (Buttons only)
  const buttons = document.querySelectorAll(
    "button:not([disabled]), .btn, .btn-primary, .btn-secondary, .btn-danger, .nav-link-btn, .mobile-pill-btn, .sidebar-toggle-btn, .nav-game-link, .keyboard-key"
  );
  buttons.forEach(btn => {
    if (!btn.querySelector(".tilt-glare")) {
      const glare = document.createElement("div");
      glare.className = "tilt-glare";
      btn.appendChild(glare);
    }

    if (btn.dataset.tiltBound) return;
    btn.dataset.tiltBound = "true";

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      btn.style.transform = `perspective(400px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px) scale(1.03)`;
      btn.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
      btn.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "perspective(400px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)";
    });
  });
}

function toggleSidebar() {
  document.body.classList.toggle("sidebar-collapsed");
  const isCollapsed = document.body.classList.contains("sidebar-collapsed");
  localStorage.setItem("cerebro_sidebar_collapsed", isCollapsed ? "true" : "false");
}

function initSidebar() {
  const saved = localStorage.getItem("cerebro_sidebar_collapsed");
  if (saved === "true") {
    document.body.classList.add("sidebar-collapsed");
  }
}

function triggerLogout() {
  const btn = document.getElementById("btn-logout");
  if (btn) btn.click();
}

async function resetAllSystemData() {
  const yakin = await showCustomConfirm(
    "Reset Semua Data Pengujian",
    "Apakah Anda yakin ingin mereset SEMUA data pengujian (sesi akun, progres level game, skor, dan data tersimpan)? Tindakan ini tidak dapat dibatalkan.",
    { confirmText: "Ya, Reset Semua", cancelText: "Batal", type: "danger" }
  );
  if (!yakin) return;

  const keysToRemove = [
    "stroke_user_session",
    "stroke_all_users",
    "stroke_progress_",
    "stroke_completed_levels",
    "stroke_lvl1_start_",
    "cerebro_user",
    "cerebro_scores",
    "cerebro_completed_levels",
    "siaga_user_profile",
    "siaga_bp_records",
    "siaga_daily_checklist",
    "siaga_checklist_state",
    "siaga_spiritual_entries"
  ];

  Object.keys(localStorage).forEach(k => {
    if (keysToRemove.some(prefix => k.startsWith(prefix))) {
      localStorage.removeItem(k);
    }
  });

  AppState.user = null;
  AppState.score = 0;
  AppState.completedLevels = {};

  // Kirim perintah reset ke Google Sheets
  if (AppState.scriptUrl && AppState.scriptUrl.startsWith("http")) {
    postToGoogleSheet({ action: "resetAllData" });
  }

  showToast("Seluruh data lokal berhasil direset bersih!", true);
  setTimeout(() => {
    window.location.reload();
  }, 800);
}

function initUserSession() {
  // Cek apakah ada sesi login aktif yang tersimpan
  const savedSession = localStorage.getItem("stroke_user_session");
  if (savedSession) {
    try {
      const user = JSON.parse(savedSession);
      if (user && user.nama) {
        AppState.user = user;
        const savedProgress = localStorage.getItem(`stroke_progress_${user.id}`);
        AppState.completedLevels = savedProgress ? JSON.parse(savedProgress) : {};
        updateUIBadges();
        if (window.location.hash === "#game") {
          enterGameTTS();
        } else {
          showView("view-portal-choice");
          updatePortalWelcome();
        }
        return;
      }
    } catch (e) {
      console.warn("Gagal memulihkan sesi pengguna:", e);
    }
  }

  // Jika belum login, tampilkan layar login
  AppState.user = null;
  AppState.completedLevels = {};
  showView("view-login");
}

function updateUIBadges() {
  const badgeName = document.getElementById("nav-user-name");
  const dbStatus = document.getElementById("db-status-dot");

  if (AppState.user) {
    badgeName.textContent = `${AppState.user.nama} (${AppState.user.id})`;
  } else {
    badgeName.textContent = "Tamu / Belum Login";
  }

  if (AppState.scriptUrl && AppState.scriptUrl.startsWith("http")) {
    dbStatus.classList.remove("offline");
    dbStatus.title = "Google Sheets Terhubung";
  } else {
    dbStatus.classList.add("offline");
    dbStatus.title = "Google Sheets Offline (Data tersimpan di perangkat lokal)";
  }
}

function showView(viewId) {
  // Tutup modal permainan yang mungkin masih terbuka saat berpindah layar
  closeModal();
  closeTimeoutModal();

  // Hentikan timer permainan otomatis jika berpindah keluar dari layar game aktif
  if (viewId !== "view-tts-game" && viewId !== "view-wordsearch-game") {
    stopTimer();
  }
  if (viewId !== "view-memori-game" && typeof ctMemTimerInterval !== "undefined" && ctMemTimerInterval) {
    clearInterval(ctMemTimerInterval);
    ctMemTimerInterval = null;
  }

  document.querySelectorAll(".view-screen").forEach(el => el.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    triggerAOSInContainer(target);
  }

  // Kontrol visibilitas sidebar dan mobile pill navbar
  const sidebar = document.getElementById("main-sidebar");
  const mobileNav = document.getElementById("mobile-navbar");
  const toggleBtn = document.getElementById("btn-toggle-sidebar");

  if (viewId === "view-login") {
    if (sidebar) sidebar.classList.add("hidden");
    if (mobileNav) mobileNav.classList.add("hidden");
    if (toggleBtn) toggleBtn.classList.add("hidden");
    document.body.classList.add("view-is-login");
  } else {
    if (sidebar) sidebar.classList.remove("hidden");
    if (mobileNav) mobileNav.classList.remove("hidden");
    if (toggleBtn) toggleBtn.classList.remove("hidden");
    document.body.classList.remove("view-is-login");
  }

  // Sinkronisasi status active pada tombol Sidebar dan Mobile Pill
  const pillPortal = document.getElementById("pill-btn-portal");
  const pillGame = document.getElementById("pill-btn-game");
  const mBtnPortal = document.getElementById("m-btn-portal");
  const mBtnGame = document.getElementById("m-btn-game");

  const isPortal = viewId === "view-portal-choice";
  const isGame = viewId !== "view-portal-choice" && viewId !== "view-login";

  if (pillPortal) pillPortal.classList.toggle("active", isPortal);
  if (pillGame) pillGame.classList.toggle("active", isGame);
  if (mBtnPortal) mBtnPortal.classList.toggle("active", isPortal);
  if (mBtnGame) mBtnGame.classList.toggle("active", isGame);

  // Refresh animasi data-aos & rebind hover 3D tilt
  setTimeout(() => {
    if (window.AOS) AOS.refresh();
    init3DHoverEffect();
  }, 100);
}

let toastTimeout = null;
function showToast(msg, isSuccessOrType = true, duration = 3500) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  clearTimeout(toastTimeout);

  let type = "success";
  if (isSuccessOrType === false) type = "error";
  else if (typeof isSuccessOrType === "string") type = isSuccessOrType;

  const icons = {
    success: { icon: "✓", bg: "rgba(16, 185, 129, 0.2)", color: "#10b981", border: "#10b981" },
    error: { icon: "✕", bg: "rgba(239, 68, 68, 0.2)", color: "#ef4444", border: "#ef4444" },
    warning: { icon: "⚠️", bg: "rgba(245, 158, 11, 0.2)", color: "#f59e0b", border: "#f59e0b" },
    info: { icon: "💡", bg: "rgba(6, 182, 212, 0.2)", color: "#06b6d4", border: "#06b6d4" }
  };
  const cfg = icons[type] || icons.info;

  toast.innerHTML = `
    <div class="toast-icon-wrap" style="background:${cfg.bg}; color:${cfg.color};">
      ${cfg.icon}
    </div>
    <div class="toast-content">${msg}</div>
  `;
  toast.style.borderColor = cfg.border;
  toast.style.display = "flex";

  // Force reflow for smooth spring entrance
  void toast.offsetWidth;
  toast.classList.add("show");

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      if (!toast.classList.contains("show")) toast.style.display = "none";
    }, 350);
  }, duration);
}

let customAlertResolver = null;

function showCustomAlert(title, message, type = "info", customIcon = null) {
  return new Promise((resolve) => {
    const modal = document.getElementById("custom-alert-modal");
    if (!modal) {
      window.alert(`${title}\n\n${message}`);
      resolve(true);
      return;
    }

    const titleEl = document.getElementById("custom-alert-title");
    const msgEl = document.getElementById("custom-alert-message");
    const iconEl = document.getElementById("custom-alert-icon");
    const cancelBtn = document.getElementById("custom-alert-cancel-btn");
    const confirmBtn = document.getElementById("custom-alert-confirm-btn");

    titleEl.textContent = title;
    msgEl.textContent = message;
    cancelBtn.style.display = "none";
    confirmBtn.textContent = "Mengerti";

    const icons = {
      success: "🎉",
      error: "⚠️",
      danger: "🚨",
      warning: "⚡",
      info: "💡"
    };
    iconEl.textContent = customIcon || icons[type] || "💡";

    if (type === "error" || type === "danger") {
      iconEl.style.background = "rgba(239, 68, 68, 0.18)";
      iconEl.style.borderColor = "rgba(239, 68, 68, 0.45)";
      iconEl.style.boxShadow = "0 0 25px rgba(239, 68, 68, 0.3)";
    } else if (type === "success") {
      iconEl.style.background = "rgba(16, 185, 129, 0.18)";
      iconEl.style.borderColor = "rgba(16, 185, 129, 0.45)";
      iconEl.style.boxShadow = "0 0 25px rgba(16, 185, 129, 0.3)";
    } else {
      iconEl.style.background = "";
      iconEl.style.borderColor = "";
      iconEl.style.boxShadow = "";
    }

    customAlertResolver = resolve;
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add("active"), 10);
    confirmBtn.focus();
  });
}

function showCustomConfirm(title, message, options = {}) {
  return new Promise((resolve) => {
    const modal = document.getElementById("custom-alert-modal");
    if (!modal) {
      const res = window.confirm(`${title}\n\n${message}`);
      resolve(res);
      return;
    }

    const titleEl = document.getElementById("custom-alert-title");
    const msgEl = document.getElementById("custom-alert-message");
    const iconEl = document.getElementById("custom-alert-icon");
    const cancelBtn = document.getElementById("custom-alert-cancel-btn");
    const confirmBtn = document.getElementById("custom-alert-confirm-btn");

    titleEl.textContent = title;
    msgEl.textContent = message;
    cancelBtn.style.display = "block";
    cancelBtn.textContent = options.cancelText || "Batal";
    confirmBtn.textContent = options.confirmText || "Lanjutkan";

    const type = options.type || "info";
    const icons = {
      danger: "⚠️",
      warning: "❓",
      info: "🤔",
      success: "✨"
    };
    iconEl.textContent = options.icon || icons[type] || "❓";

    if (type === "danger") {
      confirmBtn.style.background = "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)";
      iconEl.style.background = "rgba(239, 68, 68, 0.18)";
      iconEl.style.borderColor = "rgba(239, 68, 68, 0.45)";
      iconEl.style.boxShadow = "0 0 25px rgba(239, 68, 68, 0.3)";
    } else {
      confirmBtn.style.background = "";
      iconEl.style.background = "";
      iconEl.style.borderColor = "";
      iconEl.style.boxShadow = "";
    }

    customAlertResolver = resolve;
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add("active"), 10);
    confirmBtn.focus();
  });
}

function closeCustomAlert(result) {
  const modal = document.getElementById("custom-alert-modal");
  if (modal) {
    modal.classList.remove("active");
    setTimeout(() => {
      modal.style.display = "none";
    }, 250);
  }
  if (customAlertResolver) {
    const r = customAlertResolver;
    customAlertResolver = null;
    r(result);
  }
}

// Global key handler untuk modal alert estetik
window.addEventListener("keydown", (e) => {
  const modal = document.getElementById("custom-alert-modal");
  if (modal && modal.classList.contains("active")) {
    if (e.key === "Escape") {
      closeCustomAlert(false);
    } else if (e.key === "Enter") {
      closeCustomAlert(true);
    }
  }
});

// ==========================================
// PENGATURAN TEMA SIANG & MALAM (LIGHT / DARK)
// ==========================================
function initTheme() {
  const savedTheme = localStorage.getItem("cerebro_theme") || localStorage.getItem("siaga_theme") || localStorage.getItem("stroke_theme") || "dark";
  applyTheme(savedTheme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("btn-theme-toggle");
  const mIcon = document.getElementById("m-theme-icon");
  const isLight = theme === "light";
  const icon = isLight ? "☀️" : "🌙";
  if (btn) {
    btn.innerHTML = `<span class="theme-icon">${icon}</span><span class="action-label">${isLight ? "Siang" : "Malam"}</span>`;
    btn.title = isLight ? "Beralih ke Mode Malam" : "Beralih ke Mode Siang";
    btn.setAttribute("aria-label", btn.title);
  }
  if (mIcon) {
    mIcon.textContent = icon;
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  applyTheme(newTheme);
  localStorage.setItem("cerebro_theme", newTheme);
  localStorage.setItem("siaga_theme", newTheme);
  localStorage.setItem("stroke_theme", newTheme);
  showToast(newTheme === "light" ? "Mode Siang diaktifkan ☀️" : "Mode Malam diaktifkan 🌙");
}

// ==========================================
// PENGATURAN MUSIK LATAR (BACKGROUND MUSIC / BGM)
// ==========================================
let bgmAudio = null;

function initBGM() {
  bgmAudio = document.getElementById("bgm-music");
  if (!bgmAudio) return;

  // Set initial volume ke level yang nyaman (0.35) agar tidak terlalu bising
  bgmAudio.volume = 0.35;

  // Cek preferensi pengguna sebelumnya (default: hidup/tidak di-mute)
  const isMuted = localStorage.getItem("cerebro_bgm_muted") === "true";
  updateBGMUI(!isMuted && !bgmAudio.paused);

  if (!isMuted) {
    // Coba putar otomatis
    const playPromise = bgmAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        updateBGMUI(true);
      }).catch(() => {
        // Autoplay terblokir kebijakan browser, aktifkan pada interaksi pengguna pertama
        updateBGMUI(false);
        const autoStartOnInteraction = () => {
          if (localStorage.getItem("cerebro_bgm_muted") !== "true" && bgmAudio && bgmAudio.paused) {
            bgmAudio.play().then(() => {
              updateBGMUI(true);
            }).catch(() => { });
          }
          document.removeEventListener("click", autoStartOnInteraction);
          document.removeEventListener("keydown", autoStartOnInteraction);
          document.removeEventListener("touchstart", autoStartOnInteraction);
        };
        document.addEventListener("click", autoStartOnInteraction, { once: true });
        document.addEventListener("keydown", autoStartOnInteraction, { once: true });
        document.addEventListener("touchstart", autoStartOnInteraction, { once: true });
      });
    }
  } else {
    updateBGMUI(false);
  }
}

function toggleBGM() {
  if (!bgmAudio) {
    bgmAudio = document.getElementById("bgm-music");
    if (!bgmAudio) return;
  }

  if (bgmAudio.paused) {
    bgmAudio.play().then(() => {
      localStorage.setItem("cerebro_bgm_muted", "false");
      updateBGMUI(true);
      showToast("🎵 Musik latar diaktifkan", true);
    }).catch(err => {
      console.warn("Gagal memutar audio:", err);
    });
  } else {
    bgmAudio.pause();
    localStorage.setItem("cerebro_bgm_muted", "true");
    updateBGMUI(false);
    showToast("🔇 Musik latar dimatikan", true);
  }
}

function updateBGMUI(isPlaying) {
  // Update floating button
  const floatBtn = document.getElementById("btn-floating-music");
  const floatIcon = document.getElementById("floating-music-icon");
  const floatText = document.getElementById("floating-music-text");

  if (floatBtn) {
    if (isPlaying) {
      floatBtn.classList.remove("is-muted");
      floatBtn.classList.add("is-playing");
      if (floatIcon) floatIcon.textContent = "🔊";
      if (floatText) floatText.textContent = "Musik";
      floatBtn.title = "Matikan Musik Latar (Klik untuk jeda)";
    } else {
      floatBtn.classList.remove("is-playing");
      floatBtn.classList.add("is-muted");
      if (floatIcon) floatIcon.textContent = "🔇";
      if (floatText) floatText.textContent = "Mute";
      floatBtn.title = "Nyalakan Musik Latar (Klik untuk putar)";
    }
  }

  // Update sidebar action button
  const sideIcon = document.getElementById("sidebar-music-icon");
  const sideLabel = document.getElementById("sidebar-music-label");
  const sideBtn = document.getElementById("btn-music-toggle");
  if (sideIcon) sideIcon.textContent = isPlaying ? "🔊" : "🔇";
  if (sideLabel) sideLabel.textContent = isPlaying ? "Musik" : "Mute";
  if (sideBtn) {
    sideBtn.title = isPlaying ? "Matikan Musik Latar" : "Nyalakan Musik Latar";
  }

  // Update mobile pill button
  const mIcon = document.getElementById("m-music-icon");
  const mBtn = document.getElementById("m-btn-music");
  if (mIcon) mIcon.textContent = isPlaying ? "🔊" : "🔇";
  if (mBtn) {
    mBtn.title = isPlaying ? "Matikan Musik Latar" : "Nyalakan Musik Latar";
  }
}

// ==========================================
// EVENT LISTENERS & NAVIGASI
// ==========================================
function setupEventListeners() {
  // Tab Auth (Daftar Baru vs Masuk Kembali)
  const tabBtns = document.querySelectorAll(".auth-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      document.querySelectorAll(".auth-form-panel").forEach(p => p.classList.remove("active"));
      const panel = document.getElementById(targetId);
      if (panel) panel.classList.add("active");
    });
  });

  // Form Identitas Responden (Daftar Baru)
  const registerForm = document.getElementById("register-form");
  if (registerForm) {
    registerForm.addEventListener("submit", handleRegisterSubmit);
  }

  // Form Login Responden Lama (Masuk Kembali)
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }

  // Tombol Mode Siang & Malam (Theme Toggle)
  const btnThemeToggle = document.getElementById("btn-theme-toggle");
  if (btnThemeToggle) {
    btnThemeToggle.addEventListener("click", toggleTheme);
  }

  // Tombol Logout / Keluar Sesi
  document.getElementById("btn-logout").addEventListener("click", async () => {
    const yakin = await showCustomConfirm(
      "Akhiri Sesi Belajar",
      "Apakah Anda ingin mengakhiri sesi partisipan saat ini?",
      { confirmText: "Ya, Keluar", cancelText: "Tetap di Sini", type: "info", icon: "👋" }
    );
    if (yakin) {
      stopTimer();
      AppState.user = null;
      AppState.completedLevels = {};
      localStorage.removeItem("stroke_user_session");
      updateUIBadges();
      showView("view-login");
      if (registerForm) registerForm.reset();
      if (loginForm) loginForm.reset();
    }
  });

  // Navigasi Pilihan Game di Dashboard
  document.getElementById("btn-play-tts").addEventListener("click", () => openGameSelector("tts"));
  document.getElementById("btn-play-wordsearch").addEventListener("click", () => {
    openGameSelector("wordsearch");
  });

  // Navigasi Game Edukasi CerebroTeens
  const btnPlayMitos = document.getElementById("btn-play-mitos");
  if (btnPlayMitos) btnPlayMitos.addEventListener("click", openMythGame);

  const btnPlayKuis = document.getElementById("btn-play-kuis");
  if (btnPlayKuis) btnPlayKuis.addEventListener("click", openQuizGame);

  const btnPlayMemory = document.getElementById("btn-play-memory");
  if (btnPlayMemory) btnPlayMemory.addEventListener("click", openMemoryGame);

  const btnPlaySimulasi = document.getElementById("btn-play-simulasi");
  if (btnPlaySimulasi) btnPlaySimulasi.addEventListener("click", openFastSimulation);

  // Tombol Kembali
  document.getElementById("btn-back-to-dash").addEventListener("click", () => {
    showView("view-dashboard");
    renderDashboardStats();
  });
  const handleBackToLevels = () => {
    stopTimer();
    openGameSelector(AppState.currentGame);
  };

  const btnBackLevels = document.getElementById("btn-back-to-levels");
  if (btnBackLevels) btnBackLevels.addEventListener("click", handleBackToLevels);

  const btnBackLevelsWs = document.getElementById("btn-back-to-levels-ws");
  if (btnBackLevelsWs) btnBackLevelsWs.addEventListener("click", handleBackToLevels);

  const btnBackLevelsBottom = document.getElementById("btn-back-to-levels-bottom");
  if (btnBackLevelsBottom) btnBackLevelsBottom.addEventListener("click", handleBackToLevels);

  const btnBackLevelsWsBottom = document.getElementById("btn-back-to-levels-ws-bottom");
  if (btnBackLevelsWsBottom) btnBackLevelsWsBottom.addEventListener("click", handleBackToLevels);

  // Action Buttons TTS
  const btnCheckTts = document.getElementById("btn-check-tts");
  if (btnCheckTts) btnCheckTts.addEventListener("click", checkTTSAnswers);

  const btnResetTts = document.getElementById("btn-reset-tts");
  if (btnResetTts) {
    btnResetTts.addEventListener("click", async () => {
      const yakin = await showCustomConfirm(
        "Mulai Ulang Level",
        "Reset dan kosongkan kembali isian TTS pada level ini?",
        { confirmText: "Mulai Ulang", cancelText: "Batal", type: "warning" }
      );
      if (yakin) startTTSLevel(AppState.currentLevel);
    });
  }

  // Action Buttons Word Search
  const btnResetWs = document.getElementById("btn-reset-ws");
  if (btnResetWs) {
    btnResetWs.addEventListener("click", async () => {
      const yakin = await showCustomConfirm(
        "Acak Ulang Huruf",
        "Acak susunan grid dan mulai ulang level Cari Kata ini?",
        { confirmText: "Acak Ulang", cancelText: "Batal", type: "warning" }
      );
      if (yakin) startWordSearchLevel(AppState.currentLevel);
    });
  }

  // Modal Actions (Sukses)
  document.getElementById("btn-modal-next").addEventListener("click", handleModalNextLevel);
  document.getElementById("btn-modal-menu").addEventListener("click", () => {
    closeModal();
    openGameSelector(AppState.currentGame);
  });
  document.getElementById("btn-modal-home").addEventListener("click", () => {
    closeModal();
    showPortalChoice();
  });

  // Modal Actions (Timeout / Waktu Habis)
  document.getElementById("btn-timeout-retry").addEventListener("click", () => {
    closeTimeoutModal();
    if (AppState.currentGame === "tts") {
      startTTSLevel(AppState.currentLevel);
    } else {
      startWordSearchLevel(AppState.currentLevel);
    }
  });
  document.getElementById("btn-timeout-menu").addEventListener("click", () => {
    closeTimeoutModal();
    openGameSelector(AppState.currentGame);
  });
  document.getElementById("btn-timeout-home").addEventListener("click", () => {
    closeTimeoutModal();
    showPortalChoice();
  });
}

// ==========================================
// REGISTRASI & LOGIN RESPONDEN
// ==========================================
async function handleRegisterSubmit(e) {
  e.preventDefault();
  const nama = document.getElementById("reg-nama").value.trim();
  const password = document.getElementById("reg-password").value;
  const usia = document.getElementById("reg-usia").value;
  const jenisKelamin = document.getElementById("reg-gender").value;
  const sekolah = document.getElementById("reg-sekolah").value.trim();

  if (!nama || !password || !usia || !jenisKelamin || !sekolah) {
    showToast("Harap lengkapi semua data pendaftaran!", false);
    return;
  }

  const usiaNum = parseInt(usia, 10);
  if (isNaN(usiaNum) || usiaNum < 11 || usiaNum > 19) {
    showToast("Kategori usia responden remaja adalah antara 11 sampai 19 tahun.", "warning");
    return;
  }

  // Cek apakah nama sudah terdaftar sebelumnya
  const users = getAllUsersFromHistory();
  const existingUser = users.find(u => u.nama && u.nama.toLowerCase() === nama.toLowerCase());
  if (existingUser) {
    const lanjut = await showCustomConfirm(
      "Nama Sudah Terdaftar",
      `Nama "${nama}" sudah terdaftar di perangkat ini (ID: ${existingUser.id}).\nApakah Anda ingin memperbarui data profil akun ini?`,
      { confirmText: "Ya, Perbarui", cancelText: "Batal", type: "warning" }
    );
    if (!lanjut) return;
  }

  // Pertahankan ID lama jika memperbarui profil; jika akun baru, buat ID unik yang belum terpakai
  let idPeserta = existingUser && existingUser.id ? existingUser.id : "";
  if (!idPeserta) {
    do {
      idPeserta = "R-" + Math.floor(1000 + Math.random() * 9000);
    } while (users.some(u => u.id === idPeserta));
  }

  const userData = {
    nama,
    password,
    usia,
    jenisKelamin,
    sekolah,
    id: idPeserta,
    registeredAt: existingUser && existingUser.registeredAt ? existingUser.registeredAt : new Date().toISOString()
  };

  // Simpan sesi aktif dan pulihkan progres jika akun lama diperbarui
  AppState.user = userData;
  const savedProgress = localStorage.getItem(`stroke_progress_${userData.id}`);
  AppState.completedLevels = savedProgress ? JSON.parse(savedProgress) : {};
  saveUserSession(userData);
  saveUserToHistory(userData);
  updateUIBadges();

  // Kirim data partisipan langsung ke Google Sheets (termasuk kata sandi)
  postToGoogleSheet({
    action: "register",
    id: userData.id,
    nama: userData.nama,
    password: userData.password,
    kataSandi: userData.password,
    sandi: userData.password,
    usia: userData.usia,
    jenisKelamin: userData.jenisKelamin,
    gender: userData.jenisKelamin,
    sekolah: userData.sekolah,
    registeredAt: userData.registeredAt
  });

  // Langsung tampilkan modal pemberitahuan ID setelah beres daftar
  showRegistrationIdModal(userData);
}

function showRegistrationIdModal(userData) {
  const modal = document.getElementById("register-id-modal");
  const nameEl = document.getElementById("reg-success-name");
  const idEl = document.getElementById("reg-success-id");

  if (nameEl) nameEl.textContent = userData.nama;
  if (idEl) idEl.textContent = userData.id;

  if (modal) {
    modal.classList.add("active");
  } else {
    // Fallback bila modal tidak tersedia di DOM
    showCustomAlert(
      "🎉 Pendaftaran Berhasil!",
      `Halo ${userData.nama}, ID Peserta unik kamu adalah: ${userData.id}\nSimpan ID ini baik-baik untuk masuk kembali nanti.`,
      "success"
    );
    showView("view-portal-choice");
    updatePortalWelcome();
  }
}

function handleContinueFromRegModal() {
  const modal = document.getElementById("register-id-modal");
  if (modal) modal.classList.remove("active");
  showToast(`Selamat datang, ${AppState.user ? AppState.user.nama : "Teman"}!`, true);
  showView("view-portal-choice");
  updatePortalWelcome();
}

function copyRegisteredId() {
  const idEl = document.getElementById("reg-success-id");
  if (idEl) {
    const text = idEl.textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`ID ${text} berhasil disalin ke papan klip!`, true);
      }).catch(() => {
        showToast(`ID Peserta: ${text}`);
      });
    } else {
      showToast(`ID Peserta: ${text}`);
    }
  }
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const inputNama = document.getElementById("login-nama").value.trim();
  const inputPassword = document.getElementById("login-password").value;

  if (!inputNama || !inputPassword) {
    showToast("Silakan masukkan nama atau ID peserta dan kata sandi!", false);
    return;
  }

  const users = getAllUsersFromHistory();
  let found = users.find(u =>
    (u.nama && u.nama.toLowerCase() === inputNama.toLowerCase()) ||
    (u.id && u.id.toLowerCase() === inputNama.toLowerCase())
  );

  // Jika belum ada di riwayat lokal, periksa apakah ada di sesi terakhir
  if (!found) {
    try {
      const lastSession = JSON.parse(localStorage.getItem("stroke_user_session") || "{}");
      if (lastSession && ((lastSession.nama && lastSession.nama.toLowerCase() === inputNama.toLowerCase()) || (lastSession.id && lastSession.id.toLowerCase() === inputNama.toLowerCase()))) {
        found = lastSession;
        saveUserToHistory(found);
      }
    } catch (err) { }
  }

  // Jika belum ada di penyimpanan lokal, coba sinkronkan dari Google Sheets (lintas perangkat)
  if (!found && AppState.scriptUrl && AppState.scriptUrl.startsWith("http")) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);
      const resp = await fetch(`${AppState.scriptUrl}?action=users`, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (resp.ok) {
        const json = await resp.json();
        if (json && Array.isArray(json.data)) {
          const remoteRow = json.data.find(r => {
            const rId = String(r.ID_Peserta || r.id || "").trim();
            const rNama = String(r.Nama || r.nama || "").trim();
            return rId.toLowerCase() === inputNama.toLowerCase() || rNama.toLowerCase() === inputNama.toLowerCase();
          });
          if (remoteRow) {
            found = {
              id: String(remoteRow.ID_Peserta || remoteRow.id || "").trim(),
              nama: String(remoteRow.Nama || remoteRow.nama || "Partisipan").trim(),
              password: String(remoteRow.Kata_Sandi !== undefined ? remoteRow.Kata_Sandi : ""),
              usia: String(remoteRow.Usia || ""),
              jenisKelamin: String(remoteRow.Jenis_Kelamin || ""),
              sekolah: String(remoteRow.Sekolah || remoteRow.Asal_Sekolah_Kelas || "")
            };
            saveUserToHistory(found);
          }
        }
      }
    } catch (err) {
      console.warn("Sinkronisasi daftar akun cloud dilewati:", err);
    }
  }

  if (!found) {
    showToast(`Nama atau ID "${inputNama}" tidak ditemukan! Pastikan nama atau ID sudah terdaftar.`, false);
    return;
  }

  if (found.password && found.password !== "-" && String(found.password) !== inputPassword) {
    showToast("Kata sandi salah! Silakan periksa kembali kata sandi Anda.", false);
    return;
  }

  // Sukses login
  AppState.user = found;
  const savedProgress = localStorage.getItem(`stroke_progress_${found.id}`);
  AppState.completedLevels = savedProgress ? JSON.parse(savedProgress) : {};
  saveUserSession(found);
  updateUIBadges();
  showToast(`Selamat datang kembali, ${found.nama}! 👋`, true);

  // Kirim catatan riwayat login kembali ke Google Sheets
  postToGoogleSheet({
    action: "login",
    id: found.id,
    nama: found.nama,
    usia: found.usia,
    jenisKelamin: found.jenisKelamin,
    sekolah: found.sekolah,
    loginAt: new Date().toISOString()
  });

  showView("view-portal-choice");
  updatePortalWelcome();
}

// ==========================================
// GATEWAY PILIHAN PORTAL (SETELAH LOGIN)
// ==========================================
function showPortalChoice() {
  if (AppState.user) {
    showView("view-portal-choice");
    updatePortalWelcome();
  } else {
    showView("view-login");
  }
}

function enterGameTTS() {
  showView("view-dashboard");
  renderDashboardStats();
}

function enterSiagaStroke() {
  // Buka platform Siaga Stroke mandiri
  window.location.href = "siaga-stroke-vanilla/index.html";
}

function updatePortalWelcome() {
  const badge = document.getElementById("portal-welcome-badge");
  if (badge && AppState.user) {
    badge.textContent = `Hai, ${AppState.user.nama}! 👋`;
  }
}

function saveUserSession(userData) {
  localStorage.setItem("stroke_user_session", JSON.stringify(userData));
}

function saveUserToHistory(userData) {
  const users = getAllUsersFromHistory();
  const existingIdx = users.findIndex(u =>
    (u.nama && userData.nama && u.nama.toLowerCase() === userData.nama.toLowerCase()) ||
    u.id === userData.id
  );
  if (existingIdx >= 0) {
    users[existingIdx] = userData;
  } else {
    users.unshift(userData);
  }
  const trimmed = users.slice(0, 20);
  localStorage.setItem("stroke_all_users", JSON.stringify(trimmed));
}

function getAllUsersFromHistory() {
  try {
    const raw = localStorage.getItem("stroke_all_users");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    const initialUsers = [
      { id: "R-1001", nama: "Budi Santoso", password: "123", usia: "16", jenisKelamin: "Laki-laki", sekolah: "SMAN 1 Jakarta / XI MIPA 2" },
      { id: "R-1002", nama: "Siti Rahma", password: "123", usia: "17", jenisKelamin: "Perempuan", sekolah: "SMAN 3 Bandung / XII IPS 1" },
      { id: "R-1003", nama: "Ahmad Fauzi", password: "123", usia: "16", jenisKelamin: "Laki-laki", sekolah: "SMAN 1 Surabaya / XI IPA 1" }
    ];
    localStorage.setItem("stroke_all_users", JSON.stringify(initialUsers));
    return initialUsers;
  } catch (e) {
    return [];
  }
}

async function postToGoogleSheet(payload) {
  if (!AppState.scriptUrl || !AppState.scriptUrl.startsWith("http")) {
    console.log("Offline mode: Payload dicatat lokal", payload);
    return;
  }

  try {
    // Gunakan Content-Type text/plain agar browser tidak mengirim preflight OPTIONS yang sering gagal di Apps Script
    await fetch(AppState.scriptUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    console.log("Data berhasil dikirim ke Google Sheets.");
  } catch (err) {
    console.warn("Gagal mengirim data ke Google Sheets, disimpan secara lokal:", err);
  }
}

// ==========================================
// DASHBOARD & LEVEL SELECTOR
// ==========================================
function isLevelCompletedRecord(rec) {
  return Boolean(rec && rec.status !== "Timed Out" && rec.skor > 0);
}

function renderDashboardStats() {
  const ttsCompleted = Object.keys(AppState.completedLevels).filter(
    k => k.startsWith("tts_") && isLevelCompletedRecord(AppState.completedLevels[k])
  ).length;
  const wsCompleted = Object.keys(AppState.completedLevels).filter(
    k => k.startsWith("ws_") && isLevelCompletedRecord(AppState.completedLevels[k])
  ).length;

  document.getElementById("stat-tts-done").textContent = `${ttsCompleted}/4`;
  document.getElementById("stat-ws-done").textContent = `${wsCompleted}/4`;

  // Game Cari Kata dibuka penuh agar dapat langsung dites
  const wsCard = document.querySelector(".games-selection-grid .game-card:nth-child(2)");
  const wsBtn = document.getElementById("btn-play-wordsearch");
  if (wsCard && wsBtn) {
    wsCard.classList.remove("locked");
    wsBtn.innerHTML = `<span>Mulai Cari Kata</span><span>🎮</span>`;
    wsBtn.title = "Mainkan Game Cari Kata";
  }
}

function openGameSelector(gameType) {
  AppState.currentGame = gameType;
  showView("view-level-select");

  const titleEl = document.getElementById("level-selector-title");
  const descEl = document.getElementById("level-selector-desc");
  const listEl = document.getElementById("level-cards-container");
  listEl.innerHTML = "";

  const levels = gameType === "tts" ? STROKE_KNOWLEDGE.tts : STROKE_KNOWLEDGE.wordSearch;

  if (gameType === "tts") {
    titleEl.textContent = "Teka-Teki Silang: Wawasan Stroke";
    descEl.textContent = "Pilih level untuk menguji seberapa paham kamu tentang pencegahan stroke:";
  } else {
    titleEl.textContent = "Cari Kata: Detektif Stroke";
    descEl.textContent = "Pilih level untuk mencari kata-kata kunci penting seputar stroke:";
  }

  const keyPrefix = gameType === "tts" ? "tts" : "ws";

  levels.forEach((lvl, idx) => {
    const isDone = AppState.completedLevels[`${keyPrefix}_${lvl.level}`];
    const isCompleted = isLevelCompletedRecord(isDone);

    // Semua level dibuka langsung agar siap diuji kapan saja
    let isLocked = false;
    let lockReason = "";

    const card = document.createElement("div");
    card.className = `level-card ${isCompleted ? "completed" : ""} ${isLocked ? "locked" : ""}`;
    const timeLimitSec = AppState.levelTimeLimits[lvl.level] || 120;
    const timeLimitMinStr = `${Math.floor(timeLimitSec / 60)}m ${timeLimitSec % 60 ? (timeLimitSec % 60) + "s" : ""}`;

    card.innerHTML = `
      <div class="level-num-badge">${isLocked ? "🔒" : lvl.level}</div>
      <h4>${lvl.title}</h4>
      <div class="level-meta">
        <span>${gameType === "tts" ? lvl.clues.length + " Soal" : lvl.words.length + " Kata"} • ⏳ ${timeLimitMinStr}</span>
        <span>${isCompleted ? "Skor: " + isDone.skor : (isLocked ? lockReason : "Tersedia")}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      if (isLocked) {
        showToast(`🔒 ${lockReason}`, false);
        return;
      }
      if (gameType === "tts") {
        startTTSLevel(lvl.level);
      } else {
        startWordSearchLevel(lvl.level);
      }
    });
    listEl.appendChild(card);
  });
}

function recordLevel1StartTime(gameType) {
  const userId = AppState.user ? AppState.user.id : "ANON";
  const key = `stroke_lvl1_start_${userId}_${gameType}`;
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, Date.now().toString());
  }
}

function getLevel1StartTime(gameType) {
  const userId = AppState.user ? AppState.user.id : "ANON";
  const key = `stroke_lvl1_start_${userId}_${gameType}`;
  const val = localStorage.getItem(key);
  if (val) return parseInt(val, 10);

  // Jika belum ada catatan klik buka (misal responden langsung selesai tanpa reload), ambil dari timestamp level 1 jika ada
  const lvl1Done = AppState.completedLevels[`${gameType}_1`];
  if (lvl1Done && lvl1Done.timestamp) {
    const parsed = new Date(lvl1Done.timestamp).getTime();
    if (!isNaN(parsed)) {
      localStorage.setItem(key, parsed.toString());
      return parsed;
    }
  }
  return null;
}

// ==========================================
// TIMER ENGINE (HITUNGAN MUNDUR BERDASARKAN LEVEL)
// ==========================================
function startTimer(timerElementId, boxElementId) {
  stopTimer();

  // Dapatkan jatah waktu sesuai level (Level 1: 180s, Level 2: 150s, Level 3: 120s, Level 4: 90s)
  const initialSeconds = AppState.levelTimeLimits[AppState.currentLevel] || 120;
  AppState.initialTimeSeconds = initialSeconds;
  AppState.timerSeconds = initialSeconds;

  const el = document.getElementById(timerElementId);
  const box = document.getElementById(boxElementId);

  if (box) {
    box.classList.remove("timer-warning", "timer-danger");
  }

  updateTimerDisplay(el, box, AppState.timerSeconds);

  AppState.gameTimer = setInterval(() => {
    AppState.timerSeconds--;
    updateTimerDisplay(el, box, AppState.timerSeconds);

    if (AppState.timerSeconds <= 0) {
      stopTimer();
      handleTimeOut();
    }
  }, 1000);
}

function updateTimerDisplay(el, box, seconds) {
  if (!el) return;
  const clamped = Math.max(0, seconds);
  const m = Math.floor(clamped / 60).toString().padStart(2, "0");
  const s = (clamped % 60).toString().padStart(2, "0");
  el.textContent = `${m}:${s}`;

  if (box) {
    if (clamped <= 20) {
      box.classList.add("timer-danger");
      box.classList.remove("timer-warning");
    } else if (clamped <= 45) {
      box.classList.add("timer-warning");
      box.classList.remove("timer-danger");
    } else {
      box.classList.remove("timer-warning", "timer-danger");
    }
  }
}

function resumeTimer(timerElementId, boxElementId) {
  stopTimer();
  if (AppState.timerSeconds <= 0) return;

  const el = document.getElementById(timerElementId);
  const box = document.getElementById(boxElementId);
  updateTimerDisplay(el, box, AppState.timerSeconds);

  AppState.gameTimer = setInterval(() => {
    AppState.timerSeconds--;
    updateTimerDisplay(el, box, AppState.timerSeconds);

    if (AppState.timerSeconds <= 0) {
      stopTimer();
      handleTimeOut();
    }
  }, 1000);
}

function stopTimer() {
  if (AppState.gameTimer) {
    clearInterval(AppState.gameTimer);
    AppState.gameTimer = null;
  }
}

function handleTimeOut() {
  if (AppState.currentGame === "tts") {
    handleTTSTimeout();
  } else {
    handleWordSearchTimeout();
  }
}

// ==========================================
// GAME 1: TEKA-TEKI SILANG (TTS)
// ==========================================
function startTTSLevel(levelNum) {
  AppState.currentLevel = levelNum;

  // Catat jam pertama kali Level 1 dibuka untuk patokan 24 jam level berikutnya
  if (levelNum === 1) {
    recordLevel1StartTime("tts");
  }

  showView("view-tts-game");
  startTimer("tts-timer", "tts-timer-box");

  const levelData = STROKE_KNOWLEDGE.tts.find(l => l.level === levelNum);
  document.getElementById("tts-level-title").textContent = levelData.title;
  document.getElementById("tts-fact-badge").textContent = "💡 " + levelData.factBadge;

  // Build Matrix
  const size = levelData.gridSize;
  const grid = Array.from({ length: size }, () => Array(size).fill(null));

  levelData.clues.forEach(clue => {
    const letters = clue.answer.toUpperCase().split("");
    let r = clue.row;
    let c = clue.col;
    for (let i = 0; i < letters.length; i++) {
      if (!grid[r][c]) {
        grid[r][c] = {
          char: letters[i],
          number: (i === 0) ? String(clue.number) : null,
          clues: [clue.id]
        };
      } else {
        if (i === 0) {
          if (!grid[r][c].number) {
            grid[r][c].number = String(clue.number);
          } else if (!String(grid[r][c].number).split("/").includes(String(clue.number))) {
            grid[r][c].number = `${grid[r][c].number}/${clue.number}`;
          }
        }
        grid[r][c].clues.push(clue.id);
      }
      if (clue.direction === "across") c++;
      else r++;
    }
  });

  AppState.ttsGrid = grid;
  AppState.ttsActiveCell = null;
  AppState.ttsActiveClue = null;
  AppState.ttsJustFocused = false;
  renderTTSGrid(grid, size, levelData.clues);
  renderTTSClues(levelData.clues);
}

function renderTTSGrid(grid, size, clues) {
  const container = document.getElementById("tts-grid-board");
  container.innerHTML = "";

  // Hitung ukuran sel responsif agar pas di layar kecil dan tidak terpotong
  const screenW = window.innerWidth;
  const availW = Math.min(screenW - 28, 540);
  const gapSize = screenW <= 480 ? 1.5 : (screenW <= 768 ? 2 : 3);
  const calculatedCell = Math.floor((availW - (size * gapSize) - 12) / size);
  const cellSize = Math.max(19, Math.min(screenW <= 480 ? 30 : (screenW <= 768 ? 34 : 40), calculatedCell));

  container.style.setProperty("--cell-size", `${cellSize}px`);
  container.style.gridTemplateColumns = `repeat(${size}, ${cellSize}px)`;

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const cellData = grid[r][c];
      const cell = document.createElement("div");
      cell.className = "tts-cell";
      cell.dataset.row = r;
      cell.dataset.col = c;

      if (!cellData) {
        cell.classList.add("empty");
      } else {
        if (cellData.number) {
          const numSpan = document.createElement("span");
          numSpan.className = "tts-number";
          numSpan.textContent = cellData.number;
          cell.appendChild(numSpan);
        }

        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 2;
        input.autocomplete = "off";
        input.className = "tts-input";
        input.dataset.row = r;
        input.dataset.col = c;

        input.addEventListener("focus", () => onTTSCellFocus(r, c, cellData));
        input.addEventListener("click", () => onTTSCellClick(r, c, cellData));
        input.addEventListener("keydown", (e) => onTTSKeyDown(e, r, c, size));
        input.addEventListener("input", (e) => onTTSInput(e, r, c, size));

        cell.appendChild(input);
      }
      container.appendChild(cell);
    }
  }
}

function renderTTSClues(clues) {
  const acrossList = document.getElementById("tts-clues-across");
  const downList = document.getElementById("tts-clues-down");
  acrossList.innerHTML = "";
  downList.innerHTML = "";

  clues.forEach(clue => {
    const item = document.createElement("div");
    item.className = "clue-item";
    item.id = `clue-item-${clue.id}`;
    item.innerHTML = `<span class="clue-num">${clue.number}.</span> ${clue.question} (${clue.answer.length} huruf)`;
    item.addEventListener("click", () => focusTTSClue(clue));

    if (clue.direction === "across") {
      acrossList.appendChild(item);
    } else {
      downList.appendChild(item);
    }
  });
}

function focusTTSClue(clue) {
  AppState.ttsActiveClue = clue;
  AppState.ttsActiveDirection = clue.direction;

  // Highlight clue di samping
  document.querySelectorAll(".clue-item").forEach(el => el.classList.remove("active"));
  const item = document.getElementById(`clue-item-${clue.id}`);
  if (item) item.classList.add("active");

  // Focus input awal kata
  const input = document.querySelector(`.tts-input[data-row="${clue.row}"][data-col="${clue.col}"]`);
  if (input) input.focus();
}

function onTTSCellFocus(r, c, cellData) {
  const prev = AppState.ttsActiveCell;
  AppState.ttsJustFocused = !prev || prev.r !== r || prev.c !== c;
  AppState.ttsActiveCell = { r, c };
  highlightActiveTTSWord(r, c, cellData);
}

function onTTSCellClick(r, c, cellData) {
  if (AppState.ttsJustFocused) {
    AppState.ttsJustFocused = false;
    return;
  }
  // Jika kotak yang sudah aktif diklik kembali dan memiliki persilangan mendatar & menurun, toggle arahnya
  if (cellData && cellData.clues && cellData.clues.length > 1) {
    AppState.ttsActiveDirection = (AppState.ttsActiveDirection === "across") ? "down" : "across";
    highlightActiveTTSWord(r, c, cellData);
  }
}

function highlightActiveTTSWord(r, c, cellData) {
  document.querySelectorAll(".tts-cell").forEach(el => el.classList.remove("selected", "active-word"));

  // Pilih clue yang cocok dengan arah saat ini
  const levelData = STROKE_KNOWLEDGE.tts.find(l => l.level === AppState.currentLevel);
  const matchingClues = levelData.clues.filter(cl => cellData.clues.includes(cl.id));

  let clueToHighlight = matchingClues.find(cl => cl.direction === AppState.ttsActiveDirection) || matchingClues[0];

  if (clueToHighlight) {
    AppState.ttsActiveClue = clueToHighlight;
    AppState.ttsActiveDirection = clueToHighlight.direction;

    document.querySelectorAll(".clue-item").forEach(el => el.classList.remove("active"));
    const activeItem = document.getElementById(`clue-item-${clueToHighlight.id}`);
    if (activeItem) activeItem.classList.add("active");

    let cr = clueToHighlight.row;
    let cc = clueToHighlight.col;
    for (let i = 0; i < clueToHighlight.answer.length; i++) {
      const cellEl = document.querySelector(`.tts-cell[data-row="${cr}"][data-col="${cc}"]`);
      if (cellEl) cellEl.classList.add("active-word");
      if (clueToHighlight.direction === "across") cc++;
      else cr++;
    }
  }

  const curCell = document.querySelector(`.tts-cell[data-row="${r}"][data-col="${c}"]`);
  if (curCell) curCell.classList.add("selected");
}

function advanceTTSFocus(r, c) {
  if (!AppState.ttsActiveClue) return;
  let nextR = r;
  let nextC = c;
  if (AppState.ttsActiveDirection === "across") nextC++;
  else nextR++;

  const nextInput = document.querySelector(`.tts-input[data-row="${nextR}"][data-col="${nextC}"]`);
  if (nextInput) nextInput.focus();
}

function onTTSInput(e, r, c, size) {
  const raw = (e.data ? e.data.slice(-1) : e.target.value.slice(-1)).toUpperCase().replace(/[^A-Z]/g, "");
  e.target.value = raw;

  if (raw) {
    advanceTTSFocus(r, c);
  }
}

function onTTSKeyDown(e, r, c, size) {
  if (/^[a-zA-Z]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    e.target.value = e.key.toUpperCase();
    advanceTTSFocus(r, c);
    return;
  }
  if (e.key === "Backspace") {
    if (e.target.value) {
      e.preventDefault();
      e.target.value = "";
    } else {
      let prevR = r;
      let prevC = c;
      if (AppState.ttsActiveDirection === "across") prevC--;
      else prevR--;

      const prevInput = document.querySelector(`.tts-input[data-row="${prevR}"][data-col="${prevC}"]`);
      if (prevInput) prevInput.focus();
    }
  } else if (e.key === "ArrowRight") {
    const next = document.querySelector(`.tts-input[data-row="${r}"][data-col="${c + 1}"]`);
    if (next) next.focus();
  } else if (e.key === "ArrowLeft") {
    const prev = document.querySelector(`.tts-input[data-row="${r}"][data-col="${c - 1}"]`);
    if (prev) prev.focus();
  } else if (e.key === "ArrowDown") {
    const down = document.querySelector(`.tts-input[data-row="${r + 1}"][data-col="${c}"]`);
    if (down) down.focus();
  } else if (e.key === "ArrowUp") {
    const up = document.querySelector(`.tts-input[data-row="${r - 1}"][data-col="${c}"]`);
    if (up) up.focus();
  }
}

async function checkTTSAnswers() {
  // Jeda timer sementara saat modal konfirmasi tampil agar tidak bentrok timeout di belakang layar
  const timerWasActive = Boolean(AppState.gameTimer);
  stopTimer();

  const isConfirmed = await showCustomConfirm(
    "Kumpulkan Jawaban TTS",
    "Yakin nih mau periksa dan kumpulin jawaban Teka-Teki Silang kamu sekarang?",
    { confirmText: "Periksa Jawaban", cancelText: "Lanjut Mengerjakan", type: "info", icon: "📝" }
  );
  if (!isConfirmed) {
    if (timerWasActive && AppState.timerSeconds > 0) {
      resumeTimer("tts-timer", "tts-timer-box");
    }
    return;
  }

  const levelData = STROKE_KNOWLEDGE.tts.find(l => l.level === AppState.currentLevel);
  let correctWordsCount = 0;
  let allCorrect = true;

  levelData.clues.forEach(clue => {
    let r = clue.row;
    let c = clue.col;
    let userWord = "";
    const cellsToStyle = [];

    for (let i = 0; i < clue.answer.length; i++) {
      const input = document.querySelector(`.tts-input[data-row="${r}"][data-col="${c}"]`);
      userWord += (input ? input.value.toUpperCase() : "");
      cellsToStyle.push(document.querySelector(`.tts-cell[data-row="${r}"][data-col="${c}"]`));
      if (clue.direction === "across") c++;
      else r++;
    }

    if (userWord === clue.answer.toUpperCase()) {
      correctWordsCount++;
      cellsToStyle.forEach(cEl => {
        if (cEl) cEl.classList.add("correct-letter");
      });
      const clueItem = document.getElementById(`clue-item-${clue.id}`);
      if (clueItem) clueItem.classList.add("solved");
    } else {
      allCorrect = false;
    }
  });

  const totalWords = levelData.clues.length;
  const score = Math.round((correctWordsCount / totalWords) * 100);
  const timeSpent = Math.max(1, AppState.initialTimeSeconds - AppState.timerSeconds);
  const status = allCorrect ? "Completed" : "Submitted";

  // Nonaktifkan semua input TTS agar permainan benar-benar berhenti
  document.querySelectorAll(".tts-input").forEach(inp => {
    inp.disabled = true;
  });

  saveLevelResult("tts", AppState.currentLevel, score, correctWordsCount, totalWords, status, timeSpent);

  const titleModal = allCorrect ? "Keren Banget! Jawabanmu Sempurna!" : "Sip! Sesi TTS Selesai!";
  const msgModal = allCorrect
    ? `Mantap! Kamu berhasil memecahkan semua teka-teki silang di level ${levelData.title}.`
    : `Permainan selesai! Kamu berhasil menjawab benar ${correctWordsCount} dari ${totalWords} kata (Skor: ${score}).`;

  showSuccessModal(titleModal, msgModal, score, timeSpent, levelData.clues[0].explanation);
}

// ==========================================
// GAME 2: CARI KATA (WORD SEARCH)
// ==========================================
function startWordSearchLevel(levelNum) {
  AppState.currentLevel = levelNum;

  // Catat jam pertama kali Level 1 dibuka untuk patokan 24 jam level berikutnya
  if (levelNum === 1) {
    recordLevel1StartTime("ws");
  }

  showView("view-wordsearch-game");
  startTimer("ws-timer", "ws-timer-box");

  const levelData = STROKE_KNOWLEDGE.wordSearch.find(l => l.level === levelNum);
  document.getElementById("ws-level-title").textContent = levelData.title;
  document.getElementById("ws-fact-badge").textContent = "💡 " + levelData.factBadge;

  AppState.wsFoundWords = [];
  AppState.wsGridSize = levelData.gridSize;

  generateWordSearchGrid(levelData);
  renderWordSearchBoard();
  renderWordSearchTargetList(levelData.words);
}

function generateWordSearchGrid(levelData) {
  const size = levelData.gridSize;
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  // 8 Arah penempatan lengkap (Horizontal, Vertikal, Diagonal - maju & mundur)
  const directions = [
    { dr: 0, dc: 1, name: "horizontal-right" },
    { dr: 0, dc: -1, name: "horizontal-left" },
    { dr: 1, dc: 0, name: "vertical-down" },
    { dr: -1, dc: 0, name: "vertical-up" },
    { dr: 1, dc: 1, name: "diagonal-down-right" },
    { dr: -1, dc: -1, name: "diagonal-up-left" },
    { dr: 1, dc: -1, name: "diagonal-down-left" },
    { dr: -1, dc: 1, name: "diagonal-up-right" }
  ];

  let grid = [];
  let successfulPlacement = false;
  let overallAttempts = 0;

  // Lakukan percobaan pembentukan grid lengkap jika terjadi kebuntuan (collision)
  while (!successfulPlacement && overallAttempts < 50) {
    overallAttempts++;
    grid = Array.from({ length: size }, () => Array(size).fill(""));

    // Acak urutan kata yang akan dipasang (Fisher-Yates shuffle)
    const shuffledWords = [...levelData.words].sort(() => Math.random() - 0.5);
    let allPlaced = true;

    for (const wObj of shuffledWords) {
      const word = wObj.word.toUpperCase();
      let placed = false;
      let wordAttempts = 0;

      // Kumpulkan semua posisi dan arah yang mungkin lalu acak secara menyeluruh
      const allPossiblePositions = [];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          for (const dir of directions) {
            const endR = r + dir.dr * (word.length - 1);
            const endC = c + dir.dc * (word.length - 1);
            if (endR >= 0 && endR < size && endC >= 0 && endC < size) {
              allPossiblePositions.push({ r, c, dir });
            }
          }
        }
      }

      // Acak urutan penempatan kandidat
      allPossiblePositions.sort(() => Math.random() - 0.5);

      for (const pos of allPossiblePositions) {
        wordAttempts++;
        let canPlace = true;

        for (let i = 0; i < word.length; i++) {
          const checkR = pos.r + i * pos.dir.dr;
          const checkC = pos.c + i * pos.dir.dc;
          const currentCell = grid[checkR][checkC];

          if (currentCell !== "" && currentCell !== word[i]) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          for (let i = 0; i < word.length; i++) {
            grid[pos.r + i * pos.dir.dr][pos.c + i * pos.dir.dc] = word[i];
          }
          placed = true;
          break;
        }
      }

      if (!placed) {
        allPlaced = false;
        break; // Ulangi dari awal jika satu kata tidak muat
      }
    }

    if (allPlaced) {
      successfulPlacement = true;
    }
  }

  // Isi seluruh sel sisa yang kosong dengan huruf acak A-Z
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (grid[r][c] === "") {
        grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
  }

  AppState.wsGrid = grid;
}

function renderWordSearchBoard() {
  const board = document.getElementById("ws-grid-board");
  board.innerHTML = "";
  const size = AppState.wsGridSize;

  // Hitung ukuran sel responsif agar pas di layar kecil dan tidak terpotong
  const screenW = window.innerWidth;
  const availW = Math.min(screenW - 28, 540);
  const gapSize = screenW <= 480 ? 2 : (screenW <= 768 ? 3 : 4);
  const calculatedCell = Math.floor((availW - (size * gapSize) - 12) / size);
  const cellSize = Math.max(19, Math.min(screenW <= 480 ? 30 : (screenW <= 768 ? 34 : 40), calculatedCell));

  board.style.setProperty("--cell-size", `${cellSize}px`);
  board.style.gridTemplateColumns = `repeat(${size}, ${cellSize}px)`;

  for (let r = 0; r < AppState.wsGridSize; r++) {
    for (let c = 0; c < AppState.wsGridSize; c++) {
      const cell = document.createElement("div");
      cell.className = "ws-cell";
      cell.textContent = AppState.wsGrid[r][c];
      cell.dataset.row = r;
      cell.dataset.col = c;

      // Event Mouse
      cell.addEventListener("mousedown", () => onWSStartSelect(r, c));
      cell.addEventListener("mouseenter", () => onWSEnterSelect(r, c));
      board.appendChild(cell);
    }
  }

  // Handle Touch Events untuk layar smartphone / tablet (pasang sekali agar tidak menumpuk saat ganti/ulang level)
  if (!board.dataset.touchBound) {
    board.dataset.touchBound = "true";

    board.addEventListener("touchstart", (e) => {
      const touch = e.touches[0];
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      if (target && target.classList.contains("ws-cell")) {
        e.preventDefault();
        const r = parseInt(target.dataset.row, 10);
        const c = parseInt(target.dataset.col, 10);
        onWSStartSelect(r, c);
      }
    }, { passive: false });

    board.addEventListener("touchmove", (e) => {
      if (!AppState.wsIsSelecting) return;
      const touch = e.touches[0];
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      if (target && target.classList.contains("ws-cell")) {
        e.preventDefault();
        const r = parseInt(target.dataset.row, 10);
        const c = parseInt(target.dataset.col, 10);
        onWSEnterSelect(r, c);
      }
    }, { passive: false });

    board.addEventListener("touchend", () => {
      if (AppState.wsIsSelecting) {
        onWSEndSelect();
      }
    });
  }

  // Handle Mouse Up di luar atau di dalam grid
  document.onmouseup = onWSEndSelect;
}

function renderWordSearchTargetList(words) {
  const list = document.getElementById("ws-words-list");
  list.innerHTML = "";

  if (AppState.wsFoundWords.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.id = "ws-empty-state";
    emptyState.style.cssText = "padding: 16px 12px; text-align: center; color: #94a3b8; font-size: 0.82rem; border: 1px dashed rgba(255,255,255,0.15); border-radius: 8px;";
    emptyState.textContent = "Belum ada kata yang ditemukan. Cari kata-kata penting seputar materi level ini di dalam kisi huruf!";
    list.appendChild(emptyState);
  } else {
    AppState.wsFoundWords.forEach(foundWord => {
      const matched = words.find(w => w.word.toUpperCase() === foundWord);
      addFoundWordCard(foundWord, matched ? matched.hint : "");
    });
  }

  updateWSFoundCount();
}

function addFoundWordCard(wordText, hintText) {
  const list = document.getElementById("ws-words-list");
  const emptyState = document.getElementById("ws-empty-state");
  if (emptyState) emptyState.remove();

  if (document.getElementById(`ws-target-${wordText}`)) return;

  const card = document.createElement("div");
  card.className = "target-word-card found";
  card.id = `ws-target-${wordText}`;
  card.innerHTML = `
    <div>
      <span class="word-text">${wordText}</span>
      <span class="word-hint">${hintText}</span>
    </div>
    <span class="status-icon">✓</span>
  `;
  list.appendChild(card);
}

function updateWSFoundCount() {
  const levelData = STROKE_KNOWLEDGE.wordSearch.find(l => l.level === AppState.currentLevel);
  document.getElementById("ws-found-count").textContent = `${AppState.wsFoundWords.length}/${levelData.words.length}`;
}

function onWSStartSelect(r, c) {
  if (AppState.timerSeconds <= 0) return;
  AppState.wsIsSelecting = true;
  AppState.wsSelectionStart = { r, c };
  AppState.wsSelectedCells = [{ r, c }];
  updateWSSelectionStyles();
}

function onWSEnterSelect(r, c) {
  if (!AppState.wsIsSelecting || !AppState.wsSelectionStart) return;

  const startR = AppState.wsSelectionStart.r;
  const startC = AppState.wsSelectionStart.c;

  // Tentukan garis lurus (horizontal, vertical, diagonal)
  const dR = r - startR;
  const dC = c - startC;

  const stepR = dR === 0 ? 0 : dR > 0 ? 1 : -1;
  const stepC = dC === 0 ? 0 : dC > 0 ? 1 : -1;

  if (dR === 0 || dC === 0 || Math.abs(dR) === Math.abs(dC)) {
    const len = Math.max(Math.abs(dR), Math.abs(dC));
    AppState.wsSelectedCells = [];
    for (let i = 0; i <= len; i++) {
      AppState.wsSelectedCells.push({
        r: startR + i * stepR,
        c: startC + i * stepC
      });
    }
    updateWSSelectionStyles();
  }
}

function updateWSSelectionStyles() {
  document.querySelectorAll(".ws-cell").forEach(el => el.classList.remove("selecting"));
  AppState.wsSelectedCells.forEach(cell => {
    const el = document.querySelector(`.ws-cell[data-row="${cell.r}"][data-col="${cell.c}"]`);
    if (el) el.classList.add("selecting");
  });
}

function onWSEndSelect() {
  if (!AppState.wsIsSelecting) return;
  AppState.wsIsSelecting = false;

  const word = AppState.wsSelectedCells.map(c => AppState.wsGrid[c.r][c.c]).join("");
  const wordReversed = word.split("").reverse().join("");

  const levelData = STROKE_KNOWLEDGE.wordSearch.find(l => l.level === AppState.currentLevel);
  const matched = levelData.words.find(w => w.word.toUpperCase() === word || w.word.toUpperCase() === wordReversed);

  if (matched && !AppState.wsFoundWords.includes(matched.word.toUpperCase())) {
    const foundWord = matched.word.toUpperCase();
    AppState.wsFoundWords.push(foundWord);

    // Tandai permanen cell yang ditemukan
    AppState.wsSelectedCells.forEach(c => {
      const el = document.querySelector(`.ws-cell[data-row="${c.r}"][data-col="${c.c}"]`);
      if (el) el.classList.add("found");
    });

    // Tambahkan kata ke daftar kata yang ditemukan beserta penjelasannya
    addFoundWordCard(foundWord, matched.hint);

    updateWSFoundCount();
    showToast(`Asik! Ketemu kata: "${foundWord}"! 🎉`);

    // Cek kemenangan level
    if (AppState.wsFoundWords.length === levelData.words.length) {
      stopTimer();
      const score = 100;
      const timeSpent = AppState.initialTimeSeconds - AppState.timerSeconds;
      saveLevelResult("wordsearch", AppState.currentLevel, score, levelData.words.length, levelData.words.length, "Completed", timeSpent);
      showSuccessModal("Selamat! Cari Kata Tuntas!", `Keren! Semua kata seputar materi stroke di level ${levelData.title} berhasil kamu temukan!`, score, timeSpent, matched.hint);
    }
  }

  // Clear selection styles
  document.querySelectorAll(".ws-cell").forEach(el => el.classList.remove("selecting"));
  AppState.wsSelectedCells = [];
}

// ==========================================
// SIMPAN PROGRESS & MODAL EDUKASI
// ==========================================
function saveLevelResult(gameType, levelNum, score, benar, total, status, durationSec) {
  const actualDuration = durationSec !== undefined ? durationSec : (AppState.initialTimeSeconds - AppState.timerSeconds);
  const key = `${gameType === "tts" ? "tts" : "ws"}_${levelNum}`;
  const res = {
    game: gameType.toUpperCase(),
    level: levelNum,
    skor: score,
    waktu: actualDuration,
    benar,
    total,
    status,
    timestamp: new Date().toISOString()
  };

  // Simpan progres terbaik ke LocalStorage (jangan timpa level yang sudah selesai / skor lebih tinggi dengan Timeout atau skor rendah)
  const prev = AppState.completedLevels[key];
  if (status !== "Timed Out" && score > 0) {
    if (!prev || score >= (prev.skor || 0) || status === "Completed") {
      AppState.completedLevels[key] = res;
    }
  }

  if (AppState.user && AppState.user.id) {
    localStorage.setItem(`stroke_progress_${AppState.user.id}`, JSON.stringify(AppState.completedLevels));
    localStorage.setItem("stroke_completed_levels", JSON.stringify(AppState.completedLevels));
  }

  // Sync langsung ke Google Sheets (Data tersimpan di spreadsheet)
  postToGoogleSheet({
    action: "saveScore",
    id: AppState.user ? AppState.user.id : "ANON",
    nama: AppState.user ? AppState.user.nama : "Anonim",
    game: res.game,
    level: "Level " + res.level,
    skor: res.skor,
    waktu: res.waktu,
    benar: res.benar,
    total: res.total,
    status: res.status,
    catatan: `${res.benar}/${res.total} kata terselesaikan (${res.waktu} detik)`
  });
}

function showSuccessModal(title, message, score, timeSec, takeaway) {
  const modal = document.getElementById("success-modal");
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-message").textContent = message;
  document.getElementById("modal-score").textContent = score;

  const m = Math.floor(timeSec / 60).toString().padStart(2, "0");
  const s = (timeSec % 60).toString().padStart(2, "0");
  document.getElementById("modal-time").textContent = `${m}:${s}`;
  document.getElementById("modal-takeaway").textContent = "Poin Edukasi Penting: " + takeaway;

  const nextBtn = document.getElementById("btn-modal-next");
  if (AppState.currentLevel < 4) {
    const levelsList = AppState.currentGame === "tts" ? STROKE_KNOWLEDGE.tts : STROKE_KNOWLEDGE.wordSearch;
    const nextLvlObj = levelsList.find(l => l.level === AppState.currentLevel + 1);
    const nextLabel = nextLvlObj ? nextLvlObj.title : `Level ${AppState.currentLevel + 1}`;
    nextBtn.style.display = "block";
    nextBtn.textContent = `Lanjut ke ${nextLabel} ➔`;
  } else {
    nextBtn.style.display = "none";
  }

  modal.classList.add("active");
}

function closeModal() {
  document.getElementById("success-modal").classList.remove("active");
}

function handleModalNextLevel() {
  closeModal();
  if (AppState.currentLevel < 4) {
    if (AppState.currentGame === "tts") {
      startTTSLevel(AppState.currentLevel + 1);
    } else {
      startWordSearchLevel(AppState.currentLevel + 1);
    }
  } else {
    openGameSelector(AppState.currentGame);
  }
}

// ==========================================
// PENANGANAN WAKTU HABIS (TIMEOUT / GAME OVER)
// ==========================================
function handleTTSTimeout() {
  // Nonaktifkan input agar tidak bisa diisi lagi setelah waktu habis
  document.querySelectorAll(".tts-input").forEach(inp => {
    inp.disabled = true;
  });

  const levelData = STROKE_KNOWLEDGE.tts.find(l => l.level === AppState.currentLevel);
  let correctWordsCount = 0;

  levelData.clues.forEach(clue => {
    let r = clue.row;
    let c = clue.col;
    let userWord = "";

    for (let i = 0; i < clue.answer.length; i++) {
      const input = document.querySelector(`.tts-input[data-row="${r}"][data-col="${c}"]`);
      userWord += (input ? input.value.toUpperCase() : "");
      if (clue.direction === "across") c++;
      else r++;
    }

    if (userWord === clue.answer.toUpperCase()) {
      correctWordsCount++;
    }
  });

  const totalWords = levelData.clues.length;
  const score = Math.round((correctWordsCount / totalWords) * 100);

  saveLevelResult("tts", AppState.currentLevel, score, correctWordsCount, totalWords, "Timed Out", AppState.initialTimeSeconds);
  showTimeoutModal(score, `${correctWordsCount}/${totalWords} kata`);
}

function handleWordSearchTimeout() {
  const levelData = STROKE_KNOWLEDGE.wordSearch.find(l => l.level === AppState.currentLevel);
  const found = AppState.wsFoundWords.length;
  const total = levelData.words.length;
  const score = Math.round((found / total) * 100);

  saveLevelResult("wordsearch", AppState.currentLevel, score, found, total, "Timed Out", AppState.initialTimeSeconds);
  showTimeoutModal(score, `${found}/${total} kata`);
}

function showTimeoutModal(score, solvedText) {
  const modal = document.getElementById("timeout-modal");
  document.getElementById("timeout-score").textContent = score;
  document.getElementById("timeout-solved").textContent = solvedText;
  modal.classList.add("active");
}

function closeTimeoutModal() {
  document.getElementById("timeout-modal").classList.remove("active");
}

// ==========================================
// INTEGRASI SIAGA STROKE: MITOS VS FAKTA
// ==========================================
let ctCurrentMythIdx = 0;
let ctMythScore = 0;
let ctMythAnswered = false;

function openMythGame() {
  ctCurrentMythIdx = 0;
  ctMythScore = 0;
  ctMythAnswered = false;
  showView("view-mitos-fakta");
  ctRenderMythCard();
}

function ctRenderMythCard() {
  const list = STROKE_KNOWLEDGE.mythsFacts || [];
  if (list.length === 0) return;

  ctMythAnswered = false;
  const item = list[ctCurrentMythIdx];
  document.getElementById("ct-myth-counter").textContent = `Pernyataan ${ctCurrentMythIdx + 1} dari ${list.length}`;
  document.getElementById("ct-myth-score").textContent = `Skor: ${ctMythScore}`;
  document.getElementById("ct-myth-statement").textContent = `"${item.statement}"`;

  const feedback = document.getElementById("ct-myth-feedback");
  feedback.style.display = "none";

  const nextMythBtn = document.getElementById("ct-btn-myth-next");
  if (nextMythBtn) {
    nextMythBtn.textContent = (ctCurrentMythIdx === list.length - 1)
      ? "Lihat Hasil Akhir 🏆"
      : "Pernyataan Berikutnya →";
  }
}

function ctAnswerMyth(userSaidFact) {
  if (ctMythAnswered) return; // Cegah klik ganda pada pernyataan yang sama
  ctMythAnswered = true;

  const list = STROKE_KNOWLEDGE.mythsFacts || [];
  const item = list[ctCurrentMythIdx];
  const isCorrect = userSaidFact === item.isFact;
  const feedback = document.getElementById("ct-myth-feedback");

  feedback.style.display = "block";
  if (isCorrect) {
    ctMythScore += 20;
    feedback.style.background = "rgba(16, 185, 129, 0.15)";
    feedback.style.color = "#10b981";
    feedback.innerHTML = `<strong>🎉 Jawabanmu Benar! (${item.tag})</strong><br>${item.explanation}`;
  } else {
    feedback.style.background = "rgba(239, 68, 68, 0.15)";
    feedback.style.color = "#ef4444";
    feedback.innerHTML = `<strong>⚠️ Kurang Tepat. Yang Benar (${item.tag}):</strong><br>${item.explanation}`;
  }

  document.getElementById("ct-myth-score").textContent = `Skor: ${ctMythScore}`;
}

async function ctNextMyth() {
  if (!ctMythAnswered) {
    showToast("Pilih FAKTA atau MITOS terlebih dahulu ya!", "warning");
    return;
  }
  const list = STROKE_KNOWLEDGE.mythsFacts || [];
  if (ctCurrentMythIdx < list.length - 1) {
    ctCurrentMythIdx++;
    ctRenderMythCard();
  } else {
    // Selesai semua mitos vs fakta
    const finalScore = ctMythScore;
    postToGoogleSheet({
      action: "saveScore",
      id: AppState.user ? AppState.user.id : "ANON",
      nama: AppState.user ? AppState.user.nama : "Anonim",
      game: "MITOS_FAKTA",
      level: "5 Pernyataan",
      skor: finalScore,
      waktu: 0,
      benar: Math.round(finalScore / 20),
      total: list.length,
      status: finalScore >= 80 ? "Sangat Baik" : (finalScore >= 60 ? "Cukup" : "Perlu Belajar")
    });
    await showCustomAlert(
      "🎉 Kuis Selesai!",
      `Hebat! Kamu telah menuntaskan Kuis Mitos vs Fakta seputar stroke.\n\nSkor Akhir: ${finalScore} / 100`,
      "success"
    );
    ctCurrentMythIdx = 0;
    ctMythScore = 0;
    ctRenderMythCard();
  }
}

// ==========================================
// KUIS PEMAHAMAN STROKE (20 SOAL SKT)
// ==========================================
let ctCurrentQuizIdx = 0;
let ctQuizAnswers = {};
let ctQuizSubmitted = false;

function openQuizGame() {
  ctCurrentQuizIdx = 0;
  ctQuizAnswers = {};
  ctQuizSubmitted = false;
  showView("view-kuis-stroke");
  const resBox = document.getElementById("ct-quiz-result-box");
  if (resBox) resBox.style.display = "none";
  const nextBtn = document.getElementById("ct-btn-quiz-next");
  if (nextBtn) nextBtn.style.display = "inline-flex";
  ctRenderQuiz();
}

function ctRenderQuiz() {
  const questions = STROKE_KNOWLEDGE.quiz || [];
  if (questions.length === 0) return;
  const q = questions[ctCurrentQuizIdx];

  const counterEl = document.getElementById("ct-quiz-counter");
  if (counterEl) counterEl.textContent = `Soal ${ctCurrentQuizIdx + 1} dari ${questions.length}`;

  const progBar = document.getElementById("ct-quiz-prog-bar");
  if (progBar) {
    const pct = ((ctCurrentQuizIdx + 1) / questions.length) * 100;
    progBar.style.width = `${pct}%`;
  }

  const badgeEl = document.getElementById("ct-quiz-score-badge");
  if (badgeEl) {
    let answeredCount = Object.keys(ctQuizAnswers).length;
    badgeEl.textContent = `Terjawab: ${answeredCount} / ${questions.length}`;
  }

  const qText = document.getElementById("ct-quiz-question-text");
  if (qText) qText.textContent = q.question;

  const optList = document.getElementById("ct-quiz-options-list");
  if (optList) {
    optList.innerHTML = "";
    q.options.forEach((opt, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-secondary quiz-option-btn";
      btn.style.width = "100%";
      btn.style.textAlign = "left";
      btn.style.justifyContent = "flex-start";
      btn.style.padding = "12px 16px";
      btn.style.borderRadius = "10px";
      btn.style.transition = "all 0.2s ease";

      if (ctQuizAnswers[ctCurrentQuizIdx] !== undefined) {
        if (optIdx === q.correctIndex) {
          btn.classList.add("correct");
          btn.style.background = "rgba(16, 185, 129, 0.2)";
          btn.style.borderColor = "#10b981";
          btn.style.color = "#10b981";
          btn.style.fontWeight = "700";
        } else if (optIdx === ctQuizAnswers[ctCurrentQuizIdx]) {
          btn.classList.add("incorrect");
          btn.style.background = "rgba(239, 68, 68, 0.2)";
          btn.style.borderColor = "#ef4444";
          btn.style.color = "#ef4444";
        }
      }

      btn.textContent = opt;
      btn.onclick = () => ctSelectQuizAnswer(optIdx);
      optList.appendChild(btn);
    });
  }

  const expEl = document.getElementById("ct-quiz-explanation");
  if (expEl) {
    if (ctQuizAnswers[ctCurrentQuizIdx] !== undefined) {
      expEl.style.display = "block";
      expEl.innerHTML = `<strong>💡 Pembahasan Medis:</strong><br>${q.explanation}`;
    } else {
      expEl.style.display = "none";
    }
  }

  const prevBtn = document.getElementById("ct-btn-quiz-prev");
  if (prevBtn) prevBtn.style.visibility = ctCurrentQuizIdx > 0 ? "visible" : "hidden";

  const nextBtn = document.getElementById("ct-btn-quiz-next");
  if (nextBtn) {
    if (ctCurrentQuizIdx === questions.length - 1) {
      nextBtn.textContent = "Selesaikan Kuis 🏁";
    } else {
      nextBtn.textContent = "Soal Berikutnya →";
    }
  }
}

function ctSelectQuizAnswer(optIdx) {
  if (ctQuizAnswers[ctCurrentQuizIdx] !== undefined) return; // Kunci jika sudah menjawab
  ctQuizAnswers[ctCurrentQuizIdx] = optIdx;
  ctRenderQuiz();
}

function ctPrevQuizQuestion() {
  if (ctCurrentQuizIdx > 0) {
    ctCurrentQuizIdx--;
    ctRenderQuiz();
  }
}

function ctNextQuizQuestion() {
  const questions = STROKE_KNOWLEDGE.quiz || [];
  if (ctCurrentQuizIdx < questions.length - 1) {
    ctCurrentQuizIdx++;
    ctRenderQuiz();
  } else {
    ctShowQuizResult();
  }
}

async function ctShowQuizResult() {
  const questions = STROKE_KNOWLEDGE.quiz || [];
  let correct = 0;
  questions.forEach((q, idx) => {
    if (ctQuizAnswers[idx] === q.correctIndex) correct++;
  });

  const totalScore = Math.round((correct / questions.length) * 100);
  const resultBox = document.getElementById("ct-quiz-result-box");
  const scoreText = document.getElementById("ct-quiz-final-score");
  const descText = document.getElementById("ct-quiz-final-desc");

  if (scoreText) scoreText.textContent = `Skor Kamu: ${totalScore} / 100 (${correct} dari ${questions.length} Benar)`;
  if (descText) {
    if (totalScore >= 80) {
      descText.textContent = "Luar biasa! Pemahamanmu mengenai pencegahan dan penanganan stroke sudah sangat matang.";
    } else if (totalScore >= 60) {
      descText.textContent = "Bagus! Kamu sudah memahami prinsip-prinsip dasar stroke. Terus tingkatkan kewaspadaan!";
    } else {
      descText.textContent = "Yuk pelajari kembali modul materi dan komik stroke agar kamu semakin sigap menolong sesama!";
    }
  }

  if (resultBox) {
    resultBox.style.display = "block";
    resultBox.scrollIntoView({ behavior: "smooth" });
  }

  // Cegah pengiriman skor ganda jika tombol diklik berulang
  if (!ctQuizSubmitted) {
    ctQuizSubmitted = true;
    postToGoogleSheet({
      action: "saveScore",
      id: AppState.user ? AppState.user.id : "ANON",
      nama: AppState.user ? AppState.user.nama : "Anonim",
      game: "KUIS_SKT",
      level: "20 Soal SKT",
      skor: totalScore,
      waktu: 0,
      benar: correct,
      total: questions.length,
      status: totalScore >= 75 ? "Lulus - Sangat Baik" : (totalScore >= 50 ? "Lulus - Cukup" : "Perlu Belajar"),
      catatan: descText ? descText.textContent : ""
    });
  }

  await showCustomAlert(
    "🏁 Kuis SKT Selesai!",
    `Kamu berhasil menyelesaikan Kuis Pemahaman Stroke 20 Soal!\n\nSkor Akhir: ${totalScore} / 100 (${correct}/${questions.length} benar)`,
    "success"
  );
}

function ctResetQuiz() {
  openQuizGame();
}

// ==========================================
// GAME MEMORI KARTU STROKE (CEREBROTEENS)
// ==========================================
let ctMemCards = [];
let ctMemFlipped = [];
let ctMemMatches = 0;
let ctMemMoves = 0;
let ctMemTimerInterval = null;
let ctMemSeconds = 0;
let ctMemIsLocked = false;

function openMemoryGame() {
  showView("view-memori-game");
  initCtMemoryGame();
}

function initCtMemoryGame() {
  if (ctMemTimerInterval) clearInterval(ctMemTimerInterval);
  ctMemMatches = 0;
  ctMemMoves = 0;
  ctMemSeconds = 0;
  ctMemFlipped = [];
  ctMemIsLocked = false;

  const movesEl = document.getElementById("ct-mem-moves");
  const matchesEl = document.getElementById("ct-mem-matches");
  const timerEl = document.getElementById("ct-mem-timer");
  if (movesEl) movesEl.textContent = "0";
  if (matchesEl) matchesEl.textContent = "0 / 6";
  if (timerEl) timerEl.textContent = "00:00";

  const banner = document.getElementById("ct-mem-finish-banner");
  if (banner) {
    banner.classList.add("hidden");
    banner.style.display = "none";
  }

  // Siapkan 6 pasang kartu (total 12)
  const icons = (STROKE_KNOWLEDGE && STROKE_KNOWLEDGE.memoryIcons) ? STROKE_KNOWLEDGE.memoryIcons : ['🧠', '🥦', '🏃‍♂️', '🚑', '🕒', '💊'];
  const deck = [...icons, ...icons];
  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  ctMemCards = deck.map((icon, idx) => ({
    id: idx,
    icon: icon,
    matched: false
  }));

  renderCtMemoryGrid();

  // Jalankan timer
  ctMemTimerInterval = setInterval(() => {
    ctMemSeconds++;
    const m = Math.floor(ctMemSeconds / 60).toString().padStart(2, "0");
    const s = (ctMemSeconds % 60).toString().padStart(2, "0");
    const curTimerEl = document.getElementById("ct-mem-timer");
    if (curTimerEl) curTimerEl.textContent = `${m}:${s}`;
  }, 1000);
}

function renderCtMemoryGrid() {
  const grid = document.getElementById("ct-memory-grid");
  if (!grid) return;
  grid.innerHTML = "";

  ctMemCards.forEach(card => {
    const cardEl = document.createElement("div");
    cardEl.className = "ct-memory-card" + (card.matched ? " matched" : "");
    cardEl.dataset.id = card.id;

    cardEl.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back">${card.icon}</div>
      </div>
    `;

    cardEl.addEventListener("click", () => handleCtMemoryCardClick(card, cardEl));
    grid.appendChild(cardEl);
  });
}

function handleCtMemoryCardClick(card, cardEl) {
  if (ctMemIsLocked || card.matched || ctMemFlipped.some(f => f.card.id === card.id)) return;

  cardEl.classList.add("flipped");
  ctMemFlipped.push({ card, el: cardEl });

  if (ctMemFlipped.length === 2) {
    ctMemMoves++;
    const movesEl = document.getElementById("ct-mem-moves");
    if (movesEl) movesEl.textContent = ctMemMoves;
    ctMemIsLocked = true;

    const [first, second] = ctMemFlipped;
    if (first.card.icon === second.card.icon) {
      // Cocok!
      first.card.matched = true;
      second.card.matched = true;
      first.el.classList.add("matched");
      second.el.classList.add("matched");
      ctMemMatches++;
      const matchesEl = document.getElementById("ct-mem-matches");
      if (matchesEl) matchesEl.textContent = `${ctMemMatches} / 6`;
      ctMemFlipped = [];
      ctMemIsLocked = false;

      // Cek selesai
      if (ctMemMatches === 6) {
        clearInterval(ctMemTimerInterval);
        const m = Math.floor(ctMemSeconds / 60).toString().padStart(2, "0");
        const s = (ctMemSeconds % 60).toString().padStart(2, "0");
        const banner = document.getElementById("ct-mem-finish-banner");
        const finishText = document.getElementById("ct-mem-finish-text");
        if (finishText) {
          finishText.innerHTML = `Luar biasa! Kamu menyelesaikan semua pasangan dalam <strong>${ctMemMoves} langkah</strong> dan waktu <strong>${m}:${s}</strong>!`;
        }
        if (banner) {
          banner.classList.remove("hidden");
          banner.style.display = "block";
        }
        showToast("🎉 Selamat! Kamu menuntaskan Game Memori Kartu!");

        // Sinkronisasi Skor Game Memori ke Google Sheets
        const memScore = Math.max(10, Math.round(100 - (ctMemMoves - 6) * 5));
        postToGoogleSheet({
          action: "saveScore",
          id: AppState.user ? AppState.user.id : "ANON",
          nama: AppState.user ? AppState.user.nama : "Anonim",
          game: "MEMORI_KARTU",
          level: "Otak",
          skor: memScore,
          waktu: ctMemSeconds,
          benar: 6,
          total: 6,
          status: "Selesai"
        });
      }
    } else {
      // Tidak cocok, balik kembali setelah delay
      setTimeout(() => {
        first.el.classList.remove("flipped");
        second.el.classList.remove("flipped");
        ctMemFlipped = [];
        ctMemIsLocked = false;
      }, 900);
    }
  }
}

// ==========================================
// SIMULASI KASUS CEPAT TANGGAP FAST (BERSKOR)
// ==========================================
let ctFastCurrentIdx = 0;
let ctFastScore = 0;
let ctFastAnswered = false;
let ctFastSubmitted = false;

function openFastSimulation() {
  ctFastCurrentIdx = 0;
  ctFastScore = 0;
  ctFastAnswered = false;
  ctFastSubmitted = false;
  showView("view-simulasi-fast");
  const finishCard = document.getElementById("ct-sim-finish-card");
  if (finishCard) finishCard.classList.add("hidden");
  renderCtFastSimulation();
}

function renderCtFastSimulation() {
  const scenarios = (STROKE_KNOWLEDGE && STROKE_KNOWLEDGE.fastScenarios) ? STROKE_KNOWLEDGE.fastScenarios : [];
  if (!scenarios || scenarios.length === 0) return;

  const cur = scenarios[ctFastCurrentIdx];
  if (!cur) return;

  ctFastAnswered = false;
  const counterEl = document.getElementById("ct-sim-counter");
  const scoreEl = document.getElementById("ct-sim-score");
  const sitEl = document.getElementById("ct-sim-situation");
  if (counterEl) counterEl.textContent = `Skenario ${ctFastCurrentIdx + 1} dari ${scenarios.length}`;
  if (scoreEl) scoreEl.textContent = `Skor: ${ctFastScore} Poin`;
  if (sitEl) sitEl.textContent = cur.question;

  const nextBtn = document.getElementById("btn-ct-sim-next");
  if (nextBtn) nextBtn.classList.add("hidden");

  const feedback = document.getElementById("ct-sim-feedback");
  if (feedback) {
    feedback.classList.add("hidden");
    feedback.innerHTML = "";
  }

  const optContainer = document.getElementById("ct-sim-options");
  if (!optContainer) return;
  optContainer.innerHTML = "";

  cur.options.forEach((optText, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ct-sim-opt-btn";
    btn.innerHTML = `<span style="font-weight: 700; color: #818cf8; margin-right: 8px;">${String.fromCharCode(65 + optIdx)}.</span> ${optText}`;
    btn.onclick = () => answerCtFastSimulation(optIdx, btn);
    optContainer.appendChild(btn);
  });
}

function answerCtFastSimulation(chosenIdx, chosenBtn) {
  if (ctFastAnswered) return;
  ctFastAnswered = true;

  const scenarios = (STROKE_KNOWLEDGE && STROKE_KNOWLEDGE.fastScenarios) ? STROKE_KNOWLEDGE.fastScenarios : [];
  const cur = scenarios[ctFastCurrentIdx];
  const isCorrect = chosenIdx === cur.correctIndex;

  const feedback = document.getElementById("ct-sim-feedback");
  const allBtns = document.querySelectorAll(".ct-sim-opt-btn");

  allBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === cur.correctIndex) {
      btn.classList.add("correct");
      btn.style.background = "rgba(16, 185, 129, 0.25)";
      btn.style.borderColor = "#10b981";
      btn.style.color = "#10b981";
      btn.style.fontWeight = "700";
    } else if (idx === chosenIdx && !isCorrect) {
      btn.classList.add("incorrect");
      btn.style.background = "rgba(239, 68, 68, 0.25)";
      btn.style.borderColor = "#ef4444";
      btn.style.color = "#ef4444";
    }
  });

  if (feedback) {
    feedback.classList.remove("hidden");
    if (isCorrect) {
      ctFastScore += 20;
      feedback.style.background = "rgba(16, 185, 129, 0.15)";
      feedback.style.border = "1px solid #10b981";
      feedback.style.color = "#10b981";
      feedback.innerHTML = `<strong>✓ Keputusan Tepat! (+20 Poin)</strong><br>${cur.explanation}`;
    } else {
      feedback.style.background = "rgba(239, 68, 68, 0.15)";
      feedback.style.border = "1px solid #ef4444";
      feedback.style.color = "#ef4444";
      feedback.innerHTML = `<strong>⚠️ Keputusan Kurang Tepat!</strong><br>${cur.explanation}`;
    }
  }

  const scoreEl = document.getElementById("ct-sim-score");
  if (scoreEl) scoreEl.textContent = `Skor: ${ctFastScore} Poin`;

  const nextBtn = document.getElementById("btn-ct-sim-next");
  if (nextBtn) {
    nextBtn.classList.remove("hidden");
    if (ctFastCurrentIdx === scenarios.length - 1) {
      nextBtn.innerHTML = `<span>Lihat Hasil Akhir 🏆</span>`;
    } else {
      nextBtn.innerHTML = `<span>Skenario Berikutnya ➔</span>`;
    }
  }
}

function nextCtFastSimulation() {
  const scenarios = (STROKE_KNOWLEDGE && STROKE_KNOWLEDGE.fastScenarios) ? STROKE_KNOWLEDGE.fastScenarios : [];
  if (ctFastCurrentIdx < scenarios.length - 1) {
    ctFastCurrentIdx++;
    renderCtFastSimulation();
  } else {
    // Selesai simulasi
    const finishCard = document.getElementById("ct-sim-finish-card");
    const scoreText = document.getElementById("ct-sim-final-score-text");
    const fbText = document.getElementById("ct-sim-final-feedback");

    const maxScore = scenarios.length * 20;
    if (scoreText) scoreText.textContent = `Skor Akhir Kamu: ${ctFastScore} / ${maxScore}`;

    if (fbText) {
      if (ctFastScore >= 80) {
        fbText.textContent = "Luar biasa! Refleks dan pemahamanmu terhadap penanganan darurat stroke sangat tepat dan siap menyelamatkan nyawa!";
      } else if (ctFastScore >= 60) {
        fbText.textContent = "Bagus! Kamu sudah memahami prinsip dasar FAST, tingkatkan ketepatan agar makin sigap saat situasi darurat!";
      } else {
        fbText.textContent = "Yuk pelajari lebih dalam protokol darurat FAST dan golden hour di platform Siaga Stroke agar semakin siap menolong!";
      }
    }

    const nextBtn = document.getElementById("btn-ct-sim-next");
    if (nextBtn) nextBtn.classList.add("hidden");

    if (finishCard) {
      finishCard.classList.remove("hidden");
      finishCard.scrollIntoView({ behavior: "smooth" });
    }

    // Sinkronisasi Skor Simulasi FAST ke Google Sheets (Cegah duplikasi)
    if (!ctFastSubmitted) {
      ctFastSubmitted = true;
      postToGoogleSheet({
        action: "saveScore",
        id: AppState.user ? AppState.user.id : "ANON",
        nama: AppState.user ? AppState.user.nama : "Anonim",
        game: "SIMULASI_FAST",
        level: "Darurat",
        skor: ctFastScore,
        waktu: 0,
        benar: Math.round(ctFastScore / 20),
        total: scenarios.length,
        status: ctFastScore >= 60 ? "Lulus" : "Perlu Belajar"
      });
    }
  }
}

// Responsivitas board game saat resize atau rotasi layar HP
window.addEventListener("resize", () => {
  const ttsBoard = document.getElementById("tts-grid-board");
  if (ttsBoard && AppState.ttsGrid) {
    const size = AppState.ttsGrid.length;
    const screenW = window.innerWidth;
    const availW = Math.min(screenW - 28, 540);
    const gapSize = screenW <= 480 ? 1.5 : (screenW <= 768 ? 2 : 3);
    const calculatedCell = Math.floor((availW - (size * gapSize) - 12) / size);
    const cellSize = Math.max(19, Math.min(screenW <= 480 ? 30 : (screenW <= 768 ? 34 : 40), calculatedCell));
    ttsBoard.style.setProperty("--cell-size", `${cellSize}px`);
    ttsBoard.style.gridTemplateColumns = `repeat(${size}, ${cellSize}px)`;
  }

  const wsBoard = document.getElementById("ws-grid-board");
  if (wsBoard && AppState.wsGridSize) {
    const size = AppState.wsGridSize;
    const screenW = window.innerWidth;
    const availW = Math.min(screenW - 28, 540);
    const gapSize = screenW <= 480 ? 2 : (screenW <= 768 ? 3 : 4);
    const calculatedCell = Math.floor((availW - (size * gapSize) - 12) / size);
    const cellSize = Math.max(19, Math.min(screenW <= 480 ? 30 : (screenW <= 768 ? 34 : 40), calculatedCell));
    wsBoard.style.setProperty("--cell-size", `${cellSize}px`);
    wsBoard.style.gridTemplateColumns = `repeat(${size}, ${cellSize}px)`;
  }
});




