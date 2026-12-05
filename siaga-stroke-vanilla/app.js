/**
 * SIAGA STROKE - 100% VANILLA CONTROLLER
 * Menjalankan seluruh logika aplikasi tanpa build step / bundler.
 */

// Konfigurasi Terpusat Google Apps Script Web App
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyVzuZKVuM0pZ_O4iIXutDvCqdmOFO43BloWUK0LQIsabV1uU3bP0GSpi8XDoK_Cz1ROQ/exec";

async function postToGoogleSheets(payload) {
  if (!APPS_SCRIPT_URL || !APPS_SCRIPT_URL.startsWith("http")) return;
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    console.log("Data berhasil dikirim ke Google Sheets:", payload.action);
  } catch (err) {
    console.warn("Gagal sinkronisasi Google Sheets:", err);
  }
}

// ==========================================
// AESTHETIC NOTIFICATIONS & MODAL ALERTS
// ==========================================
let toastTimeout = null;
function showToast(msg, isSuccessOrType = true, duration = 3500) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  clearTimeout(toastTimeout);

  let type = "success";
  if (isSuccessOrType === false) type = "error";
  else if (typeof isSuccessOrType === "string") type = isSuccessOrType;

  const icons = {
    success: { icon: "✓", bg: "rgba(13, 148, 136, 0.2)", color: "#0d9488", border: "#0d9488" },
    error: { icon: "✕", bg: "rgba(225, 29, 72, 0.2)", color: "#e11d48", border: "#e11d48" },
    warning: { icon: "⚠️", bg: "rgba(217, 119, 6, 0.2)", color: "#d97706", border: "#d97706" },
    info: { icon: "💡", bg: "rgba(37, 99, 235, 0.2)", color: "#2563eb", border: "#2563eb" }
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
      iconEl.style.background = "rgba(225, 29, 72, 0.18)";
      iconEl.style.borderColor = "rgba(225, 29, 72, 0.45)";
      iconEl.style.boxShadow = "0 0 25px rgba(225, 29, 72, 0.3)";
    } else if (type === "success") {
      iconEl.style.background = "rgba(13, 148, 136, 0.18)";
      iconEl.style.borderColor = "rgba(13, 148, 136, 0.45)";
      iconEl.style.boxShadow = "0 0 25px rgba(13, 148, 136, 0.3)";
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
      confirmBtn.style.background = "linear-gradient(135deg, #e11d48 0%, #be123c 100%)";
      iconEl.style.background = "rgba(225, 29, 72, 0.18)";
      iconEl.style.borderColor = "rgba(225, 29, 72, 0.45)";
      iconEl.style.boxShadow = "0 0 25px rgba(225, 29, 72, 0.3)";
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

// Global key handler untuk modal alert estetik Siaga Stroke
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

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebar();
  initQuiz();
  initScreening10();
  updateBmiDisplay();
  initBpChart();
  initZbiQuestions();
  initGuideModules();
  initDailyChecklist();
  renderSpiritualEntries();
  loadUserProfile();
  initAOS();
  init3DHoverEffect();
  initBGM();
  const currentView = document.querySelector('.screen-view.active');
  if (currentView) triggerAOSInContainer(currentView);

  // Set default date
  const dateInput = document.getElementById('input-bp-date');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
});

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
    'button:not([disabled]), .btn, .btn-primary, .btn-secondary, .btn-emergency, .btn-emergency-sidebar, .btn-icon, .nav-link-btn, .mobile-pill-btn, .sidebar-toggle-btn, .btn-sidebar-close, .nav-game-link, .btn-toggle-option, .subtab-btn'
  );

  buttons.forEach(btn => {
    if (!btn.querySelector('.tilt-glare')) {
      const glare = document.createElement('div');
      glare.className = 'tilt-glare';
      btn.appendChild(glare);
    }

    if (btn.dataset.tiltBound) return;
    btn.dataset.tiltBound = 'true';

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      btn.style.transform = `perspective(400px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px) scale(1.03)`;
      btn.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      btn.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'perspective(400px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
    });
  });
}

function toggleSidebar() {
  document.body.classList.toggle("sidebar-collapsed");
  const isCollapsed = document.body.classList.contains("sidebar-collapsed");
  localStorage.setItem("siaga_sidebar_collapsed", isCollapsed ? "true" : "false");
}

async function resetAllSiagaData() {
  const yakin = await showCustomConfirm(
    "Reset Data Siaga Stroke",
    "Reset semua data profil, catatan tensi, checklist harian, dan hasil kuis? Tindakan ini tidak dapat dibatalkan.",
    { confirmText: "Ya, Reset", cancelText: "Batal", type: "danger" }
  );
  if (!yakin) return;

  const keysToRemove = [
    "siaga_user_profile",
    "siaga_bp_records",
    "siaga_daily_checklist",
    "siaga_checklist_state",
    "siaga_spiritual_entries",
    "stroke_user_session"
  ];
  keysToRemove.forEach(k => localStorage.removeItem(k));

  if (typeof postToGoogleSheets === "function") {
    postToGoogleSheets({ action: "resetAllData" });
  }

  await showCustomAlert(
    "Data Direset",
    "Seluruh data aplikasi Siaga Stroke berhasil direset bersih!",
    "success"
  );
  window.location.reload();
}

function initSidebar() {
  const saved = localStorage.getItem("siaga_sidebar_collapsed");
  if (saved === "true") {
    document.body.classList.add("sidebar-collapsed");
  }
}

