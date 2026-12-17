const ARTICLES = [
  {
    id: 1,
    category: "LIPUTAN KHUSUS",
    title: "Menelusuri Jejak Mahasiswa Tingkat Akhir yang Hidupnya Lebih Banyak Dihabiskan di Warung Burjo daripada Kampus",
    excerpt: "Dari skripsi yang tak kunjung di-ACC hingga utang gorengan yang mulai menumpuk. Sebuah catatan panjang dari sudut jalanan Sleman.",
    author: "Raka Pratama",
    date: "7 Desember 2026",
    read_time: "6 Menit Baca",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    content: [
      "Pukul dua dini hari di kawasan Jalan Godean, lampu neon warung burjo masih menyala terang. Di pojok ruangan, tiga mahasiswa semester sembilan tampak serius menatap layar laptop yang lebih banyak membuka tab YouTube daripada dokumen Microsoft Word.",
      "Fenomena ini bukan hal baru. Bagi sebagian mahasiswa perantauan, warung burjo bukan sekadar tempat mengisi perut dengan mi instan dan es teh manis, melainkan ruang pelarian dari tekanan akademik dan kos-kosan yang terasa pengap.",
      "\"Kalau di kos bawaannya pengin tidur terus. Di sini minimal ada suara wajan beradu sama obrolan orang, jadi ngerasa nggak sendirian berjuang,\" ujar Dimas (23)."
    ]
  },
  {
    id: 2,
    category: "ESAI",
    title: "Mitos Kerja Fleksibel di Industri Kreatif: Katanya Bebas Jam Kerja, Tapi Revisi Datang Jam 11 Malam",
    excerpt: "Banyak anak muda tergoda embel-embel 'work from anywhere', padahal kenyataannya laptop harus siap dibuka bahkan saat sedang kondangan.",
    author: "Siti Nurhaliza",
    date: "6 Desember 2026",
    read_time: "5 Menit Baca",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    content: [
      "Istilah 'fleksibel' dalam lowongan kerja industri kreatif sering kali menjadi pedang bermata dua. Di atas kertas, pekerja tidak terikat jam masuk pukul delapan pagi.",
      "Namun dalam praktiknya, batas antara waktu pribadi dan jam kantor menguap begitu saja."
    ]
  },
  {
    id: 3,
    category: "REPORTASE",
    title: "Menunggu Bus di Halte Pinggiran Kota: Ujian Kesabaran Paling Nyata Sebelum Sampai di Tempat Kerja",
    excerpt: "Infrastruktur transportasi terus dibenahi, tapi warga di wilayah penyangga masih harus bertaruh dengan waktu tunggu yang tak menentu.",
    author: "Budi Santoso",
    date: "5 Desember 2026",
    read_time: "7 Menit Baca",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    content: [
      "Setiap pagi pukul enam lewat sepuluh, puluhan pekerja dan pelajar sudah memadati halte kecil di pinggiran kota.",
      "Beralih ke transportasi publik adalah pilihan rasional, namun keandalan jadwal tetap menjadi kunci utama."
    ]
  },
  {
    id: 4,
    category: "GAYA HIDUP",
    title: "Perang Dingin Kopi Sachet dan Kopi Susu Gula Aren: Bagaimana Anak Muda Mengatur Gaji Pas-pasan",
    excerpt: "Di awal bulan nongkrong di kafe estetik, di akhir bulan kembali menyeduh kopi hitam sasetan sambil menghitung sisa saldo.",
    author: "Nadia Putri",
    date: "4 Desember 2026",
    read_time: "4 Menit Baca",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    content: [
      "Gaya hidup ngopi kini telah bergeser menjadi kebutuhan sosial. Namun di balik unggahan foto gelas estetik, ada strategi bertahan hidup yang ketat."
    ]
  },
  {
    id: 5,
    category: "KULTUR",
    title: "Ketika Skena Musik Indie Mulai Terasa Elit: Harga Tiket Meroket, Penonton Lama Tersingkir",
    excerpt: "Dulu cukup patungan seadanya di lapangan kampus, kini nonton band kesayangan butuh persiapan dana setara cicilan motor.",
    author: "Dimas Anggara",
    date: "3 Desember 2026",
    read_time: "6 Menit Baca",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
    content: [
      "Musik independen identik dengan semangat kemandirian dan kedekatan antara musisi dengan pendengarnya tanpa sekat komersialisme berlebihan."
    ]
  }
];

