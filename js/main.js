/**
 * Portfólio Profissional — Lógica de renderização e interações
 * Lê os dados configurados em js/portfolio-data.js e constrói as seções dinamicamente.
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  // Biblioteca de ícones SVG discretos e consistentes (estilo técnico linear)
  const SVG_ICONS = {
    chip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3"/></svg>`,
    cad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M5 20V6l14 14"/><path d="M9 15h4"/></svg>`,
    wave: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h3l2.5-6 4 12 3-8 2 2H22"/></svg>`,
    code: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="8 6 2 12 8 18"/><polyline points="16 6 22 12 16 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    circuit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 6H15.5M6 8.5V15a3 3 0 0 0 3 3h6.5"/></svg>`,
    table: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="10" x2="9" y2="20"/><line x1="15" y1="10" x2="15" y2="20"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="12" width="3" height="8" rx="0.5"/><rect x="11" y="8" width="3" height="12" rx="0.5"/><rect x="16" y="4" width="3" height="16" rx="0.5"/></svg>`,
    meter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 13l3.5-3.5"/><path d="M9 2h6"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/></svg>`,
    gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 16l-5-5-6 6-2-2-5 5"/></svg>`,
    expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`
  };

  // Mapa reutilizável de identidades visuais oficiais de ferramentas/tecnologias.
  // Cada entrada define a cor oficial base (para borda e fundo translúcido sutil)
  // e a tonalidade de texto derivada do mesmo matiz com contraste WCAG AA sobre #1C3045.
  // Conceitos genéricos (ex.: "Sensores de Corrente", "Eletrônica") não entram aqui
  // e usam automaticamente os tons neutros da paleta Professional Navy.
  const TECH_BRAND_THEMES = {
    arduino:    { base: "#00979D", text: "#26C6CE" }, // Arduino official teal (#00979D)
    "c/c++":    { base: "#00599C", text: "#73A8E0" }, // ISO C++ official blue (#00599C / #659AD2)
    "c++":      { base: "#00599C", text: "#73A8E0" },
    cpp:        { base: "#00599C", text: "#73A8E0" },
    c:          { base: "#00599C", text: "#73A8E0" },
    matlab:     { base: "#D95319", text: "#F5884E" }, // MATLAB signature orange (#D95319)
    simulink:   { base: "#D9381E", text: "#F57B6E" }, // Simulink product red (#D9381E)
    proteus:    { base: "#005A9C", text: "#5EB0F2" }, // Proteus Design Suite atom blue (#005A9C)
    autocad:    { base: "#E51050", text: "#F26B93" }, // Autodesk AutoCAD red/magenta (#E51050 / #E85984)
    excel:      { base: "#107C41", text: "#33C481" }, // Microsoft Excel green (#107C41 / #33C481)
    python:     { base: "#FFD43B", text: "#FFD43B" }, // Python official yellow (#FFD43B)
    multisim:   { base: "#03B584", text: "#2AD1A3" }, // NI Multisim green (#03B584)
    kicad:      { base: "#314CB0", text: "#7D9CF5" }, // KiCad official blue (#314CB0)
    altium:     { base: "#A5915F", text: "#D9BE7A" }, // Altium gold (#A5915F)
    solidworks: { base: "#E2231A", text: "#F57E77" }, // SolidWorks red (#E2231A)
    esp32:      { base: "#E7352C", text: "#F58078" }, // Espressif red (#E7352C)
    stm32:      { base: "#03234B", text: "#4CC2F0" }, // STMicroelectronics blue
    git:        { base: "#F05032", text: "#F47E64" }, // Git official orange (#F05032)
    labview:    { base: "#FFDB00", text: "#F5D742" }, // NI LabVIEW yellow (#FFDB00)
    "power bi": { base: "#F2C811", text: "#F5D442" }, // Microsoft Power BI yellow (#F2C811)
    tinkercad:  { base: "#00A9E0", text: "#52C7F2" }  // Autodesk Tinkercad blue (#00A9E0)
  };

  function normalizeTechKey(name) {
    return String(name || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function hexToRgbTriplet(hex) {
    const clean = String(hex || "").replace("#", "").trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  }

  function resolveTechBrand(techName) {
    const key = normalizeTechKey(techName);
    if (!key) return null;

    // 1. Verifica cores personalizadas opcionais definidas em portfolio-data.js
    const customMap = data.techColors || {};
    for (const [customKey, value] of Object.entries(customMap)) {
      if (normalizeTechKey(customKey) === key) {
        if (typeof value === "string") {
          return { base: value, text: value };
        }
        if (value && value.base) {
          return { base: value.base, text: value.text || value.base };
        }
      }
    }

    // 2. Busca exata no dicionário oficial
    if (TECH_BRAND_THEMES[key]) {
      return TECH_BRAND_THEMES[key];
    }

    // 3. Busca por prefixo de marca (ex.: "AutoCAD Elétrico" -> "autocad", "Altium Designer" -> "altium")
    for (const [brandKey, theme] of Object.entries(TECH_BRAND_THEMES)) {
      if (brandKey.length >= 3 && (key.startsWith(`${brandKey} `) || key.startsWith(`${brandKey}-`))) {
        return theme;
      }
    }

    return null;
  }

  function applyTechTagStyle(tagEl, techName) {
    const brand = resolveTechBrand(techName);
    if (!brand) return;

    const rgb = hexToRgbTriplet(brand.base);
    if (!rgb) return;

    tagEl.classList.add("tech-tag--branded");
    tagEl.style.setProperty("--tag-bg", `rgba(${rgb}, 0.13)`);
    tagEl.style.setProperty("--tag-border", `rgba(${rgb}, 0.48)`);
    tagEl.style.setProperty("--tag-color", brand.text);
  }

  function getLevelClass(level) {
    const normalized = String(level || "").toLowerCase().trim();
    if (normalized.includes("domínio") && !normalized.includes("pouco")) {
      return "level-dominio";
    }
    if (normalized.includes("bom")) {
      return "level-bom";
    }
    if (normalized.includes("aprendizado")) {
      return "level-aprendizado";
    }
    return "level-pouco";
  }

  function renderProfile() {
    const p = data.profile || {};
    const displayName = p.name || "Seu Nome";

    document.title = `${displayName} — Portfólio de Engenharia Elétrica`;
    document.getElementById("nav-brand-name").textContent = displayName;
    document.getElementById("hero-role").textContent = p.role || "Estudante de Engenharia Elétrica";
    document.getElementById("hero-name").textContent = displayName;

    const academicEl = document.getElementById("hero-academic");
    if (p.academicInfo) {
      academicEl.textContent = p.academicInfo;
      academicEl.hidden = false;
    } else {
      academicEl.hidden = true;
    }

    const taglineEl = document.getElementById("hero-tagline");
    if (p.tagline) {
      taglineEl.textContent = p.tagline;
      taglineEl.hidden = false;
    } else {
      taglineEl.hidden = true;
    }

    const bioEl = document.getElementById("hero-bio");
    bioEl.innerHTML = "";
    const bioParagraphs = Array.isArray(p.bio)
      ? p.bio
      : String(p.bio || "")
          .split(/\n\s*\n/)
          .map((item) => item.trim())
          .filter(Boolean);
    bioParagraphs.forEach((paragraph) => {
      const pEl = document.createElement("p");
      pEl.textContent = paragraph;
      bioEl.appendChild(pEl);
    });

    const interestsBlock = document.getElementById("hero-interests-block");
    if (p.interests) {
      document.getElementById("hero-interests").textContent = p.interests;
      interestsBlock.hidden = false;
    }

    const objectiveBlock = document.getElementById("hero-objective-block");
    if (p.objective) {
      document.getElementById("hero-objective").textContent = p.objective;
      objectiveBlock.hidden = false;
    }

    const highlightsWrap = document.getElementById("hero-highlights");
    const visibleHighlights = Number(Boolean(p.interests)) + Number(Boolean(p.objective));
    highlightsWrap.hidden = visibleHighlights === 0;
    highlightsWrap.classList.toggle("is-single", visibleHighlights === 1);

    // Botão Baixar Currículo na seção Sobre mim
    const cvBtn = document.getElementById("btn-hero-cv");
    if (data.resume && data.resume.url) {
      cvBtn.href = data.resume.url;
      cvBtn.setAttribute("download", data.resume.fileName || "curriculo.pdf");
      cvBtn.hidden = false;
    } else {
      cvBtn.hidden = true;
    }

    // Coluna direita — Fotografia ou espaço reservado
    const heroGrid = document.querySelector(".hero-grid");
    const heroMedia = document.getElementById("hero-media");
    const photoFrame = document.getElementById("photo-frame");
    photoFrame.innerHTML = "";

    if (p.photo) {
      const img = document.createElement("img");
      img.src = p.photo;
      img.alt = p.photoAlt || `Foto de ${displayName}`;
      img.loading = "eager";
      photoFrame.appendChild(img);
    } else if (p.showPhotoPlaceholder !== false) {
      const placeholder = document.createElement("div");
      placeholder.className = "photo-placeholder";

      const iconWrap = document.createElement("div");
      iconWrap.className = "photo-placeholder-icon";
      iconWrap.innerHTML = SVG_ICONS.user;

      const title = document.createElement("p");
      title.className = "photo-placeholder-title";
      title.textContent = "Sua fotografia";

      const hint = document.createElement("p");
      hint.className = "photo-placeholder-hint";
      hint.textContent =
        p.photoPlaceholderText || "Adicione sua foto na pasta assets/ e atualize js/portfolio-data.js";

      placeholder.append(iconWrap, title, hint);
      photoFrame.appendChild(placeholder);
    } else {
      heroMedia.hidden = true;
      heroGrid.classList.add("is-single-column");
    }

    // Rodapé
    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent =
      `© ${year} ${displayName} · Engenharia Elétrica`;
  }

  let lightboxImages = [];
  let lightboxIndex = 0;
  let lastFocusedTrigger = null;

  function openLightbox(index, triggerEl) {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightboxImages.length === 0) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
    updateLightboxView();

    lightbox.hidden = false;
    document.body.classList.add("is-lightbox-open");
    document.getElementById("lightbox-close")?.focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    document.body.classList.remove("is-lightbox-open");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function updateLightboxView() {
    const current = lightboxImages[lightboxIndex];
    if (!current) return;

    const imgEl = document.getElementById("lightbox-image");
    const counterEl = document.getElementById("lightbox-counter");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    imgEl.src = current.src;
    imgEl.alt = current.alt || `Fotografia ${lightboxIndex + 1} do projeto`;

    const hasMultiple = lightboxImages.length > 1;
    if (counterEl) {
      counterEl.textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
      counterEl.hidden = !hasMultiple;
    }
    if (prevBtn) prevBtn.hidden = !hasMultiple;
    if (nextBtn) nextBtn.hidden = !hasMultiple;
  }

  function setupLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;

    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
      updateLightboxView();
    });
    document.getElementById("lightbox-next")?.addEventListener("click", () => {
      lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
      updateLightboxView();
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft" && lightboxImages.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
        updateLightboxView();
      } else if (event.key === "ArrowRight" && lightboxImages.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
        updateLightboxView();
      }
    });
  }

  function renderProjects() {
    const section = document.getElementById("projetos");
    const navLinkItem = document.querySelector('.nav-link[data-section="projetos"]')?.parentElement;
    const heroProjectsBtn = document.getElementById("btn-hero-projects");
    const cfg = data.projects || {};

    if (cfg.visible === false) {
      section.hidden = true;
      if (navLinkItem) navLinkItem.hidden = true;
      if (heroProjectsBtn) heroProjectsBtn.hidden = true;
      return;
    }

    const subtitleEl = document.getElementById("projects-subtitle");
    if (cfg.subtitle) {
      subtitleEl.textContent = cfg.subtitle;
      subtitleEl.hidden = false;
    } else {
      subtitleEl.hidden = true;
    }

    const container = document.getElementById("projects-container");
    container.innerHTML = "";

    const project = cfg.featured;
    if (!project) {
      const empty = document.createElement("div");
      empty.className = "projects-empty reveal";
      empty.textContent =
        cfg.emptyMessage || "O projeto será adicionado em breve.";
      container.appendChild(empty);
      return;
    }

    const showcase = document.createElement("article");
    showcase.className = "project-showcase reveal";

    // Cabeçalho único do projeto (sem duplicar nome ou descrição)
    const header = document.createElement("div");
    header.className = "project-showcase-header";

    if (project.title) {
      const title = document.createElement("h3");
      title.className = "project-showcase-title";
      title.textContent = project.title;
      header.appendChild(title);
    }

    if (project.description) {
      const desc = document.createElement("p");
      desc.className = "project-showcase-description";
      desc.textContent = project.description;
      header.appendChild(desc);
    }

    if (project.role) {
      const role = document.createElement("p");
      role.className = "project-showcase-role";
      const strong = document.createElement("strong");
      strong.textContent = "Participação: ";
      role.append(strong, document.createTextNode(project.role));
      header.appendChild(role);
    }

    const hasMeta =
      (Array.isArray(project.technologies) && project.technologies.length > 0) ||
      Boolean(project.externalUrl);

    if (hasMeta) {
      const meta = document.createElement("div");
      meta.className = "project-showcase-meta";

      if (Array.isArray(project.technologies) && project.technologies.length > 0) {
        const tags = document.createElement("div");
        tags.className = "project-tags";
        project.technologies.forEach((tech) => {
          const tag = document.createElement("span");
          tag.className = "tech-tag";
          tag.textContent = tech;
          applyTechTagStyle(tag, tech);
          tags.appendChild(tag);
        });
        meta.appendChild(tags);
      }

      if (project.externalUrl) {
        const link = document.createElement("a");
        link.className = "project-external-link";
        link.href = project.externalUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `${project.externalLabel || "Acessar projeto"} ↗`;
        meta.appendChild(link);
      }

      header.appendChild(meta);
    }

    showcase.appendChild(header);

    // Galeria com 3 fotografias individuais clicáveis para ampliação
    const rawImages = Array.isArray(project.images) ? project.images.filter((img) => img && img.src) : [];
    lightboxImages = rawImages;

    if (rawImages.length > 0) {
      const gallery = document.createElement("div");
      gallery.className = "project-gallery";

      rawImages.forEach((photo, index) => {
        const figure = document.createElement("figure");
        figure.className = "gallery-item";

        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "gallery-trigger";
        trigger.setAttribute(
          "aria-label",
          `Ampliar ${photo.alt || `fotografia ${index + 1} do projeto`}`
        );

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt || `Fotografia ${index + 1} do projeto`;
        img.loading = "lazy";
        img.decoding = "async";
        if (photo.position) {
          img.style.objectPosition = photo.position;
        }

        const zoomHint = document.createElement("span");
        zoomHint.className = "gallery-zoom-hint";
        zoomHint.setAttribute("aria-hidden", "true");
        zoomHint.innerHTML = SVG_ICONS.expand;

        trigger.append(img, zoomHint);
        trigger.addEventListener("click", () => openLightbox(index, trigger));

        figure.appendChild(trigger);
        gallery.appendChild(figure);
      });

      showcase.appendChild(gallery);
    }

    // Detalhes estruturados do projeto (componentes, princípio e efeitos observados)
    if (Array.isArray(project.details) && project.details.length > 0) {
      const detailsWrap = document.createElement("div");
      detailsWrap.className = "project-details";

      project.details.forEach((detail) => {
        const block = document.createElement("div");
        block.className = "project-detail-block";

        if (detail.heading) {
          const heading = document.createElement("h4");
          heading.className = "project-detail-heading";
          heading.textContent = detail.heading;
          block.appendChild(heading);
        }

        if (detail.text) {
          const p = document.createElement("p");
          p.className = "project-detail-text";
          p.textContent = detail.text;
          block.appendChild(p);
        }

        if (Array.isArray(detail.items) && detail.items.length > 0) {
          const list = document.createElement("ul");
          list.className = "project-detail-list";
          detail.items.forEach((entry) => {
            const li = document.createElement("li");
            li.textContent = entry;
            list.appendChild(li);
          });
          block.appendChild(list);
        }

        detailsWrap.appendChild(block);
      });

      showcase.appendChild(detailsWrap);
    }

    container.appendChild(showcase);
  }

  function renderSkills() {
    const cfg = data.skills || {};
    if (cfg.subtitle) {
      document.getElementById("skills-subtitle").textContent = cfg.subtitle;
    }

    const grid = document.getElementById("skills-grid");
    grid.innerHTML = "";

    const items = Array.isArray(cfg.items) ? cfg.items : [];
    items.forEach((skill) => {
      const card = document.createElement("article");
      card.className = "skill-card reveal";

      const main = document.createElement("div");
      main.className = "skill-main";

      const iconBox = document.createElement("div");
      iconBox.className = "skill-icon";
      iconBox.innerHTML = SVG_ICONS[skill.icon] || SVG_ICONS.bolt;

      const name = document.createElement("h3");
      name.className = "skill-name";
      name.textContent = skill.name;

      main.append(iconBox, name);

      const badge = document.createElement("span");
      badge.className = `level-badge ${getLevelClass(skill.level)}`;
      badge.textContent = skill.level;

      card.append(main, badge);
      grid.appendChild(card);
    });
  }

  function renderContact() {
    const c = data.contact || {};
    if (c.heading) {
      document.getElementById("contact-heading").textContent = c.heading;
    }
    if (c.lead) {
      document.getElementById("contact-lead").textContent = c.lead;
    }

    // Link textual do WhatsApp ("Enviar uma mensagem ↗" — NÃO é botão)
    const waLink = document.getElementById("whatsapp-direct-link");
    const cleanPhone = String(c.whatsappNumber || "").replace(/\D/g, "");
    const textParam = c.whatsappPrefillMessage
      ? `?text=${encodeURIComponent(c.whatsappPrefillMessage)}`
      : "";
    const waUrl = cleanPhone ? `https://wa.me/${cleanPhone}${textParam}` : "";
    if (waUrl) {
      waLink.href = waUrl;
      waLink.hidden = false;
    } else {
      waLink.hidden = true;
    }

    // Link de currículo em PDF na seção Contato
    const cvContactLink = document.getElementById("contact-cv-link");
    if (data.resume && data.resume.url) {
      cvContactLink.href = data.resume.url;
      cvContactLink.setAttribute("download", data.resume.fileName || "curriculo.pdf");
      cvContactLink.hidden = false;
    } else {
      cvContactLink.hidden = true;
    }

    // Canais de contato
    const channelsEl = document.getElementById("contact-channels");
    channelsEl.innerHTML = "";

    const channels = [];
    if (c.email) {
      channels.push({
        label: "E-mail",
        value: c.email,
        href: `mailto:${c.email}`,
        icon: SVG_ICONS.mail,
        external: false
      });
    }
    if (c.phoneDisplay) {
      channels.push({
        label: "Telefone / WhatsApp",
        value: c.phoneDisplay,
        href: waUrl || `tel:${c.phoneDisplay.replace(/\s+/g, "")}`,
        icon: SVG_ICONS.phone,
        external: Boolean(waUrl)
      });
    }
    if (c.linkedin) {
      channels.push({
        label: "LinkedIn",
        value: c.linkedinLabel || c.linkedin,
        href: c.linkedin,
        icon: SVG_ICONS.linkedin,
        external: true
      });
    }
    if (c.github) {
      channels.push({
        label: "GitHub",
        value: c.githubLabel || c.github,
        href: c.github,
        icon: SVG_ICONS.github,
        external: true
      });
    }

    channels.forEach((ch) => {
      const item = document.createElement("a");
      item.className = "contact-item";
      item.href = ch.href;
      if (ch.external) {
        item.target = "_blank";
        item.rel = "noopener noreferrer";
      }

      const iconWrap = document.createElement("div");
      iconWrap.className = "contact-item-icon";
      iconWrap.innerHTML = ch.icon;

      const textWrap = document.createElement("div");
      textWrap.className = "contact-item-text";

      const label = document.createElement("span");
      label.className = "contact-item-label";
      label.textContent = ch.label;

      const value = document.createElement("span");
      value.className = "contact-item-value";
      value.textContent = ch.value;

      textWrap.append(label, value);
      item.append(iconWrap, textWrap);
      channelsEl.appendChild(item);
    });
  }

  function setupNavigation() {
    const navbar = document.getElementById("navbar");
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.section))
      .filter((sec) => sec && !sec.hidden);

    function closeMenu() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu de navegação");
    }

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        menu.classList.contains("is-open") &&
        !menu.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    function setActiveLink(sectionId) {
      navLinks.forEach((link) => {
        const active = link.dataset.section === sectionId;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function updateActiveSection() {
      const scrollY = window.scrollY;
      navbar.classList.toggle("is-scrolled", scrollY > 12);

      // Se o usuário chegou ao final da página, destaca a última seção (Contato)
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom && sections.length > 0) {
        setActiveLink(sections[sections.length - 1].id);
        return;
      }

      const referenceOffset = scrollY + navbar.offsetHeight + 120;
      let currentId = sections[0]?.id || "sobre";

      for (const sec of sections) {
        if (sec.offsetTop <= referenceOffset) {
          currentId = sec.id;
        }
      }
      setActiveLink(currentId);
    }

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    updateActiveSection();
  }

  function setupRevealAnimations() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // Inicialização
  renderProfile();
  renderProjects();
  setupLightbox();
  renderSkills();
  renderContact();
  setupNavigation();
  setupRevealAnimations();
})();
