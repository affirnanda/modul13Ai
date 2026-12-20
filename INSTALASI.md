# Panduan Instalasi & Praktikum — `modul13Ai`

Dokumen ini memandu praktikan menyiapkan lingkungan pengembangan lokal dari nol, menjalankan starter Backend & Frontend, memahami bagian yang harus diketik manual pada **Modul 13**, hingga mengatasi error yang sering terjadi.

---

## Daftar Isi
1. [Prasyarat Perangkat & Akun](#1-prasyarat-perangkat--akun)
2. [Clone Starter Repository](#2-clone-starter-repository)
3. [Membuat Database PostgreSQL (`modulAi`)](#3-membuat-database-postgresql-modulai)
4. [Mendapatkan `GROQ_API_KEY`](#4-mendapatkan-groq_api_key)
5. [Instalasi & Menjalankan Backend (`modul13Ai-be`)](#5-instalasi--menjalankan-backend-modul13ai-be)
6. [Instalasi & Menjalankan Frontend (`modul13Ai-fe`)](#6-instalasi--menjalankan-frontend-modul13ai-fe)
7. [Bagian yang Diketik Manual oleh Praktikan (Tugas Modul 13)](#7-bagian-yang-diketik-manual-oleh-praktikan-tugas-modul-13)
8. [Checklist Pengujian Mandiri](#8-checklist-pengujian-mandiri)
9. [Troubleshooting (Solusi Error Umum)](#9-troubleshooting-solusi-error-umum)

---

## 1. Prasyarat Perangkat & Akun

Pastikan perangkat Anda sudah terpasang aplikasi berikut sebelum memulai:

- **Node.js LTS** (disarankan **v20** atau lebih baru) beserta **npm**.
  Cek di terminal:
  ```bash
  node -v
  npm -v
  ```
- **PostgreSQL** (berjalan lokal di port `5432`, atau menggunakan layanan cloud seperti Neon PostgreSQL).
- **Git** & kode editor **Visual Studio Code**.
- **Aplikasi penguji API** (pilih salah satu: Postman, ekstensi VS Code *Thunder Client* / *REST Client*, atau `curl`).
- **Akun Groq Console** gratis di [https://console.groq.com](https://console.groq.com) untuk membuat `GROQ_API_KEY`.

---

## 2. Clone Starter Repository

Buka terminal (Git Bash / PowerShell / Terminal macOS-Linux), lalu jalankan:

```bash
git clone https://github.com/affirnanda/modul13Ai.git
cd modul13Ai
```
*(Setelah masuk ke folder `modul13Ai`, buka proyek di VS Code dengan perintah `code .`)*

---

## 3. Membuat Database PostgreSQL (`modulAi`)

Starter ini menggunakan database PostgreSQL dengan nama **`modulAi`** (perhatikan huruf **`A`** kapital). Anda dapat membuatnya lewat salah satu cara berikut:

### Opsi A — Menggunakan pgAdmin 4 (GUI)
1. Buka **pgAdmin 4** dan sambungkan ke server PostgreSQL lokal Anda.
2. Klik kanan pada menu **Databases** > pilih **Create** > **Database...**
3. Pada kolom **Database**, ketik persis: `modulAi`
4. Klik **Save**.

### Opsi B — Menggunakan Terminal `psql` / Query Tool
Jalankan perintah SQL berikut:

```sql
CREATE DATABASE "modulAi";
```

> [!IMPORTANT]
> Saat menggunakan perintah SQL, **wajib menyertakan tanda kutip ganda (`"modulAi"`)**. Tanpa tanda kutip ganda, PostgreSQL otomatis mengubah nama database menjadi huruf kecil (`modulai`) sehingga Prisma akan gagal menemukan database `modulAi`.

---

## 4. Mendapatkan `GROQ_API_KEY`

1. Buka [https://console.groq.com/keys](https://console.groq.com/keys) dan login menggunakan akun Google atau GitHub.
2. Klik tombol **Create API Key**.
3. Beri nama key (misalnya `praktikum-modul13`), lalu klik **Submit**.
4. **Salin API Key** yang muncul (diawali dengan `gsk_...`) karena key tersebut hanya ditampilkan satu kali.

> [!CAUTION]
> **Jangan pernah** menuliskan `GROQ_API_KEY` langsung di dalam file `.ts` atau meng-upload file `.env` ke GitHub publik. Simpan key hanya di dalam file `.env` lokal Anda.

---

## 5. Instalasi & Menjalankan Backend (`modul13Ai-be`)

1. Masuk ke direktori backend:
   ```bash
   cd modul13Ai-be
   ```

2. Install seluruh *dependencies*:
   ```bash
   npm install
   ```

3. Salin file template `.env.example` menjadi `.env`:
   - **macOS / Linux / Git Bash:**
     ```bash
     cp .env.example .env
     ```
   - **Windows PowerShell:**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **Windows Command Prompt (CMD):**
     ```cmd
     copy .env.example .env
     ```

4. Buka file `modul13Ai-be/.env` di VS Code, lalu sesuaikan isinya:
   ```env
   DATABASE_URL="postgresql://postgres:PASSWORD_POSTGRES_ANDA@localhost:5432/modulAi?schema=public"
   PORT=3001
   CORS_ORIGIN="http://localhost:5173"
   JWT_SECRET="ganti-dengan-string-acak-minimal-32-karakter"
   JWT_EXPIRES_IN="1d"
   GROQ_API_KEY="gsk_tempel_api_key_groq_anda_di_sini"
   GROQ_MODEL="openai/gpt-oss-120b"
   ```

   **Penjelasan variabel penting:**
   | Variabel | Keterangan |
   | :--- | :--- |
   | `DATABASE_URL` | Ganti `postgres:PASSWORD_POSTGRES_ANDA` sesuai username & password PostgreSQL di laptop Anda. Pastikan nama DB di akhir URL adalah `modulAi`. |
   | `PORT` | Port server NestJS (`3001` agar selaras dengan Frontend). |
   | `CORS_ORIGIN` | URL asal Frontend Vite (`http://localhost:5173`). |
   | `JWT_SECRET` | Kunci rahasia penandatanganan token JWT. |
   | `GROQ_API_KEY` | API Key dari Groq Console (`gsk_...`). |
   | `GROQ_MODEL` | Nama model LLM pada Groq (default: `openai/gpt-oss-120b`, atau sesuaikan dengan arahan modul). |

5. Jalankan migrasi Prisma untuk membuat tabel `users` dan `tasks` di database `modulAi` sekaligus men-generate Prisma Client:
   ```bash
   npx prisma migrate dev
   ```

6. Jalankan server Backend dalam mode *development* (*watch mode*):
   ```bash
   npm run start:dev
   ```
   Pastikan muncul pesan log seperti `Nest application successfully started` tanpa error merah. Server kini aktif di **`http://localhost:3001`**.

---

## 6. Instalasi & Menjalankan Frontend (`modul13Ai-fe`)

Biarkan terminal Backend tetap berjalan, lalu **buka terminal baru** untuk menjalankan Frontend:

1. Masuk ke direktori frontend (dari root proyek `modul13Ai`):
   ```bash
   cd modul13Ai-fe
   ```

2. Install seluruh *dependencies*:
   ```bash
   npm install
   ```

3. Salin file template `.env.example` menjadi `.env` (atau `.env.local`):
   - **macOS / Linux / Git Bash:**
     ```bash
     cp .env.example .env
     ```
   - **Windows PowerShell:**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **Windows Command Prompt (CMD):**
     ```cmd
     copy .env.example .env
     ```

4. Pastikan isi `modul13Ai-fe/.env` mengarah ke port Backend:
   ```env
   VITE_API_URL=http://localhost:3001
   ```

5. Jalankan server development Vite:
   ```bash
   npm run dev
   ```
   Buka URL yang tampil di terminal (**`http://localhost:5173`**) pada browser Anda.

---

## 7. Bagian yang Diketik Manual oleh Praktikan (Tugas Modul 13)

Pada kondisi awal setelah clone:
- Fitur **Register**, **Login**, **Tambah Task Manual**, **Checklist Selesai**, dan **Hapus Task** sudah berjalan 100%.
- Namun jika Anda menekan tombol **"Buat dengan AI"**, aplikasi akan menampilkan error `Cannot POST /ai/parse-task` karena modul AI di Backend belum dibuat.

### Apa yang Harus Dikerjakan Praktikan?
Ikuti langkah penulisan kode pada **Modul 13** di dalam folder **`modul13Ai-be`**:

1. Membuat folder & file modul AI pada `modul13Ai-be/src/ai/` (meliputi DTO validasi input, `AiService` untuk memanggil API Groq, `AiController` yang diproteksi `@UseGuards(JwtAuthGuard)`, serta `AiModule`).
2. Mendaftarkan `AiModule` ke dalam array `imports` pada file `modul13Ai-be/src/app.module.ts` (tepat di baris komentar `// TODO Modul 13: import AiModule di sini`).

### Kontrak Endpoint yang Diharapkan oleh Frontend
Agar kode Backend yang Anda ketik langsung terhubung mulus dengan komponen `AiTaskComposer.tsx` di Frontend, pastikan endpoint Anda memenuhi spesifikasi berikut:

- **Method & Path:** `POST /ai/parse-task`
- **Autentikasi:** Wajib mengirim header `Authorization: Bearer <accessToken>` (gunakan `JwtAuthGuard` dari `src/auth/guards/jwt-auth.guard.ts`).
- **Request Body (JSON):**
  ```json
  {
    "text": "besok saya harus belajar Prisma, deadline Jumat, prioritas tinggi"
  }
  ```
- **Response Body (JSON) yang Diharapkan Frontend:**
  ```json
  {
    "title": "Belajar Prisma",
    "description": "Mempelajari materi Prisma ORM",
    "dueDate": "2026-12-25",
    "priority": "high"
  }
  ```
  **Ketentuan field response:**
  - `title` *(string, wajib)*: Judul singkat tugas hasil ekstraksi AI.
  - `description` *(string, opsional)*: Keterangan tambahan jika ada.
  - `dueDate` *(string ISO `YYYY-MM-DD`, opsional)*: Tanggal tenggat waktu jika disebutkan pengguna.
  - `priority` *(`"low"` | `"medium"` | `"high"`, opsional)*: Tingkat prioritas tugas.

Setelah response diterima, Frontend tidak langsung menyimpan ke database, melainkan mengisi otomatis form **Detail Task** dengan label **"Draft dari AI — silakan tinjau sebelum simpan"** agar pengguna dapat memeriksa hasilnya terlebih dahulu.

---

## 8. Checklist Pengujian Mandiri

Gunakan daftar periksa berikut untuk memastikan praktikum Anda berjalan sempurna:

### Tahap A — Verifikasi Starter (Sebelum Mengetik Modul AI)
- [ ] Perintah `npx prisma migrate dev` di `modul13Ai-be` sukses tanpa error.
- [ ] Backend berjalan di `http://localhost:3001` dan Frontend terbuka di `http://localhost:5173`.
- [ ] Berhasil **Register** akun baru (password minimal 8 karakter) dan otomatis masuk ke halaman Task Manager.
- [ ] Berhasil menambah task secara manual melalui form **Detail Task**, mencentang selesai, dan menghapus task.

### Tahap B — Verifikasi Modul 13 (Setelah Mengetik Modul `src/ai/`)
- [ ] Request ke `POST /ai/parse-task` **tanpa** Bearer Token ditolak dengan status **`401 Unauthorized`**.
- [ ] Request ke `POST /ai/parse-task` dengan `text` kosong atau terlalu pendek ditolak oleh `ValidationPipe` dengan status **`400 Bad Request`**.
- [ ] Mengetik kalimat natural di kotak **"Buat Task dari Bahasa Natural (AI)"** pada Frontend dan menekan **"Buat dengan AI"** berhasil mengisi otomatis kolom Judul, Deskripsi, Tenggat Waktu, dan Prioritas pada form di bawahnya.
- [ ] Menekan tombol **"Tambah Task"** berhasil menyimpan draft hasil AI tersebut ke daftar task di PostgreSQL (`modulAi`).

---

## 9. Troubleshooting (Solusi Error Umum)

### 1. Windows PowerShell: `npm.ps1 cannot be loaded because running scripts is disabled on this system`
PowerShell bawaan Windows memblokir eksekusi skrip `.ps1`. Pilih salah satu solusi:
- Jalankan perintah ini satu kali di PowerShell:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```
- Atau ganti profil terminal di VS Code dari **PowerShell** ke **Command Prompt (CMD)** atau **Git Bash**.

### 2. Error Prisma `P1000: Authentication failed against database server`
Username atau password PostgreSQL pada `DATABASE_URL` di `modul13Ai-be/.env` belum sesuai dengan instalasi PostgreSQL di komputer Anda. Perbarui bagian `postgres:password_anda` pada `DATABASE_URL`.

### 3. Error Prisma `P1003: Database 'modulAi' does not exist`
Database belum dibuat, atau dibuat tanpa tanda kutip ganda sehingga namanya menjadi huruf kecil (`modulai`). Buka pgAdmin 4 atau `psql` dan jalankan `CREATE DATABASE "modulAi";`.

### 4. Error `Port 3001 is already in use` (`EADDRINUSE`)
Masih ada terminal lain yang menjalankan server NestJS di port `3001`. Matikan proses di terminal lama dengan `Ctrl + C` sebelum menjalankan `npm run start:dev` kembali.

### 5. Frontend Menampilkan Error CORS atau `Failed to fetch`
- Pastikan terminal Backend (`modul13Ai-be`) sedang menyala di port `3001`.
- Pastikan `CORS_ORIGIN` di `modul13Ai-be/.env` bernilai sama persis dengan URL Frontend di browser (misalnya `http://localhost:5173`, tanpa garis miring `/` di akhir).
- Jika Vite berjalan di port selain `5173` (misalnya `5174` karena `5173` terpakai), sesuaikan nilai `CORS_ORIGIN` di `modul13Ai-be/.env` lalu restart Backend.

   Buka URL yang tampil di terminal (**`http://localhost:5173`**) pada browser Anda.

---

## 7. Bagian yang Diketik Manual oleh Praktikan (Tugas Modul 13)

Pada kondisi awal setelah clone:
- Fitur **Register**, **Login**, **Tambah Task Manual**, **Checklist Selesai**, dan **Hapus Task** sudah berjalan 100%.
- Namun jika Anda menekan tombol **"Buat dengan AI"**, aplikasi akan menampilkan error `Cannot POST /ai/parse-task` karena modul AI di Backend belum dibuat.

### Apa yang Harus Dikerjakan Praktikan?
Ikuti langkah penulisan kode pada **Modul 13** di dalam folder **`modul13Ai-be`**:

1. Membuat folder & file modul AI pada `modul13Ai-be/src/ai/` (meliputi DTO validasi input, `AiService` untuk memanggil API Groq, `AiController` yang diproteksi `@UseGuards(JwtAuthGuard)`, serta `AiModule`).
2. Mendaftarkan `AiModule` ke dalam array `imports` pada file `modul13Ai-be/src/app.module.ts` (tepat di baris komentar `// TODO Modul 13: import AiModule di sini`).

### Kontrak Endpoint yang Diharapkan oleh Frontend
Agar kode Backend yang Anda ketik langsung terhubung mulus dengan komponen `AiTaskComposer.tsx` di Frontend, pastikan endpoint Anda memenuhi spesifikasi berikut:

- **Method & Path:** `POST /ai/parse-task`
- **Autentikasi:** Wajib mengirim header `Authorization: Bearer <accessToken>` (gunakan `JwtAuthGuard` dari `src/auth/guards/jwt-auth.guard.ts`).
- **Request Body (JSON):**
  ```json
  {
    "text": "besok saya harus belajar Prisma, deadline Jumat, prioritas tinggi"
  }
  ```
- **Response Body (JSON) yang Diharapkan Frontend:**
  ```json
  {
    "title": "Belajar Prisma",
    "description": "Mempelajari materi Prisma ORM",
    "dueDate": "2026-12-25",
    "priority": "high"
  }
  ```
  **Ketentuan field response:**
  - `title` *(string, wajib)*: Judul singkat tugas hasil ekstraksi AI.
  - `description` *(string, opsional)*: Keterangan tambahan jika ada.
  - `dueDate` *(string ISO `YYYY-MM-DD`, opsional)*: Tanggal tenggat waktu jika disebutkan pengguna.
  - `priority` *(`"low"` | `"medium"` | `"high"`, opsional)*: Tingkat prioritas tugas.

Setelah response diterima, Frontend tidak langsung menyimpan ke database, melainkan mengisi otomatis form **Detail Task** dengan label **"Draft dari AI — silakan tinjau sebelum simpan"** agar pengguna dapat memeriksa hasilnya terlebih dahulu.

---

## 8. Checklist Pengujian Mandiri

Gunakan daftar periksa berikut untuk memastikan praktikum Anda berjalan sempurna:

### Tahap A — Verifikasi Starter (Sebelum Mengetik Modul AI)
- [ ] Perintah `npx prisma migrate dev` di `modul13Ai-be` sukses tanpa error.
- [ ] Backend berjalan di `http://localhost:3001` dan Frontend terbuka di `http://localhost:5173`.
- [ ] Berhasil **Register** akun baru (password minimal 8 karakter) dan otomatis masuk ke halaman Task Manager.
- [ ] Berhasil menambah task secara manual melalui form **Detail Task**, mencentang selesai, dan menghapus task.

### Tahap B — Verifikasi Modul 13 (Setelah Mengetik Modul `src/ai/`)
- [ ] Request ke `POST /ai/parse-task` **tanpa** Bearer Token ditolak dengan status **`401 Unauthorized`**.
- [ ] Request ke `POST /ai/parse-task` dengan `text` kosong atau terlalu pendek ditolak oleh `ValidationPipe` dengan status **`400 Bad Request`**.
- [ ] Mengetik kalimat natural di kotak **"Buat Task dari Bahasa Natural (AI)"** pada Frontend dan menekan **"Buat dengan AI"** berhasil mengisi otomatis kolom Judul, Deskripsi, Tenggat Waktu, dan Prioritas pada form di bawahnya.
- [ ] Menekan tombol **"Tambah Task"** berhasil menyimpan draft hasil AI tersebut ke daftar task di PostgreSQL (`modulAi`).

---

## 9. Troubleshooting (Solusi Error Umum)

### 1. Windows PowerShell: `npm.ps1 cannot be loaded because running scripts is disabled on this system`
PowerShell bawaan Windows memblokir eksekusi skrip `.ps1`. Pilih salah satu solusi:
- Jalankan perintah ini satu kali di PowerShell:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```
- Atau ganti profil terminal di VS Code dari **PowerShell** ke **Command Prompt (CMD)** atau **Git Bash**.

### 2. Error Prisma `P1000: Authentication failed against database server`
Username atau password PostgreSQL pada `DATABASE_URL` di `modul13Ai-be/.env` belum sesuai dengan instalasi PostgreSQL di komputer Anda. Perbarui bagian `postgres:password_anda` pada `DATABASE_URL`.

### 3. Error Prisma `P1003: Database 'modulAi' does not exist`
Database belum dibuat, atau dibuat tanpa tanda kutip ganda sehingga namanya menjadi huruf kecil (`modulai`). Buka pgAdmin 4 atau `psql` dan jalankan `CREATE DATABASE "modulAi";`.

### 4. Error `Port 3001 is already in use` (`EADDRINUSE`)
Masih ada terminal lain yang menjalankan server NestJS di port `3001`. Matikan proses di terminal lama dengan `Ctrl + C` sebelum menjalankan `npm run start:dev` kembali.

### 5. Frontend Menampilkan Error CORS atau `Failed to fetch`
- Pastikan terminal Backend (`modul13Ai-be`) sedang menyala di port `3001`.
- Pastikan `CORS_ORIGIN` di `modul13Ai-be/.env` bernilai sama persis dengan URL Frontend di browser (misalnya `http://localhost:5173`, tanpa garis miring `/` di akhir).
- Jika Vite berjalan di port selain `5173` (misalnya `5174` karena `5173` terpakai), sesuaikan nilai `CORS_ORIGIN` di `modul13Ai-be/.env` lalu restart Backend.