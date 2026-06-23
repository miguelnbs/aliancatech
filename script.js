const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#menu-principal");

if (window.lucide) {
  window.lucide.createIcons();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const quoteForm = document.querySelector("#quote-form");

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const nome = String(formData.get("nome") || "").trim();
    const equipamento = String(formData.get("equipamento") || "").trim();
    const mensagem = String(formData.get("mensagem") || "").trim();

    const text = [
      "Olá, gostaria de fazer um orçamento com a AliançaTech.",
      "",
      `Nome: ${nome}`,
      `Equipamento: ${equipamento}`,
      `Descrição: ${mensagem}`,
    ].join("\n");

    const url = `https://wa.me/5561993886538?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
