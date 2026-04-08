# Simple Store Coding Test

Aplikasi frontend sederhana untuk login, melihat daftar produk, dan menambahkan produk baru.

## Fitur

- Form login dengan validasi `username` dan `password`.
- Autentikasi mock menggunakan kredensial tetap.
- Proteksi halaman private menggunakan middleware.
- Menampilkan daftar produk dari endpoint `/products`.
- Kartu produk menampilkan gambar, nama, harga, dan kategori.
- Pencarian produk berdasarkan nama.
- Pagination pada daftar produk.
- Form tambah produk baru dengan validasi input.
- Notifikasi sukses atau gagal saat submit produk.
- Data produk baru langsung muncul tanpa reload halaman.

## Kredensial Login (Mock)

- Username: `demo`
- Password: `demo123`

## Cara Menjalankan Secara Lokal

```bash
# 1) Install dependency
npm install

# 2) Jalankan aplikasi di mode development
npm run dev
```

Setelah berjalan, buka: [http://localhost:3000](http://localhost:3000)

## Konfigurasi Environment (Opsional)

Secara default aplikasi sudah menggunakan base URL API berikut:

```bash
NEXT_PUBLIC_API_BASE_URL=https://api.escuelajs.co/api/v1
```

Jika ingin mengubahnya, buat file `.env.local` lalu isi variabel tersebut.

## Menjalankan dengan Docker

```bash
# Build image dan jalankan container
docker compose up --build
```

Setelah container aktif, buka: [http://localhost:3000](http://localhost:3000)
