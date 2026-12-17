let allPosts = [];
let allApps = [];

function toggleTheme() {
    document.body.classList.toggle("light-mode");
    const btn = document.getElementById("themeToggle");
    btn.textContent = document.body.classList.contains("light-mode") ? "🌙 MODE GELAP" : "☀ MODE TERANG";
}

function switchMode(mode) {
    document.querySelectorAll(".view-section").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${mode}`).classList.add("active");
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
    loadData();
}

function openModal(id) { document.getElementById(id).classList.add("open"); }
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function toggleMuteInfo() {
    alert("Video disematkan dari YouTube/Instagram dalam mode auto-mute. Gunakan tombol volume pada pemutar video untuk mengaktifkan suara.");
}

async function loadData() {
    const [postsRes, appsRes] = await Promise.all([
        fetch("/api/posts?status=all"),
        fetch("/api/applications")
    ]);
    allPosts = await postsRes.json();
    allApps = await appsRes.json();
    renderPublicPosts();
    renderWriterFeed();
    renderAdminDashboard();
}

function renderPublicPosts() {
    const grid = document.getElementById("publicPostsGrid");
    const published = allPosts.filter(p => p.status === "published");
    grid.innerHTML = published.map(p => `
        <article class="sharp-card" style="padding:20px;">
            <img src="${p.thumbnail}" class="post-thumb" alt="${p.title}">
            <span class="tag-gold">${p.type}</span>
            <h3 class="editorial-title" style="font-size:1.45rem; margin-bottom:8px;">${p.title}</h3>
            <p style="font-size:0.88rem; color:var(--text-muted);">${p.excerpt}</p>
            ${p.featured_comments.map(c => `
                <div class="featured-comment">
                    <strong>${c.name}</strong><span class="badge-vip">${c.badge}</span>
                    <p style="margin-top:4px;">"${c.text}"</p>
                </div>
            `).join("")}
            <div class="post-meta">
                <span>Oleh <strong>${p.author}</strong></span>
                <span style="color:var(--gold-bright); font-weight:700;">🏅 ${p.medals} Medali</span>
            </div>
            <button class="btn-outline" style="width:100%; margin-top:12px;" onclick="openCommentModal(${p.id})">
                BERI MEDALI & KOMENTAR
            </button>
        </article>
    `).join("");
}

function renderWriterFeed() {
    const list = document.getElementById("writerFeedList");
    list.innerHTML = allPosts.map(p => `
        <div class="sharp-card" style="padding:18px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                <span class="tag-gold">${p.type}</span>
                <span style="font-size:0.72rem; font-weight:700; color:${p.status === 'published' ? '#4ade80' : '#facc15'};">
                    ● ${p.status.toUpperCase()}
                </span>
            </div>
            <h4 class="editorial-title" style="font-size:1.3rem;">${p.title}</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;">${p.content}</p>
        </div>
    `).join("");
}

function renderAdminDashboard() {
    const queue = document.getElementById("adminPostsQueue");
    const pendingPosts = allPosts.filter(p => p.status === "pending");
    queue.innerHTML = pendingPosts.length ? pendingPosts.map(p => `
        <div style="border:1px solid var(--border-subtle); padding:14px;">
            <span class="tag-gold">${p.type}</span>
            <h4>${p.title}</h4>
            <p style="font-size:0.82rem; color:var(--text-muted); margin:6px 0;">Oleh: ${p.author}</p>
            <div style="display:flex; gap:8px; margin-top:10px;">
                <button class="btn-gold" onclick="verifyPost(${p.id}, 'approve')">TERVERIFIKASI & TAYANG</button>
                <button class="btn-outline" onclick="verifyPost(${p.id}, 'reject')">TOLAK</button>
            </div>
        </div>
    `).join("") : `<p style="font-size:0.85rem; color:var(--text-muted);">Tidak ada tulisan yang menunggu verifikasi.</p>`;

    const appsQueue = document.getElementById("adminAppsQueue");
    appsQueue.innerHTML = allApps.map(a => `
        <div style="border:1px solid var(--border-subtle); padding:14px;">
            <strong>${a.name}</strong> <span class="badge-vip">${a.category}</span>
            <p style="font-size:0.78rem; color:var(--gold-bright);">${a.email}</p>
            <p style="font-size:0.82rem; color:var(--text-muted); margin:6px 0;">"${a.essay}"</p>
            <p style="font-size:0.76rem; font-style:italic; color:var(--text-main);">Auto-Reply: ${a.auto_reply}</p>
            ${a.status === "pending" ? `
                <div style="display:flex; gap:8px; margin-top:10px;">
                    <button class="btn-gold" onclick="decideApp(${a.id}, 'approved')">LOLOSKAN & KIRIM VERIFIKASI</button>
                    <button class="btn-outline" onclick="decideApp(${a.id}, 'rejected')">BELUM COCOK</button>
                </div>
            ` : `<span class="tag-gold" style="margin-top:8px;">STATUS: ${a.status.toUpperCase()}</span>`}
        </div>
    `).join("");
}

async function submitWriterPost(e) {
    e.preventDefault();
    const payload = {
        type: document.getElementById("postType").value,
        title: document.getElementById("postTitle").value,
        content: document.getElementById("postContent").value,
        video_url: document.getElementById("postVideoUrl").value,
        thumbnail: document.getElementById("postThumb").value
    };
    const res = await fetch("/api/posts", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    alert(data.message);
    e.target.reset();
    loadData();
}

async function verifyPost(id, action) {
    const res = await fetch(`/api/posts/${id}/verify`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({action})
    });
    const data = await res.json();
    alert(data.message);
    loadData();
}

function openCommentModal(postId) {
    document.getElementById("commentPostId").value = postId;
    openModal("commentModal");
}

async function submitComment(e) {
    e.preventDefault();
    const postId = document.getElementById("commentPostId").value;
    const payload = {
        name: document.getElementById("commentName").value,
        badge: document.getElementById("commentBadge").value,
        medal: document.getElementById("commentMedal").value,
        text: document.getElementById("commentText").value
    };
    const res = await fetch(`/api/posts/${postId}/comment`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    alert(data.message);
    closeModal("commentModal");
    e.target.reset();
    loadData();
}

async function submitWriterApplication(e) {
    e.preventDefault();
    const payload = {
        name: document.getElementById("appName").value,
        email: document.getElementById("appEmail").value,
        category: document.getElementById("appCategory").value,
        essay: document.getElementById("appEssay").value
    };
    const res = await fetch("/api/applications", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });
    const data = await res.json();
    alert(data.message);
    closeModal("applyWriterModal");
    e.target.reset();
    loadData();
}

async function decideApp(id, decision) {
    const res = await fetch(`/api/applications/${id}/decision`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({decision})
    });
    const data = await res.json();
    alert(data.message);
    loadData();
}

loadData();