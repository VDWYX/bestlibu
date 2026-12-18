import os
from flask import Flask, render_template, request, jsonify

app = Flask(
    __name__,
    template_folder="../templates",
    static_folder="../static"
)

# Inisialisasi Supabase dengan aman
supabase = None
try:
    from supabase import create_client
    SUPABASE_URL = os.environ.get("SUPABASE_URL", "").strip()
    SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "").strip()
    if SUPABASE_URL and SUPABASE_KEY:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
except Exception as e:
    print("Supabase init warning:", e)

# Data Cadangan (dipakai otomatis jika tabel Supabase masih kosong / error koneksi)
FALLBACK_ARTICLES = [
    {
        "id": 1,
        "category": "LIPUTAN KHUSUS",
        "title": "Menelusuri Jejak Mahasiswa Tingkat Akhir yang Hidupnya Lebih Banyak Dihabiskan di Warung Burjo daripada Kampus",
        "excerpt": "Dari skripsi yang tak kunjung di-ACC hingga utang gorengan yang mulai menumpuk. Sebuah catatan panjang dari sudut jalanan Sleman.",
        "author": "Raka Pratama",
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
        "category": "ESAI",
        "title": "Mitos Kerja Fleksibel di Industri Kreatif: Katanya Bebas Jam Kerja, Tapi Revisi Datang Jam 11 Malam",
        "excerpt": "Banyak anak muda tergoda embel-embel 'work from anywhere', padahal kenyataannya laptop harus siap dibuka bahkan saat sedang kondangan.",
        "author": "Siti Nurhaliza",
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
        "category": "REPORTASE",
        "title": "Menunggu Bus di Halte Pinggiran Kota: Ujian Kesabaran Paling Nyata Sebelum Sampai di Tempat Kerja",
        "excerpt": "Infrastruktur transportasi terus dibenahi, tapi warga di wilayah penyangga masih harus bertaruh dengan waktu tunggu yang tak menentu.",
        "author": "Budi Santoso",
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
    },
    {
        "id": 4,
        "category": "GAYA HIDUP",
        "title": "Perang Dingin Kopi Sachet dan Kopi Susu Gula Aren: Bagaimana Anak Muda Mengatur Gaji Pas-pasan",
        "excerpt": "Di awal bulan nongkrong di kafe estetik, di akhir bulan kembali menyeduh kopi hitam sasetan sambil menghitung sisa saldo.",
        "author": "Nadia Putri",
        "date": "4 Desember 2026",
        "read_time": "4 Menit Baca",
        "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
        "video_url": "",
        "status": "published",
        "medals": 11,
        "content": [
            "Gaya hidup ngopi kini telah bergeser menjadi kebutuhan sosial. Namun di balik unggahan foto gelas estetik, ada strategi bertahan hidup yang ketat."
        ]
    },
    {
        "id": 5,
        "category": "KULTUR",
        "title": "Ketika Skena Musik Indie Mulai Terasa Elit: Harga Tiket Meroket, Penonton Lama Tersingkir",
        "excerpt": "Dulu cukup patungan seadanya di lapangan kampus, kini nonton band kesayangan butuh persiapan dana setara cicilan motor.",
        "author": "Dimas Anggara",
        "date": "3 Desember 2026",
        "read_time": "6 Menit Baca",
        "image": "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80",
        "video_url": "",
        "status": "published",
        "medals": 17,
        "content": [
            "Musik independen identik dengan semangat kemandirian dan kedekatan antara musisi dengan pendengarnya tanpa sekat komersialisme berlebihan."
        ]
    }
]

