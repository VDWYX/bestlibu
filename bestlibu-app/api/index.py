import os
from datetime import datetime
from flask import Flask, render_template, jsonify, request

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
app = Flask(
    __name__,
    template_folder=os.path.join(BASE_DIR, "templates"),
    static_folder=os.path.join(BASE_DIR, "static"),
)

# Simulasi database in-memory (Untuk produksi permanen di Vercel, hubungkan ke Supabase/PostgreSQL gratis)
POSTS = [
    {
        "id": 1,
        "type": "RISET & DISKUSI",
        "title": "Perdebatan Paling Penting dalam Sejarah Peradaban",
        "italic_part": "Paling Penting",
        "author": "Redaksi Bestlibu",
        "role": "Admin",
        "date": "18 Des 2026",
        "excerpt": "Catatan panjang dari diskusi publik mengenai literasi kritis, etika digital, dan masa depan peradaban mahasiswa.",
        "content": "Dalam setiap era, peradaban selalu diuji oleh cara manusianya mengelola pengetahuan. Diskusi 'Makanya, Mikir!' menyoroti bagaimana berpikir kritis bukan lagi sekadar kemampuan akademik, melainkan kebutuhan bertahan hidup di tengah banjir informasi.",
        "video_type": "youtube",
        "video_url": "https://www.youtube.com/embed/dQw4w9WgXcQ",
        "thumbnail": "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80",
        "status": "published",
        "medals": 42,
        "featured_comments": [
            {
                "name": "Dr. Hendra Wijaya",
                "badge": "DOSEN",
                "medal": 5,
                "text": "Pendekatan dialektika yang sangat segar untuk mahasiswa tingkat awal. Wajib dijadikan bahan diskusi kelas."
            }
        ],
        "private_comments": []
    },
    {
        "id": 2,
        "type": "PUISI",
        "title": "Catatan Senja di Perpustakaan Gamping",
        "italic_part": "Senja",
        "author": "Nadia Kusuma",
        "role": "Penulis",
        "date": "16 Des 2026",
        "excerpt": "Di antara rak-rak kayu dan aroma kertas tua, kami menemukan rumah bagi gagasan yang tak pernah lelah tumbuh.",
        "content": "Di sudut ruang yang hening,\nlembar-lembar buku berbisik pelan,\nmengajarkan kita arti sabar,\ndan keberanian untuk terus bertanya.",
        "video_type": "none",
        "video_url": "",
        "thumbnail": "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80",
        "status": "published",
        "medals": 28,
        "featured_comments": [
            {
                "name": "Rara Sekar",
                "badge": "FIGUR PUBLIK",
                "medal": 5,
                "text": "Diksi yang sederhana namun sangat mengena."
            }
        ],
        "private_comments": []
    }
]

AUTHOR_APPLICATIONS = [
    {
        "id": 101,
        "name": "Budi Santoso",
        "email": "budi.santoso@gmail.com",
        "category": "Novel & Fiksi",
        "essay": "Saya ingin menerbitkan antologi cerpen bertema kehidupan perantauan mahasiswa di Yogyakarta.",
        "status": "pending",
        "auto_reply": "Terima kasih telah mengirimkan naskah kualifikasi. Mohon ditunggu untuk hasil seleksi dari meja redaksi Bestlibu.",
        "submitted_at": "18 Des 2026"
    }
]

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/posts", methods=["GET"])
def get_posts():
    status = request.args.get("status", "published")
    if status == "all":
        return jsonify(POSTS)
    return jsonify([p for p in POSTS if p["status"] == status])

