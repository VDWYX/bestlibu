import os
import time
from flask import Flask, render_template, request, jsonify

app = Flask(
    __name__,
    template_folder="../templates",
    static_folder="../static"
)

# ==================== DATABASE IN-MEMORY (DEMO SERVERLESS) ====================
# Catatan: Di Vercel serverless, data in-memory bisa ter-reset saat cold start.
# Untuk produksi permanen gratis, hubungkan ke Supabase / Neon (PostgreSQL gratis).

ARTICLES = [
    {
        "id": 1,
        "category": "LIPUTAN KHUSUS",
        "title": "Menelusuri Jejak Mahasiswa Tingkat Akhir yang Hidupnya Lebih Banyak Dihabiskan di Warung Burjo daripada Kampus",
        "excerpt": "Dari skripsi yang tak kunjung di-ACC hingga utang gorengan yang mulai menumpuk. Sebuah catatan panjang dari sudut jalanan Sleman.",
        "author": "Raka Pratama",
        "author_role": "Penulis Terverifikasi",
        "date": "7 Desember 2026",
        "read_time": "6 Menit Baca",
        "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
        "video_url": "",
        "status": "published",
        "medals": 14,
        "content": [
            "Pukul dua dini hari di kawasan Jalan Godean, lampu neon warung burjo masih menyala terang. Di pojok ruangan, tiga mahasiswa semester sembilan tampak serius menatap layar laptop yang lebih banyak membuka tab YouTube daripada dokumen Microsoft Word.",
            "Fenomena ini bukan hal baru. Bagi sebagian mahasiswa perantauan, warung burjo bukan sekadar tempat mengisi perut dengan mi instan dan es teh manis, melainkan ruang pelarian dari tekanan akademik dan kos-kosan yang terasa pengap.",
            "\"Kalau di kos bawaannya pengin tidur terus. Di sini minimal ada suara wajan beradu sama obrolan orang, jadi ngerasa nggak sendirian berjuang,\" ujar Dimas (23)."
        ]
    },
    {
        "id": 2,
        "category": "RISET & ILMIAH",
        "title": "Mitos Kerja Fleksibel di Industri Kreatif: Katanya Bebas Jam Kerja, Tapi Revisi Datang Jam 11 Malam",
        "excerpt": "Banyak anak muda tergoda embel-embel 'work from anywhere', padahal kenyataannya laptop harus siap dibuka bahkan saat sedang kondangan.",
        "author": "Siti Nurhaliza",
        "author_role": "Penulis Terverifikasi",
        "date": "6 Desember 2026",
        "read_time": "5 Menit Baca",
        "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
        "video_url": "",
        "status": "published",
        "medals": 21,
        "content": [
          "Istilah 'fleksibel' dalam lowongan kerja industri kreatif sering kali menjadi pedang bermata dua. Di atas kertas, pekerja tidak terikat jam masuk pukul delapan pagi.",
          "Namun dalam praktiknya, batas antara waktu pribadi dan jam kantor menguap begitu saja."
        ]
    },
    {
        "id": 3,
        "category": "SASTRA & PUISI",
        "title": "Menunggu Bus di Halte Pinggiran Kota: Ujian Kesabaran Paling Nyata Sebelum Sampai di Tempat Kerja",
        "excerpt": "Infrastruktur transportasi terus dibenahi, tapi warga di wilayah penyangga masih harus bertaruh dengan waktu tunggu yang tak menentu.",
        "author": "Budi Santoso",
        "author_role": "Penulis Terverifikasi",
        "date": "5 Desember 2026",
        "read_time": "7 Menit Baca",
        "image": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
        "video_url": "",
        "status": "published",
        "medals": 9,
        "content": [
            "Setiap pagi pukul enam lewat sepuluh, puluhan pekerja dan pelajar sudah memadati halte kecil di pinggiran kota.",
            "Beralih ke transportasi publik adalah pilihan rasional, namun keandalan jadwal tetap menjadi kunci utama."
        ]
    }
]

FEATURED_COMMENTS = [
    {
        "id": 101,
        "article_id": 1,
        "name": "Dr. Hendra Wijaya",
        "badge": "Dosen Sosiologi",
        "medals": 5,
        "comment": "Tulisan etnografi urban yang tajam. Ruang ketiga seperti warung burjo memang berfungsi sebagai penyangga psikologis mahasiswa.",
        "featured": True
    },
    {
        "id": 102,
        "article_id": 2,
        "name": "Rara Sekar",
        "badge": "Figur Publik & Penulis",
        "medals": 5,
        "comment": "Penting untuk terus menyuarakan batas jam kerja yang manusiawi di ekosistem kreatif kita.",
        "featured": True
    }
]

