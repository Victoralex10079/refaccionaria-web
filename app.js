/* ==========================================================================
   HBO MOTOS - APP LOGIC (RED & LIGHT MODE REDESIGN)
   ========================================================================== */

// --- BASE DE DATOS DE PRODUCTOS REALES ---
const PRODUCTS = [
  // --- REFACCIONES ---
  // Aceite
  {
    sku: "REF-ACE-01",
    name: "Aceite Sintético Motul 7100 4T 10W40 1L",
    category: "Aceite",
    price: 360,
    featured: true,
    inStock: true,
    description: "Lubricante 100% sintético con tecnología de ésteres para protección máxima del embrague y caja de cambios."
  },
  {
    sku: "REF-ACE-02",
    name: "Aceite Repsol Moto Sintético 4T 10W40 1L",
    category: "Aceite",
    price: 280,
    featured: false,
    inStock: true,
    description: "Excelente estabilidad térmica para motores de alto cilindraje y conducción demandante."
  },
  // Filtros
  {
    sku: "REF-FIL-01",
    name: "Filtro de Aceite Premium Roda",
    category: "Filtros",
    price: 120,
    featured: false,
    inStock: true,
    description: "Filtración de partículas microscópicas de metal para alargar la vida útil de tu motor."
  },
  {
    sku: "REF-FIL-02",
    name: "Filtro de Aire Deportivo de Alto Flujo",
    category: "Filtros",
    price: 240,
    featured: true,
    inStock: true,
    description: "Mejora la admisión de aire aumentando la potencia y respuesta de aceleración."
  },
  // Bujías
  {
    sku: "REF-BUJ-01",
    name: "Bujía de Iridio Laser Premium NGK CR8EIX",
    category: "Bujías",
    price: 285,
    featured: true,
    inStock: true,
    description: "Encendido ultra rápido y eficiente, reduce el consumo de combustible y emisiones."
  },
  // Baleros
  {
    sku: "REF-BAL-01",
    name: "Juego de Baleros Roda 6203-2RS",
    category: "Baleros",
    price: 180,
    featured: false,
    inStock: true,
    description: "Baleros sellados con doble protección de caucho contra polvo y humedad."
  },
  // Cámaras
  {
    sku: "REF-CAM-01",
    name: "Cámara Reforzada Roda Rin 18 (3.00-18)",
    category: "Cámaras",
    price: 150,
    featured: false,
    inStock: true,
    description: "Fabricada en caucho butilo de alta resistencia a pinchazos y retención de aire."
  },
  // Balatas
  {
    sku: "REF-BLT-01",
    name: "Balatas Delanteras Sintetizadas de Alta Fricción",
    category: "Balatas",
    price: 320,
    featured: true,
    inStock: true,
    description: "Frenado progresivo y sin fatiga, excelente rendimiento en altas temperaturas."
  },
  // Cadenas
  {
    sku: "REF-CAD-01",
    name: "Cadena de Transmisión Reforzada Dorada 520H",
    category: "Cadenas",
    price: 680,
    featured: true,
    inStock: true,
    description: "Eslabones endurecidos de alta tensión ideales para torque extremo y durabilidad."
  },
  // Pilas
  {
    sku: "REF-PIL-01",
    name: "Batería de Gel HOK 12V 7Ah Sellada",
    category: "Pilas",
    price: 890,
    featured: false,
    inStock: true,
    description: "Tecnología de gel libre de mantenimiento, alta potencia de arranque en frío."
  },
  // Llantas
  {
    sku: "REF-LLA-01",
    name: "Llanta Deportiva Michelin Pilot Street 120/70-17",
    category: "Llantas",
    price: 1680,
    featured: true,
    inStock: true,
    description: "Excelente balance entre agarre en piso mojado y durabilidad del labrado."
  },
  // Rines
  {
    sku: "REF-RIN-01",
    name: "Rin de Rayos Reforzado Cromado Delantero 1.60-18",
    category: "Rines",
    price: 750,
    featured: false,
    inStock: true,
    description: "Aro de acero reforzado de calibre pesado con acabado cromado espejo de alta resistencia."
  },

  // --- ACCESORIOS ---
  // Calaveras
  {
    sku: "ACC-CAL-01",
    name: "Calavera LED Trasera Ahumada con Direccionales",
    category: "Calaveras",
    price: 450,
    featured: false,
    inStock: true,
    description: "Iluminación secuencial moderna para mayor visibilidad nocturna y estilo deportivo."
  },
  // Focos
  {
    sku: "ACC-FOC-01",
    name: "Foco Led H4 HyperWhite 6000K Ultrabrillante",
    category: "Focos",
    price: 190,
    featured: false,
    inStock: true,
    description: "Aumenta un 200% el rango visual nocturno sin deslumbrar al tráfico opuesto."
  },
  // Cascos
  {
    sku: "ACC-CAS-01",
    name: "Casco Integral Deportivo Certificado DOT HOK",
    category: "Cascos",
    price: 1550,
    featured: true,
    inStock: true,
    description: "Coraza de policarbonato de alta resistencia, visor antirrayas y diseño aerodinámico."
  },
  // Manubrios
  {
    sku: "ACC-MAN-01",
    name: "Manubrio Deportivo de Aluminio Tipo Protaper 28mm",
    category: "Manubrios",
    price: 590,
    featured: false,
    inStock: true,
    description: "Mayor rigidez y control de manejo con reducción efectiva de vibraciones en las manos."
  },
  // Guantes
  {
    sku: "ACC-GUA-01",
    name: "Guantes de Moto Térmicos con Protección de Carbono",
    category: "Guantes",
    price: 340,
    featured: true,
    inStock: true,
    description: "Protecciones rígidas en nudillos, compatibles con pantallas táctiles."
  },
  // Defensas
  {
    sku: "ACC-DEF-01",
    name: "Defensa de Motor Tubular Reforzada en Acero",
    category: "Defensas",
    price: 980,
    featured: false,
    inStock: true,
    description: "Puntos de montaje rígidos para protección completa de tapas de motor y chasis."
  },
  // Espejos
  {
    sku: "ACC-ESP-01",
    name: "Espejos Stealth Deportivos de Aluminio CNC",
    category: "Espejos",
    price: 520,
    featured: true,
    inStock: true,
    description: "Espejos ajustables de perfil bajo con cristales antirreflejantes color azul."
  },
  // Sliders
  {
    sku: "ACC-SLI-01",
    name: "Sliders de Eje Anticaídas Roda Delanteros",
    category: "Sliders",
    price: 380,
    featured: false,
    inStock: true,
    description: "Insertos de nylon de alta densidad para mitigar daños por caídas o derrapes."
  },
  // Faros
  {
    sku: "ACC-FAR-01",
    name: "Par de Faros Auxiliares LED con Estrobo e DRL",
    category: "Faros",
    price: 640,
    featured: true,
    inStock: true,
    description: "Faros exploradores de alta penetración con lupas de proyección integradas."
  },
  // Salpicaderas
  {
    sku: "ACC-SAL-01",
    name: "Salpicadera Deportiva Delantera de Plástico ABS",
    category: "Salpicaderas",
    price: 290,
    featured: false,
    inStock: false,
    description: "Diseño aerodinámico universal de alta flexibilidad, resistente al impacto de piedras."
  }
];

