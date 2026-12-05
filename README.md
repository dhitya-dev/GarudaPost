## Technology Stack

| Teknologi            | Kegunaan                                   |
| -------------------- | ------------------------------------------ |
| Laravel 11           | Backend dan REST API                       |
| Laravel Sanctum      | Token-based authentication                 |
| Next.js (App Router) | Frontend dan Route Handler                 |
| TypeScript           | Bahasa pemrograman frontend                |
| MySQL                | Database                                   |
| DaisyUI              | Komponen antarmuka                         |
| Tailwind CSS         | Layout, spacing, sizing, dan responsivitas |
| Lucide React         | Ikon antarmuka                             |

## Fitur

- Sign Up, Sign In, dan Sign Out.
- Menampilkan daftar artikel dengan server-side pagination (5 artikel per halaman).
- Melihat detail artikel.
- Membuat, mengedit, dan menghapus artikel.
- Autentikasi pada seluruh endpoint artikel.
- Pembatasan hak akses: hanya pemilik artikel yang dapat mengedit dan menghapus artikelnya.

## Prasyarat

- PHP 8.2 atau lebih baru
- Composer.
- NNode.js 24

## Instalasi dan Menjalankan Backend

1. Masuk ke direktori Laravel dan instal dependensi

   ```bash
   cd laravel
   composer install
   ```

2. Salin konfigurasi environment

   ```cmd
   copy .env.example .env
   php artisan key:generate
   ```

3. Buat database MySQL bernama `garuda_cyber`, kemudian sesuaikan konfigurasi pada file `laravel/.env`.

   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=garuda_cyber
   DB_USERNAME=root
   DB_PASSWORD=
   ```

   Sesuaikan port, username, dan password dengan konfigurasi MySQL lokal

4. Jalankan migration dan server Laravel

   ```bash
   php artisan migrate
   php artisan serve
   ```

## Instalasi dan Menjalankan Frontend

1. Masuk ke direktori Next.js dan instal dependensi.

   ```bash
   cd nextjs
   npm install
   ```

2. Jalankan development server.

   ```bash
   npm run dev
   ```

Buka `http://localhost:3000` untuk menggunakan GarudaPost. Buat akun melalui halaman Sign Up untuk mulai menggunakan fitur artikel

## REST API Endpoints

Endpoint berikut disediakan oleh backend Laravel.

| Method | Endpoint            | Deskripsi                        | Autentikasi |
| ------ | ------------------- | -------------------------------- | ----------- |
| POST   | `/api/register`     | Registrasi pengguna              | Tidak       |
| POST   | `/api/login`        | Login dan mendapatkan token      | Tidak       |
| POST   | `/api/logout`       | Logout dan mencabut token aktif  | Ya          |
| GET    | `/api/user`         | Mendapatkan data pengguna aktif  | Ya          |
| GET    | `/api/posts?page=1` | Daftar artikel dengan pagination | Ya          |
| GET    | `/api/posts/{id}`   | Detail artikel                   | Ya          |
| POST   | `/api/posts`        | Membuat artikel                  | Ya          |
| PUT    | `/api/posts/{id}`   | Mengedit artikel milik sendiri   | Ya          |
| DELETE | `/api/posts/{id}`   | Menghapus artikel milik sendiri  | Ya          |

## HTTP Status Code

| Status                   | Keterangan                                                   |
| ------------------------ | ------------------------------------------------------------ |
| 200 OK                   | Request berhasil                                             |
| 201 Created              | Registrasi atau pembuatan artikel berhasil                   |
| 401 Unauthorized         | Autentikasi gagal atau token tidak valid                     |
| 403 Forbidden            | Pengguna tidak memiliki izin mengubah atau menghapus artikel |
| 404 Not Found            | Resource tidak ditemukan                                     |
| 422 Unprocessable Entity | Validasi input gagal                                         |

## Technical Decisions

### Arsitektur dan struktur kode

Laravel digunakan sebagai backend REST API dan Next.js App Router sebagai frontend. Keduanya ditempatkan dalam satu repository dengan direktori yang terpisah agar lebih mudah dikembangkan dan dipelihara.

Pada frontend, struktur kode dibagi menjadi tiga direktori utama:

- `app/` untuk routing, halaman, dan Route Handler.
- `components/` untuk form, navbar, dropdown, dan tombol aksi.
- `lib/` untuk fungsi pendukung seperti pemeriksaan data pengguna yang sedang login.

Server Component digunakan untuk mengambil data dan memeriksa autentikasi, sedangkan Client Component digunakan untuk bagian yang membutuhkan state dan interaksi pengguna. Contohnya, halaman login dipisahkan dari `LoginForm.tsx` agar pemeriksaan autentikasi dilakukan di server dan logika form tetap berada di dalam komponen

Pemisahan ini mengikuti prinsip separation of concerns agar kode lebih mudah dibaca, maintainability, dan dikembangkan ketika jumlah fitur bertamba. Komponen juga dapat digunakan kembali jika dibutuhkan pada halaman lain

### UI: DaisyUI dan Tailwind CSS

DaisyUI digunakan sebagai dasar komponen antarmuka, seperti navbar, dropdown, card, input, textarea, button, dan fieldset. Tailwind CSS digunakan sebagai pendukung untuk menyesuaikan layout, ukuran, spacing, warna, dan responsivitas tanpa membuat desain yang kompleks. Lucide React digunakan untuk ikon

Pendekatan ini dipilih untuk menjaga tampilan yang sederhana, rapi, konsisten, dan mudah dipelihara, sesuai dengan kebutuhan technical test