PENDING_WRITERS = []
PENDING_ARTICLES = []

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/data", methods=["GET"])
def get_all_data():
    return jsonify({
        "articles": [a for a in ARTICLES if a["status"] == "published"],
        "featured_comments": [c for c in FEATURED_COMMENTS if c["featured"]],
        "all_comments": FEATURED_COMMENTS,
        "pending_writers": PENDING_WRITERS,
        "pending_articles": PENDING_ARTICLES
    })

@app.route("/api/apply-writer", methods=["POST"])
def apply_writer():
    data = request.json or {}
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    category = data.get("category", "ESAI")
    essay = data.get("essay", "").strip()

    if not name or not email or not essay:
        return jsonify({"ok": False, "message": "Data kualifikasi belum lengkap."}), 400

    entry = {
        "id": int(time.time() * 1000),
        "name": name,
        "email": email,
        "category": category,
        "essay": essay,
        "status": "Menunggu Kualifikasi"
    }
    PENDING_WRITERS.append(entry)

    # Auto-reply admin otomatis
    auto_reply = (
        f"Terima kasih {name}. Akun Admin Bestlibu telah menerima pengajuan '{category}' Anda. "
        "Mohon ditunggu untuk hasil kualifikasinya. Jika cocok, sistem akan otomatis mengirimkan "
        "verifikasi akun penulis ke email Google Anda."
    )
    return jsonify({"ok": True, "auto_reply": auto_reply, "entry": entry})

@app.route("/api/submit-article", methods=["POST"])
def submit_article():
    data = request.json or {}
    title = data.get("title", "").strip()
    category = data.get("category", "ESAI")
    excerpt = data.get("excerpt", "").strip()
    content_text = data.get("content", "").strip()
    video_url = data.get("video_url", "").strip()
    author = data.get("author", "Penulis Bestlibu")
    image = data.get("image", "").strip() or "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80"

    if not title or not content_text:
        return jsonify({"ok": False, "message": "Judul dan isi tulisan wajib diisi."}), 400

    new_art = {
        "id": int(time.time() * 1000),
        "category": category,
        "title": title,
        "excerpt": excerpt or content_text[:130] + "...",
        "author": author,
        "author_role": "Penulis Terverifikasi",
        "date": "Hari Ini",
        "read_time": f"{max(2, len(content_text.split()) // 120)} Menit Baca",
        "image": image,
        "video_url": video_url,
        "status": "pending",
        "medals": 0,
        "content": [p.strip() for p in content_text.split("\n") if p.strip()]
    }
    PENDING_ARTICLES.append(new_art)
    return jsonify({
        "ok": True,
        "message": "Karya terkirim! Menunggu verifikasi Admin sebelum tayang otomatis di Bestlibu.",
        "article": new_art
    })

@app.route("/api/comment", methods=["POST"])
def post_comment():
    data = request.json or {}
    comment_obj = {
        "id": int(time.time() * 1000),
        "article_id": data.get("article_id"),
        "name": data.get("name", "Pembaca Umum"),
        "badge": data.get("badge", "Pembaca Umum"),
        "medals": int(data.get("medals", 5)),
        "comment": data.get("comment", "").strip(),
        "featured": data.get("badge", "") in ["Dosen", "Artis", "Figur Publik", "Dosen Sosiologi"]
    }
    if not comment_obj["comment"]:
        return jsonify({"ok": False, "message": "Komentar tidak boleh kosong."}), 400

    FEATURED_COMMENTS.append(comment_obj)
    for a in ARTICLES:
        if a["id"] == comment_obj["article_id"]:
            a["medals"] += comment_obj["medals"]
            break

    return jsonify({
        "ok": True,
        "message": "Komentar & medali terkirim! (Komentar umum disimpan privat; komentar Dosen/Artis/Figur tampil di halaman utama).",
        "comment": comment_obj
    })

@app.route("/api/admin/approve-writer/<int:writer_id>", methods=["POST"])
def approve_writer(writer_id):
    global PENDING_WRITERS
    target = next((w for w in PENDING_WRITERS if w["id"] == writer_id), None)
    if not target:
        return jsonify({"ok": False}), 404
    PENDING_WRITERS = [w for w in PENDING_WRITERS if w["id"] != writer_id]
    return jsonify({
        "ok": True,
        "message": f"Kualifikasi diterima! Verifikasi akun penulis otomatis dikirim ke {target['email']}."
    })

@app.route("/api/admin/approve-article/<int:article_id>", methods=["POST"])
def approve_article(article_id):
    global PENDING_ARTICLES
    target = next((a for a in PENDING_ARTICLES if a["id"] == article_id), None)
    if not target:
        return jsonify({"ok": False}), 404
    target["status"] = "published"
    ARTICLES.insert(0, target)
    PENDING_ARTICLES = [a for a in PENDING_ARTICLES if a["id"] != article_id]
    return jsonify({
        "ok": True,
        "message": f"Tulisan '{target['title']}' terverifikasi & langsung terbit di Bestlibu!"
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
