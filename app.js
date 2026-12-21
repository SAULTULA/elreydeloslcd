(() => {
  /**
   * Número de WhatsApp oficial del local (011 15-6579-6507).
   * Formato internacional sin "+" ni espacios: 5491165796507
   */
  const WHATSAPP_NUMBER = "5491165796507";

  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("nav--open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const type = document.getElementById("contactType").value;
    const model = document.getElementById("contactModel").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const fullText = `Hola El Rey de los LCD! Soy ${name}. Consulta: ${type}. Equipo/Placa: ${model}. Detalle: ${message}`;
    const url = buildWhatsAppUrl(fullText);

    contactFeedback.innerHTML = `Consulta lista: <a href="${url}" target="_blank" rel="noopener noreferrer" class="contact-form__link">Abrir WhatsApp con el mensaje prearmado →</a>`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
})();
