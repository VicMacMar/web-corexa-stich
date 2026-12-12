/* ==========================================================================
   Club Tenis Camp de Morvedre (Corexa) - Interacciones básicas de interfaz
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initModals();
  initTabs();
  initQuiz();
  initLoginForm();
});

/* Menú responsive en cabecera */
function initMobileNav() {
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector(".main-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* Modales nativos <dialog> */
function initModals() {
  document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const modalId = trigger.getAttribute("data-modal-open");
      const dialog = document.getElementById(modalId);
      if (dialog && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = btn.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  document.querySelectorAll("dialog.modal").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
}

/* Pestañas del Área Personal */
function initTabs() {
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  if (!tabButtons.length) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-tab-target");

      document.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.add("hidden");
      });
      document.querySelectorAll("[data-tab-target]").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });

      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.remove("hidden");
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
    });
  });
}

/* Cuestionario inicial de nivel */
function initQuiz() {
  const quizWrap = document.getElementById("quiz-progress-wrap");
  if (!quizWrap) return;

  const stepMeta = {
    1: { label: "Paso 1 de 3 · Experiencia y frecuencia", pct: "33%" },
    2: { label: "Paso 2 de 3 · Golpes que dominas", pct: "66%" },
    3: { label: "Paso 3 de 3 · Competición y físico", pct: "100%" },
  };

  document.querySelectorAll("[data-quiz-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.getAttribute("data-quiz-step");
      document.querySelectorAll(".quiz-step").forEach((s) => s.classList.add("hidden"));

      const target = document.getElementById("step-" + step);
      if (target) target.classList.remove("hidden");

      const meta = stepMeta[step];
      if (meta) {
        document.getElementById("step-label").textContent = meta.label;
        document.getElementById("step-pct").textContent = meta.pct;
        document.getElementById("step-bar").style.width = meta.pct;
      }
    });
  });

  const finishBtn = document.querySelector("[data-quiz-finish]");
  if (finishBtn) {
    finishBtn.addEventListener("click", () => {
      document.querySelectorAll(".quiz-step").forEach((s) => s.classList.add("hidden"));
      quizWrap.classList.add("hidden");
      const result = document.getElementById("step-result");
      if (result) result.classList.remove("hidden");
    });
  }
}

/* Validación básica del formulario de acceso (maqueta) */
function initLoginForm() {
  const form = document.getElementById("login-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("login-email").value.trim();
    const pass = document.getElementById("login-pass").value.trim();
    const errorBox = document.getElementById("login-error");

    if (!email || pass.length < 4) {
      if (errorBox) errorBox.classList.remove("hidden");
      return;
    }

    window.location.href = "perfil.html";
  });
}