// ========================================================
// 1. VIEW & SUBTAB NAVIGATION
// ========================================================
function switchView(viewName) {
  const views = ['beranda', 'deteksi', 'edukasi', 'caregiver'];
  let activeContainer = null;
  views.forEach(v => {
    const el = document.getElementById(`view-${v}`);
    const navBtn = document.getElementById(`nav-btn-${v}`);
    const mNavBtn = document.getElementById(`m-nav-${v}`);
    if (el) {
      if (v === viewName) {
        el.classList.add('active');
        activeContainer = el;
      } else {
        el.classList.remove('active');
      }
    }
    if (navBtn) {
      navBtn.classList.toggle('active', v === viewName);
    }
    if (mNavBtn) {
      mNavBtn.classList.toggle('active', v === viewName);
    }
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (activeContainer) {
    triggerAOSInContainer(activeContainer);
  }

  setTimeout(() => {
    if (window.AOS) AOS.refresh();
    init3DHoverEffect();
  }, 100);
}

function switchDeteksiTab(tabName) {
  const tabs = ['quiz', 'screening', 'chart'];
  tabs.forEach(t => {
    const panel = document.getElementById(`subtab-${t}`);
    const btn = document.getElementById(`tab-deteksi-${t}`);
    if (panel) {
      if (t === tabName) {
        panel.classList.add('active');
        triggerAOSInContainer(panel);
      } else {
        panel.classList.remove('active');
      }
    }
    if (btn) {
      btn.classList.toggle('active', t === tabName);
    }
  });
  setTimeout(init3DHoverEffect, 100);
}

// ========================================================
// TEMA SIANG / MALAM (DAY & NIGHT MODE)
// ========================================================
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("btn-theme-toggle");
  const mIcon = document.getElementById("m-theme-icon");
  if (theme === "dark") {
    if (btn) {
      btn.textContent = "☀️";
      btn.title = "Ubah ke Mode Siang";
    }
    if (mIcon) mIcon.textContent = "☀️";
  } else {
    if (btn) {
      btn.textContent = "🌙";
      btn.title = "Ubah ke Mode Malam";
    }
    if (mIcon) mIcon.textContent = "🌙";
  }
  localStorage.setItem("siaga_theme", theme);
  localStorage.setItem("stroke_theme", theme);
  localStorage.setItem("cerebro_theme", theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(newTheme);
}

function initTheme() {
  const savedTheme = localStorage.getItem("siaga_theme") || localStorage.getItem("cerebro_theme") || localStorage.getItem("stroke_theme") || "light";
  applyTheme(savedTheme);
}

// ========================================================
// 2. KUIS PEMAHAMAN STROKE (20 SOAL SKT)
// ========================================================
let currentQuizIdx = 0;
let userQuizAnswers = {};
let siagaQuizSubmitted = false;

function initQuiz() {
  currentQuizIdx = 0;
  userQuizAnswers = {};
  siagaQuizSubmitted = false;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const questions = SIAGA_DATA.quiz[SIAGA_DATA.currentLang] || SIAGA_DATA.quiz.id;
  const q = questions[currentQuizIdx];
  if (!q) return;

  document.getElementById('quiz-counter').textContent = `Soal ${currentQuizIdx + 1} dari ${questions.length}`;
  const progressPct = ((currentQuizIdx + 1) / questions.length) * 100;
  document.getElementById('quiz-progress-bar').style.width = `${progressPct}%`;

  let correctSoFar = 0;
  Object.keys(userQuizAnswers).forEach(idx => {
    if (userQuizAnswers[idx] === questions[idx].correctIndex) {
      correctSoFar += 5;
    }
  });
  document.getElementById('quiz-score-live').textContent = `Skor Sementara: ${correctSoFar}`;

  document.getElementById('quiz-question-text').textContent = q.question;

  const container = document.getElementById('quiz-options-container');
  container.innerHTML = '';

  const feedbackBox = document.getElementById('quiz-feedback-box');
  feedbackBox.style.display = 'none';

  q.options.forEach((opt, optIdx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-option-btn';
    btn.textContent = opt;

    if (userQuizAnswers[currentQuizIdx] !== undefined) {
      if (optIdx === q.correctIndex) {
        btn.classList.add('correct');
      } else if (optIdx === userQuizAnswers[currentQuizIdx]) {
        btn.classList.add('incorrect');
      }
    }

    btn.onclick = () => selectQuizAnswer(optIdx);
    container.appendChild(btn);
  });

  if (userQuizAnswers[currentQuizIdx] !== undefined) {
    feedbackBox.style.display = 'block';
    feedbackBox.innerHTML = `<strong>💡 Pembahasan Medis:</strong> ${q.explanation}`;
  }

  document.getElementById('btn-quiz-prev').style.visibility = currentQuizIdx > 0 ? 'visible' : 'hidden';
  const nextBtn = document.getElementById('btn-quiz-next');
  if (currentQuizIdx === questions.length - 1) {
    nextBtn.textContent = 'Lihat Hasil Akhir 🏆';
  } else {
    nextBtn.textContent = 'Berikutnya →';
  }
}

function selectQuizAnswer(optIdx) {
  if (userQuizAnswers[currentQuizIdx] !== undefined) return;
  userQuizAnswers[currentQuizIdx] = optIdx;
  renderQuizQuestion();
}

function prevQuizQuestion() {
  if (currentQuizIdx > 0) {
    currentQuizIdx--;
    renderQuizQuestion();
  }
}

function nextQuizQuestion() {
  const questions = SIAGA_DATA.quiz[SIAGA_DATA.currentLang] || SIAGA_DATA.quiz.id;
  if (currentQuizIdx < questions.length - 1) {
    currentQuizIdx++;
    renderQuizQuestion();
  } else {
    showQuizResults();
  }
}

function showQuizResults() {
  const questions = SIAGA_DATA.quiz[SIAGA_DATA.currentLang] || SIAGA_DATA.quiz.id;
  let correctCount = 0;
  questions.forEach((q, idx) => {
    if (userQuizAnswers[idx] === q.correctIndex) {
      correctCount++;
    }
  });

  const totalScore = Math.round((correctCount / questions.length) * 100);
  const resultBox = document.getElementById('quiz-result-view');
  const badge = document.getElementById('quiz-result-badge');
  const scoreText = document.getElementById('quiz-result-score-text');
  const expText = document.getElementById('quiz-result-explanation');

  scoreText.textContent = `Skor Anda: ${totalScore} / 100 (${correctCount} Benar dari ${questions.length} Soal)`;

  badge.style.background = '';
  badge.style.color = '';

  if (totalScore >= 75) {
    badge.className = 'result-badge badge-high';
    badge.textContent = '🌟 Pemahaman Sangat Baik';
    expText.textContent = 'Selamat! Anda memiliki pemahaman yang sangat mendalam mengenai mekanisme stroke, pengenalan dini FAST, pencegahan, dan pentingnya Golden Hour.';
  } else if (totalScore >= 50) {
    badge.className = 'result-badge badge-med';
    badge.textContent = '👍 Pemahaman Cukup';
    expText.textContent = 'Pemahaman Anda sudah baik, namun disarankan memperdalam kembali pemahaman terkait penanganan darurat FAST dan pengontrolan faktor risiko.';
  } else {
    badge.className = 'result-badge badge-high';
    badge.textContent = '⚠️ Perlu Belajar Lagi';
    expText.textContent = 'Yuk, pelajari materi stroke lebih lanjut di modul Pusat Edukasi dan baca Komik Edukasi agar lebih siap menghadapi keadaan darurat!';
  }

  resultBox.style.display = 'block';
  resultBox.scrollIntoView({ behavior: 'smooth' });

  // Sinkronisasi Skor Kuis SKT ke Google Sheets (Cegah duplikasi klik berulang)
  if (!siagaQuizSubmitted) {
    siagaQuizSubmitted = true;
    const userProfile = getOrEnsureSiagaUserProfile();
    postToGoogleSheets({
      action: "saveScore",
      id: userProfile.id,
      nama: userProfile.name || "Anonim",
      game: "KUIS_20_SOAL",
      level: "Presisi Klinis",
      skor: totalScore,
      waktu: 0,
      benar: correctCount,
      total: questions.length,
      status: totalScore >= 75 ? "Lulus - Sangat Baik" : (totalScore >= 50 ? "Lulus - Cukup" : "Perlu Belajar"),
      catatan: badge.textContent
    });
  }
}

function resetQuiz() {
  initQuiz();
  document.getElementById('quiz-result-view').style.display = 'none';
  window.scrollTo({ top: 300, behavior: 'smooth' });
}

// ========================================================
// 3. SKRINING 10 FAKTOR RISIKO & PROFIL MEDIS
// ========================================================
const screeningAnswers = {};

function initScreening10() {
  const container = document.getElementById('screening-items-container');
  if (!container) return;
  container.innerHTML = '';

  SIAGA_DATA.screening10.forEach((item, idx) => {
    screeningAnswers[item.id] = false;
    const div = document.createElement('div');
    div.className = 'screening-item';
    div.innerHTML = `
      <div>
        <h5>${idx + 1}. ${item.question}</h5>
      </div>
      <div class="screening-toggle">
        <button type="button" class="btn-toggle-option active-no" id="btn-no-${item.id}" onclick="setScreeningItem('${item.id}', false)">Tidak</button>
        <button type="button" class="btn-toggle-option" id="btn-yes-${item.id}" onclick="setScreeningItem('${item.id}', true)">Ya</button>
      </div>
    `;
    container.appendChild(div);
  });
}

function setScreeningItem(key, val) {
  screeningAnswers[key] = val;
  const btnYes = document.getElementById(`btn-yes-${key}`);
  const btnNo = document.getElementById(`btn-no-${key}`);

  if (val) {
    btnYes.className = 'btn-toggle-option active-yes';
    btnNo.className = 'btn-toggle-option';
  } else {
    btnNo.className = 'btn-toggle-option active-no';
    btnYes.className = 'btn-toggle-option';
  }
}

function updateBmiDisplay() {
  const h = parseFloat(document.getElementById('screen-height').value) || 165;
  const w = parseFloat(document.getElementById('screen-weight').value) || 65;
  const m = h / 100;
  const bmi = m > 0 ? (w / (m * m)).toFixed(1) : 0;

  const pill = document.getElementById('screen-bmi-pill');
  if (bmi > 25) {
    pill.textContent = `${bmi} kg/m² (Kelebihan / Tinggi)`;
    pill.style.color = 'var(--accent-red)';
    setScreeningItem('bmiItem', true);
  } else {
    pill.textContent = `${bmi} kg/m² (Normal)`;
    pill.style.color = 'var(--primary)';
    setScreeningItem('bmiItem', false);
  }
}

function calculateScreeningScore() {
  updateBmiDisplay();
  let score = 0;
  const factors = [];
  const recs = [];

  // Hitung dari 10 Pertanyaan
  SIAGA_DATA.screening10.forEach(item => {
    if (screeningAnswers[item.id]) {
      score++;
      factors.push(item.factor);
      recs.push(item.rec);
    }
  });

  // Skrining FAST Check Akut
  const fastF = document.getElementById('fast-check-f').checked;
  const fastA = document.getElementById('fast-check-a').checked;
  const fastS = document.getElementById('fast-check-s').checked;

  if (fastF || fastA || fastS) {
    openEmergencyModal();
  }

  // Estimasi Probabilitas Risiko 10 Tahun (Framingham Stroke Model)
  const age = parseInt(document.getElementById('screen-age').value) || 35;
  let prob = 2.0; // Base 2%
  if (age > 55) prob += (age - 55) * 0.8;
  if (screeningAnswers['bpHigh']) prob += 4.5;
  if (screeningAnswers['diabetes']) prob += 3.5;
  if (screeningAnswers['smoking']) prob += 3.0;
  if (screeningAnswers['afibHeart']) prob += 5.0;
  if (screeningAnswers['cholesterolHigh']) prob += 2.0;
  if (screeningAnswers['bmiItem']) prob += 1.5;
  prob = Math.min(65.0, Math.max(1.5, prob));

  const resultBox = document.getElementById('screening-result-box');
  const badge = document.getElementById('screening-level-badge');
  const probBox = document.getElementById('screening-prob-box');
  const summaryText = document.getElementById('screening-summary-text');
  const factorsList = document.getElementById('screening-factors-list');
  const recsList = document.getElementById('screening-recs-list');

  factorsList.innerHTML = '';
  recsList.innerHTML = '';

  probBox.textContent = `Estimasi Probabilitas Risiko Stroke 10 Tahun: ${prob.toFixed(1)}%`;

  if (score >= 4 || prob >= 15) {
    badge.className = 'result-badge badge-high';
    badge.textContent = `🚨 Risiko Tinggi (${score}/10 Indikator)`;
    summaryText.textContent = 'Profil Anda menunjukkan beberapa faktor risiko medis signifikan. Segera konsultasikan dengan dokter spesialis saraf atau dokter umum.';
  } else if (score >= 2 || prob >= 7) {
    badge.className = 'result-badge badge-med';
    badge.textContent = `⚠️ Risiko Sedang (${score}/10 Indikator)`;
    summaryText.textContent = 'Terdapat beberapa indikator yang perlu dimodifikasi gaya hidup dan dikontrol secara teratur.';
  } else {
    badge.className = 'result-badge badge-low';
    badge.textContent = `✅ Risiko Rendah (${score}/10 Indikator)`;
    summaryText.textContent = 'Profil kesehatan Anda saat ini relatif aman. Pertahankan pola hidup sehat dan cek tensi berkala!';
  }

  if (factors.length === 0) {
    factorsList.innerHTML = '<li>Tidak ada faktor risiko mayor yang terdeteksi saat ini.</li>';
    recsList.innerHTML = '<li>Pertahankan kebiasaan makan sehat, olahraga rutin, dan hidrasi cukup.</li>';
  } else {
    factors.forEach(f => {
      const li = document.createElement('li');
      li.textContent = f;
      factorsList.appendChild(li);
    });
    recs.forEach(r => {
      const li = document.createElement('li');
      li.textContent = r;
      recsList.appendChild(li);
    });
  }

  resultBox.style.display = 'block';
  resultBox.scrollIntoView({ behavior: 'smooth' });

  // Sinkronisasi Hasil Skrining ke Google Sheets
  const userProfile = getOrEnsureSiagaUserProfile();
  const genderEl = document.getElementById('screen-gender');
  const selectedGender = genderEl ? (genderEl.value === 'wanita' ? 'Perempuan' : 'Laki-laki') : (userProfile.gender || '');
  postToGoogleSheets({
    action: "saveScreening",
    id: userProfile.id,
    nama: userProfile.name || "Partisipan Siaga",
    usia: age || userProfile.age || "",
    gender: selectedGender,
    jenisKelamin: selectedGender,
    bmi: document.getElementById('screen-bmi-pill') ? document.getElementById('screen-bmi-pill').textContent : "",
    tingkatRisiko: score >= 4 || prob >= 15 ? "Tinggi" : (score >= 2 || prob >= 7 ? "Sedang" : "Rendah"),
    probabilitas: prob.toFixed(1) + "%",
    faktor: factors.length > 0 ? factors.join(", ") : "Tidak Ada Faktor Mayor",
    rekomendasi: recs.length > 0 ? recs.join("; ") : "Pola hidup sehat rutin"
  });
}

// ========================================================
// 4. CATATAN & GRAFIK TEKANAN DARAH
// ========================================================
function getBpRecords() {
  const saved = localStorage.getItem('siaga_bp_records');
  if (saved) {
    try { return JSON.parse(saved); } catch (e) { return []; }
  }
  return [
    { date: '2026-11-09', sys: 122, dia: 80 },
    { date: '2026-11-10', sys: 118, dia: 78 },
    { date: '2026-11-11', sys: 125, dia: 82 },
    { date: '2026-11-12', sys: 130, dia: 85 }
  ];
}

function saveBpRecord() {
  const date = document.getElementById('input-bp-date').value || new Date().toISOString().split('T')[0];
  const sys = parseInt(document.getElementById('input-bp-sys').value) || 120;
  const dia = parseInt(document.getElementById('input-bp-dia').value) || 80;

  const records = getBpRecords();
  records.push({ date, sys, dia });
  localStorage.setItem('siaga_bp_records', JSON.stringify(records));

  initBpChart();
  showToast(`Catatan tensi ${sys}/${dia} mmHg berhasil disimpan!`, true);

  // Sinkronisasi Catatan Tensi ke Google Sheets
  const userProfile = getOrEnsureSiagaUserProfile();
  const bpStatus = sys >= 140 || dia >= 90 ? "Hipertensi Derajat 2" : (sys >= 130 || dia >= 80 ? "Hipertensi Derajat 1" : (sys >= 120 ? "Pre-Hipertensi" : "Normal"));
  postToGoogleSheets({
    action: "saveBloodPressure",
    id: userProfile.id,
    nama: userProfile.name || "Pasien / Caregiver",
    sistolik: sys,
    diastolik: dia,
    kategori: bpStatus,
    kondisi: "Pemeriksaan Mandiri",
    catatan: `Tanggal: ${date}`
  });
}

function deleteBpRecord(index) {
  const records = getBpRecords();
  records.splice(index, 1);
  localStorage.setItem('siaga_bp_records', JSON.stringify(records));
  initBpChart();
}

function initBpChart() {
  const records = getBpRecords();
  const chartContainer = document.getElementById('bp-chart-container');
  const tableBody = document.getElementById('bp-table-body');

  chartContainer.innerHTML = '';
  tableBody.innerHTML = '';

  if (records.length === 0) {
    chartContainer.innerHTML = '<p style="color: var(--text-muted); width: 100%; text-align: center;">Belum ada catatan tekanan darah.</p>';
    return;
  }

  const maxSys = Math.max(...records.map(r => r.sys), 160);
  records.forEach((rec, idx) => {
    const heightPct = Math.min(100, Math.round((rec.sys / maxSys) * 160));
    const isHigh = rec.sys >= 130;
    const barColor = isHigh ? 'var(--accent-red)' : 'var(--primary)';

    const barWrap = document.createElement('div');
    barWrap.style.display = 'flex';
    barWrap.style.flexDirection = 'column';
    barWrap.style.alignItems = 'center';
    barWrap.style.gap = '0.5rem';
    barWrap.innerHTML = `
      <span style="font-size: 0.8rem; font-weight: 700; color: ${barColor};">${rec.sys}</span>
      <div style="width: 32px; height: ${heightPct}px; background: ${barColor}; border-radius: 6px 6px 0 0; transition: height 0.3s;"></div>
      <span style="font-size: 0.75rem; color: var(--text-muted);">${rec.date.slice(5)}</span>
    `;
    chartContainer.appendChild(barWrap);

    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid var(--border-color)';
    const statusText = rec.sys >= 140 ? '<span style="color: var(--accent-red); font-weight: 700;">Hipertensi</span>' : rec.sys >= 120 ? '<span style="color: var(--accent-amber); font-weight: 600;">Pra-Hipertensi</span>' : '<span style="color: #15803d; font-weight: 600;">Normal</span>';

    tr.innerHTML = `
      <td style="padding: 0.6rem 0.5rem;">${rec.date}</td>
      <td style="padding: 0.6rem 0.5rem; font-weight: 600;">${rec.sys} mmHg</td>
      <td style="padding: 0.6rem 0.5rem;">${rec.dia} mmHg</td>
      <td style="padding: 0.6rem 0.5rem;">${statusText}</td>
      <td style="padding: 0.6rem 0.5rem; text-align: right;">
        <button type="button" style="background: none; border: none; color: #ef4444; cursor: pointer;" onclick="deleteBpRecord(${idx})">🗑️ Hapus</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// ========================================================
// 7. GAME MEMORI KOGNITIF (6 Pasang Kartu Ikon)
// ========================================================
let memoryCards = [];
let flippedIndices = [];
let memoryMoves = 0;
let matchedCount = 0;
let isCheckingMemory = false;

function openMemoryGameModal() {
  document.getElementById('modal-memory').classList.add('active');
  initMemoryGame();
}

function initMemoryGame() {
  const icons = SIAGA_DATA.memoryIcons;
  const pairs = [...icons, ...icons].sort(() => Math.random() - 0.5);
  
  memoryCards = pairs.map((icon, id) => ({ id, icon, matched: false }));
  flippedIndices = [];
  memoryMoves = 0;
  matchedCount = 0;
  isCheckingMemory = false;

  document.getElementById('memory-moves-text').textContent = '0';
  document.getElementById('memory-matches-text').textContent = '0 / 6';
  document.getElementById('memory-finish-banner').style.display = 'none';

  renderMemoryGrid();
}

function renderMemoryGrid() {
  const grid = document.getElementById('memory-grid-container');
  grid.innerHTML = '';

  memoryCards.forEach((card, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.height = '75px';
    btn.style.borderRadius = 'var(--radius-sm)';
    btn.style.border = '2px solid var(--border-color)';
    btn.style.fontSize = '1.8rem';
    btn.style.cursor = 'pointer';
    btn.style.display = 'flex';
    btn.style.alignItems = 'center';
    btn.style.justifyContent = 'center';
    btn.style.transition = 'all 0.2s';

    const isFlipped = flippedIndices.includes(idx) || card.matched;

    if (isFlipped) {
      btn.textContent = card.icon;
      btn.style.background = card.matched ? '#dcfce7' : '#ccfbf1';
      btn.style.borderColor = card.matched ? '#22c55e' : 'var(--primary)';
    } else {
      btn.textContent = '❓';
      btn.style.background = 'var(--bg-subtle)';
      btn.style.color = 'var(--text-muted)';
    }

    btn.onclick = () => onMemoryCardClick(idx);
    grid.appendChild(btn);
  });
}

function onMemoryCardClick(idx) {
  if (isCheckingMemory) return;
  if (memoryCards[idx].matched) return;
  if (flippedIndices.includes(idx)) return;
  if (flippedIndices.length >= 2) return;

  flippedIndices.push(idx);
  renderMemoryGrid();

  if (flippedIndices.length === 2) {
    memoryMoves++;
    document.getElementById('memory-moves-text').textContent = memoryMoves;
    isCheckingMemory = true;

    const [first, second] = flippedIndices;
    if (memoryCards[first].icon === memoryCards[second].icon) {
      setTimeout(() => {
        memoryCards[first].matched = true;
        memoryCards[second].matched = true;
        matchedCount++;
        document.getElementById('memory-matches-text').textContent = `${matchedCount} / 6`;
        flippedIndices = [];
        isCheckingMemory = false;
        renderMemoryGrid();

        if (matchedCount === 6) {
          document.getElementById('memory-finish-banner').style.display = 'block';
          const uProfile = getOrEnsureSiagaUserProfile();
          const memScore = Math.max(10, Math.round(100 - (memoryMoves - 6) * 5));
          postToGoogleSheets({
            action: "saveScore",
            id: uProfile.id,
            nama: uProfile.name || "Anonim",
            game: "MEMORI_KARTU",
            level: "Siaga Stroke",
            skor: memScore,
            waktu: 0,
            benar: 6,
            total: 6,
            status: "Selesai Sempurna",
            catatan: `Selesai dalam ${memoryMoves} langkah gerakan`
          });
        }
      }, 500);
    } else {
      setTimeout(() => {
        flippedIndices = [];
        isCheckingMemory = false;
        renderMemoryGrid();
      }, 900);
    }
  }
}

// ========================================================
// 8. 5 MODUL UTAMA CAREGIVER & CHECKLIST HARIAN
// ========================================================
function initGuideModules() {
  const container = document.getElementById('guide-modules-container');
  if (!container) return;
  container.innerHTML = '';

  SIAGA_DATA.guideModules.forEach(mod => {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.justifyContent = 'space-between';
    card.innerHTML = `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
          <span style="font-size: 1.8rem;">${mod.icon}</span>
          <span class="fast-pill" style="background: var(--primary-light); color: var(--primary); font-size: 0.75rem;">${mod.badge}</span>
        </div>
        <h4 style="font-size: 1.1rem; font-weight: 800; margin-bottom: 0.4rem; color: var(--text-main);">${mod.id}. ${mod.title}</h4>
        <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.25rem;">${mod.desc}</p>
      </div>
      <button type="button" class="btn-primary" style="background: var(--primary); color: white; width: 100%; justify-content: center; font-size: 0.88rem;" onclick="openGuideModal(${mod.id})">
        Mulai Modul →
      </button>
    `;
    container.appendChild(card);
  });
}

function openGuideModal(modId) {
  const mod = SIAGA_DATA.guideModules.find(m => m.id === modId);
  if (!mod) return;

  document.getElementById('guide-detail-badge').textContent = mod.badge;
  document.getElementById('guide-detail-title').textContent = `${mod.id}. ${mod.title}`;
  document.getElementById('guide-detail-desc').textContent = mod.desc;

  const sectionsContainer = document.getElementById('guide-detail-sections');
  sectionsContainer.innerHTML = '';

  mod.details.forEach(sec => {
    const item = document.createElement('div');
    item.style.background = 'var(--bg-subtle)';
    item.style.padding = '1rem 1.25rem';
    item.style.borderRadius = 'var(--radius-sm)';
    item.style.border = '1px solid var(--border-color)';
    item.innerHTML = `
      <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 0.35rem;">📌 ${sec.heading}</h5>
      <p style="font-size: 0.9rem; color: var(--text-main); line-height: 1.6;">${sec.text}</p>
    `;
    sectionsContainer.appendChild(item);
  });

  document.getElementById('modal-guide-detail').classList.add('active');
}

// Daily Checklist
function initDailyChecklist() {
  const saved = localStorage.getItem('siaga_daily_checklist');
  let list = SIAGA_DATA.dailyChecklist;
  if (saved) {
    try { list = JSON.parse(saved); } catch (e) {}
  }

  const container = document.getElementById('checklist-items-container');
  if (!container) return;
  container.innerHTML = '';

  list.forEach((item, idx) => {
    const row = document.createElement('label');
    row.style.display = 'flex';
    row.style.alignItems = 'center';
    row.style.gap = '0.75rem';
    row.style.background = 'var(--bg-subtle)';
    row.style.padding = '0.75rem 1rem';
    row.style.borderRadius = 'var(--radius-sm)';
    row.style.border = '1px solid var(--border-color)';
    row.style.cursor = 'pointer';
    row.innerHTML = `
      <input type="checkbox" id="chk-${item.id}" ${item.done ? 'checked' : ''} onchange="toggleChecklistItem(${idx})">
      <span style="font-size: 0.92rem; ${item.done ? 'text-decoration: line-through; color: var(--text-muted);' : 'font-weight: 600; color: var(--text-main);'}">${item.text}</span>
    `;
    container.appendChild(row);
  });
}

function toggleChecklistItem(idx) {
  const saved = localStorage.getItem('siaga_daily_checklist');
  let list = SIAGA_DATA.dailyChecklist;
  if (saved) {
    try { list = JSON.parse(saved); } catch (e) {}
  }
  list[idx].done = !list[idx].done;
  localStorage.setItem('siaga_daily_checklist', JSON.stringify(list));
  initDailyChecklist();
}

function openChecklistModal() {
  initDailyChecklist();
  document.getElementById('modal-checklist').classList.add('active');
}

// ========================================================
// 9. ZBI (ZARIT BURDEN INTERVIEW - 21 SOAL MEDIS RESMI)
// ========================================================
const zbiScores = {};

function initZbiQuestions() {
  const container = document.getElementById('zbi-questions-container');
  if (!container) return;
  container.innerHTML = '';

  const scaleLabels = ['Tidak Pernah (0)', 'Jarang (1)', 'Kadang (2)', 'Sering (3)', 'Hampir Selalu (4)'];

  SIAGA_DATA.zbiQuestions.forEach((q, idx) => {
    zbiScores[idx] = 0;
    const div = document.createElement('div');
    div.style.background = 'var(--bg-subtle)';
    div.style.padding = '1rem';
    div.style.borderRadius = 'var(--radius-sm)';
    div.style.border = '1px solid var(--border-color)';

    let scaleBtns = '';
    scaleLabels.forEach((label, val) => {
      scaleBtns += `
        <label style="font-size: 0.8rem; display: flex; align-items: center; gap: 0.3rem; cursor: pointer;">
          <input type="radio" name="zbi-${idx}" value="${val}" ${val === 0 ? 'checked' : ''} onchange="zbiScores[${idx}] = ${val}">
          ${label}
        </label>
      `;
    });

    div.innerHTML = `
      <p style="font-weight: 600; font-size: 0.92rem; margin-bottom: 0.5rem; line-height: 1.4;">${idx + 1}. ${q}</p>
      <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">${scaleBtns}</div>
    `;
    container.appendChild(div);
  });
}

function calculateZbiScore() {
  let total = 0;
  Object.values(zbiScores).forEach(v => total += v);

  const resView = document.getElementById('zbi-result-view');
  const badge = document.getElementById('zbi-badge');
  const scoreText = document.getElementById('zbi-score-text');
  const descText = document.getElementById('zbi-desc-text');

  scoreText.textContent = `Skor Total Beban Caregiver: ${total} / 84`;

  if (total >= 41) {
    badge.className = 'result-badge badge-high';
    badge.textContent = 'Beban Berat (Risiko Tinggi Burnout)';
    descText.textContent = 'Anda mengalami tingkat kelelahan emosional dan fisik yang sangat tinggi. Sangat disarankan berkonsultasi dengan dokter/psikolog, mencari bantuan caregiver cadangan, dan mengatur waktu jeda istirahat (respite care).';
  } else if (total >= 21) {
    badge.className = 'result-badge badge-med';
    badge.textContent = 'Beban Ringan hingga Sedang';
    descText.textContent = 'Terdapat tanda-tanda stres dan kelelahan fisik. Luangkan waktu untuk relaksasi diri, tidur cukup, dan bagi tugas merawat pasien dengan keluarga lain.';
  } else {
    badge.className = 'result-badge badge-low';
    badge.textContent = 'Beban Minimal / Terkelola Baik';
    descText.textContent = 'Kondisi psikologis dan adaptasi Anda dalam merawat kerabat relatif stabil. Tetap jaga keseimbangan antara waktu istirahat dan nutrisi harian Anda.';
  }

  resView.style.display = 'block';
  resView.scrollIntoView({ behavior: 'smooth' });

  // Sinkronisasi Hasil Evaluasi Beban Caregiver (ZBI) ke Google Sheets
  const userProf = getOrEnsureSiagaUserProfile();
  postToGoogleSheets({
    action: "saveScore",
    id: userProf.id,
    nama: userProf.name || "Caregiver",
    game: "ZBI_CAREGIVER",
    level: "21 Pertanyaan",
    skor: total,
    waktu: 0,
    benar: total,
    total: 84,
    status: badge.textContent,
    catatan: descText.textContent
  });
}

// ========================================================
// 10. JURNAL SPIRITUAL CAREGIVER
// ========================================================
function getSpiritualEntries() {
  const saved = localStorage.getItem('siaga_spiritual_entries');
  if (saved) {
    try { return JSON.parse(saved); } catch (e) { return []; }
  }
  return [
    {
      date: new Date().toLocaleDateString('id-ID'),
      mood: '🤲 Bersyukur & Ikhlas',
      domain: 'Personal (Kekuatan & Makna Diri)',
      note: 'Hari ini merasa bersyukur pasien bisa latihan gerak tangan dengan lancar dan tersenyum.'
    }
  ];
}

function saveSpiritualJournal() {
  const mood = document.getElementById('spiritual-mood-select').value;
  const domain = document.getElementById('spiritual-domain-select').value;
  const note = document.getElementById('spiritual-note-input').value.trim();

  if (!note) {
    showToast("Silakan tuliskan refleksi atau rasa syukur Anda terlebih dahulu.", false);
    return;
  }

  const entries = getSpiritualEntries();
  entries.unshift({
    date: new Date().toLocaleDateString('id-ID'),
    mood,
    domain,
    note
  });

  localStorage.setItem('siaga_spiritual_entries', JSON.stringify(entries));
  document.getElementById('spiritual-note-input').value = '';
  renderSpiritualEntries();
  showToast("Catatan refleksi spiritual berhasil disimpan!", true);

  // Sinkronisasi Jurnal Spiritual Caregiver ke Google Sheets
  const userProf = getOrEnsureSiagaUserProfile();
  postToGoogleSheets({
    action: "saveScore",
    id: userProf.id,
    nama: userProf.name || "Caregiver",
    game: "JURNAL_SPIRITUAL",
    level: mood,
    skor: 100,
    waktu: 0,
    benar: 1,
    total: 1,
    status: domain,
    catatan: note
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderSpiritualEntries() {
  const entries = getSpiritualEntries();
  const list = document.getElementById('spiritual-entries-list');
  if (!list) return;

  list.innerHTML = '';
  entries.forEach(item => {
    const card = document.createElement('div');
    card.style.background = 'var(--bg-subtle)';
    card.style.padding = '0.75rem 1rem';
    card.style.borderRadius = 'var(--radius-sm)';
    card.style.border = '1px solid var(--border-color)';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.25rem;">
        <span>${escapeHtml(item.date)} • <strong>${escapeHtml(item.mood)}</strong></span>
        <span>${escapeHtml(item.domain)}</span>
      </div>
      <p style="font-size: 0.9rem; color: var(--text-main);">${escapeHtml(item.note)}</p>
    `;
    list.appendChild(card);
  });
}

// ========================================================
// 11. USER PROFILE & AUTH
// ========================================================
function getOrEnsureSiagaUserProfile() {
  try {
    const parsed = JSON.parse(localStorage.getItem('siaga_user_profile') || '{}');
    if (parsed && parsed.id) return parsed;
    const fallback = {
      id: "R-" + Math.floor(1000 + Math.random() * 9000),
      name: parsed.name || "",
      role: parsed.role || "Umum"
    };
    localStorage.setItem('siaga_user_profile', JSON.stringify(fallback));
    return fallback;
  } catch (e) {
    return { id: "R-1000", name: "Anonim", role: "Umum" };
  }
}

function loadUserProfile() {
  let saved = localStorage.getItem('siaga_user_profile');
  const cerebroSession = localStorage.getItem('stroke_user_session');
  if (cerebroSession) {
    try {
      const cu = JSON.parse(cerebroSession);
      if (cu && cu.nama) {
        const profile = {
          id: cu.id || ("R-" + Math.floor(1000 + Math.random() * 9000)),
          name: cu.nama,
          age: cu.usia || "",
          gender: cu.jenisKelamin || "",
          role: 'Remaja / Siswa'
        };
        localStorage.setItem('siaga_user_profile', JSON.stringify(profile));
        saved = JSON.stringify(profile);
      }
    } catch (e) {}
  }
  if (saved) {
    try {
      const u = JSON.parse(saved);
      if (u.name) {
        const btn = document.getElementById('btn-auth-user');
        if (btn) btn.title = `${u.name} (${u.role || 'Pengguna'})`;
      }
      if (u.age && document.getElementById('screen-age')) {
        document.getElementById('screen-age').value = u.age;
      }
      if (u.gender && document.getElementById('screen-gender')) {
        const gLow = u.gender.toLowerCase();
        document.getElementById('screen-gender').value = (gLow.includes('perempuan') || gLow.includes('wanita')) ? 'wanita' : 'pria';
      }
    } catch (e) {}
  }
}

function saveUserProfile() {
  const name = document.getElementById('auth-input-name').value.trim();
  const role = document.getElementById('auth-input-role').value;
  if (!name) {
    showToast("Silakan isi nama Anda terlebih dahulu.", false);
    return;
  }

  const existing = getOrEnsureSiagaUserProfile();
  const uId = existing.id || ("R-" + Math.floor(1000 + Math.random() * 9000));
  const profile = { ...existing, id: uId, name, role };
  localStorage.setItem('siaga_user_profile', JSON.stringify(profile));
  loadUserProfile();
  closeModal('modal-auth');

  // Sinkronisasi Profil Pengguna ke Google Sheets secara otomatis
  postToGoogleSheets({
    action: "register",
    id: uId,
    nama: name,
    password: "-",
    usia: "",
    gender: "",
    sekolah: role
  });

  showToast(`Selamat datang, ${name}! Profil berhasil disimpan.`, true);
}

// ========================================================
// 12. MODALS CONTROLLER
// ========================================================
function openEmergencyModal() {
  document.getElementById('modal-emergency').classList.add('active');
}

function openComicModal() {
  document.getElementById('modal-comic').classList.add('active');
}

function openInfografisModal(src) {
  document.getElementById('infografis-preview-img').src = src;
  document.getElementById('modal-infografis').classList.add('active');
}

function openZbiModal() {
  document.getElementById('modal-zbi').classList.add('active');
}

function openSpiritualJournalModal() {
  document.getElementById('modal-spiritual').classList.add('active');
}

function openBereavementPdfModal() {
  document.getElementById('modal-bereavement-pdf').classList.add('active');
}

function openNotificationsModal() {
  document.getElementById('modal-notifications').classList.add('active');
}

function openAuthModal() {
  const saved = localStorage.getItem('siaga_user_profile');
  if (saved) {
    try {
      const u = JSON.parse(saved);
      document.getElementById('auth-input-name').value = u.name || '';
      document.getElementById('auth-input-role').value = u.role || 'Caregiver';
    } catch (e) {}
  }
  document.getElementById('modal-auth').classList.add('active');
}

function closeModal(modalId) {
  const el = document.getElementById(modalId);
  if (el) el.classList.remove('active');
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('active');
  }
});

