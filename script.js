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
        "En el desarrollo combino <strong>HTML5, CSS3, JavaScript, TypeScript y Vue.js</strong> con servicios escritos en <strong>Rust</strong>, almacenamiento transaccional en <strong>PostgreSQL</strong>, gestión de caché y sesiones rápidas con <strong>Redis</strong>, y monitoreo de errores en producción mediante <strong>Sentry</strong>.",
      "about.p3":
        "Complemento el desarrollo de software con administración de <strong>servidores VPS</strong> y conocimientos en <strong>Cisco CCNA (Módulos 1 y 2)</strong>, además de trabajar actualmente en la <strong>migración del sistema ERP SIGESP</strong> hacia una arquitectura moderna.",
      "about.h1Title": "Aplicaciones Web y de Escritorio",
      "about.h1Desc":
        "Diseño e integración sincronizada de billeteras móviles, software de escritorio administrativo y portales web.",
      "about.h2Title": "Datos, Caché & Monitoreo",
      "about.h2Desc":
        "Arquitecturas respaldadas por PostgreSQL, baja latencia con Redis y observabilidad continua con Sentry.",
      "about.h3Title": "VPS & Redes CCNA",
      "about.h3Desc":
        "Despliegue autónomo en Linux VPS, dominios, SSL y fundamentos de routing y switching (CCNA 1 y 2).",

      "stack.kicker": "Habilidades técnicas",
      "stack.title": "Tecnologías y Herramientas",
      "stack.subtitle":
        "Herramientas organizadas por área: interfaces web, backend y bases de datos, observabilidad en producción e infraestructura de red.",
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

      "stack.obsBadge": "Monitoreo & Calidad",
      "stack.obsTitle": "Observabilidad & Arquitectura",
      "stack.sentryRole": "Monitoreo de errores & trazas",
      "stack.migName": "Migración Legacy",
      "stack.migRole": "Reingeniería de sistemas ERP",
      "stack.gitRole": "Control de versiones & CI/CD",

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
        "Cada proyecto muestra su ícono, vista de interfaz ampliable con un clic y una breve descripción de su propósito.",
      "proj.live": "En producción",
      "proj.wip": "En progreso",
      "proj.viewUi": "Ver interfaz",
      "proj.activeDev": "Desarrollo activo",
      "proj.junrecaTag": "Ecosistema Sincronizado: 3 Apps + Web",
      "proj.junrecaTitle": "Ecosistema Junreca",
      "proj.junrecaDesc":
        "Plataforma integral compuesta por tres aplicaciones conectadas trabajando en conjunto (billetera de usuario, billetera móvil de operador y sistema de escritorio para administración) más su portal web oficial.",

      "app.billeteraPlatform": "App Móvil Cliente",
      "app.billeteraTitle": "App Billetera",
      "app.billeteraDesc":
        "Billetera digital para usuarios finales que permite consultar saldo disponible, enviar y recibir pagos y revisar movimientos al instante.",
      "app.opPlatform": "App Móvil Operativa",
      "app.opTitle": "App Billetera OP Móvil",
      "app.opDesc":
        "Aplicación móvil para operadores autorizados que permite validar operaciones en campo, procesar recargas o retiros y sincronizar transacciones con administración.",
      "app.adminPlatform": "App de Escritorio",
      "app.adminTitle": "App Escritorio Administrador",
      "app.adminDesc":
        "Centro de control administrativo para PC donde se supervisan usuarios y operadores, se concilian cuentas, se auditan registros y se gestiona todo el ecosistema.",
      "app.webTitle": "Página Web Junreca",
      "app.webDesc":
        "Portal web oficial de Junreca desplegado en VPS, punto de presentación institucional, acceso a servicios e integración directa con las aplicaciones de la suite.",

      "app.dolarTitle": "Monitor Dólar Venezolano",
      "app.dolarDesc":
        "Aplicación web para monitorear en tiempo real las tasas referenciales del dólar en Venezuela, con cálculo rápido e interfaz ligera para móvil y escritorio.",

      "app.flavorsTag": "Sitio Comercial",
      "app.flavorsTitle": "Batidos Flavors (batidosflavors.shop)",
      "app.flavorsDesc":
        "Sitio web comercial para marca de batidos artesanales y repostería, con menú digital por categorías, galería interactiva, pedidos directos y despliegue continuo.",

      "app.sigespTitle": "Migración de SIGESP",
      "app.sigespDesc":
        "Modernización del sistema ERP administrativo SIGESP hacia Rust, Vue.js, PostgreSQL y Redis, conservando su operación 1:1 con mayor rendimiento y seguridad.",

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
        "In development I pair <strong>HTML5, CSS3, JavaScript, TypeScript, and Vue.js</strong> with backend services written in <strong>Rust</strong>, transactional storage in <strong>PostgreSQL</strong>, fast caching and session management with <strong>Redis</strong>, and production error tracking powered by <strong>Sentry</strong>.",
      "about.p3":
        "I complement software development with <strong>VPS server administration</strong> and training in <strong>Cisco CCNA (Modules 1 & 2)</strong>, while currently working on the <strong>migration of the SIGESP ERP system</strong> to a modern architecture.",
      "about.h1Title": "Web & Desktop Applications",
      "about.h1Desc":
        "Design and synchronized integration across mobile wallets, desktop administration software, and web portals.",
      "about.h2Title": "Data, Cache & Monitoring",
      "about.h2Desc":
        "Architectures powered by PostgreSQL, low-latency Redis caching, and continuous observability via Sentry.",
      "about.h3Title": "VPS & CCNA Networking",
      "about.h3Desc":
        "Self-managed Linux VPS deployments, domains, SSL, and routing & switching fundamentals (CCNA 1 & 2).",

      "stack.kicker": "Technical skills",
      "stack.title": "Technologies & Tools",
      "stack.subtitle":
        "Tools organized by domain: web interfaces, backend & databases, production observability, and network infrastructure.",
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

      "stack.obsBadge": "Monitoring & Quality",
      "stack.obsTitle": "Observability & Architecture",
      "stack.sentryRole": "Error tracking & tracing",
      "stack.migName": "Legacy Migration",
      "stack.migRole": "ERP system re-engineering",
      "stack.gitRole": "Version control & CI/CD",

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
        "Each project displays its app icon, a click-to-expand interface preview, and a concise description of its purpose.",
      "proj.live": "In production",
      "proj.wip": "In progress",
      "proj.viewUi": "View UI",
      "proj.activeDev": "Active development",
      "proj.junrecaTag": "Synchronized Ecosystem: 3 Apps + Web",
      "proj.junrecaTitle": "Junreca Ecosystem",
      "proj.junrecaDesc":
        "End-to-end platform powered by three connected applications working in unison (user wallet app, mobile operator wallet app, and desktop admin suite) plus its official website.",

      "app.billeteraPlatform": "Client Mobile App",
      "app.billeteraTitle": "Wallet App (Billetera)",
      "app.billeteraDesc":
        "Digital wallet for end users to check available balances, send and receive payments, and review transactions instantly.",
      "app.opPlatform": "Operator Mobile App",
      "app.opTitle": "OP Mobile Wallet App",
      "app.opDesc":
        "Dedicated mobile application for authorized field operators to validate operations, process top-ups or payouts, and sync transactions with administration.",
      "app.adminPlatform": "Desktop Software",
      "app.adminTitle": "Desktop Administrator App",
      "app.adminDesc":
        "Centralized PC control center used to oversee users and operators, reconcile accounts, audit records, and manage the entire Junreca ecosystem.",
      "app.webTitle": "Junreca Official Website",
      "app.webDesc":
        "Official Junreca web portal hosted on a VPS, serving as the institutional storefront, service gateway, and direct bridge to the platform apps.",

      "app.dolarTitle": "Venezuelan Dollar Monitor",
      "app.dolarDesc":
        "Web application to track real-time Venezuelan dollar reference exchange rates, featuring quick conversion tools and a lightweight mobile/desktop UI.",

      "app.flavorsTag": "Commercial Site",
      "app.flavorsTitle": "Batidos Flavors (batidosflavors.shop)",
      "app.flavorsDesc":
        "Commercial website for an artisanal smoothies and bakery brand, featuring a categorized digital menu, interactive gallery, direct ordering, and continuous deployment.",

      "app.sigespTitle": "SIGESP ERP Migration",
      "app.sigespDesc":
        "Modernization of the legacy SIGESP administrative ERP system into Rust, Vue.js, PostgreSQL, and Redis, preserving its 1:1 workflow with superior speed and safety.",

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

  let currentLang = localStorage.getItem("portfolio-lang") === "en" ? "en" : "es";
  let activeLightboxKeys = null;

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

  // Lightbox Modal
  function openLightbox(triggerBtn) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxDesc || !lightboxIcon) return;

    const previewImg = triggerBtn.querySelector(".ui-preview-img");
    const parentCard = triggerBtn.closest("article");
    const iconImg = parentCard ? parentCard.querySelector(".app-icon-img") : null;

    const titleKey = triggerBtn.getAttribute("data-title-key") || "";
    const descKey = triggerBtn.getAttribute("data-desc-key") || "";
    const dict = translations[currentLang] || translations.es;

    activeLightboxKeys = { titleKey, descKey };

    const imgSrc = previewImg ? previewImg.currentSrc || previewImg.getAttribute("src") : "";
    const iconSrc = iconImg ? iconImg.currentSrc || iconImg.getAttribute("src") : "";
    const titleText = dict[titleKey] || "";

    lightboxImg.setAttribute("src", imgSrc || "");
    lightboxImg.setAttribute("alt", titleText);
    lightboxIcon.setAttribute("src", iconSrc || "");
    lightboxIcon.setAttribute("alt", titleText);
    lightboxTitle.textContent = titleText;
    lightboxDesc.textContent = dict[descKey] || "";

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
    activeLightboxKeys = null;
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