@app.route("/api/posts", methods=["POST"])
def create_post():
    data = request.json
    new_post = {
        "id": len(POSTS) + 1,
        "type": data.get("type", "ESAI").upper(),
        "title": data.get("title", "Tanpa Judul"),
        "italic_part": data.get("italic_part", ""),
        "author": data.get("author", "Penulis Bestlibu"),
        "role": "Penulis",
        "date": datetime.now().strftime("%d %b %Y"),
        "excerpt": data.get("content", "")[:140] + "...",
        "content": data.get("content", ""),
        "video_type": data.get("video_type", "none"),
        "video_url": data.get("video_url", ""),
        "thumbnail": data.get("thumbnail") or "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1000&q=80",
        "status": "pending", # Otomatis meminta verifikasi admin
        "medals": 0,
        "featured_comments": [],
        "private_comments": []
    }
    POSTS.insert(0, new_post)
    return jsonify({"message": "Tulisan berhasil dikirim dan menunggu verifikasi admin Bestlibu.", "post": new_post}), 201

@app.route("/api/posts/<int:post_id>/verify", methods=["POST"])
def verify_post(post_id):
    data = request.json
    action = data.get("action", "approve")
    for p in POSTS:
        if p["id"] == post_id:
            p["status"] = "published" if action == "approve" else "rejected"
            return jsonify({"message": f"Status tulisan diperbarui menjadi {p['status']}.", "post": p})
    return jsonify({"error": "Tulisan tidak ditemukan"}), 404

@app.route("/api/posts/<int:post_id>/comment", methods=["POST"])
def add_comment(post_id):
    data = request.json
    for p in POSTS:
        if p["id"] == post_id:
            medal = int(data.get("medal", 5))
            p["medals"] += medal
            comment = {
                "name": data.get("name", "Pembaca Umum"),
                "badge": data.get("badge", "UMUM"), # UMUM, DOSEN, ARTIS, FIGUR PUBLIK
                "medal": medal,
                "text": data.get("text", ""),
                "visible": False # Default tidak tampil di web utama kecuali dipilih Admin
            }
            p["private_comments"].append(comment)
            return jsonify({"message": "Komentar & medali terkirim ke redaksi (privat).", "comment": comment})
    return jsonify({"error": "Tulisan tidak ditemukan"}), 404

@app.route("/api/posts/<int:post_id>/promote-comment", methods=["POST"])
def promote_comment(post_id):
    data = request.json
    idx = data.get("index", 0)
    for p in POSTS:
        if p["id"] == post_id and idx < len(p["private_comments"]):
            c = p["private_comments"].pop(idx)
            c["visible"] = True
            p["featured_comments"].append(c)
            return jsonify({"message": "Komentar pilihan (Dosen/Artis/Figur) berhasil ditampilkan di web utama."})
    return jsonify({"error": "Gagal menampilkan komentar"}), 400

@app.route("/api/applications", methods=["GET", "POST"])
def handle_applications():
    if request.method == "GET":
        return jsonify(AUTHOR_APPLICATIONS)
    data = request.json
    app_data = {
        "id": len(AUTHOR_APPLICATIONS) + 101,
        "name": data.get("name", ""),
        "email": data.get("email", ""),
        "category": data.get("category", "Esai"),
        "essay": data.get("essay", ""),
        "status": "pending",
        "auto_reply": "Mohon ditunggu untuk hasil kualifikasi Anda. Jika sesuai standar Bestlibu, akun penulis akan langsung diaktifkan otomatis.",
        "submitted_at": datetime.now().strftime("%d %b %Y")
    }
    AUTHOR_APPLICATIONS.insert(0, app_data)
    return jsonify({"message": app_data["auto_reply"], "application": app_data}), 201

@app.route("/api/applications/<int:app_id>/decision", methods=["POST"])
def decide_application(app_id):
    data = request.json
    decision = data.get("decision", "approved")
    for a in AUTHOR_APPLICATIONS:
        if a["id"] == app_id:
            a["status"] = decision
            if decision == "approved":
                a["auto_reply"] = "Selamat! Kualifikasi Anda lolos seleksi. Verifikasi akun penulis telah dikirim otomatis ke email Google Anda."
            else:
                a["auto_reply"] = "Terima kasih telah mendaftar. Naskah belum memenuhi kualifikasi edisi ini."
            return jsonify({"message": a["auto_reply"], "application": a})
    return jsonify({"error": "Pendaftaran tidak ditemukan"}), 404

if __name__ == "__main__":
    app.run(debug=True, port=5000)