# EToko LABDB (Dummy Fashion Ecommerce) — Frontend + Backend Terintegrasi

Folder utama:
- `BackEND/clothing_store` = Laravel (REST API)
- `FrondEND/fashion-bazaar-online-main` = Vite React (UI)

Perbaikan yang sudah dilakukan:
- API route Laravel **sebelumnya tidak aktif** karena `bootstrap/app.php` tidak meload `routes/api.php` → sudah diperbaiki.
- Perbaikan mapping kolom DB: tabel SQL menggunakan kolom `ID_Produk`, `Nama_Produk`, dll. Model & controller Laravel sebelumnya pakai `id_produk`, dst.
- Endpoint Auth API (login/register) sekarang mengembalikan JSON + token.
- Backend keranjang (tabel `keranjang` & `detail_keranjang`) + endpoint CRUD keranjang.
- Frontend auth + cart sudah terhubung ke backend. **Keranjang wajib login**.

---

## 1) Menjalankan secara lokal (Paling mudah)

### A. Siapkan Database (MySQL / MariaDB)
1. Buat database, misalnya: `finpro_labdb`
2. Import file SQL:
   - `finpro_labdb.sql`

### B. Jalankan Backend (Laravel)
Masuk folder:
```bash
cd BackEND/clothing_store
```

Install dependency:
```bash
composer install
```

Copy env:
```bash
cp .env.example .env
php artisan key:generate
```

Edit `.env` (sesuaikan):
```env
APP_NAME="EToko LABDB"
APP_URL=http://localhost:8000
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=finpro_labdb
DB_USERNAME=root
DB_PASSWORD=

# agar CORS mengizinkan frontend
FRONTEND_URL=http://localhost:5173
```

Jalankan migration untuk token (wajib):
```bash
php artisan migrate
```

Start server:
```bash
php artisan serve --host=0.0.0.0 --port=8000
```

Tes API:
- `GET http://localhost:8000/api/test`
- `GET http://localhost:8000/api/produk`

### C. Jalankan Frontend (Vite React)
Masuk folder:
```bash
cd FrondEND/fashion-bazaar-online-main
```

Install dependency:
```bash
npm install
```

Buat file `.env`:
```env
VITE_API_URL=http://localhost:8000/api
```

Run:
```bash
npm run dev
```

Buka:
- `http://localhost:5173`

---

## 2) Cara Frontend terhubung ke Backend

Frontend menggunakan base URL dari env:
- `VITE_API_URL` (default: `http://localhost:8000/api`)

Flow Auth (Pelanggan):
- `POST /api/login` → return `{ token, user }`
- token disimpan di localStorage dan dikirim sebagai header:
  `Authorization: Bearer <token>`

Keranjang (wajib login):
- `GET /api/cart`
- `POST /api/cart/items`
- `PUT /api/cart/items/{productId}`
- `DELETE /api/cart/items/{productId}`
- `POST /api/cart/clear`

---

## 3) Deploy sampai jadi web

Pilihan paling mudah untuk dummy project:

### Opsi A — Deploy Backend di Render/Railway + Frontend di Vercel/Netlify
1. Backend (Laravel):
   - Pastikan env production sudah diisi (DB, APP_KEY, APP_URL, FRONTEND_URL)
   - Jalankan `composer install --no-dev` di build step
   - Jalankan `php artisan migrate --force` setelah deploy
2. Frontend (Vite):
   - Set env `VITE_API_URL` ke URL backend production (misal `https://api-domain.com/api`)
   - Build command: `npm ci && npm run build`
   - Output dir: `dist`

### Opsi B — Deploy pakai VPS + Nginx (lebih advance)
1. Backend: nginx/php-fpm atau apache + php
2. Frontend: build Vite → serve folder `dist` via nginx
3. Pastikan CORS `FRONTEND_URL` sesuai domain frontend

---

## 4) Catatan penting

- SQL dump memakai password pelanggan/admin **plain text**. Sistem login sudah mendukung:
  - jika password masih plain → login tetap berhasil, lalu otomatis di-upgrade menjadi hash bcrypt.
- Token pelanggan disimpan di kolom `Api_Token` (hasil migration) dan berlaku 7 hari.