// ==========================================
// PENGATURAN MUSIK LATAR (BACKGROUND MUSIC / BGM)
// ==========================================
let bgmAudio = null;

function initBGM() {
  bgmAudio = document.getElementById('bgm-music');
  if (!bgmAudio) return;

  bgmAudio.volume = 0.35;

  // Jika pengguna memutar audio meditasi atau video edukasi, jeda BGM agar suara tidak bertumpuk
  document.querySelectorAll('audio:not(#bgm-music), video').forEach(otherMedia => {
    otherMedia.addEventListener('play', () => {
      if (bgmAudio && !bgmAudio.paused) {
        bgmAudio.pause();
        updateBGMUI(false);
      }
    });
  });

  const isMuted = localStorage.getItem('cerebro_bgm_muted') === 'true';
  updateBGMUI(!isMuted && !bgmAudio.paused);

  if (!isMuted) {
    const playPromise = bgmAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        updateBGMUI(true);
      }).catch(() => {
        updateBGMUI(false);
        const autoStart = () => {
          if (localStorage.getItem('cerebro_bgm_muted') !== 'true' && bgmAudio && bgmAudio.paused) {
            bgmAudio.play().then(() => {
              updateBGMUI(true);
            }).catch(() => {});
          }
          document.removeEventListener('click', autoStart);
          document.removeEventListener('keydown', autoStart);
          document.removeEventListener('touchstart', autoStart);
        };
        document.addEventListener('click', autoStart, { once: true });
        document.addEventListener('keydown', autoStart, { once: true });
        document.addEventListener('touchstart', autoStart, { once: true });
      });
    }
  } else {
    updateBGMUI(false);
  }
}

