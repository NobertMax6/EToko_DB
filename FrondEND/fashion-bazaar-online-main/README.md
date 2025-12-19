# EToko LABDB — Frontend (Vite + React)

Frontend untuk dummy project **EToko LABDB**.

## Menjalankan lokal

Masuk folder frontend:

```bash
cd FrondEND/fashion-bazaar-online-main
```

Install dependency:

```bash
npm install
```

Buat file `.env` (jika belum ada) di folder ini:

```env
VITE_API_URL=http://localhost:8000/api
```

Jalankan development server:

```bash
npm run dev
```

Buka di browser:
- http://localhost:5173

## Konfigurasi API

Frontend mengambil base URL backend dari variabel env:
- `VITE_API_URL` (default: `http://localhost:8000/api`)

Jika backend kamu deploy di domain lain, ubah `VITE_API_URL` ke URL backend production.
