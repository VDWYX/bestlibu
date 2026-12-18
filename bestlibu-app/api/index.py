import os
from flask import Flask, render_template, request, jsonify
from supabase import create_client, Client

app = Flask(
    __name__,
    template_folder="../templates",
    static_folder="../static"
)

SUPABASE_URL = os.environ.get("SUPABASE_URL", "")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "")

supabase: Client | None = None
if SUPABASE_URL and SUPABASE_KEY:
    supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/data", methods=["GET"])
def get_all_data():
    if not supabase:
        return jsonify({
            "articles": [],
            "featured_comments": [],
            "all_comments": [],
            "pending_writers": [],
            "pending_articles": []
        })

    articles = supabase.table("articles").select("*").eq("status", "published").order("created_at", desc=True).execute().data
    pending_articles = supabase.table("articles").select("*").eq("status", "pending").order("created_at", desc=True).execute().data
    pending_writers = supabase.table("pending_writers").select("*").order("created_at", desc=True).execute().data
    comments = supabase.table("comments").select("*").order("created_at", desc=True).execute().data
    featured_comments = [c for c in comments if c.get("featured")]

    return jsonify({
        "articles": articles,
        "featured_comments": featured_comments,
        "all_comments": comments,
        "pending_writers": pending_writers,
        "pending_articles": pending_articles
    })

@app.route("/api/apply-writer", methods=["POST"])
def apply_writer():
    if not supabase:
        return jsonify({"ok": False, "message": "Koneksi Supabase belum dikonfigurasi."}), 500

    data = request.json or {}
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    category = data.get("category", "ESAI")
    essay = data.get("essay", "").strip()

    if not name or not email or not essay:
        return jsonify({"ok": False, "message": "Data kualifikasi belum lengkap."}), 400

    res = supabase.table("pending_writers").insert({
        "name": name,
        "email": email,
        "category": category,
        "essay": essay,
        "status": "Menunggu Kualifikasi"
    }).execute()

    auto_reply = (
        f"Terima kasih {name}. Akun Admin Bestlibu telah menerima pengajuan '{category}' Anda. "
        "Mohon ditunggu untuk hasil kualifikasinya. Jika cocok, sistem akan otomatis mengirimkan "
        "verifikasi akun penulis ke email Google Anda."
    )
    return jsonify({"ok": True, "auto_reply": auto_reply, "entry": res.data[0] if res.data else {}})

@app.route("/api/submit-article", methods=["POST"])
def submit_article():
    if not supabase:
        return jsonify({"ok": False, "message": "Koneksi Supabase belum dikonfigurasi."}), 500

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
        "message": "Karya terkirim! Menunggu verifikasi Admin sebelum tayang otomatis di Bestlibu.",
        "article": res.data[0] if res.data else {}
    })

@app.route("/api/comment", methods=["POST"])
def post_comment():
    if not supabase:
        return jsonify({"ok": False, "message": "Koneksi Supabase belum dikonfigurasi."}), 500

    data = request.json or {}
    article_id = data.get("article_id")
    medals = int(data.get("medals", 5))
    badge = data.get("badge", "Pembaca Umum")
    comment_text = data.get("comment", "").strip()

    if not comment_text:
        return jsonify({"ok": False, "message": "Komentar tidak boleh kosong."}), 400

    featured = badge in ["Dosen", "Artis", "Figur Publik", "Dosen Sosiologi"]
    res = supabase.table("comments").insert({
        "article_id": article_id,
        "name": data.get("name", "Pembaca Umum"),
        "badge": badge,
        "medals": medals,
        "comment": comment_text,
        "featured": featured
    }).execute()

    art = supabase.table("articles").select("medals").eq("id", article_id).single().execute().data
    if art is not None:
        supabase.table("articles").update({"medals": (art.get("medals") or 0) + medals}).eq("id", article_id).execute()

    return jsonify({
        "ok": True,
        "message": "Komentar & medali terkirim!",
        "comment": res.data[0] if res.data else {}
    })

@app.route("/api/admin/approve-writer/<int:writer_id>", methods=["POST"])
def approve_writer(writer_id):
    if not supabase:
        return jsonify({"ok": False}), 500

    writer = supabase.table("pending_writers").select("*").eq("id", writer_id).single().execute().data
    if not writer:
        return jsonify({"ok": False}), 404
    supabase.table("pending_writers").delete().eq("id", writer_id).execute()
    return jsonify({
        "ok": True,
        "message": f"Kualifikasi diterima! Verifikasi akun penulis otomatis dikirim ke {writer['email']}."
    })

@app.route("/api/admin/approve-article/<int:article_id>", methods=["POST"])
def approve_article(article_id):
    if not supabase:
        return jsonify({"ok": False}), 500

    res = supabase.table("articles").update({"status": "published"}).eq("id", article_id).execute()
    if not res.data:
        return jsonify({"ok": False}), 404
    return jsonify({
        "ok": True,
        "message": f"Tulisan '{res.data[0]['title']}' terverifikasi & langsung terbit di Bestlibu!"
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)