function toggleBGM() {
  if (!bgmAudio) {
    bgmAudio = document.getElementById('bgm-music');
    if (!bgmAudio) return;
  }

  if (bgmAudio.paused) {
    bgmAudio.play().then(() => {
      localStorage.setItem('cerebro_bgm_muted', 'false');
      updateBGMUI(true);
    }).catch(err => {
      console.warn('Gagal memutar audio:', err);
    });
  } else {
    bgmAudio.pause();
    localStorage.setItem('cerebro_bgm_muted', 'true');
    updateBGMUI(false);
  }
}

function updateBGMUI(isPlaying) {
  const floatBtn = document.getElementById('btn-floating-music');
  const floatIcon = document.getElementById('floating-music-icon');
  const floatText = document.getElementById('floating-music-text');

  if (floatBtn) {
    if (isPlaying) {
      floatBtn.classList.remove('is-muted');
      floatBtn.classList.add('is-playing');
      if (floatIcon) floatIcon.textContent = '🔊';
      if (floatText) floatText.textContent = 'Musik';
      floatBtn.title = 'Matikan Musik Latar (Klik untuk jeda)';
    } else {
      floatBtn.classList.remove('is-playing');
      floatBtn.classList.add('is-muted');
      if (floatIcon) floatIcon.textContent = '🔇';
      if (floatText) floatText.textContent = 'Mute';
      floatBtn.title = 'Nyalakan Musik Latar (Klik untuk putar)';
    }
  }

  const sideBtn = document.getElementById('btn-music-toggle');
  if (sideBtn) {
    sideBtn.textContent = isPlaying ? '🔊' : '🔇';
    sideBtn.title = isPlaying ? 'Matikan Musik Latar' : 'Nyalakan Musik Latar';
  }
}
