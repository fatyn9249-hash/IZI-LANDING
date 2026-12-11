document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 20);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Ouvrir le menu" : "Fermer le menu");
    nav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Ouvrir le menu");
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });

  document.querySelectorAll(".faq-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const isOpen = button.getAttribute("aria-expanded") === "true";

      document.querySelectorAll(".faq-item").forEach((otherItem) => {
        const otherButton = otherItem.querySelector("button");
        const otherAnswer = otherItem.querySelector(".faq-answer");
        otherButton.setAttribute("aria-expanded", "false");
        otherAnswer.style.maxHeight = null;
      });

      if (!isOpen) {
        button.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  const firstAnswer = document.querySelector(".faq-item .faq-answer");
  if (firstAnswer) firstAnswer.style.maxHeight = `${firstAnswer.scrollHeight}px`;

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  const form = document.querySelector("#contact-form");
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;

    form.querySelectorAll("[required]").forEach((field) => {
      const fieldValid = field.checkValidity();
      field.classList.toggle("invalid", !fieldValid);
      if (!fieldValid) valid = false;
    });

    if (!valid) {
      status.textContent = "Veuillez compléter tous les champs requis.";
      status.style.color = "#b85c50";
      form.querySelector(".invalid")?.focus();
      return;
    }

    const data = new FormData(form);
    const text = encodeURIComponent(
      `Bonjour Maison Élan,\nJe suis ${data.get("name")}.\nTéléphone : ${data.get("phone")}\nEmail : ${data.get("email")}\n\n${data.get("message")}`
    );
    status.textContent = "Votre demande est prête — ouverture de WhatsApp...";
    status.style.color = "#65775c";
    form.reset();
    window.setTimeout(() => {
      window.open(`https://wa.me/2250700000000?text=${text}`, "_blank", "noopener");
    }, 400);
  });

  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("invalid");
      if (status) status.textContent = "";
    });
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
});