FALLBACK_COMMENTS = [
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

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/data", methods=["GET"])
def get_all_data():
    if not supabase:
        return jsonify({
            "articles": FALLBACK_ARTICLES,
            "featured_comments": FALLBACK_COMMENTS,
            "all_comments": FALLBACK_COMMENTS,
            "pending_writers": [],
            "pending_articles": [],
            "db_status": "fallback"
        })

    try:
        articles = supabase.table("articles").select("*").eq("status", "published").order("created_at", desc=True).execute().data
        pending_articles = supabase.table("articles").select("*").eq("status", "pending").order("created_at", desc=True).execute().data
        pending_writers = supabase.table("pending_writers").select("*").order("created_at", desc=True).execute().data
        comments = supabase.table("comments").select("*").order("created_at", desc=True).execute().data
        featured_comments = [c for c in comments if c.get("featured")]

        return jsonify({
            "articles": articles if articles else FALLBACK_ARTICLES,
            "featured_comments": featured_comments if featured_comments else FALLBACK_COMMENTS,
            "all_comments": comments if comments else FALLBACK_COMMENTS,
            "pending_writers": pending_writers or [],
            "pending_articles": pending_articles or [],
            "db_status": "connected"
        })
    except Exception as e:
        return jsonify({
            "articles": FALLBACK_ARTICLES,
            "featured_comments": FALLBACK_COMMENTS,
            "all_comments": FALLBACK_COMMENTS,
            "pending_writers": [],
            "pending_articles": [],
            "db_status": f"error: {str(e)}"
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

    auto_reply = (
        f"Terima kasih {name}. Akun Admin besti.id telah menerima pengajuan '{category}' Anda. "
        "Mohon ditunggu untuk hasil kualifikasinya."
    )

    if not supabase:
        return jsonify({"ok": True, "auto_reply": auto_reply, "entry": data})

    try:
        res = supabase.table("pending_writers").insert({
            "name": name,
            "email": email,
            "category": category,
            "essay": essay,
            "status": "Menunggu Kualifikasi"
        }).execute()
        return jsonify({"ok": True, "auto_reply": auto_reply, "entry": res.data[0] if res.data else {}})
    except Exception as e:
        return jsonify({"ok": False, "message": f"Gagal menyimpan ke database: {str(e)}"}), 500

@app.route("/api/submit-article", methods=["POST"])
def submit_article():
    data = request.json or {}
    title = data.get("title", "").strip()
    category = data.get("category", "ESAI")
    excerpt = data.get("excerpt", "").strip()
    content_text = data.get("content", "").strip()
    video_url = data.get("video_url", "").strip()
    author = data.get("author", "Penulis Besti")
    image = data.get("image", "").strip() or "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80"

    if not title or not content_text:
        return jsonify({"ok": False, "message": "Judul dan isi tulisan wajib diisi."}), 400

    if not supabase:
        return jsonify({"ok": True, "message": "Mode pratinjau: koneksi Supabase belum aktif, karya belum tersimpan permanen."})

    try:
        res = supabase.table("articles").insert({
            "category": category,
            "title": title,
            "excerpt": excerpt or content_text[:130] + "...",
            "author": author,
            "date": "Hari Ini",
            "read_time": f"{max(2, len(content_text.split()) // 120)} Menit Baca",
            "image": image,
            "video_url": video_url,
            "status": "pending",
            "medals": 0,
            "content": [p.strip() for p in content_text.split("\n") if p.strip()]
        }).execute()
        return jsonify({
            "ok": True,
            "message": "Karya terkirim! Menunggu verifikasi Admin sebelum tayang otomatis.",
            "article": res.data[0] if res.data else {}
        })
    except Exception as e:
        return jsonify({"ok": False, "message": f"Gagal menyimpan karya: {str(e)}"}), 500

@app.route("/api/comment", methods=["POST"])
def post_comment():
    data = request.json or {}
    article_id = data.get("article_id")
    medals = int(data.get("medals", 5))
    badge = data.get("badge", "Pembaca Umum")
    comment_text = data.get("comment", "").strip()

    if not comment_text:
        return jsonify({"ok": False, "message": "Komentar tidak boleh kosong."}), 400

    if not supabase:
        return jsonify({"ok": True, "message": "Komentar tercatat (mode pratinjau)."})

    try:
        featured = badge in ["Dosen", "Artis", "Figur Publik", "Dosen Sosiologi"]
        res = supabase.table("comments").insert({
            "article_id": article_id,
            "name": data.get("name", "Pembaca Umum"),
            "badge": badge,
            "medals": medals,
            "comment": comment_text,
            "featured": featured
        }).execute()

        art = supabase.table("articles").select("medals").eq("id", article_id).execute().data
        if art:
            current_medals = art[0].get("medals") or 0
            supabase.table("articles").update({"medals": current_medals + medals}).eq("id", article_id).execute()

        return jsonify({"ok": True, "message": "Komentar & medali terkirim!", "comment": res.data[0] if res.data else {}})
    except Exception as e:
        return jsonify({"ok": False, "message": f"Gagal mengirim komentar: {str(e)}"}), 500

@app.route("/api/admin/approve-writer/<int:writer_id>", methods=["POST"])
def approve_writer(writer_id):
    if not supabase:
        return jsonify({"ok": False, "message": "Database belum terhubung."}), 500
    try:
        writer = supabase.table("pending_writers").select("*").eq("id", writer_id).execute().data
        if not writer:
            return jsonify({"ok": False, "message": "Data tidak ditemukan."}), 404
        supabase.table("pending_writers").delete().eq("id", writer_id).execute()
        return jsonify({"ok": True, "message": f"Kualifikasi {writer[0]['name']} diterima & diverifikasi!"})
    except Exception as e:
        return jsonify({"ok": False, "message": str(e)}), 500

@app.route("/api/admin/approve-article/<int:article_id>", methods=["POST"])
def approve_article(article_id):
    if not supabase:
        return jsonify({"ok": False, "message": "Database belum terhubung."}), 500
    try:
        res = supabase.table("articles").update({"status": "published"}).eq("id", article_id).execute()
        if not res.data:
            return jsonify({"ok": False, "message": "Artikel tidak ditemukan."}), 404
        return jsonify({"ok": True, "message": f"Tulisan '{res.data[0]['title']}' resmi diterbitkan!"})
    except Exception as e:
        return jsonify({"ok": False, "message": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)
