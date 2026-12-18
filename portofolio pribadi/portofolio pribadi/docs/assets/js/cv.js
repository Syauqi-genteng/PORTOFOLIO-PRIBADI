/* ============================================================
   CV — merender cv.html dari window.PORTFOLIO_DATA
   ============================================================ */
(function () {
  "use strict";

  let D = window.PORTFOLIO_DATA;
  try {
    if (new URLSearchParams(location.search).has("preview")) {
      const draft = JSON.parse(localStorage.getItem("syauqi-portfolio-draft") || "null");
      if (draft && draft.data && draft.data.meta) D = draft.data;
    }
  } catch (e) {}
  if (!D) return;

  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const ico = {
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.9v2.6a1.9 1.9 0 0 1-2.1 1.9 18.6 18.6 0 0 1-8.1-2.9 18.3 18.3 0 0 1-5.6-5.6A18.6 18.6 0 0 1 2.3 4.7 1.9 1.9 0 0 1 4.2 2.6h2.6a1.9 1.9 0 0 1 1.9 1.6c.1.9.3 1.8.6 2.6a1.9 1.9 0 0 1-.4 2L7.8 10a15 15 0 0 0 5.6 5.6l1.2-1.1a1.9 1.9 0 0 1 2-.4c.8.3 1.7.5 2.6.6a1.9 1.9 0 0 1 1.8 2.2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6.5 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  };

  /* ---------- header ---------- */
  const contacts = [
    `<span>${ico.phone}${esc(D.contact.phone)}</span>`,
    `<span>${ico.mail}${esc(D.contact.email)}</span>`,
    `<span>${ico.pin}${esc(D.meta.location)}</span>`,
  ];
  if (D.contact.instagram) contacts.push(`<span>${ico.ig}@${esc(D.contact.instagram)}</span>`);

  document.getElementById("cvHead").innerHTML = `
    <div class="kicker">Curriculum Vitae · ${esc(D.meta.year)}</div>
    <h1>${esc(D.meta.name)}${D.meta.suffix ? ", " + esc(D.meta.suffix) : ""}</h1>
    <p class="role">${esc(D.meta.title)}</p>
    <div class="cv-contact">${contacts.join("")}</div>`;

  /* ---------- main column ---------- */
  const xp = D.experience.items
    .map((x, i) => {
      const max = i === 0 ? 3 : 2;
      return `<div class="xp">
        <div class="xp-top">
          <h3>${esc(x.role)}</h3>
          <span class="period">${esc(x.period)}</span>
        </div>
        <div class="org">${esc(x.org)}${x.place ? ` <span>· ${esc(x.place)}</span>` : ""}</div>
        <ul>${x.points.slice(0, max).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      </div>`;
    })
    .join("");

  const projectIds = (D.cv && D.cv.projectIds) || [];
  const projs = projectIds
    .map((id) => D.projects.items.find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (p) => `<div class="proj">
        <h3>${esc(p.title)}</h3>
        <div class="meta">${esc(p.category)} · ${esc(p.tech.slice(0, 4).join(" · "))}</div>
        <p>${esc(p.summary)}</p>
      </div>`
    )
    .join("");

  document.getElementById("cvMain").innerHTML = `
    <section class="sec">
      <div class="sec-title">Profil Singkat</div>
      <p class="cv-summary">${esc(D.cv.summary)}</p>
    </section>

    <section class="sec">
      <div class="sec-title">Pengalaman Kerja</div>
      ${xp}
    </section>

    <section class="sec">
      <div class="sec-title">Proyek Unggulan</div>
      ${projs}
    </section>`;

  /* ---------- side column ---------- */
  const skills = D.skills.groups
    .map(
      (g) => `<div class="skill-row">
        <h4>${esc(g.title)}</h4>
        <p>${esc(g.items.slice(0, 5).join(" · "))}</p>
      </div>`
    )
    .join("");

  const edu = D.education.items
    .map(
      (e) => `<div class="edu-item">
        <h4>${esc(e.degree)}</h4>
        <div class="sub">${esc(e.school)}${e.school ? " · " : ""}${esc(e.period)}</div>
        ${e.gpa ? `<div class="gpa">IPK ${esc(e.gpa)}</div>` : ""}
      </div>`
    )
    .join("");

  const langs = (D.cv.languages || [])
    .map((l) => `<div class="lang-row"><span>${esc(l.name)}</span><span>${esc(l.level)}</span></div>`)
    .join("");

  const tools = (D.cv.tools || []).map((t) => `<span>${esc(t)}</span>`).join("");

  document.getElementById("cvSide").innerHTML = `
    <section class="side-block">
      <div class="side-title">Keahlian</div>
      ${skills}
    </section>

    <section class="side-block">
      <div class="side-title">Pendidikan</div>
      ${edu}
    </section>

    <section class="side-block">
      <div class="side-title">Bahasa</div>
      ${langs}
    </section>

    <section class="side-block">
      <div class="side-title">Alat &amp; Software</div>
      <div class="tool-tags">${tools}</div>
    </section>`;

  /* ---------- footer ---------- */
  document.getElementById("cvFoot").innerHTML = `
    <span>${esc(D.cv.note || "")}</span>
    <span><b>${esc(D.meta.name)}</b> · ${esc(D.contact.phone)} · ${esc(D.contact.email)}</span>`;

  /* alat bantu ukur saat menyetel tata letak: cv.html?measure=1 */
  if (location.search.indexOf("measure") > -1) {
    const page = document.getElementById("cvPage");
    const main = document.getElementById("cvMain");
    const side = document.getElementById("cvSide");
    document.title =
      "HEIGHT=" + page.scrollHeight +
      " MAIN=" + main.scrollHeight +
      " SIDE=" + side.scrollHeight +
      " (A4=" + Math.round((297 / 25.4) * 96) + ")";
  }
})();