// --- CONFIGURACIÓN GLOBAL ---
let selectedCategory = null; // null = Todas las categorías
let searchQuery = "";
let currentFilter = "all"; // all, destacado, disponible
const WHATSAPP_PHONE = "528182714610";

// --- DOM REFERENCES ---
const productsGrid = document.getElementById("productsGrid");
const productCountEl = document.getElementById("productCount");
const filterLabelEl = document.getElementById("filterLabel");
const searchInput = document.getElementById("searchInput");
const autocompleteDropdown = document.getElementById("autocompleteDropdown");
const catalogFilters = document.getElementById("catalogFiltersQuick");
const articleItems = document.querySelectorAll(".article-item");

// --- GENERADOR DE ICONOS SVG DINÁMICOS PARA PRODUCTOS ---
function getProductSVG(category) {
  const baseSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" class="product-placeholder-svg" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">`;
  let paths = "";

  switch (category) {
    case "Aceite":
      paths = `
        <path d="M16 28h32v24H16z" />
        <path d="M24 28v-8a4 4 0 0 1 8 0M32 12h-4v4h4z" />
        <path d="M26 38l6-6 6 6-6 6z" stroke="var(--accent-primary)" />
      `;
      break;
    case "Filtros":
      paths = `
        <path d="M12 12h40v12L36 38v14l-8 4V38L12 24z" />
        <path d="M18 20h28" stroke="var(--accent-primary)" />
        <path d="M24 28h16" />
      `;
      break;
    case "Bujías":
      paths = `
        <path d="M32 8v10M24 18h16v8H24z" />
        <path d="M28 26v16h8V26" />
        <path d="M32 42v10M28 52h8" />
        <path d="M32 14l2-4m-4 0l2 4" stroke="var(--accent-primary)" />
      `;
      break;
    case "Baleros":
      paths = `
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="12" />
        <circle cx="32" cy="18" r="3" fill="currentColor" />
        <circle cx="46" cy="32" r="3" fill="currentColor" />
        <circle cx="32" cy="46" r="3" fill="currentColor" />
        <circle cx="18" cy="32" r="3" fill="currentColor" />
      `;
      break;
    case "Cámaras":
      paths = `
        <circle cx="32" cy="32" r="20" stroke-width="5" />
        <path d="M32 20v4M20 32h4" />
        <circle cx="32" cy="32" r="6" />
      `;
      break;
    case "Balatas":
      paths = `
        <circle cx="32" cy="32" r="22" />
        <path d="M12 24a20 20 0 0 1 20-12" stroke="var(--accent-primary)" stroke-width="4" />
        <path d="M32 44a20 20 0 0 1-20-12" stroke="var(--accent-primary)" stroke-width="4" />
      `;
      break;
    case "Cadenas":
      paths = `
        <rect x="12" y="24" width="16" height="12" rx="4" />
        <rect x="36" y="24" width="16" height="12" rx="4" />
        <path d="M28 30h8" stroke-width="4" stroke="var(--accent-primary)" />
      `;
      break;
    case "Pilas":
      paths = `
        <rect x="16" y="20" width="32" height="32" rx="4" />
        <path d="M22 20v-6h6v6M36 20v-6h6v6" />
        <path d="M22 32h8M25 29v6M36 32h8" stroke="var(--accent-primary)" />
      `;
      break;
    case "Llantas":
      paths = `
        <circle cx="32" cy="32" r="24" />
        <circle cx="32" cy="32" r="16" />
        <path d="M32 8l3 4m-6 0l3-4M32 56l3-4m-6 0l3 4" stroke="var(--accent-primary)" />
      `;
      break;
    case "Rines":
      paths = `
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
        <path d="M32 10v44M10 32h44M16 16l32 32M16 48l32-32" />
      `;
      break;
    case "Calaveras":
      paths = `
        <path d="M32 10C20 22 14 34 14 42a18 18 0 0 0 36 0c0-8-6-20-18-32z" />
        <path d="M24 38c4-4 12-4 16 0" stroke="var(--accent-primary)" />
      `;
      break;
    case "Focos":
      paths = `
        <circle cx="32" cy="26" r="14" />
        <path d="M24 38h16M28 44h8M32 44v8" />
        <path d="M32 20v6M26 26h12" stroke="var(--accent-primary)" />
      `;
      break;
    case "Cascos":
      paths = `
        <path d="M14 32c0-10 8-18 18-18s18 8 18 18c0 12-8 18-18 18s-18-6-18-18z" />
        <path d="M18 36h28M18 36c4 4 12 6 14 6s10-2 14-6" stroke="var(--accent-primary)" stroke-width="2.5" />
      `;
      break;
    case "Manubrios":
      paths = `
        <path d="M8 20c12-8 36-8 48 0M8 20v8M56 20v8" />
        <path d="M28 17v20M36 17v20" />
      `;
      break;
    case "Guantes":
      paths = `
        <path d="M18 48V28a4 4 0 0 1 8 0v-4a4 4 0 0 1 8 0v-2a4 4 0 0 1 8 0v12" />
        <path d="M42 34V22a4 4 0 0 1 8 0v26c0 6-6 10-14 10H24C16 58 18 48 18 48z" />
      `;
      break;
    case "Defensas":
      paths = `
        <path d="M10 20c0 18 8 28 22 34 14-6 22-16 22-34H10z" />
        <path d="M20 30h24" stroke="var(--accent-primary)" />
      `;
      break;
    case "Espejos":
      paths = `
        <ellipse cx="20" cy="20" rx="10" ry="6" />
        <ellipse cx="44" cy="20" rx="10" ry="6" />
        <path d="M20 26l6 14M44 26l-6 14" />
      `;
      break;
    case "Sliders":
      paths = `
        <rect x="14" y="24" width="12" height="16" rx="2" />
        <rect x="38" y="24" width="12" height="16" rx="2" />
        <path d="M26 32h12" stroke-width="4" stroke="var(--accent-primary)" />
      `;
      break;
    case "Faros":
      paths = `
        <circle cx="32" cy="32" r="20" />
        <circle cx="32" cy="32" r="12" />
        <path d="M32 12v4M32 48v4M12 32h4M48 32h4" stroke="var(--accent-primary)" />
      `;
      break;
    case "Salpicaderas":
      paths = `
        <path d="M10 42c8-12 22-18 36-14M14 48c6-10 18-14 30-10" />
        <path d="M10 42l4 6" stroke="var(--accent-primary)" />
      `;
      break;
    default:
      paths = `
        <path d="M12 20h40v32H12z" />
        <circle cx="32" cy="36" r="4" />
      `;
      break;
  }

  return `${baseSVG}${paths}</svg>`;
}

// --- RENDERIZAR CATALOGO DE PRODUCTOS ---
function renderProducts() {
  productsGrid.innerHTML = "";

  let filteredList = PRODUCTS;

  // 1. Filtrar por categoría seleccionada
  if (selectedCategory) {
    filteredList = filteredList.filter(p => p.category === selectedCategory);
    filterLabelEl.textContent = `"${selectedCategory}"`;
  } else {
    filterLabelEl.textContent = "Todas las categorías";
  }

  // 2. Filtrar por búsqueda predictiva
  if (searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase().trim();
    filteredList = filteredList.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // 3. Filtrar por chips de filtro rápido (Todos, Destacados, En Stock)
  if (currentFilter === "destacado") {
    filteredList = filteredList.filter(p => p.featured);
  } else if (currentFilter === "disponible") {
    filteredList = filteredList.filter(p => p.inStock);
  }

  // Conteo de elementos
  productCountEl.textContent = filteredList.length;

  // Si no hay productos
  if (filteredList.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-catalog">
        <div class="empty-catalog-icon"><i class="fa-solid fa-triangle-exclamation"></i></div>
        <h3>No encontramos refacciones compatibles</h3>
        <p>Prueba buscando con palabras clave diferentes o limpiando los filtros actuales.</p>
        <button class="btn-primary" style="margin-top: 20px; font-size:14px; padding: 10px 20px;" onclick="resetAllFilters()">Restablecer Catálogo</button>
      </div>
    `;
    return;
  }

  // Generar tarjetas
  filteredList.forEach((prod, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${index * 0.04}s`;

    const svgIcon = getProductSVG(prod.category);

    // Crear mensaje inteligente de consulta de WhatsApp
    const message = `¡Hola! Vi este producto en su catálogo web y quiero confirmar si lo tienen disponible: ${prod.name} (SKU: ${prod.sku}).`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;

    card.innerHTML = `
      <div>
        <div class="product-badge">${prod.inStock ? 'Disponible' : 'Bajo Pedido'}</div>
        <div class="product-image-container">
          ${svgIcon}
        </div>
        <div class="product-meta">
          <span class="product-sku">SKU: ${prod.sku}</span>
          <h3 class="product-name" title="${prod.name}">${prod.name}</h3>
          <p style="font-size:12px; color:var(--text-secondary); line-height: 1.4; height: 34px; overflow: hidden; margin-bottom:8px;">
            ${prod.description}
          </p>
        </div>
      </div>
      <div>
        <div class="product-price-row">
          <span class="product-price">$${prod.price.toLocaleString('es-MX')} MXN</span>
          <span class="product-price-approx">Stock Físico</span>
        </div>
        <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="whatsapp-stock-btn">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.729-1.457L0 24zm6.59-4.846c1.6.95 3.498 1.452 5.411 1.453 5.441 0 9.864-4.42 9.867-9.861.002-2.637-1.019-5.114-2.875-6.973-1.857-1.859-4.331-2.88-6.967-2.881-5.448 0-9.88 4.417-9.883 9.858-.001 1.947.509 3.848 1.479 5.471L1.13 21.03l4.578-1.201c1.558.851 3.3 1.298 4.939 1.299zm10.743-7.402c-.29-.145-1.714-.847-1.979-.942-.266-.097-.459-.145-.653.146-.193.29-.748.942-.917 1.135-.169.193-.338.217-.627.072-2.317-1.161-3.35-1.662-4.717-4.002-.16-.275-.08-.423.059-.562.124-.125.29-.338.435-.507.145-.169.193-.29.29-.483.097-.193.048-.361-.024-.507-.072-.145-.653-1.571-.895-2.151-.236-.569-.475-.492-.653-.502-.169-.008-.362-.01-.555-.01s-.507.072-.772.361c-.266.29-1.013.99-1.013 2.414s1.038 2.8 1.183 2.993c.145.193 2.043 3.12 4.949 4.377.691.299 1.232.478 1.652.612.695.221 1.328.19 1.828.115.558-.084 1.714-.7 1.956-1.374.242-.675.242-1.254.169-1.374-.073-.12-.266-.192-.556-.338z"/></svg>
          <span>Consultar Stock</span>
        </a>
      </div>
    `;

    productsGrid.appendChild(card);
  });
}

// --- CONFIGURAR FILTRADO DE ARTÍCULOS DESDE LA REJILLA HTML ---
function setupArticlesGridEvents() {
  articleItems.forEach(item => {
    item.addEventListener("click", () => {
      const category = item.dataset.category;

      // Si ya está seleccionada, deseleccionarla
      if (selectedCategory === category) {
        selectedCategory = null;
        item.classList.remove("active");
      } else {
        // Remover active de todos los demás
        articleItems.forEach(i => i.classList.remove("active"));
        selectedCategory = category;
        item.classList.add("active");
      }

      // Resetear chips rápidos a "Todos"
      const chips = catalogFilters.querySelectorAll(".filter-chip");
      chips.forEach(c => c.classList.remove("active"));
      chips[0].classList.add("active");
      currentFilter = "all";

      renderProducts();

      // Desplazarse suavemente a catálogo para ver los resultados
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// --- RESETEAR TODOS LOS FILTROS COMPLETAMENTE ---
function resetAllFilters() {
  selectedCategory = null;
  searchQuery = "";
  searchInput.value = "";
  currentFilter = "all";

  // Limpiar clases activas en la cuadrícula de artículos
  articleItems.forEach(item => item.classList.remove("active"));

  // Reiniciar chips de filtrado rápido
  const chips = catalogFilters.querySelectorAll(".filter-chip");
  chips.forEach(c => c.classList.remove("active"));
  chips[0].classList.add("active");

  renderProducts();
}

// --- AUTOCOMPLETE DE BÚSQUEDA PREDICTIVA ---
function handleSearchAutocomplete() {
  const query = searchInput.value.toLowerCase().trim();
  searchQuery = query;

  if (query.length < 2) {
    autocompleteDropdown.innerHTML = "";
    autocompleteDropdown.classList.remove("active");
    renderProducts();
    return;
  }

  // Filtrar coincidencias en base de datos
  const matches = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.sku.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  ).slice(0, 5); // Máximo 5 sugerencias en dropdown

  if (matches.length === 0) {
    autocompleteDropdown.innerHTML = `
      <div style="padding:16px; font-size:12px; color:var(--text-muted); text-align:center;">
        No hay coincidencias en catálogo
      </div>
    `;
  } else {
    autocompleteDropdown.innerHTML = "";
    matches.forEach(item => {
      const dropItem = document.createElement("div");
      dropItem.className = "autocomplete-item";
      dropItem.innerHTML = `
        <div class="item-info">
          <span class="item-name">${item.name}</span>
          <span class="item-sku">SKU: ${item.sku}</span>
        </div>
        <span class="item-category">${item.category}</span>
      `;

      dropItem.addEventListener("click", () => {
        searchInput.value = item.name;
        searchQuery = item.name;
        autocompleteDropdown.innerHTML = "";
        autocompleteDropdown.classList.remove("active");

        // Auto-seleccionar y activar el elemento correspondiente en la rejilla de artículos
        selectedCategory = item.category;
        articleItems.forEach(art => {
          if (art.dataset.category === item.category) {
            art.classList.add("active");
          } else {
            art.classList.remove("active");
          }
        });

        renderProducts();

        // Desplazar a catálogo
        document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
      });

      autocompleteDropdown.appendChild(dropItem);
    });
  }

  autocompleteDropdown.classList.add("active");
  renderProducts();
}

// --- CONFIGURAR EVENTOS DE BÚSQUEDA ---
function setupSearchEvents() {
  searchInput.addEventListener("input", handleSearchAutocomplete);

  // Cerrar dropdown al hacer click fuera
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !autocompleteDropdown.contains(e.target)) {
      autocompleteDropdown.classList.remove("active");
    }
  });

  // Soporte de tecla Escape
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      autocompleteDropdown.classList.remove("active");
    }
  });
}

// --- CONFIGURAR FILTROS RÁPIDOS (CHIPS) ---
function setupFilterChips() {
  const chips = catalogFilters.querySelectorAll(".filter-chip");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      currentFilter = chip.dataset.filter;
      renderProducts();
    });
  });
}

// --- EFECTO DE SCROLL EN HEADER ---
function setupScrollEffect() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.height = "70px";
      header.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
      header.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.05)";
    } else {
      header.style.height = "80px";
      header.style.backgroundColor = "rgba(255, 255, 255, 0.85)";
      header.style.boxShadow = "0 4px 30px rgba(0, 0, 0, 0.02)";
    }
  });
}

// --- EXPOSE RESET GLOBAL ---
window.resetAllFilters = resetAllFilters;

// --- CONFIGURAR EVENTOS DEL ESCANER INTERACTIVO DEL HERO ---
function setupTechnicalScannerEvents() {
  const scannerNodes = document.querySelectorAll(".scanner-node");
  scannerNodes.forEach(node => {
    node.addEventListener("click", () => {
      const category = node.dataset.targetCategory;
      if (!category) return;

      // Buscar la tarjeta de artículo correspondiente y simular click
      const articleItem = Array.from(articleItems).find(item => item.dataset.category === category);
      if (articleItem) {
        articleItem.click();
      } else {
        selectedCategory = category;
        renderProducts();
        document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// --- INIT APP ---
function init() {
  renderProducts();
  setupArticlesGridEvents();
  setupSearchEvents();
  setupFilterChips();
  setupScrollEffect();
  setupTechnicalScannerEvents();
}

// Ejecutar al cargar DOM
document.addEventListener("DOMContentLoaded", init);