const DISCUSSED_BOOKS = [
  {
    id: "makanya-mikir",
    title: "Makanya Mikir",
    author: "Abigail Limuria & Cania Citta",
    genre: "Non-Fiksi • Berpikir Kritis",
    year: "2025",
    spineBg: "linear-gradient(180deg, #1b241c 0%, #0e140f 100%)",
    accent: "#d4af37",
    summary: "Membedah bagaimana cara membangun kerangka berpikir rasional di tengah banjir opini media sosial dan kebiasaan mengambil keputusan berbasis emosi sesaat.",
    arguments: [
      {
        speaker: "Argumen Utama • Logika Dasar",
        text: "Berpikir kritis bukan soal menang debat, melainkan menguji asumsi sendiri sebelum mempercayai narasi orang lain."
      },
      {
        speaker: "Tanggapan Diskusi • Konteks Kampus",
        text: "Bias konfirmasi paling sering terjadi ketika informasi sesuai dengan selera kelompok pertemanan kita sendiri."
      },
      {
        speaker: "Kesimpulan Obrolan",
        text: "Biasakan membedakan antara fakta yang terverifikasi, interpretasi pribadi, dan kepentingan di balik sebuah berita."
      }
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
    summary: "Surat cinta puitis yang melampaui ruang dan waktu, memadukan metafora surealis dengan kerinduan manusia modern.",
    arguments: [
      {
        speaker: "Argumen Utama • Estetika Bahasa",
        text: "Karya sastra tidak harus patuh pada logika fisika; keindahannya justru lahir dari keberanian memeluk kemustahilan."
      },
      {
        speaker: "Tanggapan Diskusi • Makna Rindu",
        text: "Mengirim sepotong senja dalam amplop adalah kritik halus terhadap hubungan modern yang serba instan dan tergesa-gesa."
      }
    ]
  },
  {
    id: "cinta-ujung-luka",
    title: "Cinta di Ujung Luka",
    author: "Diskusi Sastra Besti",
    genre: "Fiksi • Drama Psikologis",
    year: "2024",
    spineBg: "linear-gradient(180deg, #1b2230 0%, #0d1118 100%)",
    accent: "#93c5fd",
    summary: "Mengulas dinamika trauma, penerimaan diri, dan batas sehat antara empati dengan pengorbanan berlebih dalam relasi.",
    arguments: [
      {
        speaker: "Argumen Utama • Batasan Diri",
        text: "Mencintai seseorang tidak seharusnya membuat kita kehilangan identitas dan kesehatan mental sendiri."
      },
      {
        speaker: "Tanggapan Diskusi • Proses Pulih",
        text: "Penerimaan adalah langkah awal sebelum seseorang benar-benar bisa berdamai dengan masa lalu."
      }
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
    summary: "Penerapan filsafat Stoikisme Yunani-Romawi kuno untuk mengatasi kecemasan harian, overthinking, dan tekanan sosial generasi muda.",
    arguments: [
      {
        speaker: "Argumen Utama • Dikotomi Kendali",
        text: "Fokuskan energi hanya pada pikiran dan tindakan sendiri, bukan pada penilaian atau reaksi orang lain."
      },
      {
        speaker: "Tanggapan Diskusi • Realitas Digital",
        text: "Stoikisme bukan berarti apatis, melainkan tetap bertindak tegas tanpa dikendalikan oleh amarah sesaat."
      }
    ]
  },
  {
    id: "laut-bercerita",
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    genre: "Novel Sejarah • Fiksi",
    year: "2017",
    spineBg: "linear-gradient(180deg, #14252b 0%, #0a1215 100%)",
    accent: "#5eead4",
    summary: "Kisah persahabatan, idealisme mahasiswa, dan luka sejarah yang mengingatkan pentingnya menjaga ingatan kolektif.",
    arguments: [
      {
        speaker: "Argumen Utama • Memori Kolektif",
        text: "Fiksi sejarah membantu generasi baru merasakan empati terhadap peristiwa yang tidak mereka alami langsung."
      },
      {
        speaker: "Tanggapan Diskusi • Peran Sastra",
        text: "Suara keluarga yang ditinggalkan sering kali lebih menggugah kesadaran daripada deretan angka statistik."
      }
    ]
  }
];

let activeCategory = "SEMUA";
let activeCarouselIdx = 0;
let activeBookIdx = 0;
let autoSlideTimer;
const AUTO_SLIDE_INTERVAL = 4500; // 4,5 detik

function toggleMobileMenu() {
  document.getElementById("mobileMenu").classList.toggle("hidden");
}
document.getElementById("mobileMenuBtn").addEventListener("click", toggleMobileMenu);

// Carousel dengan animasi fade & auto-slide
function renderCarousel() {
  const len = ARTICLES.length;
  const left = ARTICLES[(activeCarouselIdx - 1 + len) % len];
  const center = ARTICLES[activeCarouselIdx];
  const right = ARTICLES[(activeCarouselIdx + 1) % len];

  const makeCard = (a, isCenter) => `
    <article onclick="openArticle(${a.id})" class="sharp-soft carousel-animate cursor-pointer flex flex-col justify-between border overflow-hidden transition-all duration-700 ${
      isCenter
        ? "featured-glow-card md:scale-[1.03] z-10 opacity-100"
        : "side-card hidden md:flex md:scale-[0.94] opacity-60 hover:opacity-85"
    }">
      <div class="h-44 overflow-hidden">
        <img src="${a.image}" alt="${a.title}" class="w-full h-full object-cover transition-transform duration-1000" loading="lazy" />
      </div>
      <div class="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span class="text-[10px] font-semibold tracking-wider text-[#d4af37] uppercase mb-1.5 inline-block">${a.category}</span>
          <h3 class="text-base font-medium leading-snug text-white line-clamp-2">${a.title}</h3>
          <p class="mt-2 text-xs text-[#9a9a9e] line-clamp-2">${a.excerpt}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-white/[0.07] flex items-center justify-between text-[11px] text-[#71717a]">
          <span>${a.author}</span>
          <span>${a.read_time}</span>
        </div>
      </div>
    </article>
  `;

  document.getElementById("headlineCarousel").innerHTML =
    makeCard(left, false) + makeCard(center, true) + makeCard(right, false);

  document.getElementById("carouselDots").innerHTML = ARTICLES.map(
    (_, i) =>
      `<button onclick="goToSlide(${i})" class="sharp-soft h-1.5 transition-all duration-500 ${
        i === activeCarouselIdx ? "w-6 bg-[#d4af37]" : "w-1.5 bg-white/20 hover:bg-white/40"
      }"></button>`
  ).join("");
}

function nextSlide() {
  activeCarouselIdx = (activeCarouselIdx + 1) % ARTICLES.length;
  renderCarousel();
}

function prevSlide() {
  activeCarouselIdx = (activeCarouselIdx - 1 + ARTICLES.length) % ARTICLES.length;
  renderCarousel();
}

function goToSlide(index) {
  activeCarouselIdx = index;
  renderCarousel();
  restartAutoSlide();
}

function startAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(nextSlide, AUTO_SLIDE_INTERVAL);
}

function restartAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

document.getElementById("prevBtn").addEventListener("click", () => {
  prevSlide();
  restartAutoSlide();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  nextSlide();
  restartAutoSlide();
});

const carouselWrap = document.getElementById("headlineCarousel");
carouselWrap.addEventListener("mouseenter", () => clearInterval(autoSlideTimer));
carouselWrap.addEventListener("mouseleave", startAutoSlide);

// Category filter
function filterCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".nav-pill").forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.className = active
      ? "nav-pill sharp-soft px-4 py-1.5 text-xs font-medium text-white bg-white/[0.1] border border-white/[0.1] transition-colors"
      : "nav-pill sharp-soft px-4 py-1.5 text-xs font-medium text-[#9a9a9e] hover:text-white transition-colors";
  });
  document.getElementById("activeCategoryLabel").textContent = cat === "SEMUA" ? "Terbaru" : cat;
  renderArticles();
  document.getElementById("liputan").scrollIntoView({ behavior: "smooth" });
}

