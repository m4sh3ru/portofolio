# Portfolio — Heru Setyiawan, S.Kom

Website portofolio pribadi untuk **Heru Setyiawan, S.Kom** — Fullstack Web Developer di
PT. Tri Cipta International (sejak 2016). Dibangun dengan React 19, Vite, Tailwind CSS 4,
dan Motion, mengikuti desain `template.html`: tema indigo–zinc yang gelap secara default,
tipografi Plus Jakarta Sans, timeline pengalaman, bento tech stack, filter proyek, modal studi kasus,
dan formulir kontak.

## Tech stack

| Bagian | Teknologi |
| --- | --- |
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animasi | Motion (`motion/react`) |
| Smooth scroll | Lenis |
| Ikon | Lucide React + React Icons |
| Font | Plus Jakarta Sans, JetBrains Mono |

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

```bash
npm run build     # hasil produksi di folder dist/
npm run preview   # cek hasil build secara lokal
```

## Mengedit konten

Hampir semua teks website ada di **`src/data/portfolio.js`**. Cukup edit file itu, tidak
perlu menyentuh komponen.

| Data | Lokasi |
| --- | --- |
| Nama, gelar, role, perusahaan, email | `site` |
| Link GitHub / LinkedIn / Instagram | `site.socials` |
| Hero (badge ketersediaan & paragraf) | `site.availability`, `site.heroIntro` |
| Riwayat pekerjaan (timeline) | `career` |
| Tech stack (bento grid) | `techStack.core`, `techStack.growing` |
| Daftar project | `projects` |
| Filter kategori project | `projectFilters` (dikombinasikan dengan `categories` per project) |
| Trust signal ("Dipercaya oleh") | `trustedBy` |

`category` adalah label utama yang tampil di kartu. Jika satu project memakai lebih dari
satu teknologi filter, tambahkan `categories`, misalnya:

```js
{
  category: 'ExpressJS',
  categories: ['ExpressJS', 'ReactJS'],
  // ...
}
```

Project tersebut tetap tampil satu kali, tetapi muncul saat filter ExpressJS maupun ReactJS dipilih.

Setiap project juga mendukung field berikut:

- `metrics` — daftar singkat dampak atau fitur utama. Tampil di modal pada bagian **Dampak**.
- `links.live` — URL aplikasi. Tombol **Kunjungi Situs** tampil di modal.
- `links.source` — URL source code. Tombol **Lihat Source** hanya tampil jika berbeda dari
  `links.live`, sehingga tidak ada dua tombol yang mengarah ke URL yang sama.

### Yang perlu diganti sebelum publish

1. **Email** — `site.email` masih `hello@herusetyiawan.dev`.
2. **Link sosial** — masih mengarah ke halaman utama GitHub/LinkedIn/Instagram.
3. **Project** — sesuaikan judul, deskripsi, `tech`, `categories`, `metrics`, dan
   `links.live` / `links.source`.
4. **Riwayat jabatan** — periode dan job title di `career` adalah placeholder yang masuk
   akal; sesuaikan dengan riwayat sebenarnya.
5. **Trust signal** — daftar instansi di `trustedBy` dapat disesuaikan dengan izin penggunaan.
6. **Foto & gambar** — lihat bagian berikut.
7. **URL preview sosial** — setelah punya domain, ganti `og:image` dan `twitter:image`
   di `index.html` menjadi URL absolut (mis. `https://domain.com/images/og-image.jpg`).
   Sebagian platform sosial tidak membaca path relatif.

### Mengganti gambar

Semua gambar yang dipakai website ada di `public/images/` dan dipanggil dengan nama file saja
(tanpa `/images/`):

| File | Dipakai untuk |
| --- | --- |
| `profil.jpg` | Foto di hero |
| `*.webp` | Cover masing-masing project (sudah dioptimalkan) |
| `og-image.jpg` | Gambar preview saat link dibagikan |

Cover project memakai **WebP** agar ukurannya kecil. File sumber (PNG) disimpan di
`image-sources/` dan tidak ikut build. Untuk mengganti cover:

1. Letakkan gambar sumber di `image-sources/`.
2. Konversi ke WebP dengan lebar maksimal 1600 px (mis. memakai `sharp`).
3. Simpan hasilnya di `public/images/` dengan nama yang sama seperti di `projects`.

Rasio yang disarankan untuk cover adalah **16:10** (mis. 1600×1000). Foto hero sebaiknya
portrait (rasio ±4:5), dan `og-image.jpg` idealnya **1200×630**.

## Deploy

Build menghasilkan situs statis di `dist/`. `base: './'` di `vite.config.js` membuat build
bisa dipasang di root domain maupun di sub-path (mis. `username.github.io/portofolio/`).

### Cloudflare Pages

1. Push repo ke GitHub.
2. Di Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Pilih repo, lalu isi:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. **Save and Deploy**. Setiap push ke branch utama akan otomatis deploy ulang.

### GitHub Pages

Workflow sudah disiapkan di `.github/workflows/deploy.yml`.

1. Push repo ke GitHub (branch `main`).
2. Buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
3. Push ke `main`; workflow akan build dan publish otomatis.
4. Situs tersedia di `https://<username>.github.io/<repo>/`.

Jika memakai **custom domain** atau **user page** (`<username>.github.io`), situs tetap
berjalan karena asset menggunakan path relatif.

## Struktur singkat

```
public/images/          foto, cover project (WebP), og image
image-sources/          gambar sumber PNG (tidak ikut build)
src/
  components/           Navbar, Hero, TrustedBy, Experience (timeline), Skills (tech stack),
                        Projects, ProjectModal, Contact, Footer, SocialLinks
  components/ui/        Reveal
  data/portfolio.js     SEMUA KONTEN — edit di sini
  hooks/useTheme.js     dark/light mode (localStorage: hs-theme)
  lib/                  asset helper, Lenis smooth scroll
  index.css             tema Tailwind, grid background, drawer, reduced motion
```

## Catatan

- Form kontak memakai `mailto:` — tidak ada backend, jadi pesan dikirim lewat aplikasi
  email pengunjung. Tidak ada data yang disimpan.
- Tema default adalah gelap; pilihan gelap/terang tersimpan di `localStorage` dengan key
  `hs-theme`.
- Hormati preferensi `prefers-reduced-motion`: animasi dikurangi otomatis.
