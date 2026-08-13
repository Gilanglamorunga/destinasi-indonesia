# LAPORAN PENGEMBANGAN APLIKASI WEB
# "INDONESIA EXPLORER" (Eksplorasi Pariwisata & Budaya Nusantara)

---

## 1. INFORMASI UMUM PROYEK

| Informasi | Deskripsi |
| :--- | :--- |
| **Nama Proyek** | Indonesia Explorer |
| **Kategori Proyek** | Web Application (Interactive Tourism, Culture & Heritage Portal + CMS Dashboard) |
| **Arsitektur Sistem** | Monorepo (Client-Server Architecture / RESTful API) |
| **Frontend Framework & Tooling** | Vanilla JavaScript (ES6+), Vite 8, Modern CSS3 (Glassmorphism), Lenis, AOS, Chart.js, Three.js, Swiper |
| **Backend Framework** | Node.js, Express.js (RESTful API, Multer, JWT, Bcrypt) |
| **Basis Data (Database)** | MySQL 8 / MariaDB (Relational DB dengan JSON Support & Foreign Keys) |
| **Target Pengguna** | Wisatawan (Domestik & Internasional), Pelajar/Mahasiswa, Penikmat Budaya, dan Administrator Pengelola Konten |

---

## 2. LATAR BELAKANG & TUJUAN

### 2.1 Latar Belakang
Indonesia merupakan negara kepulauan terbesar di dunia dengan lebih dari 17.000 pulau, ratusan suku bangsa, keanekaragaman hayati (flora dan fauna endemik) yang melimpah, serta ribuan destinasi wisata kelas dunia. Namun, informasi mengenai pariwisata, kuliner, flora-fauna, dan sejarah nusantara seringkali tersebar secara terpisah dan kurang disajikan dalam antarmuka yang modern, dinamis, dan interaktif.

**Indonesia Explorer** dikembangkan sebagai platform digital satu pintu (*all-in-one portal*) yang menggabungkan visual estetis modern (*rich aesthetics, smooth scrolling, interactive maps*) dengan sistem manajemen konten (CMS) yang kuat untuk menyajikan keindahan dan kekayaan Indonesia.

### 2.2 Tujuan Proyek
1. **Pusat Informasi Wisata & Budaya Terpadu**: Menyajikan data destinasi, provinsi, kuliner khas, flora-fauna endemik, dan sejarah secara mendalam dan terstruktur.
2. **Pengalaman Pengguna yang Imersif**: Menghadirkan navigasi interaktif, *smooth scroll* (Lenis), animasi transisi (AOS, GSAP), peta interaktif berbasis pulau/provinsi, dan visualisasi 3D.
3. **Manajemen Konten Fleksibel (CMS)**: Mempermudah administrator dalam menambah, memperbarui, atau menghapus data objek wisata, kuliner, dan event secara *real-time* dengan sistem upload media terintegrasi.
4. **Edukatif & Interaktif**: Menyediakan fitur kuis pengetahuan, garis waktu sejarah (timeline), dan statistik interaktif nusantara.

---

## 3. TECH STACK & TEKNOLOGI YANG DIGUNAKAN

- **Frontend**: Vanilla JavaScript (ES Modules), Vite 8, Modern CSS3 (Glassmorphism), Lenis Scroll, AOS, Chart.js, Three.js, Swiper.js
- **Backend**: Node.js, Express.js, MySQL2 (Connection Pooling), JWT (JSON Web Tokens), Bcryptjs, Multer (File Upload)
- **Database**: MySQL 8 / MariaDB

---

## 4. STRUKTUR DIREKTORI PROYEK

```text
indonesia-explorer/
├── client/                     # Frontend Application (Vite + Vanilla JS)
│   ├── public/                 # File publik & aset statis browser
│   ├── src/
│   │   ├── assets/             # Gambar, ikon, video, dan media lokal
│   │   ├── components/         # Komponen UI modular (Navbar, Hero, Map, Modal, dll.)
│   │   ├── css/                # Stylesheet modular
│   │   ├── data/               # Data fallback / dataset statis lokal
│   │   ├── js/                 # Logika interaktif & inisialisasi modul UI
│   │   ├── pages/              # Halaman SPA (AdminDashboard.js)
│   │   ├── services/           # Service API client (api.js)
│   │   ├── utils/              # Helper fungsi (auth.js, toast.js, image.js)
│   │   └── main.js             # Entry point client
│   └── package.json
│
├── server/                     # Backend API (Express.js + MySQL)
│   ├── config/                 # Konfigurasi database & environment (db.js)
│   ├── controllers/            # Controller API
│   ├── database/               # File migrasi & skema SQL (schema.sql, migrate.js)
│   ├── middleware/             # Middleware otentikasi JWT & Multer
│   ├── models/                 # Model database
│   ├── routes/                 # Routing API (/api/v1/...)
│   ├── uploads/                # File media upload
│   ├── app.js                  # Entry point server Express
│   └── package.json
│
├── package.json                # Root monorepo scripts
├── reset-mysql-password.bat
└── start-mysql.bat
```

---

## 5. PANDUAN MENJALANKAN APLIKASI

1. **Migrasi Database & Seeding Data**:
   ```bash
   cd server
   npm run migrate
   ```

2. **Menjalankan Backend Server (Port 5000)**:
   ```bash
   cd server
   npm run dev
   ```

3. **Menjalankan Frontend Client (Port 5173)**:
   ```bash
   cd client
   npm run dev
   ```

### Kredensial Default
- **Admin**: `admin@indonesiaexplorer.com` | Password: `admin123`
- **User**: `user@indonesiaexplorer.com` | Password: `user123`