function renderArticles() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const filtered = ARTICLES.filter((a) => {
    const matchCat = activeCategory === "SEMUA" || a.category === activeCategory;
    const matchQ = a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  document.getElementById("articleCount").textContent = `${filtered.length} artikel ditampilkan`;
  const grid = document.getElementById("articlesGrid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="sharp-soft col-span-full py-10 text-center bg-[#111114] border border-white/[0.08] text-sm text-[#9a9a9e]">Liputan tidak ditemukan.</div>`;
    return;
  }
  grid.innerHTML = filtered
    .map(
      (a) => `
    <article onclick="openArticle(${a.id})" class="sharp-soft group cursor-pointer bg-[#111114] border border-white/[0.08] hover:border-[#d4af37]/45 overflow-hidden flex flex-col justify-between transition-all">
      <div class="h-44 overflow-hidden">
        <img src="${a.image}" alt="${a.title}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div class="p-5 flex flex-col flex-1 justify-between">
        <div>
          <span class="text-[10px] font-semibold tracking-wider text-[#d4af37] uppercase">${a.category}</span>
          <h3 class="mt-1.5 text-[15px] font-medium text-white group-hover:text-[#d4af37] transition-colors leading-snug">${a.title}</h3>
          <p class="mt-2 text-xs text-[#9a9a9e] line-clamp-2">${a.excerpt}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#71717a]">
          <span class="text-[#d4d4d8]">${a.author}</span>
          <span>${a.date}</span>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}
document.getElementById("searchInput").addEventListener("input", renderArticles);

// Render Rak / Tumpukan Buku & Argumen Diskusi
function renderBookShelf() {
  const shelf = document.getElementById("bookShelf");
  shelf.innerHTML = DISCUSSED_BOOKS.map((book, idx) => {
    const isActive = idx === activeBookIdx;
    return `
      <button
        onclick="selectBook(${idx})"
        class="book-spine sharp-soft flex-shrink-0 border ${
          isActive ? "active" : "border-white/10 opacity-80 hover:opacity-100"
        } h-60 sm:h-64 w-16 sm:w-20 flex flex-col items-center justify-between py-4 px-2 text-left"
        style="background: ${book.spineBg};"
      >
        <span class="text-[9px] tracking-[0.2em] uppercase" style="color:${book.accent}">${book.year}</span>
        <span class="font-serif italic text-base sm:text-lg text-white leading-tight truncate max-h-36">${book.title}</span>
        <span class="w-4 h-[1px]" style="background:${book.accent}"></span>
      </button>
    `;
  }).join("");

  const b = DISCUSSED_BOOKS[activeBookIdx];
  document.getElementById("bookDetailPanel").innerHTML = `
    <div class="lg:col-span-5">
      <div class="flex items-center gap-3 mb-2">
        <span class="font-serif italic text-4xl sm:text-5xl text-[#d4af37] leading-none">${b.year}</span>
        <span class="sharp-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider border border-[#d4af37]/30 text-[#d4af37] bg-[#d4af37]/10">${b.genre}</span>
      </div>
      <h3 class="text-2xl sm:text-3xl font-normal text-white mt-2">${b.title}</h3>
      <p class="text-xs text-[#9a9a9e] mt-1">Karya: <strong class="text-white">${b.author}</strong></p>
      <p class="mt-4 text-sm text-[#d4d4d8] leading-relaxed font-light border-l-2 border-[#d4af37]/60 pl-4">
        ${b.summary}
      </p>
    </div>

    <div class="lg:col-span-7 space-y-3">
      <div class="text-[11px] uppercase tracking-[0.18em] text-[#d4af37] font-semibold mb-2">Deskripsi Argumen & Poin Obrolan</div>
      ${b.arguments
        .map(
          (arg) => `
        <div class="sharp-soft bg-white/[0.03] border border-white/[0.08] p-4 hover:border-[#d4af37]/35 transition-colors">
          <div class="text-[11px] font-semibold text-[#d4af37] tracking-wide mb-1">${arg.speaker}</div>
          <p class="text-xs sm:text-sm text-[#e4e4e7] leading-relaxed">${arg.text}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

function selectBook(idx) {
  activeBookIdx = idx;
  renderBookShelf();
}

// Article modal
function openArticle(id) {
  const a = ARTICLES.find((item) => item.id === id);
  if (!a) return;
  document.getElementById("articleModalContent").innerHTML = `
    <img src="${a.image}" alt="${a.title}" class="w-full h-60 object-cover" />
    <div class="p-7 sm:p-8">
      <span class="sharp-soft inline-block px-3 py-1 bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] text-[10px] font-semibold uppercase">${a.category}</span>
      <h2 class="mt-3 text-2xl sm:text-3xl font-normal text-white leading-tight">${a.title}</h2>
      <p class="mt-2 text-xs text-[#9a9a9e]">Oleh <strong class="text-white">${a.author}</strong> • ${a.date} • ${a.read_time}</p>
      <div class="mt-5 pt-5 border-t border-white/[0.08] space-y-4 text-sm text-[#d4d4d8] leading-relaxed font-light">
        ${a.content.map((p) => `<p>${p}</p>`).join("")}
      </div>
    </div>
  `;
  const modal = document.getElementById("articleModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeArticleModal(e) {
  if (e && e.target !== document.getElementById("articleModal")) return;
  const modal = document.getElementById("articleModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

// Auth Modal
function openAuthModal(tab = "umum") {
  switchAuthTab(tab);
  const modal = document.getElementById("authModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}
function closeAuthModal() {
  const modal = document.getElementById("authModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}
function switchAuthTab(tab) {
  const isUmum = tab === "umum";
  document.getElementById("panelUmum").classList.toggle("hidden", !isUmum);
  document.getElementById("panelPenulis").classList.toggle("hidden", isUmum);
  document.getElementById("tabUmum").className = isUmum
    ? "sharp-soft py-2 text-xs font-semibold bg-[#d4af37] text-[#09090b]"
    : "sharp-soft py-2 text-xs font-semibold text-[#9a9a9e] hover:text-white";
  document.getElementById("tabPenulis").className = !isUmum
    ? "sharp-soft py-2 text-xs font-semibold bg-[#d4af37] text-[#09090b]"
    : "sharp-soft py-2 text-xs font-semibold text-[#9a9a9e] hover:text-white";
}
function loginUmumGoogle() {
  closeAuthModal();
  document.getElementById("authNavBtn").textContent = "Pembaca Umum";
  const badge = document.getElementById("userStatusBadge");
  badge.classList.remove("hidden");
  badge.classList.add("flex");
  document.getElementById("statusDot").className = "w-2 h-2 rounded-full bg-green-400";
  document.getElementById("statusText").textContent = "Login Google berhasil • Mode Pembaca Umum aktif";
  showToast("Berhasil masuk sebagai Pembaca Umum via Google!");
}
function submitPenulisVerification(e) {
  e.preventDefault();
  const name = document.getElementById("penulisName").value;
  closeAuthModal();
  e.target.reset();
  document.getElementById("authNavBtn").textContent = "Menunggu Verifikasi";
  const badge = document.getElementById("userStatusBadge");
  badge.classList.remove("hidden");
  badge.classList.add("flex");
  document.getElementById("statusDot").className = "w-2 h-2 rounded-full bg-[#d4af37]";
  document.getElementById("statusText").textContent = `Pengajuan Penulis (${name}) menunggu verifikasi admin`;
  showToast("Pengajuan berhasil! Mohon tunggu hasil verifikasi admin.");
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById("toast");
  document.getElementById("toastMessage").textContent = msg;
  t.classList.remove("translate-y-20", "opacity-0", "pointer-events-none");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.add("translate-y-20", "opacity-0", "pointer-events-none");
  }, 3500);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeAuthModal();
    closeArticleModal();
  }
});

// Init
renderCarousel();
startAutoSlide();
renderArticles();
renderBookShelf();
