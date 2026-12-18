(() => {
  const translations = {
    es: {
      "page.title": "Angel Garcia | Desarrollador Full-Stack Junior & Infraestructura",
      "nav.about": "Sobre mí",
      "nav.stack": "Tecnologías",
      "nav.projects": "Proyectos",
      "nav.contact": "Contacto",

      "hero.badge": "Disponible para proyectos",
      "hero.role": "Desarrollador Full-Stack Junior & Infraestructura",
      "hero.desc":
        "Enfocado en el diseño y desarrollo de aplicaciones web, móviles y de escritorio orientadas a resolver necesidades reales con interfaces limpias y sistemas estables en producción.",
      "hero.ctaProjects": "Explorar proyectos",
      "hero.ctaContact": "Contacto",

      "about.kicker": "Perfil profesional",
      "about.title": "Sobre mí",
      "about.p1":
        "Soy <strong>Angel Garcia</strong>, desarrollador enfocado en construir y poner en marcha productos reales de principio a fin: desde la arquitectura de datos y el backend hasta la interfaz que utiliza el usuario final. Me dedico a crear <strong>ecosistemas conectados</strong> donde aplicaciones móviles, programas de escritorio y portales web trabajan en conjunto.",
      "about.p2":
        "En todos mis proyectos trabajo con control de versiones en <strong>Git</strong> y flujos automatizados de <strong>CI/CD</strong>, combinando <strong>HTML5, CSS3, JavaScript, TypeScript y Vue.js</strong> con backends en <strong>Rust</strong>, bases de datos <strong>PostgreSQL</strong>, caché en <strong>Redis</strong> y monitoreo en tiempo real con <strong>Sentry</strong>.",
      "about.p3":
        "Complemento el desarrollo de software con administración de <strong>servidores VPS</strong> y conocimientos en <strong>Cisco CCNA (Módulos 1 y 2)</strong>, además de trabajar actualmente en la <strong>migración del sistema ERP SIGESP</strong> hacia una arquitectura moderna.",
      "about.h1Title": "Aplicaciones Web y de Escritorio",
      "about.h1Desc":
        "Diseño e integración sincronizada de billeteras móviles, software de escritorio administrativo y portales web.",
      "about.h2Title": "Datos, CI/CD & Monitoreo",
      "about.h2Desc":
        "Despliegue continuo con Git y CI/CD, persistencia en PostgreSQL, caché con Redis y trazabilidad en Sentry.",
      "about.h3Title": "VPS & Redes CCNA",
      "about.h3Desc":
        "Despliegue autónomo en Linux VPS, dominios, SSL y fundamentos de routing y switching (CCNA 1 y 2).",

      "stack.kicker": "Habilidades técnicas",
      "stack.title": "Tecnologías y Herramientas",
      "stack.subtitle":
        "Herramientas organizadas por área: interfaces web, backend y bases de datos, automatización CI/CD y monitoreo, e infraestructura de red.",
      "stack.feTitle": "Interfaces & Web",
      "stack.vueRole": "Framework reactivo",
      "stack.tsRole": "Superset tipado",
      "stack.jsRole": "Lógica cliente",
      "stack.htmlRole": "Maquetación & UI Responsive",

      "stack.beBadge": "Backend & Datos",
      "stack.beTitle": "Sistemas, SQL & Caché",
      "stack.rustRole": "Backend de alto rendimiento",
      "stack.pgRole": "Base de datos relacional",
      "stack.redisRole": "Caché en memoria & sesiones",
      "stack.syncName": "APIs REST & Sync",
      "stack.syncRole": "Web, Móvil y Escritorio",

      "stack.obsBadge": "CI/CD & Monitoreo",
      "stack.obsTitle": "Flujo Git, Deploy & Sentry",
      "stack.gitRole": "Control de versiones en todo",
      "stack.cicdRole": "Integración y despliegue continuo",
      "stack.sentryRole": "Monitoreo de errores & trazas",
      "stack.migName": "Migración Legacy",
      "stack.migRole": "Reingeniería de sistemas ERP",

      "stack.infBadge": "Infraestructura",
      "stack.infTitle": "VPS & Redes",
      "stack.vpsName": "Servidores VPS",
      "stack.vpsRole": "Linux & administración",
      "stack.ccna1Name": "CCNA Módulo 1",
      "stack.ccna1Role": "Intro a Redes (ITN)",
      "stack.ccna2Name": "CCNA Módulo 2",
      "stack.ccna2Role": "Switching & Routing",
      "stack.dnsName": "Dominios & SSL",
      "stack.dnsRole": "DNS, HTTPS & Proxy",

      "proj.kicker": "Proyectos & Software",
      "proj.title": "Aplicaciones y Sitios Web",
      "proj.subtitle":
        "Cada proyecto se presenta en su dispositivo correspondiente (monitor de PC, navegador web o teléfono móvil). Haz clic en \"Ver interfaz\" para abrir la imagen o explorar la mini web interactiva.",
      "proj.live": "En producción",
      "proj.wip": "En progreso",
      "proj.viewUi": "Ver interfaz",
      "proj.viewMiniWeb": "Ver mini web",
      "proj.activeDev": "Activo",
      "proj.junrecaTag": "Ecosistema Sincronizado: 3 Apps + Web",
      "proj.junrecaTitle": "Ecosistema Junreca",
      "proj.junrecaDesc":
        "Suite conectada donde la billetera de usuario, la app móvil de operador, la consola de escritorio y el portal web operan sincronizados bajo flujo Git y CI/CD.",
      "proj.otherKicker": "Móvil, Web & ERP",
      "proj.otherTitle": "Otros Proyectos y Sistemas",

      "device.mobile": "Teléfono",
      "device.pc": "Monitor PC",

      "app.billeteraPlatform": "App Móvil Cliente",
      "app.billeteraTitle": "App Billetera",
      "app.billeteraDesc":
        "Billetera digital de reciclaje para usuarios finales que permite gestionar su cuenta, consultar saldo acumulado, canjes y movimientos.",
      "app.opPlatform": "App Móvil Operativa",
      "app.opTitle": "App Billetera OP Móvil",
      "app.opDesc":
        "Módulo móvil de campo para operadores autorizados: recepción de materiales reciclables, registro de pesaje y validación operativa en tiempo real.",
      "app.adminPlatform": "App de Escritorio",
      "app.adminTitle": "App Escritorio Administrador",
      "app.adminDesc":
        "Consola administrativa central de escritorio para gestionar usuarios, inventarios, cargas, canjes y reportes de toda la plataforma.",
      "app.webTitle": "Página Web Junreca",
      "app.webDesc":
        "Portal oficial de Junreca enfocado en gestión de residuos aprovechables y economía circular, conectado con la billetera y servicios institucionales.",

      "app.dolarPlatform": "Aplicación Móvil",
      "app.dolarTitle": "Monitor Dólar Venezolano",
      "app.dolarDesc":
        "Aplicación móvil para consultar tasas oficiales (BCV), USDT y otras monedas en tiempo real, con conversión rápida e interfaz oscura ligera.",

      "app.flavorsTitle": "Batidos Flavors (batidosflavors.shop)",
      "app.flavorsDesc":
        "Sitio web comercial para marca de batidos artesanales y repostería, con menú digital por categorías, galería interactiva, pedidos directos y despliegue CI/CD.",

      "app.sigespTitle": "Migración de SIGESP",
      "app.sigespDesc":
        "Modernización del sistema ERP administrativo SIGESP hacia Rust, Vue.js, PostgreSQL y Redis, conservando su operación 1:1 con mayor rendimiento y seguridad.",

      "modal.liveTab": "Mini Web",
      "modal.imgTab": "Captura",
      "modal.openSite": "Abrir web",

      "contact.kicker": "Contacto directo",
      "contact.title": "¿Hablamos sobre tu próximo proyecto?",
      "contact.subtitle":
        "Disponible para diseño y desarrollo de aplicaciones web, móviles y de escritorio, backends o despliegues en servidores VPS.",
      "contact.copied": "Correo copiado al portapapeles",

      "footer.role": "Desarrollador Full-Stack Junior & Infraestructura."
    },

    en: {
      "page.title": "Angel Garcia | Junior Full-Stack & Infrastructure Developer",
      "nav.about": "About me",
      "nav.stack": "Tech Stack",
      "nav.projects": "Projects",
      "nav.contact": "Contact",

      "hero.badge": "Available for projects",
      "hero.role": "Junior Full-Stack & Infrastructure Developer",
      "hero.desc":
        "Focused on designing and building web, mobile, and desktop applications crafted to solve real-world needs with clean interfaces and reliable production systems.",
      "hero.ctaProjects": "Explore projects",
      "hero.ctaContact": "Contact",

      "about.kicker": "Professional profile",
      "about.title": "About me",
      "about.p1":
        "I am <strong>Angel Garcia</strong>, a developer focused on building and shipping real products end to end: from data architecture and backend services to the interface used by end customers. I build <strong>connected ecosystems</strong> where mobile apps, desktop software, and web portals operate together.",
      "about.p2":
        "Across every project I work with <strong>Git</strong> version control and automated <strong>CI/CD</strong> pipelines, pairing <strong>HTML5, CSS3, JavaScript, TypeScript, and Vue.js</strong> with <strong>Rust</strong> backends, <strong>PostgreSQL</strong> databases, <strong>Redis</strong> caching, and real-time monitoring via <strong>Sentry</strong>.",
      "about.p3":
        "I complement software development with <strong>VPS server administration</strong> and training in <strong>Cisco CCNA (Modules 1 & 2)</strong>, while currently working on the <strong>migration of the SIGESP ERP system</strong> to a modern architecture.",
      "about.h1Title": "Web & Desktop Applications",
      "about.h1Desc":
        "Design and synchronized integration across mobile wallets, desktop administration software, and web portals.",
      "about.h2Title": "Data, CI/CD & Monitoring",
      "about.h2Desc":
        "Continuous delivery with Git and CI/CD, PostgreSQL persistence, Redis caching, and Sentry error tracing.",
      "about.h3Title": "VPS & CCNA Networking",
      "about.h3Desc":
        "Self-managed Linux VPS deployments, domains, SSL, and routing & switching fundamentals (CCNA 1 & 2).",

      "stack.kicker": "Technical skills",
      "stack.title": "Technologies & Tools",
      "stack.subtitle":
        "Tools organized by domain: web interfaces, backend & databases, CI/CD automation & monitoring, and network infrastructure.",
      "stack.feTitle": "Interfaces & Web",
      "stack.vueRole": "Reactive framework",
      "stack.tsRole": "Typed superset",
      "stack.jsRole": "Client-side logic",
      "stack.htmlRole": "Layout & Responsive UI",

      "stack.beBadge": "Backend & Data",
      "stack.beTitle": "Systems, SQL & Cache",
      "stack.rustRole": "High-performance backend",
      "stack.pgRole": "Relational database",
      "stack.redisRole": "In-memory cache & sessions",
      "stack.syncName": "REST APIs & Sync",
      "stack.syncRole": "Web, Mobile & Desktop",

      "stack.obsBadge": "CI/CD & Monitoring",
      "stack.obsTitle": "Git Workflow, Deploy & Sentry",
      "stack.gitRole": "Version control everywhere",
      "stack.cicdRole": "Continuous integration & deploy",
      "stack.sentryRole": "Error tracking & tracing",
      "stack.migName": "Legacy Migration",
      "stack.migRole": "ERP system re-engineering",

      "stack.infBadge": "Infrastructure",
      "stack.infTitle": "VPS & Networking",
      "stack.vpsName": "VPS Servers",
      "stack.vpsRole": "Linux & administration",
      "stack.ccna1Name": "CCNA Module 1",
      "stack.ccna1Role": "Intro to Networks (ITN)",
      "stack.ccna2Name": "CCNA Module 2",
      "stack.ccna2Role": "Switching & Routing",
      "stack.dnsName": "Domains & SSL",
      "stack.dnsRole": "DNS, HTTPS & Proxy",

      "proj.kicker": "Projects & Software",
      "proj.title": "Applications & Websites",
      "proj.subtitle":
        "Each project is showcased inside its target device (PC monitor, web browser, or smartphone). Click \"View UI\" to inspect the screen or explore the live interactive mini-web.",
      "proj.live": "In production",
      "proj.wip": "In progress",
      "proj.viewUi": "View UI",
      "proj.viewMiniWeb": "View mini web",
      "proj.activeDev": "Active",
      "proj.junrecaTag": "Synchronized Ecosystem: 3 Apps + Web",
      "proj.junrecaTitle": "Junreca Ecosystem",
      "proj.junrecaDesc":
        "Connected suite where the user wallet, operator mobile app, desktop management console, and web portal operate in sync under Git & CI/CD.",
      "proj.otherKicker": "Mobile, Web & ERP",
      "proj.otherTitle": "Other Projects & Systems",

      "device.mobile": "Phone",
      "device.pc": "PC Monitor",

      "app.billeteraPlatform": "Client Mobile App",
      "app.billeteraTitle": "Wallet App (Billetera)",
      "app.billeteraDesc":
        "Digital recycling wallet for end users to manage their account, check accumulated balance, redemptions, and activity.",
      "app.opPlatform": "Operator Mobile App",
      "app.opTitle": "OP Mobile Wallet App",
      "app.opDesc":
        "Field mobile module for authorized operators: recyclable material reception, weight logging, and real-time operational validation.",
      "app.adminPlatform": "Desktop Software",
      "app.adminTitle": "Desktop Administrator App",
      "app.adminDesc":
        "Centralized desktop management console to administer users, inventory, loads, redemptions, and reports across the platform.",
      "app.webTitle": "Junreca Official Website",
      "app.webDesc":
        "Official Junreca portal focused on recyclable waste management and circular economy, integrated with the wallet app and institutional services.",

      "app.dolarPlatform": "Mobile Application",
      "app.dolarTitle": "Venezuelan Dollar Monitor",
      "app.dolarDesc":
        "Mobile application to check official BCV, USDT, and multi-currency rates in real time, featuring fast conversion and a lightweight dark UI.",

      "app.flavorsTitle": "Batidos Flavors (batidosflavors.shop)",
      "app.flavorsDesc":
        "Commercial website for an artisanal smoothies and bakery brand, featuring a categorized digital menu, interactive gallery, direct ordering, and CI/CD deployment.",

      "app.sigespTitle": "SIGESP ERP Migration",
      "app.sigespDesc":
        "Modernization of the legacy SIGESP administrative ERP system into Rust, Vue.js, PostgreSQL, and Redis, preserving its 1:1 workflow with superior speed and safety.",

      "modal.liveTab": "Mini Web",
      "modal.imgTab": "Screenshot",
      "modal.openSite": "Open site",

      "contact.kicker": "Direct contact",
      "contact.title": "Let's talk about your next project",
      "contact.subtitle":
        "Available for designing and building web, mobile, and desktop applications, backend services, or VPS deployments.",
      "contact.copied": "Email copied to clipboard",

      "footer.role": "Junior Full-Stack & Infrastructure Developer."
    }
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailLabel = document.getElementById("copyEmailLabel");
  const yearEl = document.getElementById("year");

  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxIcon = document.getElementById("lightboxIcon");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");

  const viewModeTabs = document.getElementById("viewModeTabs");
  const tabLiveWeb = document.getElementById("tabLiveWeb");
  const tabStaticImg = document.getElementById("tabStaticImg");
  const lightboxExternalLink = document.getElementById("lightboxExternalLink");
  const miniwebShell = document.getElementById("miniwebShell");
  const miniwebUrlLabel = document.getElementById("miniwebUrlLabel");
  const miniwebFrame = document.getElementById("miniwebFrame");
  const screenshotShell = document.getElementById("screenshotShell");

  let currentLang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "es";
  let activeLightboxKeys = null;
  let activeLiveUrl = "";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Tema Claro / Oscuro
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  // Traduccion ES / EN
  function applyLanguage(lang) {
    const dict = translations[lang] || translations.es;
    currentLang = lang;
    root.setAttribute("lang", lang);
    document.title = dict["page.title"];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-pill]").forEach((pill) => {
      const pillLang = pill.getAttribute("data-lang-pill");
      pill.classList.toggle("is-active", pillLang === lang);
    });

    if (activeLightboxKeys && lightbox && lightbox.classList.contains("is-open")) {
      if (lightboxTitle && dict[activeLightboxKeys.titleKey]) {
        lightboxTitle.textContent = dict[activeLightboxKeys.titleKey];
      }
      if (lightboxDesc && dict[activeLightboxKeys.descKey]) {
        lightboxDesc.textContent = dict[activeLightboxKeys.descKey];
      }
    }
  }

  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "es" ? "en" : "es";
      localStorage.setItem("portfolio-lang", nextLang);
      applyLanguage(nextLang);
    });
  }

  // Menu movil
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copiar correo
  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "";
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        copyEmailLabel.textContent = translations[currentLang]["contact.copied"];
        setTimeout(() => {
          copyEmailLabel.textContent = email;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // Alternar entre Mini Web en vivo y Captura dentro del Modal
  function setModalMode(mode) {
    if (!miniwebShell || !screenshotShell) return;

    const showLive = mode === "live" && Boolean(activeLiveUrl);

    if (showLive) {
      miniwebShell.hidden = false;
      screenshotShell.hidden = true;
      if (miniwebFrame && miniwebFrame.getAttribute("src") !== activeLiveUrl) {
        miniwebFrame.setAttribute("src", activeLiveUrl);
      }
    } else {
      miniwebShell.hidden = true;
      screenshotShell.hidden = false;
    }

    if (tabLiveWeb) tabLiveWeb.classList.toggle("is-active", showLive);
    if (tabStaticImg) tabStaticImg.classList.toggle("is-active", !showLive);
  }

  if (tabLiveWeb) {
    tabLiveWeb.addEventListener("click", () => setModalMode("live"));
  }

  if (tabStaticImg) {
    tabStaticImg.addEventListener("click", () => setModalMode("image"));
  }

  // Abrir Modal Lightbox / Mini-Web
  function openLightbox(triggerBtn) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxDesc || !lightboxIcon) return;

    const previewImg = triggerBtn.querySelector(".ui-preview-img");
    const parentCard = triggerBtn.closest("article");
    const iconImg = parentCard ? parentCard.querySelector(".app-icon-img") : null;

    const titleKey = triggerBtn.getAttribute("data-title-key") || "";
    const descKey = triggerBtn.getAttribute("data-desc-key") || "";
    const liveUrl = triggerBtn.getAttribute("data-live-url") || "";
    const deviceType = triggerBtn.getAttribute("data-device") || "";
    const dict = translations[currentLang] || translations.es;

    activeLightboxKeys = { titleKey, descKey };
    activeLiveUrl = liveUrl;

    const imgSrc = previewImg ? previewImg.currentSrc || previewImg.getAttribute("src") : "";
    const iconSrc = iconImg ? iconImg.currentSrc || iconImg.getAttribute("src") : "";
    const iconFrame = iconImg ? iconImg.closest(".app-icon-frame") : null;
    const titleText = dict[titleKey] || "";

    lightboxImg.setAttribute("src", imgSrc || "");
    lightboxImg.setAttribute("alt", titleText);
    lightboxIcon.setAttribute("src", iconSrc || "");
    lightboxIcon.setAttribute("alt", titleText);
    lightboxIcon.classList.toggle("logo-adaptive", Boolean(iconImg && iconImg.classList.contains("logo-adaptive")));
    lightboxIcon.classList.toggle("logo-plate", Boolean(iconFrame && iconFrame.classList.contains("logo-plate")));
    lightboxTitle.textContent = titleText;
    lightboxDesc.textContent = dict[descKey] || "";

    if (liveUrl) {
      if (viewModeTabs) viewModeTabs.hidden = false;
      if (lightboxExternalLink) {
        lightboxExternalLink.hidden = false;
        lightboxExternalLink.setAttribute("href", liveUrl);
      }
      if (miniwebUrlLabel) {
        miniwebUrlLabel.textContent = liveUrl.replace(/^https?:\/\//, "");
      }
      if (miniwebShell) {
        miniwebShell.classList.toggle("is-mobile-web", deviceType === "web-mobile");
      }
      setModalMode("live");
    } else {
      if (viewModeTabs) viewModeTabs.hidden = true;
      if (lightboxExternalLink) lightboxExternalLink.hidden = true;
      if (miniwebFrame) miniwebFrame.setAttribute("src", "about:blank");
      setModalMode("image");
    }

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (miniwebFrame) miniwebFrame.setAttribute("src", "about:blank");
    activeLightboxKeys = null;
    activeLiveUrl = "";
  }

  document.querySelectorAll('[data-lightbox="true"]').forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  // Animacion al hacer scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
})();
