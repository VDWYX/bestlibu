const DISCUSSED_BOOKS = [
  {
    id: "makanya-mikir",
    title: "Makanya Mikir",
    author: "Abigail Limuria & Cania Citta",
    genre: "Non-Fiksi • Berpikir Kritis",
    year: "2025",
    spineBg: "linear-gradient(180deg, #1b241c 0%, #0e140f 100%)",
    accent: "#d4af37",
    summary: "Membedah cara membangun kerangka berpikir rasional di tengah banjir opini media sosial.",
    arguments: [
      { speaker: "Argumen Utama • Logika Dasar", text: "Berpikir kritis bukan soal menang debat, melainkan menguji asumsi sendiri sebelum mempercayai narasi orang lain." },
      { speaker: "Tanggapan Diskusi", text: "Bias konfirmasi paling sering terjadi ketika informasi sesuai dengan selera kelompok pertemanan kita sendiri." }
    ]
  },
  {
    id: "sepotong-senja",
    title: "Sepotong Senja Untuk Pacarku",
    author: "Seno Gumira Ajidarma",
    genre: "Sastra • Surealisme",
    year: "2002",
    spineBg: "linear-gradient(180deg, #2d1b18 0%, #140c0a 100%)",
    accent: "#e5c14d",
    summary: "Surat cinta puitis yang memadukan metafora surealis dengan kerinduan manusia modern.",
    arguments: [
      { speaker: "Argumen Utama • Estetika", text: "Keindahan sastra lahir dari keberanian memeluk kemustahilan melampaui logika fisika." },
      { speaker: "Tanggapan Diskusi", text: "Mengirim sepotong senja adalah kritik halus terhadap hubungan modern yang serba tergesa-gesa." }
    ]
  },
  {
    id: "filosofi-teras",
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    genre: "Filsafat • Stoikisme",
    year: "2018",
    spineBg: "linear-gradient(180deg, #2b2615 0%, #131109 100%)",
    accent: "#facc15",
    summary: "Penerapan Stoikisme kuno untuk mengatasi kecemasan harian dan tekanan sosial generasi muda.",
    arguments: [
      { speaker: "Dikotomi Kendali", text: "Fokuskan energi hanya pada pikiran dan tindakan sendiri, bukan penilaian orang lain." }
    ]
  }
];

const PROGRAMS = [
  {
    code: "ARSIP 01",
    title: "Bedah Buku Tengah Malam",
    date: "Setiap Sabtu • Yogyakarta",
    desc: "Sesi diskusi terbuka membahas filsafat populer, sastra lokal, dan cara berpikir kritis.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=80",
    tilt: "-rotate-2"
  },
  {
    code: "ARSIP 02",
    title: "Klinik Menulis & Reportase",
    date: "Minggu Ke-2 • Ruang Redaksi",
    desc: "Pelatihan jurnalisme naratif, teknik wawancara lapangan, dan penyuntingan esai tajam.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=80",
    tilt: "rotate-1"
  },
  {
    code: "ARSIP 03",
    title: "Jelajah Sudut Kota",
    date: "Bulanan • Gamping & Sleman",
    desc: "Merekam cerita warga, burjo, halte pinggiran, dan ekosistem ruang ketiga mahasiswa.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80",
    tilt: "-rotate-1"
  }
];

let STATE = {
  articles: [],
  pendingWriters: [],
  pendingArticles: [],
  activeCategory: "SEMUA",
  activeCarouselIdx: 0,
  activeBookIdx: 0
};

