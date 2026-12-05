# Portfolio — Heru Setyiawan, S.Kom

Website portofolio pribadi untuk **Heru Setyiawan, S.Kom** — Fullstack Web Developer di
PT. Tri Cipta International (sejak 2016). Dibangun dengan React 19, Vite, Tailwind CSS 4,
dan Motion, dengan konsep editorial terang–gelap, tipografi display besar, animasi halus,
dan layout responsif.

## Tech stack

| Bagian | Teknologi |
| --- | --- |
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) |
| Animasi | Motion (`motion/react`) |
| Smooth scroll | Lenis |
| Ikon | Lucide React + React Icons |
| Font | Bricolage Grotesque, Instrument Sans, JetBrains Mono |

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
| Angka statistik di hero | `stats` |
| Skill dan level | `skillGroups` |
| Riwayat jabatan | `experience.roles` |
| Daftar project | `projects` |
| Filter kategori project | `projectFilters` |

### Yang perlu diganti sebelum publish

1. **Email** — `site.email` masih `hello@herusetyiawan.dev`.
2. **Link sosial** — masih mengarah ke halaman utama GitHub/LinkedIn/Instagram.
3. **Project** — 6 project di bawah adalah dummy. Ganti judul, deskripsi, `overview`,
   `highlights`, `tech`, dan isi `links.live` / `links.source` dengan project asli.
4. **Riwayat jabatan** — periode dan job title di `experience.roles` adalah placeholder
   yang masuk akal; sesuaikan dengan riwayat sebenarnya.
5. **Foto & gambar** — lihat bagian berikut.
6. **URL preview sosial** — setelah punya domain, ganti `og:image` dan `twitter:image`
   di `index.html` menjadi URL absolut (mis. `https://domain.com/images/og-image.jpg`).
   Sebagian platform sosial tidak membaca path relatif.

### Mengganti gambar

Semua gambar ada di `public/images/` dan dipanggil dengan nama file saja (tanpa `/images/`):

| File | Dipakai untuk |
| --- | --- |
| `heru-portrait.jpg` | Foto di hero |
| `project-*.svg` | Cover project (6 file) |
| `og-image.jpg` | Gambar preview saat link dibagikan |

Ganti file dengan nama yang sama agar tidak perlu mengubah kode. Untuk cover project,
disarankan rasio **16:10** (mis. 1600×1000). Foto hero sebaiknya portrait (rasio ±4:5).
`og-image.jpg` idealnya **1200×630**.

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
public/images/          foto, cover project, og image
src/
  components/           Navbar, Hero, About, Skills, Experience,
                        Projects, ProjectModal, Contact, Footer, dll.
  components/ui/        Reveal, SectionHeading
  data/portfolio.js     SEMUA KONTEN — edit di sini
  hooks/useTheme.js     dark/light mode (localStorage: hs-theme)
  lib/                  asset helper, Lenis smooth scroll
  index.css             design token, utilitas animasi
```

## Catatan

- Form kontak memakai `mailto:` — tidak ada backend, jadi pesan dikirim lewat aplikasi
  email pengunjung. Tidak ada data yang disimpan.
- Tema default adalah terang; pilihan gelap/terang tersimpan di `localStorage` dengan key
  `hs-theme`.
- Hormati preferensi `prefers-reduced-motion`: animasi dikurangi otomatis.
