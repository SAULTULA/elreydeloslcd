(() => {
  /**
   * Número de WhatsApp oficial del local (011 15-6579-6507).
   * Formato internacional sin "+" ni espacios: 5491165796507
   */
  const WHATSAPP_NUMBER = "5491165796507";

  /**
   * Catálogo base: incluye los artículos reales indexados en info.md
   * y repuestos representativos de las 5 subcategorías del sitio.
   */
  const PRODUCTS = [
    {
      id: "main-un32j4000",
      title: "Placa Main TV Samsung UN32J4000",
      category: "Placas Main",
      brand: "SAMSUNG",
      boardCode: "BN41-02360B / BN94-08318",
      tvModel: "UN32J4000AGCFV",
      condition: "Probada en laboratorio",
      price: 58000,
      stock: "Disponible",
    },
    {
      id: "main-32m100digitun",
      title: "Placa Main TV LCD 32m100digitun",
      category: "Placas Main",
      brand: "DIGITUN / GENÉRICA",
      boardCode: "32M100DIGITUN-REV1.2",
      tvModel: "TV LCD 32 pulgadas",
      condition: "Recuperada · Testeada",
      price: 42000,
      stock: "Disponible",
    },
    {
      id: "main-50pud6654",
      title: "Botonera y Sensor Remoto TV Philips 50PUD6654/77",
      category: "Placas Main",
      brand: "PHILIPS",
      boardCode: "715GA017-R01-000-004Y",
      tvModel: "50PUD6654/77",
      condition: "Usado · Original",
      price: 24500,
      stock: "Disponible",
    },
    {
      id: "tcon-sony-kdl",
      title: "Placa T-Con Sony Bravia KDL-40",
      category: "Placas T con",
      brand: "SONY",
      boardCode: "T400HW03 V0 / 40T01-C02",
      tvModel: "KDL-40EX405 / KDL-40BX400",
      condition: "Probada en laboratorio",
      price: 34000,
      stock: "Disponible",
    },
    {
      id: "tcon-lg-43uj",
      title: "Placa T-Con LG 43\" UHD 4K",
      category: "Placas T con",
      brand: "LG",
      boardCode: "6870C-0532C",
      tvModel: "43UJ6560 / 43UK6300",
      condition: "Original · Testeada",
      price: 38500,
      stock: "Disponible",
    },
    {
      id: "fuente-philips-43",
      title: "Fuente de Alimentación Philips 43\"",
      category: "Fuentes",
      brand: "PHILIPS",
      boardCode: "715G7734-P01-005-002H",
      tvModel: "43PFG5102/77",
      condition: "Probada en banco",
      price: 54000,
      stock: "Disponible",
    },
    {
      id: "fuente-samsung-40",
      title: "Fuente Power Supply Samsung 40\" LED",
      category: "Fuentes",
      brand: "SAMSUNG",
      boardCode: "BN44-00703A / L40S1_ESM",
      tvModel: "UN40H5100 / UN40H5500",
      condition: "Original · Testeada",
      price: 62000,
      stock: "Disponible",
    },
    {
      id: "barras-lg-32ln",
      title: "Kit Barras de LED LG 32\" (3 unidades)",
      category: "Barras de Led",
      brand: "LG",
      boardCode: "6916L-1437A / 6916L-1438A",
      tvModel: "32LN5400 / 32LN570B",
      condition: "Nuevo · Aluminio",
      price: 31000,
      stock: "Disponible",
    },
    {
      id: "tiras-samsung-43",
      title: "Juego Tiras de LED Samsung 43\" NU/RU",
      category: "Tiras de Led",
      brand: "SAMSUNG",
      boardCode: "BN96-45954A / LM41-00614A",
      tvModel: "UN43NU7100 / UN43RU7100",
      condition: "Nuevo · 100% Original",
      price: 46500,
      stock: "Disponible",
    },
  ];

  let activeCategory = "Todas";
  let searchQuery = "";

  const productGrid = document.getElementById("productGrid");
  const catalogStatus = document.getElementById("catalogStatus");
  const catalogSearch = document.getElementById("catalogSearch");
  const directWaLookup = document.getElementById("directWaLookup");
  const categoryButtons = document.querySelectorAll("[data-category]");
  const dropdownCategoryButtons = document.querySelectorAll("[data-category-jump]");
  const heroSearchForm = document.getElementById("heroSearchForm");
  const heroSearchInput = document.getElementById("heroSearchInput");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function updateDirectWaButton() {
    const query = searchQuery.trim();
    const message = query
      ? `Hola El Rey de los LCD, consulto disponibilidad y precio por el repuesto / modelo: ${query}.`
      : "Hola El Rey de los LCD, consulto disponibilidad y precio de un repuesto.";
    directWaLookup.href = buildWhatsAppUrl(message);
  }

  function getFilteredProducts() {
    const query = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === "Todas" || item.category === activeCategory;
      if (!matchesCategory) return false;

      if (query) {
        const haystack = `${item.title} ${item.boardCode} ${item.tvModel} ${item.brand} ${item.category}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }

  function renderProducts() {
    updateDirectWaButton();
    const items = getFilteredProducts();
    productGrid.innerHTML = "";

    catalogStatus.textContent =
      items.length === 1
        ? "Mostrando 1 repuesto destacado"
        : `Mostrando ${items.length} repuestos destacados en "${activeCategory}" (si no ves el tuyo, consultanos por WhatsApp)`;

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "product-empty";
      const queryText = searchQuery.trim();
      const emptyWaMessage = queryText
        ? `Hola El Rey de los LCD, busco disponibilidad y precio para: ${queryText}.`
        : "Hola El Rey de los LCD, consulto disponibilidad de un repuesto.";

      empty.innerHTML = `
        <p><strong>No está cargado en la vista rápida, pero tenemos +500 repuestos en depósito.</strong></p>
        <p>Consultanos directo por WhatsApp indicando el código de placa o modelo de TV.</p>
        <a
          href="${buildWhatsAppUrl(emptyWaMessage)}"
          target="_blank"
          rel="noopener noreferrer"
          class="button button--whatsapp"
        >
          Consultar "${queryText || "repuesto"}" por WhatsApp
        </a>
      `;
      productGrid.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";

      const waMessage = `Hola El Rey de los LCD, consulto disponibilidad y precio por: ${item.title} (Código: ${item.boardCode} / TV: ${item.tvModel}).`;

      card.innerHTML = `
        <div class="product-card__top">
          <span class="product-card__category">${item.category}</span>
          <span class="product-card__condition">${item.condition}</span>
        </div>
        <div class="product-card__visual">
          <span class="product-card__brand">${item.brand}</span>
          <span class="product-card__code">${item.boardCode}</span>
        </div>
        <h3 class="product-card__title">${item.title}</h3>
        <p class="product-card__model">Modelo compatible: <strong>${item.tvModel}</strong></p>
        <div class="product-card__meta">
          <span class="product-card__price">Precio: a consultar</span>
          <span class="product-card__stock">● ${item.stock}</span>
        </div>
        <a
          href="${buildWhatsAppUrl(waMessage)}"
          target="_blank"
          rel="noopener noreferrer"
          class="button button--whatsapp"
        >
          Consultar por WhatsApp
        </a>
      `;

      productGrid.appendChild(card);
    });
  }

  function setCategory(categoryName) {
    activeCategory = categoryName;
    categoryButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === categoryName;
      btn.classList.toggle("category-tabs__btn--active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
    renderProducts();
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategory(btn.dataset.category);
    });
  });

  dropdownCategoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategory(btn.dataset.categoryJump);
      mainNav.classList.remove("nav--open");
      navToggle.setAttribute("aria-expanded", "false");
      document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
    });
  });

  catalogSearch.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProducts();
  });

  heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchQuery = heroSearchInput.value;
    catalogSearch.value = searchQuery;
    setCategory("Todas");
    document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
  });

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

  renderProducts();
})();
