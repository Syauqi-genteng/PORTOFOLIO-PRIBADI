/* ============================================================
   APP — merender index.html dari window.PORTFOLIO_DATA
   ============================================================ */
(function () {
  "use strict";

  let D = window.PORTFOLIO_DATA;
  // mode pratinjau: pakai draf dari editor.html bila ada
  try {
    if (new URLSearchParams(location.search).has("preview")) {
      const draft = JSON.parse(localStorage.getItem("syauqi-portfolio-draft") || "null");
      if (draft && draft.data && draft.data.meta) D = draft.data;
    }
  } catch (e) {}
  if (!D) {
    document.body.innerHTML =
      '<p style="padding:40px;font-family:sans-serif">Data portofolio tidak ditemukan. Pastikan file <code>assets/js/data.js</code> ada di folder yang sama.</p>';
    return;
  }

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const ICONS = {
    pcb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.4"/><circle cx="15" cy="15" r="1.4"/><path d="M9 10.4V15h4.6"/><path d="M15 9h-3"/></svg>',
    cad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 21 7.4v9.2L12 21.2 3 16.6V7.4Z"/><path d="m3 7.4 9 4.6 9-4.6"/><path d="M12 12v9.2"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></svg>',
    control: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c2.4 0 3-8 5.5-8S11 17 13.5 17 17 9 19 9"/><path d="M3 21h18"/></svg>',
    plc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></svg>',
    iot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5a14 14 0 0 1 19 0"/><path d="M5.5 13a9.5 9.5 0 0 1 13 0"/><path d="M8.6 16.4a5 5 0 0 1 6.8 0"/><circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.9v2.6a1.9 1.9 0 0 1-2.1 1.9 18.6 18.6 0 0 1-8.1-2.9 18.3 18.3 0 0 1-5.6-5.6A18.6 18.6 0 0 1 2.3 4.7 1.9 1.9 0 0 1 4.2 2.6h2.6a1.9 1.9 0 0 1 1.9 1.6c.1.9.3 1.8.6 2.6a1.9 1.9 0 0 1-.4 2L7.8 10a15 15 0 0 0 5.6 5.6l1.2-1.1a1.9 1.9 0 0 1 2-.4c.8.3 1.7.5 2.6.6a1.9 1.9 0 0 1 1.8 2.2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6.5 9 6 9-6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  };

  const SKILL_ICONS = ["pcb", "cad", "chip", "control", "plc", "iot"];

  const NAV = [
    { label: "Profil", href: "#profil", id: "profil" },
    { label: "Keahlian", href: "#keahlian", id: "keahlian" },
    { label: "Pengalaman", href: "#pengalaman", id: "pengalaman" },
    { label: "Proyek", href: "#proyek", id: "proyek" },
    { label: "Galeri", href: "#galeri", id: "galeri" },
    { label: "Kontak", href: "#kontak", id: "kontak" },
  ];

  /* ---------------- render ---------------- */

  document.title = D.meta.siteTitle || D.meta.name;
  $("brandName").innerHTML = `${esc(D.meta.name)} <span>${esc(D.meta.suffix || "")}</span>`;

  $("navLinks").innerHTML = NAV.map(
    (n) => `<a href="${n.href}" data-nav="${n.id}">${esc(n.label)}</a>`
  ).join("");

  $("mobileLinks").innerHTML = NAV.map(
    (n) => `<a href="${n.href}" data-nav-mobile="${n.id}">${esc(n.label)}</a>`
  ).join("");

  // hero
  $("heroEyebrow").textContent = D.hero.eyebrow;
  $("heroTitle").innerHTML =
    `${esc(D.hero.headlineTop)} <span class="thin">${esc(D.hero.headlineBottom)}</span>`;
  $("heroRole").textContent = D.meta.title;
  $("heroLead").textContent = D.hero.lead;
  $("heroImg").src = D.hero.image;
  $("heroCaption").textContent = D.hero.imageCaption || "";

  $("heroCta").innerHTML = `
    <a class="btn btn-primary" href="${esc(D.hero.primaryCta.href)}">${esc(D.hero.primaryCta.label)}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
    </a>
    <a class="btn btn-ghost" href="${esc(D.hero.secondaryCta.href)}">${esc(D.hero.secondaryCta.label)} ${ICONS.download}</a>`;

  $("heroStats").innerHTML = D.stats
    .map(
      (s) => `<div class="hero-stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`
    )
    .join("");

  // marquee
  const tools = ["EasyEDA", "Fusion 360", "ESP32", "STM32", "Arduino", "ROS2", "PID", "Fuzzy Logic", "PLC", "MQTT", "PCB Design", "3D Printing", "C / C++", "IoT"];
  const marqueeItems = tools.map((t) => `<span class="marquee-item">${esc(t)}</span>`).join("");
  $("marquee").innerHTML = marqueeItems + marqueeItems;

  // profile
  $("profileEyebrow").textContent = D.profile.eyebrow;
  $("profileHeading").textContent = D.profile.heading;
  $("profileCopy").innerHTML = D.profile.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("highlights").innerHTML = D.profile.highlights
    .map((h) => `<div class="highlight"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></div>`)
    .join("");
  $("processTrack").innerHTML = D.profile.process
    .map(
      (p, i) => `<div class="process-step">
        <span class="n">${String(i + 1).padStart(2, "0")}</span>
        <h4>${esc(p.step)}</h4>
        <p>${esc(p.text)}</p>
      </div>`
    )
    .join("");

  // skills
  $("skillsEyebrow").textContent = D.skills.eyebrow;
  $("skillsHeading").textContent = D.skills.heading;
  $("skillsLead").textContent = D.skills.lead || "";
  $("skillsGrid").innerHTML = D.skills.groups
    .map(
      (g, i) => `<article class="skill-card reveal" data-delay="${i % 3}">
        <div class="skill-top">
          <span class="skill-icon">${ICONS[SKILL_ICONS[i % SKILL_ICONS.length]]}</span>
          <span class="skill-tool">${esc(g.tool || "")}</span>
        </div>
        <h3>${esc(g.title)}</h3>
        <p class="blurb">${esc(g.blurb)}</p>
        <div class="chips">${g.items.map((it) => `<span class="chip">${esc(it)}</span>`).join("")}</div>
      </article>`
    )
    .join("");

  // experience
  $("expEyebrow").textContent = D.experience.eyebrow;
  $("expHeading").textContent = D.experience.heading;
  $("timeline").innerHTML = D.experience.items
    .map(
      (x) => `<article class="tl-item reveal">
        <div class="tl-period">${esc(x.period)}</div>
        <span class="tl-dot" aria-hidden="true"></span>
        <div class="tl-body">
          <h3>${esc(x.role)}</h3>
          <div class="tl-org">${esc(x.org)}${x.place ? ` <span>· ${esc(x.place)}</span>` : ""}</div>
          <p class="tl-summary">${esc(x.summary)}</p>
          <ul class="tl-points">${x.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          <div class="tl-tags">${x.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        </div>
      </article>`
    )
    .join("");

  // education
  $("eduEyebrow").textContent = D.education.eyebrow;
  $("eduHeading").textContent = D.education.heading;
  $("eduGrid").innerHTML = D.education.items
    .map(
      (e) => `<article class="edu-card reveal">
        <span class="period">${esc(e.period)}</span>
        <h3>${esc(e.degree)}</h3>
        ${e.school ? `<div class="school">${esc(e.school)}</div>` : ""}
        ${e.gpa ? `<div class="gpa"><b>${esc(e.gpa.split("/")[0].trim())}</b><span>IPK</span></div>` : ""}
        ${e.detail ? `<p>${esc(e.detail)}</p>` : ""}
      </article>`
    )
    .join("");

  // projects
  $("projEyebrow").textContent = D.projects.eyebrow;
  $("projHeading").textContent = D.projects.heading;
  $("projLead").textContent = D.projects.lead || "";
  $("projectsGrid").innerHTML = D.projects.items
    .map(
      (p, i) => `<button class="project-card reveal ${i === 0 ? "featured" : ""}" data-delay="${i % 3}" data-project="${esc(p.id)}" type="button">
        <div class="project-media">
          <img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy" />
          <span class="project-year">${esc(p.year)}</span>
        </div>
        <div class="project-body">
          <span class="project-cat">${esc(p.category)}</span>
          <h3>${esc(p.title)}</h3>
          <p class="summary">${esc(p.summary)}</p>
          <div class="project-foot">
            <div class="project-tech">${p.tech.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
            <span class="project-open" aria-hidden="true">${ICONS.arrow}</span>
          </div>
        </div>
      </button>`
    )
    .join("");

  // gallery
  $("galEyebrow").textContent = D.gallery.eyebrow;
  $("galHeading").textContent = D.gallery.heading;
  $("galLead").textContent = D.gallery.lead || "";
  $("gallery").innerHTML = D.gallery.items
    .map(
      (g, i) => `<button class="gal-item reveal" type="button" data-gallery="${i}">
        <img src="${esc(g.src)}" alt="${esc(g.caption)}" width="${g.w || ""}" height="${g.h || ""}" loading="lazy" />
        <span class="gal-cap">${esc(g.caption)}</span>
      </button>`
    )
    .join("");

  // contact
  $("contactEyebrow").textContent = D.contactSection.eyebrow;
  $("contactHeading").textContent = D.contactSection.heading;
  $("contactLead").textContent = D.contactSection.lead;
  $("contactNote").textContent = D.contactSection.note || "";
  $("contactCta").innerHTML = `
    <a class="btn btn-primary" href="mailto:${esc(D.contact.email)}?subject=Diskusi%20peluang%20kerja">
      ${ICONS.mail} Kirim email
    </a>
    <a class="btn btn-ghost" href="cv.html">${ICONS.download} Lihat CV</a>`;

  const cards = [
    { icon: ICONS.mail, label: "Email", value: D.contact.email, href: "mailto:" + D.contact.email, copy: D.contact.email },
    { icon: ICONS.phone, label: "WhatsApp / Telepon", value: D.contact.phone, href: "https://wa.me/" + D.contact.phoneRaw.replace(/\D/g, ""), copy: D.contact.phone },
  ];
  if (D.contact.instagram) {
    cards.push({
      icon: ICONS.ig,
      label: "Instagram",
      value: "@" + D.contact.instagram,
      href: D.contact.instagramUrl,
      copy: "@" + D.contact.instagram,
    });
  }
  const COPY_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';

  $("contactCards").innerHTML = cards
    .map(
      (c) => `<div class="contact-card" role="link" tabindex="0" data-href="${esc(c.href)}" data-external="${c.href.startsWith("http") ? "1" : ""}">
        <span class="ci">${c.icon}</span>
        <span class="ct"><small>${esc(c.label)}</small><b>${esc(c.value)}</b></span>
        <button class="copy-mini" type="button" data-copy="${esc(c.copy)}" aria-label="Salin ${esc(c.value)}" title="Salin">${COPY_ICON}</button>
      </div>`
    )
    .join("");

  $("footerText").textContent = `© ${new Date().getFullYear()} ${D.meta.name}. ${D.footer.text}`;
  $("footerUpdated").textContent = `Diperbarui ${D.footer.updated}`;

  /* ---------------- theme ---------------- */
  const root = document.documentElement;
  const THEME_KEY = "syauqi-theme";
  let stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  setTheme(stored || (prefersLight ? "light" : "dark"));

  function setTheme(t) {
    root.setAttribute("data-theme", t);
    $("themeBtn").innerHTML =
      t === "dark"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0a0b0d" : "#f7f7f5");
  }
  $("themeBtn").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  /* ---------------- nav behaviour ---------------- */
  const nav = $("nav");
  const progress = $("progress");
  const navEls = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-stuck", y > 8);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";

    let active = "";
    sections.forEach((s) => {
      if (s.getBoundingClientRect().top <= 140) active = s.id;
    });
    navEls.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === active));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // mobile menu
  const menu = $("mobileMenu");
  $("menuBtn").addEventListener("click", () => {
    menu.classList.add("is-open");
    $("menuBtn").setAttribute("aria-expanded", "true");
  });
  $("menuClose").addEventListener("click", closeMenu);
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  function closeMenu() {
    menu.classList.remove("is-open");
    $("menuBtn").setAttribute("aria-expanded", "false");
  }

  /* ---------------- reveal ---------------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------------- project modal ---------------- */
  const projectModal = $("projectModal");
  let lastFocus = null;

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.project));
  });

  function openProject(id) {
    const p = D.projects.items.find((x) => x.id === id);
    if (!p) return;
    lastFocus = document.activeElement;

    $("pmCat").textContent = p.category;
    $("pmTitle").textContent = p.title;
    $("pmSummary").textContent = p.summary;
    $("pmProblemWrap").style.display = p.problem ? "" : "none";
    $("pmProblem").textContent = p.problem || "";
    $("pmContribution").innerHTML = p.contribution.map((c) => `<li>${esc(c)}</li>`).join("");
    $("pmTech").innerHTML = p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join("");
    $("pmHighlight").textContent = p.highlight || "";

    const imgs = p.images && p.images.length ? p.images : [p.cover];
    const main = $("pmImage");
    main.src = imgs[0];
    main.alt = p.title;
    $("pmThumbs").innerHTML = imgs
      .map(
        (src, i) =>
          `<button type="button" class="${i === 0 ? "is-active" : ""}" data-src="${esc(src)}" aria-label="Foto ${i + 1}"><img src="${esc(src)}" alt="" /></button>`
      )
      .join("");
    $("pmThumbs").querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        main.src = b.dataset.src;
        $("pmThumbs").querySelectorAll("button").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
      });
    });

    openModal(projectModal);
    $("pmTitle").setAttribute("tabindex", "-1");
    $("pmTitle").focus({ preventScroll: true });
  }

  /* ---------------- lightbox ---------------- */
  const lightbox = $("lightbox");
  let lbIndex = 0;
  const galItems = D.gallery.items;

  document.querySelectorAll("[data-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.gallery)));
  });

  function openLightbox(i) {
    lbIndex = i;
    lastFocus = document.activeElement;
    renderLightbox();
    openModal(lightbox);
  }
  function renderLightbox() {
    const g = galItems[lbIndex];
    $("lbImage").src = g.src;
    $("lbImage").alt = g.caption;
    $("lbCap").textContent = `${g.caption} · ${lbIndex + 1}/${galItems.length}`;
  }
  $("lbPrev").addEventListener("click", (e) => {
    e.stopPropagation();
    lbIndex = (lbIndex - 1 + galItems.length) % galItems.length;
    renderLightbox();
  });
  $("lbNext").addEventListener("click", (e) => {
    e.stopPropagation();
    lbIndex = (lbIndex + 1) % galItems.length;
    renderLightbox();
  });

  /* ---------------- modal helpers ---------------- */
  function openModal(m) {
    m.classList.add("is-open");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => m.classList.add("is-visible"));
  }
  function closeModal(m) {
    m.classList.remove("is-visible");
    document.body.style.overflow = "";
    setTimeout(() => m.classList.remove("is-open"), 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.querySelectorAll("[data-close]").forEach((b) => {
    b.addEventListener("click", () => closeModal(b.closest(".modal")));
  });
  [projectModal, lightbox].forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  document.addEventListener("keydown", (e) => {
    const open = document.querySelector(".modal.is-open");
    if (!open) return;
    if (e.key === "Escape") closeModal(open);
    if (open === lightbox) {
      if (e.key === "ArrowLeft") $("lbPrev").click();
      if (e.key === "ArrowRight") $("lbNext").click();
    }
  });

  /* ---------------- copy + toast ---------------- */
  const toast = $("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2200);
  }

  function copyText(text) {
    if (!navigator.clipboard) {
      showToast("Browser tidak mendukung penyalinan otomatis");
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => showToast("Disalin: " + text),
      () => showToast("Gagal menyalin")
    );
  }

  document.querySelectorAll(".contact-card").forEach((card) => {
    const go = () => {
      const href = card.dataset.href;
      if (!href) return;
      if (card.dataset.external) window.open(href, "_blank", "noopener");
      else window.location.href = href;
    };
    card.addEventListener("click", (e) => {
      if (e.target.closest(".copy-mini")) return;
      go();
    });
    card.addEventListener("keydown", (e) => {
      if (e.target.closest(".copy-mini")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });
  document.querySelectorAll(".copy-mini").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyText(btn.dataset.copy);
    });
  });
})();
