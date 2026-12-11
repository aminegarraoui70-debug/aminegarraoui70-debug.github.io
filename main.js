document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".navbar-burger").forEach((burger) => {
    burger.addEventListener("click", () => {
      const target = document.getElementById(burger.dataset.target);
      burger.classList.toggle("is-active");
      target.classList.toggle("is-active");
    });
  });

  const modal = document.getElementById("signup-modal");
  const planSelect = document.getElementById("signup-plan");

  const openModal = (plan) => {
    if (!modal) return;
    if (plan && planSelect) planSelect.value = plan;
    modal.classList.add("is-active");
  };

  const closeModal = () => {
    if (modal) modal.classList.remove("is-active");
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.plan));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  const form = document.getElementById("signup-form");
  const confirmation = document.getElementById("signup-confirmation");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("is-hidden");
      confirmation.classList.remove("is-hidden");
    });
  }
});
