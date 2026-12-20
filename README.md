# modul13Ai — Starter Repository Praktikum Modul 13

Starter repository resmi untuk praktikum **Perancangan dan Pemrograman Web — Modul 13: Integrasi AI Berbasis API**.

Aplikasi **Task Manager + AI** ini menggabungkan autentikasi JWT dan manajemen tugas (CRUD) dengan fitur ekstraksi bahasa natural menjadi draft tugas terstruktur menggunakan **Groq Cloud API**.

> [!IMPORTANT]
> **Untuk Praktikan:** Repositori ini adalah **starter project**. Frontend dan fitur dasar Backend (Auth & CRUD Task) sudah siap jalan, sedangkan **modul integrasi AI (`src/ai/`) di Backend akan diketik secara manual** mengikuti instruksi pada Modul 13.

---

## Teknologi yang Digunakan

| Komponen | Teknologi | Port Default |
| :--- | :--- | :--- |
| **Frontend (`modul13Ai-fe`)** | React 19, TypeScript, Vite 6, Tailwind CSS v4 | `http://localhost:5173` |
| **Backend (`modul13Ai-be`)** | NestJS 11, TypeScript, Prisma ORM 6, JWT Auth | `http://localhost:3001` |
| **Database** | PostgreSQL (nama database: **`modulAi`**) | `localhost:5432` |
| **AI Provider** | Groq Cloud API (`GROQ_API_KEY`) | HTTPS REST API |

## Dokumentasi Untuk Install 
├── INSTALASI.md                 # Panduan instalasi lengkap dari nol & troubleshooting
└── README.md                    # Ringkasan repositori ini
```

---

## Daftar Endpoint REST API

| Method | Endpoint | Auth JWT | Status di Starter | Keterangan |
| :--- | :--- | :---: | :--- | :--- |
| `POST` | `/auth/register` | Tidak | Siap Pakai | Registrasi akun baru (password min. 8 karakter) |
| `POST` | `/auth/login` | Tidak | Siap Pakai | Login & mendapatkan `accessToken` |
| `GET` | `/tasks` | Ya | Siap Pakai | Mengambil seluruh daftar task |
| `GET` | `/tasks/:id` | Ya | Siap Pakai | Mengambil detail satu task |
| `POST` | `/tasks` | Ya | Siap Pakai | Menyimpan task baru ke database |
| `PATCH` | `/tasks/:id` | Ya | Siap Pakai | Memperbarui status `done` atau isi task |
| `DELETE` | `/tasks/:id` | Ya | Siap Pakai | Menghapus task berdasarkan `id` |


---

## Cara Memulai (Quick Start)

Ikuti panduan langkah demi langkah secara lengkap pada dokumen **[INSTALASI.md](./INSTALASI.md)**:

```bash
git clone https://github.com/affirnanda/modul13Ai.git
cd modul13Ai
```

1. Buat database PostgreSQL bernama **`modulAi`**.
2. Buat API Key di [Groq Console](https://console.groq.com/keys).
3. Setup `modul13Ai-be` (`npm install`, salin `.env.example` ke `.env`, `npx prisma migrate dev`, `npm run start:dev`).
4. Setup `modul13Ai-fe` (`npm install`, salin `.env.example` ke `.env`, `npm run dev`).