async function fetchData() {
  try {
    const res = await fetch("/api/data");
    const data = await res.json();
    STATE.articles = data.articles || [];
    STATE.pendingWriters = data.pending_writers || [];
    STATE.pendingArticles = data.pending_articles || [];
    renderAll();
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

function renderAll() {
  renderCarousel();
  renderArticles();
  renderPrograms();
  renderBookShelf();
  renderAdmin();
}

function toggleMobileMenu() {
  document.getElementById("mobileMenu").classList.toggle("hidden");
}
document.getElementById("mobileMenuBtn").addEventListener("click", toggleMobileMenu);

function switchMode(mode) {
  ["umum", "penulis", "admin"].forEach((m) => {
    document.getElementById(`view-${m}`).classList.toggle("hidden", m !== mode);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCarousel() {
  const arr = STATE.articles;
  if (!arr.length) return;
  const len = arr.length;
  const left = arr[(STATE.activeCarouselIdx - 1 + len) % len];
  const center = arr[STATE.activeCarouselIdx];
  const right = arr[(STATE.activeCarouselIdx + 1) % len];

  const makeCard = (a, isCenter) => `
    <article onclick="openArticle(${a.id})" class="sharp-soft cursor-pointer flex flex-col justify-between border overflow-hidden transition-all duration-300 ${
      isCenter ? "featured-glow-card md:scale-[1.03] z-10 opacity-100" : "side-card hidden md:flex md:scale-[0.94] opacity-60 hover:opacity-85"
    }">
      <div class="h-44 overflow-hidden"><img src="${a.image}" alt="${a.title}" class="w-full h-full object-cover" loading="lazy" /></div>
      <div class="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span class="text-[10px] font-semibold tracking-wider text-[#d4af37] uppercase mb-1 inline-block">${a.category}</span>
          <h3 class="text-base font-medium leading-snug text-white line-clamp-2">${a.title}</h3>
          <p class="mt-2 text-xs text-[#9a9a9e] line-clamp-2">${a.excerpt}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-white/[0.07] flex justify-between text-[11px] text-[#71717a]">
          <span>${a.author}</span>
          <span>${a.read_time}</span>
        </div>
      </div>
    </article>
  `;

  document.getElementById("headlineCarousel").innerHTML = makeCard(left, false) + makeCard(center, true) + makeCard(right, false);
  document.getElementById("carouselDots").innerHTML = arr.map((_, i) =>
    `<button onclick="STATE.activeCarouselIdx=${i};renderCarousel();" class="sharp-soft h-1.5 transition-all ${i === STATE.activeCarouselIdx ? "w-6 bg-[#d4af37]" : "w-1.5 bg-white/20"}"></button>`
  ).join("");
}

document.getElementById("prevBtn").addEventListener("click", () => {
  if (!STATE.articles.length) return;
  STATE.activeCarouselIdx = (STATE.activeCarouselIdx - 1 + STATE.articles.length) % STATE.articles.length;
  renderCarousel();
});
document.getElementById("nextBtn").addEventListener("click", () => {
  if (!STATE.articles.length) return;
  STATE.activeCarouselIdx = (STATE.activeCarouselIdx + 1) % STATE.articles.length;
  renderCarousel();
});

function filterCategory(cat) {
  STATE.activeCategory = cat;
  document.getElementById("activeCategoryLabel").textContent = cat === "SEMUA" ? "Terbaru" : cat;
  renderArticles();
  document.getElementById("liputan").scrollIntoView({ behavior: "smooth" });
}

function renderArticles() {
  const q = ((document.getElementById("searchInput").value || "") + (document.getElementById("mobileSearchInput").value || "")).trim().toLowerCase();
  const filtered = STATE.articles.filter((a) => {
    const okCat = STATE.activeCategory === "SEMUA" || a.category === STATE.activeCategory;
    const okQ = a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return okCat && okQ;
  });
  document.getElementById("articleCount").textContent = `${filtered.length} artikel ditampilkan`;
  document.getElementById("articlesGrid").innerHTML = filtered.length
    ? filtered.map((a) => `
      <article onclick="openArticle(${a.id})" class="sharp-soft group cursor-pointer bg-[#111114] border border-white/[0.08] hover:border-[#d4af37]/45 overflow-hidden flex flex-col justify-between transition-all">
        <div class="h-44 overflow-hidden"><img src="${a.image}" alt="${a.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /></div>
        <div class="p-5 flex flex-col flex-1 justify-between">
          <div>
            <span class="text-[10px] font-semibold tracking-wider text-[#d4af37] uppercase">${a.category}</span>
            <h3 class="mt-1.5 text-[15px] font-medium text-white group-hover:text-[#d4af37] leading-snug">${a.title}</h3>
            <p class="mt-2 text-xs text-[#9a9a9e] line-clamp-2">${a.excerpt}</p>
          </div>
          <div class="mt-4 pt-3 border-t border-white/[0.06] flex justify-between text-[11px] text-[#71717a]">
            <span class="text-[#d4d4d8]">${a.author}</span>
            <span>${a.date}</span>
          </div>
        </div>
      </article>
    `).join("")
    : `<div class="sharp-soft col-span-full py-10 text-center bg-[#111114] border border-white/[0.08] text-sm text-[#9a9a9e]">Liputan tidak ditemukan.</div>`;
}
document.getElementById("searchInput").addEventListener("input", renderArticles);
document.getElementById("mobileSearchInput").addEventListener("input", renderArticles);

function renderPrograms() {
  document.getElementById("programsBoard").innerHTML = PROGRAMS.map((p) => `
    <div class="polaroid-card ${p.tilt}">
      <div class="h-44 overflow-hidden mb-3 border border-black/10">
        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover sepia-[0.25] contrast-[1.08]" loading="lazy" />
      </div>
      <div class="px-1">
        <span class="text-[9px] font-bold tracking-[0.2em] text-[#8c6d1f] uppercase">${p.code} • ${p.date}</span>
        <h3 class="font-serif italic text-2xl leading-tight text-[#1c1917] mt-1">${p.title}</h3>
        <p class="mt-1.5 text-xs text-[#44403c] leading-relaxed">${p.desc}</p>
      </div>
    </div>
  `).join("");
}

function renderBookShelf() {
  document.getElementById("bookShelf").innerHTML = DISCUSSED_BOOKS.map((book, idx) => `
    <button onclick="STATE.activeBookIdx=${idx};renderBookShelf();"
      class="book-spine sharp-soft flex-shrink-0 border ${idx === STATE.activeBookIdx ? 'active' : 'border-white/10 opacity-80'} h-56 sm:h-64 w-16 sm:w-20 flex flex-col items-center justify-between py-4 px-2 text-left"
      style="background: ${book.spineBg};">
      <span class="text-[9px] tracking-[0.2em] uppercase" style="color:${book.accent}">${book.year}</span>
      <span class="font-serif italic text-base sm:text-lg text-white leading-tight truncate max-h-36">${book.title}</span>
      <span class="w-4 h-[1px]" style="background:${book.accent}"></span>
    </button>
  `).join("");

  const b = DISCUSSED_BOOKS[STATE.activeBookIdx];
  document.getElementById("bookDetailPanel").innerHTML = `
    <div class="lg:col-span-5">
      <div class="flex items-center gap-3 mb-2">
        <span class="font-serif italic text-4xl sm:text-5xl text-[#d4af37] leading-none">${b.year}</span>
        <span class="sharp-soft px-2.5 py-1 text-[10px] font-semibold uppercase border border-[#d4af37]/30 text-[#d4af37] bg-[#d4af37]/10">${b.genre}</span>
      </div>
      <h3 class="text-2xl sm:text-3xl font-normal text-white mt-2">${b.title}</h3>
      <p class="text-xs text-[#9a9a9e] mt-1">Karya: <strong class="text-white">${b.author}</strong></p>
      <p class="mt-4 text-sm text-[#d4d4d8] leading-relaxed font-light border-l-2 border-[#d4af37]/60 pl-4">${b.summary}</p>
    </div>
    <div class="lg:col-span-7 space-y-3">
      <div class="text-[11px] uppercase tracking-[0.18em] text-[#d4af37] font-semibold mb-2">Deskripsi Argumen & Poin Obrolan</div>
      ${b.arguments.map((arg) => `
        <div class="sharp-soft bg-white/[0.03] border border-white/[0.08] p-4">
          <div class="text-[11px] font-semibold text-[#d4af37] mb-1">${arg.speaker}</div>
          <p class="text-xs sm:text-sm text-[#e4e4e7] leading-relaxed">${arg.text}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function openArticle(id) {
  const a = STATE.articles.find((x) => x.id === id);
  if (!a) return;
  document.getElementById("articleModalContent").innerHTML = `
    <img src="${a.image}" class="w-full h-56 sm:h-60 object-cover" />
    <div class="p-6 sm:p-8">
      <span class="sharp-soft inline-block px-3 py-1 bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] text-[10px] font-semibold uppercase">${a.category}</span>
      <h2 class="mt-3 text-2xl sm:text-3xl font-normal text-white leading-tight">${a.title}</h2>
      <p class="mt-2 text-xs text-[#9a9a9e]">Oleh <strong class="text-white">${a.author}</strong> • ${a.date} • ${a.read_time}</p>
      <div class="mt-5 pt-5 border-t border-white/[0.08] space-y-4 text-sm text-[#d4d4d8] leading-relaxed font-light">
        ${(a.content || []).map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>
  `;
  const m = document.getElementById("articleModal");
  m.classList.remove("hidden"); m.classList.add("flex");
}
function closeArticleModal(e) {
  if (e && e.target !== document.getElementById("articleModal")) return;
  const m = document.getElementById("articleModal");
  m.classList.add("hidden"); m.classList.remove("flex");
}

async function submitArticle(e) {
  e.preventDefault();
  const res = await fetch("/api/submit-article", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: document.getElementById("postTitle").value,
      category: document.getElementById("postCategory").value,
      video_url: document.getElementById("postVideoUrl").value,
      image: document.getElementById("postImageUrl").value,
      content: document.getElementById("postContent").value,
      author: "Penulis Besti"
    })
  });
  const data = await res.json();
  e.target.reset();
  showToast(data.message || "Terkirim!");
  fetchData();
}

function renderAdmin() {
  document.getElementById("adminPendingWriters").innerHTML = STATE.pendingWriters.length
    ? STATE.pendingWriters.map((w) => `
      <div class="sharp-soft border border-white/10 p-4 flex justify-between items-center gap-3">
        <div>
          <strong class="text-sm text-white">${w.name}</strong> (${w.category})
          <p class="text-[11px] mt-1">${w.email}</p>
        </div>
        <button onclick="approveWriter(${w.id})" class="sharp-soft bg-[#d4af37] text-[#09090b] font-semibold px-3 py-1.5 text-[11px]">Verifikasi</button>
      </div>
    `).join("")
    : "Belum ada pengajuan penulis baru.";

  document.getElementById("adminPendingArticles").innerHTML = STATE.pendingArticles.length
    ? STATE.pendingArticles.map((a) => `
      <div class="sharp-soft border border-white/10 p-4 flex justify-between items-center gap-3">
        <div>
          <strong class="text-sm text-white">${a.title}</strong>
          <p class="text-[11px] mt-1">${a.category} • ${a.author}</p>
        </div>
        <button onclick="approveArticle(${a.id})" class="sharp-soft bg-[#d4af37] text-[#09090b] font-semibold px-3 py-1.5 text-[11px]">Terbitkan</button>
      </div>
    `).join("")
    : "Belum ada karya menunggu verifikasi.";
}

async function approveWriter(id) {
  const res = await fetch(`/api/admin/approve-writer/${id}`, { method: "POST" });
  const data = await res.json();
  showToast(data.message);
  fetchData();
}
async function approveArticle(id) {
  const res = await fetch(`/api/admin/approve-article/${id}`, { method: "POST" });
  const data = await res.json();
  showToast(data.message);
  fetchData();
}

function openAuthModal(tab = "umum") {
  switchAuthTab(tab);
  const m = document.getElementById("authModal");
  m.classList.remove("hidden"); m.classList.add("flex");
}
function closeAuthModal() {
  const m = document.getElementById("authModal");
  m.classList.add("hidden"); m.classList.remove("flex");
}
function switchAuthTab(tab) {
  const isUmum = tab === "umum";
  document.getElementById("panelUmum").classList.toggle("hidden", !isUmum);
  document.getElementById("panelPenulis").classList.toggle("hidden", isUmum);
  document.getElementById("tabUmum").className = isUmum ? "sharp-soft py-2 text-xs font-semibold bg-[#d4af37] text-[#09090b]" : "sharp-soft py-2 text-xs font-semibold text-[#9a9a9e]";
  document.getElementById("tabPenulis").className = !isUmum ? "sharp-soft py-2 text-xs font-semibold bg-[#d4af37] text-[#09090b]" : "sharp-soft py-2 text-xs font-semibold text-[#9a9a9e]";
}
function loginUmumGoogle() {
  closeAuthModal();
  document.getElementById("authNavBtn").textContent = "Pembaca Umum";
  showToast("Berhasil masuk sebagai Pembaca Umum!");
}
async function submitPenulisVerification(e) {
  e.preventDefault();
  const res = await fetch("/api/apply-writer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("penulisName").value,
      email: document.getElementById("penulisEmail").value,
      category: document.getElementById("penulisCategory").value,
      essay: document.getElementById("penulisEssay").value
    })
  });
  const data = await res.json();
  closeAuthModal();
  e.target.reset();
  showToast(data.auto_reply || "Pengajuan terkirim!");
  fetchData();
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = msg;
  t.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
  }, 4000);
}

fetchData();
