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
      { speaker: "Tanggapan Diskusi", text: "Bias konfirmasi paling sering terjadi ketika informasi sesuai dengan selera kelompok pertemanan kita." }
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

let STATE = {
  articles: [],
  featuredComments: [],
  pendingWriters: [],
  pendingArticles: [],
  activeCategory: "SEMUA",
  activeCarouselIdx: 0,
  activeBookIdx: 0,
  selectedMedals: 5
};

let autoSlideTimer;

async function fetchData() {
  const res = await fetch("/api/data");
  const data = await res.json();
  STATE.articles = data.articles || [];
  STATE.featuredComments = data.featured_comments || [];
  STATE.pendingWriters = data.pending_writers || [];
  STATE.pendingArticles = data.pending_articles || [];
  renderAll();
}

function renderAll() {
  renderCarousel();
  renderArticles();
  renderFeaturedComments();
  renderBookShelf();
  renderWriterFeed();
  renderAdmin();
}

function toggleTheme() {
  document.documentElement.classList.toggle("light");
  document.documentElement.classList.toggle("dark");
}

function switchMode(mode) {
  ["umum", "penulis", "admin"].forEach((m) => {
    document.getElementById(`view-${m}`).classList.toggle("hidden", m !== mode);
  });
  document.querySelectorAll(".mode-btn").forEach((b) => {
    const active = b.dataset.mode === mode;
    b.className = active
      ? "mode-btn px-4 py-1.5 text-xs font-semibold bg-[#d4af37] text-[#09090b] transition-colors"
      : "mode-btn px-4 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors";
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Carousel Auto-Slide
function renderCarousel() {
  const arr = STATE.articles;
  if (!arr.length) return;
  const len = arr.length;
  const left = arr[(STATE.activeCarouselIdx - 1 + len) % len];
  const center = arr[STATE.activeCarouselIdx];
  const right = arr[(STATE.activeCarouselIdx + 1) % len];

  const card = (a, isCenter) => `
    <article onclick="openArticle(${a.id})" class="carousel-animate cursor-pointer flex flex-col justify-between overflow-hidden ${
      isCenter ? "featured-glow-card md:scale-[1.03] z-10" : "side-card hidden md:flex md:scale-[0.94] opacity-65"
    }">
      <div class="h-44 overflow-hidden">
        <img src="${a.image}" alt="${a.title}" class="w-full h-full object-cover" />
      </div>
      <div class="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span class="text-[10px] font-semibold tracking-wider text-[#d4af37] uppercase">${a.category}</span>
          <h3 class="text-base font-medium mt-1 line-clamp-2">${a.title}</h3>
          <p class="mt-2 text-xs text-[var(--text-muted)] line-clamp-2">${a.excerpt}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-[var(--border-subtle)] flex justify-between text-[11px] text-[var(--text-muted)]">
          <span>${a.author}</span>
          <span>🏅 ${a.medals}</span>
        </div>
      </div>
    </article>
  `;

  document.getElementById("headlineCarousel").innerHTML = card(left, false) + card(center, true) + card(right, false);
  document.getElementById("carouselDots").innerHTML = arr.map((_, i) =>
    `<button onclick="goToSlide(${i})" class="h-1.5 transition-all ${i === STATE.activeCarouselIdx ? "w-6 bg-[#d4af37]" : "w-1.5 bg-white/25"}"></button>`
  ).join("");
}

function goToSlide(i) {
  STATE.activeCarouselIdx = i;
  renderCarousel();
  restartAutoSlide();
}

function startAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(() => {
    if (STATE.articles.length) {
      STATE.activeCarouselIdx = (STATE.activeCarouselIdx + 1) % STATE.articles.length;
      renderCarousel();
    }
  }, 4500);
}
function restartAutoSlide() { clearInterval(autoSlideTimer); startAutoSlide(); }

document.getElementById("prevBtn").addEventListener("click", () => {
  STATE.activeCarouselIdx = (STATE.activeCarouselIdx - 1 + STATE.articles.length) % STATE.articles.length;
  renderCarousel(); restartAutoSlide();
});
document.getElementById("nextBtn").addEventListener("click", () => {
  STATE.activeCarouselIdx = (STATE.activeCarouselIdx + 1) % STATE.articles.length;
  renderCarousel(); restartAutoSlide();
});
document.getElementById("headlineCarousel").addEventListener("mouseenter", () => clearInterval(autoSlideTimer));
document.getElementById("headlineCarousel").addEventListener("mouseleave", startAutoSlide);

// Filter & Grid
function filterCategory(cat) {
  STATE.activeCategory = cat;
  document.getElementById("activeCategoryLabel").textContent = cat === "SEMUA" ? "Terbaru" : cat;
  renderArticles();
}

function renderArticles() {
  const q = (document.getElementById("searchInput").value || "").toLowerCase();
  const filtered = STATE.articles.filter((a) => {
    const okCat = STATE.activeCategory === "SEMUA" || a.category === STATE.activeCategory;
    const okQ = a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return okCat && okQ;
  });
  document.getElementById("articlesGrid").innerHTML = filtered.map((a) => `
    <article onclick="openArticle(${a.id})" class="surface-card cursor-pointer overflow-hidden flex flex-col justify-between hover:border-[#d4af37] transition-colors">
      <div class="h-44 overflow-hidden"><img src="${a.image}" alt="${a.title}" class="w-full h-full object-cover" /></div>
      <div class="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span class="text-[10px] font-semibold tracking-wider text-[#d4af37] uppercase">${a.category}</span>
          <h3 class="mt-1.5 text-[15px] font-medium leading-snug">${a.title}</h3>
          <p class="mt-2 text-xs text-[var(--text-muted)] line-clamp-2">${a.excerpt}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-[var(--border-subtle)] flex justify-between text-[11px] text-[var(--text-muted)]">
          <span>${a.author}</span>
          <span>🏅 ${a.medals} medali</span>
        </div>
      </div>
    </article>
  `).join("");
}
document.getElementById("searchInput").addEventListener("input", renderArticles);

function renderFeaturedComments() {
  document.getElementById("featuredCommentsGrid").innerHTML = STATE.featuredComments.map((c) => `
    <div class="surface-card p-6">
      <div class="flex items-center justify-between mb-2">
        <div>
          <strong class="text-sm">${c.name}</strong>
          <span class="ml-2 text-[10px] px-2 py-0.5 border border-[#d4af37] text-[#d4af37] uppercase">${c.badge}</span>
        </div>
        <span class="text-xs text-[#d4af37]">${"🏅".repeat(c.medals)}</span>
      </div>
      <p class="text-xs text-[var(--text-muted)] leading-relaxed">"${c.comment}"</p>
    </div>
  `).join("");
}

function renderBookShelf() {
  document.getElementById("bookShelf").innerHTML = DISCUSSED_BOOKS.map((book, idx) => `
    <button onclick="STATE.activeBookIdx=${idx};renderBookShelf();"
      class="book-spine flex-shrink-0 border ${idx === STATE.activeBookIdx ? "active" : "border-white/15 opacity-80"} h-56 w-16 flex flex-col items-center justify-between py-4 px-2 text-left"
      style="background:${book.spineBg};">
      <span class="text-[9px] tracking-[0.2em]" style="color:${book.accent}">${book.year}</span>
      <span class="font-serif italic text-base text-white truncate max-h-32">${book.title}</span>
      <span class="w-4 h-[1px]" style="background:${book.accent}"></span>
    </button>
  `).join("");

  const b = DISCUSSED_BOOKS[STATE.activeBookIdx];
  document.getElementById("bookDetailPanel").innerHTML = `
    <div class="lg:col-span-5">
      <span class="font-serif italic text-4xl text-[#d4af37]">${b.year}</span>
      <h3 class="text-2xl font-normal mt-1">${b.title}</h3>
      <p class="text-xs text-[var(--text-muted)]">Karya: ${b.author} • ${b.genre}</p>
      <p class="mt-4 text-sm font-light border-l-2 border-[#d4af37] pl-4">${b.summary}</p>
    </div>
    <div class="lg:col-span-7 space-y-3">
      ${b.arguments.map((arg) => `
        <div class="border border-[var(--border-subtle)] p-4">
          <div class="text-[11px] font-semibold text-[#d4af37] mb-1">${arg.speaker}</div>
          <p class="text-xs leading-relaxed">${arg.text}</p>
        </div>
      `).join("")}
    </div>
  `;
}

// Konversi YouTube link ke embed auto-play muted
function buildVideoEmbed(url) {
  if (!url) return "";
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) {
    return `<iframe class="w-full h-64 mb-5 border border-[var(--border-color)]" src="https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
  return `<div class="mb-5 p-3 border border-[var(--border-color)] text-xs">Tautan Video Eksternal: <a href="${url}" target="_blank" class="text-[#d4af37] underline">${url}</a></div>`;
}

function openArticle(id) {
  const a = STATE.articles.find((x) => x.id === id);
  if (!a) return;
  document.getElementById("articleModalContent").innerHTML = `
    <img src="${a.image}" class="w-full h-56 object-cover" />
    <div class="p-7">
      <span class="text-[10px] font-semibold uppercase text-[#d4af37]">${a.category}</span>
      <h2 class="mt-2 text-2xl sm:text-3xl font-normal">${a.title}</h2>
      <p class="mt-2 text-xs text-[var(--text-muted)]">Oleh ${a.author} • ${a.date} • ${a.read_time} • 🏅 ${a.medals} Medali</p>
      <div class="mt-5">${buildVideoEmbed(a.video_url)}</div>
      <div class="mt-4 space-y-4 text-sm font-light leading-relaxed">${a.content.map((p) => `<p>${p}</p>`).join("")}</div>

      <form onsubmit="submitComment(event, ${a.id})" class="mt-8 pt-6 border-t border-[var(--border-subtle)] space-y-3">
        <div class="text-xs font-semibold text-[#d4af37]">Beri Medali & Komentar</div>
        <div class="flex gap-2" id="medalSelector">
          ${[1,2,3,4,5].map((n) => `<button type="button" onclick="STATE.selectedMedals=${n};updateMedals(${n});" class="medal-btn px-2.5 py-1 border border-[var(--border-color)] text-xs ${n <= 5 ? 'bg-[#d4af37]/25' : ''}">🏅 ${n}</button>`).join("")}
        </div>
        <input id="commentName" type="text" placeholder="Nama Anda" class="w-full bg-transparent border border-[var(--border-subtle)] px-3 py-2 text-xs outline-none" />
        <select id="commentBadge" class="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3 py-2 text-xs outline-none">
          <option value="Pembaca Umum">Pembaca Umum (Privat)</option>
          <option value="Dosen">Dosen (Tampil di Utama)</option>
          <option value="Artis">Artis (Tampil di Utama)</option>
          <option value="Figur Publik">Figur Publik (Tampil di Utama)</option>
        </select>
        <textarea id="commentBody" rows="2" required placeholder="Tulis tanggapan Anda..." class="w-full bg-transparent border border-[var(--border-subtle)] px-3 py-2 text-xs outline-none"></textarea>
        <button type="submit" class="gold-gradient-btn px-5 py-2 text-xs uppercase">Kirim Komentar & Medali</button>
      </form>
    </div>
  `;
  const m = document.getElementById("articleModal");
  m.classList.remove("hidden"); m.classList.add("flex");
}
function updateMedals(n) {
  document.querySelectorAll(".medal-btn").forEach((btn, i) => {
    btn.classList.toggle("bg-[#d4af37]/25", i < n);
  });
}
function closeArticleModal(e) {
  if (e && e.target !== document.getElementById("articleModal")) return;
  const m = document.getElementById("articleModal");
  m.classList.add("hidden"); m.classList.remove("flex");
}

async function submitComment(e, articleId) {
  e.preventDefault();
  const res = await fetch("/api/comment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      article_id: articleId,
      name: document.getElementById("commentName").value || "Pembaca Umum",
      badge: document.getElementById("commentBadge").value,
      medals: STATE.selectedMedals,
      comment: document.getElementById("commentBody").value
    })
  });
  const data = await res.json();
  showToast(data.message || "Terkirim!");
  closeArticleModal();
  fetchData();
}

// Writer Mode
function renderWriterFeed() {
  document.getElementById("writerFeed").innerHTML = STATE.articles.map((a) => `
    <div class="surface-card p-5 flex flex-col sm:flex-row gap-4 justify-between items-start">
      <div>
        <span class="text-[10px] text-[#d4af37] uppercase font-semibold">${a.category}</span>
        <h4 class="text-base font-medium">${a.title}</h4>
        <p class="text-xs text-[var(--text-muted)] mt-1">${a.excerpt}</p>
      </div>
      <span class="text-xs text-[#d4af37] flex-shrink-0">🏅 ${a.medals}</span>
    </div>
  `).join("");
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
      author: "Penulis Bestlibu"
    })
  });
  const data = await res.json();
  if (data.ok) {
    e.target.reset();
    showToast(data.message);
    fetchData();
  }
}

// Admin Dashboard
function renderAdmin() {
  const pw = document.getElementById("adminPendingWriters");
  pw.innerHTML = STATE.pendingWriters.length
    ? STATE.pendingWriters.map((w) => `
      <div class="border border-[var(--border-subtle)] p-4 flex justify-between items-center gap-3">
        <div>
          <strong class="text-sm text-[var(--text-main)]">${w.name}</strong> (${w.category})
          <p class="text-[11px] mt-1">${w.email} — "${w.essay}"</p>
        </div>
        <button onclick="approveWriter(${w.id})" class="gold-gradient-btn px-3 py-1.5 text-[11px] flex-shrink-0">Verifikasi</button>
      </div>
    `).join("")
    : "Belum ada pengajuan penulis baru.";

  const pa = document.getElementById("adminPendingArticles");
  pa.innerHTML = STATE.pendingArticles.length
    ? STATE.pendingArticles.map((a) => `
      <div class="border border-[var(--border-subtle)] p-4 flex justify-between items-center gap-3">
        <div>
          <strong class="text-sm text-[var(--text-main)]">${a.title}</strong>
          <p class="text-[11px] mt-1">${a.category} • oleh ${a.author}</p>
        </div>
        <button onclick="approveArticle(${a.id})" class="gold-gradient-btn px-3 py-1.5 text-[11px] flex-shrink-0">Terbitkan</button>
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

// Auth Modal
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
  ["umum", "penulis", "lupa"].forEach((t) => {
    document.getElementById(`panel${t.charAt(0).toUpperCase() + t.slice(1)}`).classList.toggle("hidden", t !== tab);
    const btn = document.getElementById(`tab${t.charAt(0).toUpperCase() + t.slice(1)}`);
    btn.className = t === tab
      ? "py-2 text-[11px] font-semibold bg-[#d4af37] text-[#09090b]"
      : "py-2 text-[11px] font-semibold text-[var(--text-muted)]";
  });
}

function loginUmumGoogle() {
  closeAuthModal();
  document.getElementById("authNavBtn").textContent = "Pembaca Umum";
  const b = document.getElementById("userStatusBadge");
  b.classList.remove("hidden"); b.classList.add("flex");
  document.getElementById("statusText").textContent = "Login Google berhasil • Mode Pembaca Umum aktif";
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

function submitForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById("resetEmail").value;
  closeAuthModal();
  e.target.reset();
  showToast(`Tautan verifikasi reset kata sandi telah dikirim ke ${email}.`);
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = msg;
  t.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
  }, 4500);
}

fetchData();
startAutoSlide();
