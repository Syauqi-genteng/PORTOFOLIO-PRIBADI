/* ============================================================
   EDITOR — ubah isi portofolio tanpa menyentuh kode
   ============================================================ */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    document.getElementById("main").innerHTML =
      '<div class="banner">File <b>assets/js/data.js</b> tidak ditemukan. Pastikan folder editor berada di dalam folder portofolio.</div>';
    return;
  }

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const DRAFT_KEY = "syauqi-portfolio-draft";
  const state = clone(DATA);
  let currentTab = "profil";
  let dirty = false;
  let pending = null;

  /* ---------------- path helpers ---------------- */
  function getPath(obj, path) {
    return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj);
  }
  function setPath(obj, path, val) {
    const parts = path.split(".");
    let o = obj;
    for (let i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = val;
  }

  /* ---------------- icons ---------------- */
  const I = {
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 5 9-5"/></svg>',
    brief: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2.5"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m21 15-5-5L5 21"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6.5 9 6 9-6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/></svg>',
  };

  /* ---------------- list definitions ---------------- */
  const LISTS = {
    "stats": {
      add: "Tambah statistik",
      blank: { value: "", label: "" },
      title: (i) => i.label || "Statistik baru",
      cols: 2,
      fields: [
        { path: "value", label: "Angka", ph: "3,34" },
        { path: "label", label: "Keterangan", ph: "IPK S1 Teknik Elektro" },
      ],
    },
    "profile.highlights": {
      add: "Tambah poin unggulan",
      blank: { title: "", text: "" },
      title: (i) => i.title || "Poin baru",
      fields: [
        { path: "title", label: "Judul poin" },
        { path: "text", label: "Penjelasan", type: "textarea" },
      ],
    },
    "profile.process": {
      add: "Tambah tahap",
      blank: { step: "", text: "" },
      title: (i) => i.step || "Tahap baru",
      cols: 2,
      fields: [
        { path: "step", label: "Nama tahap" },
        { path: "text", label: "Keterangan singkat" },
      ],
    },
    "skills.groups": {
      add: "Tambah kelompok keahlian",
      blank: { title: "", tool: "", blurb: "", items: [] },
      title: (i) => i.title || "Kelompok baru",
      cols: 2,
      fields: [
        { path: "title", label: "Nama kelompok", ph: "Desain PCB & Elektronika" },
        { path: "tool", label: "Alat utama", ph: "EasyEDA" },
        { path: "blurb", label: "Penjelasan untuk HR", type: "textarea", span: 2 },
        { path: "items", label: "Daftar kemampuan", type: "tags", span: 2, help: "Pisahkan dengan koma." },
      ],
    },
    "experience.items": {
      add: "Tambah pengalaman",
      blank: { period: "", role: "", org: "", place: "", summary: "", points: [], tags: [] },
      title: (i) => i.role || "Pengalaman baru",
      cols: 2,
      fields: [
        { path: "period", label: "Periode", ph: "2024 — Sekarang" },
        { path: "role", label: "Posisi" },
        { path: "org", label: "Perusahaan / organisasi" },
        { path: "place", label: "Kota" },
        { path: "summary", label: "Ringkasan peran", type: "textarea", span: 2 },
        { path: "points", label: "Pencapaian / tugas", type: "lines", span: 2, help: "Satu poin per baris." },
        { path: "tags", label: "Teknologi", type: "tags", span: 2, help: "Pisahkan dengan koma." },
      ],
    },
    "education.items": {
      add: "Tambah pendidikan",
      blank: { period: "", degree: "", school: "", gpa: "", detail: "" },
      title: (i) => i.degree || "Pendidikan baru",
      cols: 2,
      fields: [
        { path: "period", label: "Periode", ph: "2021 — 2025" },
        { path: "degree", label: "Jenjang & jurusan" },
        { path: "school", label: "Institusi", span: 2 },
        { path: "gpa", label: "IPK", ph: "3,34 / 4,00" },
        { path: "detail", label: "Keterangan", type: "textarea", span: 2 },
      ],
    },
    "projects.items": {
      add: "Tambah proyek",
      blank: {
        id: "", title: "", category: "", year: "", cover: "", images: [],
        summary: "", problem: "", contribution: [], tech: [], highlight: "",
      },
      title: (i) => i.title || "Proyek baru",
      cols: 2,
      fields: [
        { path: "title", label: "Judul proyek", span: 2 },
        { path: "category", label: "Kategori", ph: "Desain PCB · Robotika" },
        { path: "year", label: "Tahun", ph: "2025" },
        { path: "cover", label: "Foto utama (kartu)", type: "image", span: 2 },
        { path: "images", label: "Foto tambahan (galeri proyek)", type: "images", span: 2 },
        { path: "summary", label: "Ringkasan singkat", type: "textarea", span: 2 },
        { path: "problem", label: "Tantangan / masalah", type: "textarea", span: 2 },
        { path: "contribution", label: "Peran saya", type: "lines", span: 2, help: "Satu poin per baris." },
        { path: "tech", label: "Teknologi", type: "tags", span: 2, help: "Pisahkan dengan koma." },
        { path: "highlight", label: "Hasil", type: "textarea", span: 2 },
      ],
    },
    "gallery.items": {
      add: "Tambah foto galeri",
      blank: { src: "", caption: "" },
      title: (i) => i.caption || "Foto baru",
      cols: 2,
      fields: [
        { path: "src", label: "Foto", type: "image", span: 2 },
        { path: "caption", label: "Keterangan", span: 2 },
      ],
    },
    "cv.languages": {
      add: "Tambah bahasa",
      blank: { name: "", level: "" },
      title: (i) => i.name || "Bahasa baru",
      cols: 2,
      fields: [
        { path: "name", label: "Bahasa" },
        { path: "level", label: "Tingkat" },
      ],
    },
  };

  /* ---------------- schema ---------------- */
  const TABS = [
    {
      id: "profil", label: "Profil", icon: I.user,
      desc: "Identitas, kalimat pembuka, dan cerita singkat tentang kamu. Bagian ini yang pertama dibaca HR.",
      groups: [
        { title: "Identitas", cols: 2, fields: [
          { path: "meta.name", label: "Nama lengkap" },
          { path: "meta.suffix", label: "Gelar", ph: "S.T." },
          { path: "meta.title", label: "Jabatan / headline", span: 2 },
          { path: "meta.location", label: "Lokasi" },
          { path: "meta.year", label: "Tahun" },
          { path: "meta.siteTitle", label: "Judul tab browser", span: 2 },
        ]},
        { title: "Bagian pembuka (hero)", cols: 2, fields: [
          { path: "hero.eyebrow", label: "Label kecil di atas judul", span: 2 },
          { path: "hero.headlineTop", label: "Judul — baris 1" },
          { path: "hero.headlineBottom", label: "Judul — baris 2" },
          { path: "hero.lead", label: "Paragraf pembuka", type: "textarea", span: 2 },
          { path: "hero.image", label: "Foto utama", type: "image", span: 2 },
          { path: "hero.imageCaption", label: "Keterangan foto", span: 2 },
          { path: "hero.primaryCta.label", label: "Tombol 1 — teks" },
          { path: "hero.primaryCta.href", label: "Tombol 1 — tautan" },
          { path: "hero.secondaryCta.label", label: "Tombol 2 — teks" },
          { path: "hero.secondaryCta.href", label: "Tombol 2 — tautan" },
        ]},
        { list: "stats" },
        { title: "Tentang saya", cols: 2, fields: [
          { path: "profile.eyebrow", label: "Label bagian" },
          { path: "profile.heading", label: "Judul bagian" },
          { path: "profile.paragraphs", label: "Paragraf", type: "lines", rows: 9, span: 2, help: "Satu paragraf per baris. Tekan Enter untuk paragraf baru." },
        ]},
        { list: "profile.highlights" },
        { list: "profile.process" },
      ],
    },
    {
      id: "keahlian", label: "Keahlian", icon: I.layers,
      desc: "Kelompokkan kemampuanmu berdasarkan pekerjaan nyata, lalu jelaskan singkat agar mudah dipahami HR.",
      groups: [
        { title: "Judul bagian", cols: 2, fields: [
          { path: "skills.eyebrow", label: "Label bagian" },
          { path: "skills.heading", label: "Judul bagian" },
          { path: "skills.lead", label: "Pengantar", type: "textarea", span: 2 },
        ]},
        { list: "skills.groups" },
      ],
    },
    {
      id: "pengalaman", label: "Pengalaman", icon: I.brief,
      desc: "Tulis dari yang paling baru. Gunakan angka atau hasil konkret bila ada.",
      groups: [
        { title: "Judul bagian", cols: 2, fields: [
          { path: "experience.eyebrow", label: "Label bagian" },
          { path: "experience.heading", label: "Judul bagian" },
        ]},
        { list: "experience.items" },
      ],
    },
    {
      id: "pendidikan", label: "Pendidikan", icon: I.cap,
      desc: "Riwayat pendidikan dan IPK.",
      groups: [
        { title: "Judul bagian", cols: 2, fields: [
          { path: "education.eyebrow", label: "Label bagian" },
          { path: "education.heading", label: "Judul bagian" },
        ]},
        { list: "education.items" },
      ],
    },
    {
      id: "proyek", label: "Proyek", icon: I.grid,
      desc: "Proyek adalah bukti paling kuat. Tambahkan foto, lalu jelaskan peranmu dengan kalimat sederhana.",
      groups: [
        { title: "Judul bagian", cols: 2, fields: [
          { path: "projects.eyebrow", label: "Label bagian" },
          { path: "projects.heading", label: "Judul bagian" },
          { path: "projects.lead", label: "Pengantar", type: "textarea", span: 2 },
        ]},
        { list: "projects.items" },
      ],
    },
    {
      id: "galeri", label: "Galeri", icon: I.image,
      desc: "Foto proses kerja: perakitan, pengujian, atau desain yang tidak masuk proyek unggulan.",
      groups: [
        { title: "Judul bagian", cols: 2, fields: [
          { path: "gallery.eyebrow", label: "Label bagian" },
          { path: "gallery.heading", label: "Judul bagian" },
          { path: "gallery.lead", label: "Pengantar", type: "textarea", span: 2 },
        ]},
        { list: "gallery.items" },
      ],
    },
    {
      id: "kontak", label: "Kontak", icon: I.mail,
      desc: "Cara HR menghubungimu. Nomor WhatsApp dipakai untuk tombol chat.",
      groups: [
        { title: "Data kontak", cols: 2, fields: [
          { path: "contact.phone", label: "Nomor telepon (tampilan)", ph: "0857-9331-1654" },
          { path: "contact.phoneRaw", label: "Nomor untuk WhatsApp", ph: "+6285793311654" },
          { path: "contact.email", label: "Email" },
          { path: "contact.instagram", label: "Instagram (tanpa @)" },
          { path: "contact.instagramUrl", label: "Tautan Instagram" },
          { path: "contact.linkedin", label: "LinkedIn (opsional)" },
          { path: "contact.github", label: "GitHub (opsional)" },
        ]},
        { title: "Bagian ajakan menghubungi", cols: 2, fields: [
          { path: "contactSection.eyebrow", label: "Label bagian" },
          { path: "contactSection.heading", label: "Judul bagian" },
          { path: "contactSection.lead", label: "Pengantar", type: "textarea", span: 2 },
          { path: "contactSection.note", label: "Catatan kecil", span: 2 },
        ]},
        { title: "Footer", cols: 2, fields: [
          { path: "footer.text", label: "Teks footer", span: 2 },
          { path: "footer.updated", label: "Tanggal diperbarui", ph: "Desember 2025" },
        ]},
      ],
    },
    {
      id: "cv", label: "Isi CV", icon: I.doc,
      desc: "Ringkasan yang muncul di cv.html (versi cetak). Pilih proyek mana yang ikut ditampilkan.",
      groups: [
        { title: "Ringkasan CV", fields: [
          { path: "cv.summary", label: "Profil singkat untuk CV", type: "textarea", rows: 6 },
        ]},
        { title: "Proyek yang tampil di CV", fields: [
          { path: "cv.projectIds", label: "Pilih proyek", type: "projectpick", help: "Maksimal 3–4 proyek agar CV tetap satu halaman." },
        ]},
        { list: "cv.languages" },
        { title: "Alat & software", fields: [
          { path: "cv.tools", label: "Daftar alat", type: "tags", help: "Pisahkan dengan koma." },
          { path: "cv.note", label: "Catatan di kaki CV", type: "textarea" },
        ]},
      ],
    },
  ];

  /* ---------------- render helpers ---------------- */
  function fmtSize(bytes) {
    if (bytes > 1024 * 1024) return (bytes / 1024 / 1024).toFixed(1) + " MB";
    return Math.round(bytes / 1024) + " KB";
  }
  function dataUrlSize(v) {
    return typeof v === "string" && v.startsWith("data:") ? Math.round(v.length * 0.75) : 0;
  }
  function totalImageSize() {
    let n = 0;
    const walk = (o) => {
      if (typeof o === "string") n += dataUrlSize(o);
      else if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === "object") Object.values(o).forEach(walk);
    };
    walk(state);
    return n;
  }

  function fieldHtml(f, base) {
    const path = base ? base + "." + f.path : f.path;
    const val = getPath(state, path);
    const span = f.span === 2 ? "span-2" : "";
    const help = f.help ? `<span class="help">${esc(f.help)}</span>` : "";

    if (f.type === "image") {
      const size = dataUrlSize(val);
      return `<div class="field img-field ${span}">
        <label>${esc(f.label)}</label>
        <div class="img-drop" data-img="${esc(path)}">
          ${
            val
              ? `<img src="${esc(val)}" alt="" />`
              : `<span class="ph">${I.upload}<b>Klik atau tarik foto ke sini</b><span>JPG, PNG, atau WEBP</span></span>`
          }
        </div>
        <div class="img-meta">
          ${val ? `<span>${size ? fmtSize(size) : "file gambar"}</span><button type="button" class="btn btn-sm btn-ghost btn-danger" data-imgclear="${esc(path)}">Hapus foto</button>` : "<span>Belum ada foto</span>"}
          ${size > 420000 ? '<span class="warn">Foto cukup besar — sebaiknya ganti dengan resolusi lebih kecil.</span>' : ""}
        </div>
        ${help}
      </div>`;
    }

    if (f.type === "images") {
      const arr = Array.isArray(val) ? val : [];
      const thumbs = arr
        .map(
          (src, i) => `<div class="thumb">
            <img src="${esc(src)}" alt="" />
            <button type="button" data-imgdel="${esc(path)}" data-index="${i}" aria-label="Hapus foto">${I.x}</button>
          </div>`
        )
        .join("");
      return `<div class="field img-field ${span}">
        <label>${esc(f.label)}</label>
        <div class="thumbs">
          ${thumbs}
          <button type="button" class="thumb-add" data-imgadd="${esc(path)}" aria-label="Tambah foto">${I.plus}</button>
        </div>
        ${help}
      </div>`;
    }

    if (f.type === "projectpick") {
      const chosen = Array.isArray(val) ? val : [];
      const opts = (state.projects.items || [])
        .map(
          (p) => `<label class="pick">
            <input type="checkbox" data-pick="${esc(path)}" value="${esc(p.id)}" ${chosen.includes(p.id) ? "checked" : ""} />
            <span>${esc(p.title)}</span>
          </label>`
        )
        .join("");
      return `<div class="field ${span}">
        <label>${esc(f.label)}</label>
        <div class="picks">${opts}</div>
        ${help}
      </div>`;
    }

    if (f.type === "tags" || f.type === "lines") {
      const text = f.type === "tags" ? (Array.isArray(val) ? val.join(", ") : val || "") : Array.isArray(val) ? val.join("\n") : val || "";
      return `<div class="field ${span}">
        <label>${esc(f.label)}</label>
        <textarea class="textarea ${f.type === "lines" ? "tall" : ""}" data-path="${esc(path)}" data-type="${f.type}" rows="${f.rows || (f.type === "lines" ? 5 : 3)}" placeholder="${esc(f.ph || "")}">${esc(text)}</textarea>
        ${help}
      </div>`;
    }

    if (f.type === "textarea") {
      return `<div class="field ${span}">
        <label>${esc(f.label)}</label>
        <textarea class="textarea ${f.rows && f.rows > 5 ? "tall" : ""}" data-path="${esc(path)}" rows="${f.rows || 3}" placeholder="${esc(f.ph || "")}">${esc(val)}</textarea>
        ${help}
      </div>`;
    }

    return `<div class="field ${span}">
      <label>${esc(f.label)}</label>
      <input class="input" type="text" data-path="${esc(path)}" value="${esc(val)}" placeholder="${esc(f.ph || "")}" />
      ${help}
    </div>`;
  }

  function fieldsHtml(fields, base, cols) {
    return `<div class="card-body ${cols === 2 ? "cols-2" : ""}">${fields.map((f) => fieldHtml(f, base)).join("")}</div>`;
  }

  function listHtml(defPath) {
    const def = LISTS[defPath];
    const arr = getPath(state, defPath) || [];
    const items = arr
      .map(
        (item, i) => `<div class="list-item" data-list="${esc(defPath)}" data-index="${i}">
          <div class="list-item-head">
            <span class="idx">${String(i + 1).padStart(2, "0")}</span>
            <span class="title">${esc(def.title(item, i))}</span>
            <div class="tools">
              <button type="button" class="icon-btn" data-move="up" data-list="${esc(defPath)}" data-index="${i}" ${i === 0 ? "disabled" : ""} aria-label="Naik">${I.up}</button>
              <button type="button" class="icon-btn" data-move="down" data-list="${esc(defPath)}" data-index="${i}" ${i === arr.length - 1 ? "disabled" : ""} aria-label="Turun">${I.down}</button>
              <button type="button" class="icon-btn danger" data-del="${esc(defPath)}" data-index="${i}" aria-label="Hapus">${I.trash}</button>
            </div>
          </div>
          <div class="list-item-body ${def.cols === 2 ? "cols-2" : ""}">${def.fields.map((f) => fieldHtml(f, defPath + "." + i)).join("")}</div>
        </div>`
      )
      .join("");

    return `<div class="card">
      <div class="card-head">
        <h2>${esc(def.add.replace("Tambah ", "").replace(/^./, (c) => c.toUpperCase()))}</h2>
        <span class="hint">${arr.length} item</span>
      </div>
      <div class="card-body">
        <div class="list">${items || '<p style="color:var(--muted-2);font-size:.8rem">Belum ada item. Klik tombol di bawah untuk menambah.</p>'}</div>
        <div class="add-row"><button type="button" class="add-btn" data-add="${esc(defPath)}">${I.plus} ${esc(def.add)}</button></div>
      </div>
    </div>`;
  }

  function groupHtml(g) {
    if (g.list) return listHtml(g.list);
    return `<div class="card">
      <div class="card-head"><h2>${esc(g.title)}</h2></div>
      ${fieldsHtml(g.fields, "", g.cols)}
    </div>`;
  }

  function tabCount(t) {
    let n = 0;
    t.groups.forEach((g) => {
      if (g.list) n += (getPath(state, g.list) || []).length;
    });
    return n;
  }

  function renderSide() {
    const side = document.getElementById("side");
    side.innerHTML =
      TABS.map(
        (t) => `<button type="button" class="ed-tab ${t.id === currentTab ? "is-active" : ""}" data-tab="${t.id}">
          ${t.icon}<span>${esc(t.label)}</span>${tabCount(t) ? `<span class="count">${tabCount(t)}</span>` : ""}
        </button>`
      ).join("") +
      `<div class="ed-side-foot">
        <div style="margin-bottom:10px">Ukuran gambar terpasang: <b id="sizeInfo">${fmtSize(totalImageSize())}</b></div>
        <a href="#" id="backupBtn">Backup .json</a> ·
        <a href="#" id="restoreBtn">Pulihkan</a> ·
        <a href="#" id="resetBtn">Reset</a>
        <div style="margin-top:10px">Perubahan tersimpan otomatis di browser. Klik <b>Simpan</b> untuk menulis ke file data.js.</div>
      </div>`;

    side.querySelectorAll("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => {
        currentTab = b.dataset.tab;
        renderSide();
        renderMain();
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
    );
    side.querySelector("#backupBtn").addEventListener("click", (e) => {
      e.preventDefault();
      downloadFile("portofolio-backup.json", JSON.stringify(state, null, 2));
    });
    side.querySelector("#restoreBtn").addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("jsonInput").click();
    });
    side.querySelector("#resetBtn").addEventListener("click", (e) => {
      e.preventDefault();
      if (!confirm("Kembalikan semua isi ke versi yang tersimpan di data.js? Perubahan yang belum disimpan akan hilang.")) return;
      Object.keys(state).forEach((k) => delete state[k]);
      Object.assign(state, clone(DATA));
      markDirty();
      renderSide();
      renderMain();
      toast("Isi dikembalikan ke versi data.js");
    });
  }

  function renderMain() {
    const tab = TABS.find((t) => t.id === currentTab);
    const main = document.getElementById("main");
    main.innerHTML =
      `<div class="ed-head"><h1>${esc(tab.label)}</h1><p>${esc(tab.desc)}</p></div>` +
      tab.groups.map(groupHtml).join("");
  }

  /* ---------------- events ---------------- */
  document.addEventListener("input", (e) => {
    const el = e.target.closest("[data-path]");
    if (el) {
      const type = el.dataset.type || "text";
      let v = el.value;
      if (type === "tags") v = v.split(",").map((s) => s.trim()).filter(Boolean);
      else if (type === "lines") v = v.split("\n").map((s) => s.trim()).filter(Boolean);
      setPath(state, el.dataset.path, v);
      markDirty();

      // perbarui judul kartu secara langsung
      const item = el.closest(".list-item");
      if (item) {
        const def = LISTS[item.dataset.list];
        const idx = Number(item.dataset.index);
        const data = getPath(state, item.dataset.list)[idx];
        const t = item.querySelector(".title");
        if (def && t) t.textContent = def.title(data, idx);
      }
      return;
    }

    const pick = e.target.closest("[data-pick]");
    if (pick) {
      const path = pick.dataset.pick;
      const set = new Set(getPath(state, path) || []);
      if (pick.checked) set.add(pick.value);
      else set.delete(pick.value);
      setPath(state, path, Array.from(set));
      markDirty();
    }
  });

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const def = LISTS[add.dataset.add];
      const arr = getPath(state, add.dataset.add);
      const item = clone(def.blank);
      if (add.dataset.add === "projects.items") item.id = "proyek-" + Date.now().toString(36);
      arr.push(item);
      markDirty();
      renderMain();
      toast("Item ditambahkan");
      return;
    }

    const del = e.target.closest("[data-del]");
    if (del) {
      const def = LISTS[del.dataset.del];
      const arr = getPath(state, del.dataset.del);
      const idx = Number(del.dataset.index);
      if (!confirm(`Hapus "${def.title(arr[idx], idx)}"?`)) return;
      arr.splice(idx, 1);
      markDirty();
      renderMain();
      return;
    }

    const move = e.target.closest("[data-move]");
    if (move) {
      const arr = getPath(state, move.dataset.list);
      const i = Number(move.dataset.index);
      const j = move.dataset.move === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= arr.length) return;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      markDirty();
      renderMain();
      return;
    }

    const img = e.target.closest("[data-img]");
    if (img) {
      openPicker(img.dataset.img, "single", false);
      return;
    }

    const imgAdd = e.target.closest("[data-imgadd]");
    if (imgAdd) {
      openPicker(imgAdd.dataset.imgadd, "multi", true);
      return;
    }

    const imgDel = e.target.closest("[data-imgdel]");
    if (imgDel) {
      const arr = getPath(state, imgDel.dataset.imgdel);
      arr.splice(Number(imgDel.dataset.index), 1);
      markDirty();
      renderMain();
      return;
    }

    const imgClear = e.target.closest("[data-imgclear]");
    if (imgClear) {
      setPath(state, imgClear.dataset.imgclear, "");
      markDirty();
      renderMain();
      return;
    }
  });

  /* drag & drop foto */
  document.addEventListener("dragover", (e) => {
    const drop = e.target.closest("[data-img]");
    if (!drop) return;
    e.preventDefault();
    drop.classList.add("is-over");
  });
  document.addEventListener("dragleave", (e) => {
    const drop = e.target.closest("[data-img]");
    if (drop) drop.classList.remove("is-over");
  });
  document.addEventListener("drop", async (e) => {
    const drop = e.target.closest("[data-img]");
    if (!drop) return;
    e.preventDefault();
    drop.classList.remove("is-over");
    const files = Array.from(e.dataTransfer.files || []).filter((f) => f.type.startsWith("image/"));
    if (!files.length) return;
    const res = await compressImage(files[0], 1500, 0.82);
    setImage(drop.dataset.img, res);
    markDirty();
    renderMain();
    toast("Foto diperbarui");
  });

  /* ---------------- image picker ---------------- */
  const fileInput = document.getElementById("fileInput");

  function openPicker(path, mode, multiple) {
    pending = { path, mode };
    fileInput.multiple = !!multiple;
    fileInput.value = "";
    fileInput.click();
  }

  fileInput.addEventListener("change", async () => {
    const p = pending;
    const files = Array.from(fileInput.files || []);
    if (!p || !files.length) return;
    setStatus("Memproses foto…", "busy");
    let n = 0;
    for (const f of files) {
      if (!f.type.startsWith("image/")) continue;
      const res = await compressImage(f, p.mode === "multi" ? 1200 : 1500, 0.82);
      if (p.mode === "multi") {
        const arr = getPath(state, p.path) || [];
        arr.push(res.url);
        setPath(state, p.path, arr);
      } else {
        setImage(p.path, res);
      }
      n++;
    }
    markDirty();
    renderMain();
    if (n) toast(n + " foto ditambahkan");
    setStatus(dirty ? "Belum disimpan ke file" : "Tersimpan", dirty ? "dirty" : "ok");
  });

  function setImage(path, res) {
    setPath(state, path, res.url);
    if (/\.src$/.test(path)) {
      setPath(state, path.replace(/\.src$/, ".w"), res.width);
      setPath(state, path.replace(/\.src$/, ".h"), res.height);
    }
  }

  function compressImage(file, maxW, quality) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        let out = "";
        try { out = canvas.toDataURL("image/webp", quality); } catch (e) {}
        if (!out || out.indexOf("data:image/webp") !== 0) out = canvas.toDataURL("image/jpeg", quality);
        resolve({ url: out, width: canvas.width, height: canvas.height });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Gagal membaca gambar"));
      };
      img.src = url;
    });
  }

  /* ---------------- draft + status ---------------- */
  const statusEl = document.getElementById("status");
  const statusText = document.getElementById("statusText");
  let draftTimer = null;

  function setStatus(text, kind) {
    statusText.textContent = text;
    statusEl.classList.toggle("is-dirty", kind === "dirty" || kind === "busy");
  }

  function markDirty() {
    dirty = true;
    setStatus("Belum disimpan ke file", "dirty");
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 500);
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ v: 1, at: Date.now(), data: state }));
      const info = document.getElementById("sizeInfo");
      if (info) info.textContent = fmtSize(totalImageSize());
    } catch (e) {
      toast("Draf terlalu besar untuk disimpan di browser. Gunakan Simpan / Unduh.", true);
    }
  }

  /* ---------------- serialisasi ---------------- */
  function serialize() {
    const stamp = new Date().toLocaleString("id-ID");
    return (
      "/* ============================================================\n" +
      "   DATA PORTOFOLIO — M. Syauqi Arrobani\n" +
      "   Disimpan dari editor.html pada " + stamp + "\n" +
      "   ============================================================ */\n\n" +
      "window.PORTFOLIO_DATA = " + JSON.stringify(state, null, 2) + ";\n"
    );
  }

  function downloadFile(name, text) {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ---------------- simpan ke file ---------------- */
  const HANDLE_KEY = "datajs";

  function idb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open("syauqi-editor", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("handles");
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function getHandle() {
    try {
      const db = await idb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction("handles", "readonly");
        const r = tx.objectStore("handles").get(HANDLE_KEY);
        r.onsuccess = () => resolve(r.result || null);
        r.onerror = () => reject(r.error);
      });
    } catch (e) { return null; }
  }
  async function setHandle(h) {
    try {
      const db = await idb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("handles", "readwrite");
        tx.objectStore("handles").put(h, HANDLE_KEY);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch (e) {}
  }

  async function saveToFile() {
    const text = serialize();
    if (!window.showSaveFilePicker) {
      downloadFile("data.js", text);
      toast("data.js diunduh. Ganti file di folder assets/js/ dengan file ini.");
      return;
    }
    try {
      let handle = await getHandle();
      if (handle) {
        const perm = await handle.queryPermission({ mode: "readwrite" });
        if (perm !== "granted") {
          const req = await handle.requestPermission({ mode: "readwrite" });
          if (req !== "granted") handle = null;
        }
      }
      if (!handle) {
        handle = await window.showSaveFilePicker({
          suggestedName: "data.js",
          types: [{ description: "JavaScript", accept: { "text/javascript": [".js"] } }],
        });
        await setHandle(handle);
      }
      const w = await handle.createWritable();
      await w.write(text);
      await w.close();
      dirty = false;
      setStatus("Tersimpan ke data.js", "ok");
      toast("Berhasil disimpan ke data.js");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      downloadFile("data.js", text);
      toast("Tidak bisa menulis langsung. data.js diunduh — ganti file di assets/js/.", true);
    }
  }

  /* ---------------- tombol atas ---------------- */
  document.getElementById("saveBtn").addEventListener("click", saveToFile);

  document.getElementById("downloadBtn").addEventListener("click", () => {
    downloadFile("data.js", serialize());
    toast("data.js diunduh");
  });

  document.getElementById("previewBtn").addEventListener("click", () => {
    saveDraft();
    window.open("index.html?preview=1", "_blank");
  });

  /* ---------------- pulihkan backup ---------------- */
  const jsonInput = document.getElementById("jsonInput");
  jsonInput.addEventListener("change", () => {
    const f = jsonInput.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(reader.result);
        if (!obj || !obj.meta || !obj.projects) throw new Error("format");
        Object.keys(state).forEach((k) => delete state[k]);
        Object.assign(state, obj);
        markDirty();
        renderSide();
        renderMain();
        toast("Backup dipulihkan");
      } catch (e) {
        toast("File backup tidak valid", true);
      }
    };
    reader.readAsText(f);
    jsonInput.value = "";
  });

  /* ---------------- banner draf ---------------- */
  function checkDraft() {
    let draft = null;
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null"); } catch (e) {}
    if (!draft || !draft.data) return;
    if (JSON.stringify(draft.data) === JSON.stringify(DATA)) return;

    const when = new Date(draft.at).toLocaleString("id-ID");
    const banner = document.createElement("div");
    banner.className = "banner";
    banner.innerHTML = `<span class="grow">Ada draf perubahan yang belum disimpan ke file (${esc(when)}). Mau dipulihkan?</span>
      <button type="button" class="btn btn-sm" data-restore>Pulihkan draf</button>
      <button type="button" class="btn btn-sm btn-ghost" data-discard>Abaikan</button>`;
    document.getElementById("bannerHost").appendChild(banner);

    banner.querySelector("[data-restore]").addEventListener("click", () => {
      Object.keys(state).forEach((k) => delete state[k]);
      Object.assign(state, clone(draft.data));
      dirty = true;
      setStatus("Draf dipulihkan — belum disimpan ke file", "dirty");
      banner.remove();
      renderSide();
      renderMain();
    });
    banner.querySelector("[data-discard]").addEventListener("click", () => {
      localStorage.removeItem(DRAFT_KEY);
      banner.remove();
    });
  }

  /* ---------------- toast ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function toast(msg, isErr) {
    toastEl.textContent = msg;
    toastEl.classList.toggle("err", !!isErr);
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 3000);
  }

  /* ---------------- start ---------------- */
  renderSide();
  renderMain();
  checkDraft();
  setStatus("Siap", "ok");
})();
