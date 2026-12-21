# Aturan Pengembangan Proyek — IRC (Research Communities Platform)

Dokumen ini menjadi pedoman utama dalam pengembangan antarmuka dan struktur kode website **IRC (Research Communities Platform)** yang terinspirasi oleh desain editorial bersih *Springer Nature Research Communities* (`communities.springernature.com`).

---

## 1. Tech Stack

- **Framework**: React (Vite)
- **Styling**: Tailwind CSS
- **Ikon**: Lucide React (`lucide-react`)
- **Batasan Dependensi**: **Dilarang menginstal library atau package tambahan tanpa izin eksplisit dari pengguna.** Gunakan fitur bawaan React, Tailwind CSS, dan Lucide React terlebih dahulu.

---

## 2. Sistem Desain & Estetika Editorial Akademik

Gaya visual harus mencerminkan publikasi ilmiah dan komunitas riset yang bersih, kredibel, tenang, dan mudah dibaca (*clean academic editorial*).

### Palet Warna
- **Latar Belakang Utama**: Putih bersih (`#FFFFFF` / `bg-white`) dan abu-abu sangat muda (`bg-slate-50` / `#F8FAFC`) untuk area kontras halus atau section sekunder.
- **Teks Utama**: Charcoal / abu-abu gelap (`text-slate-900` atau `text-slate-800`, hindari hitam pekat `#000000` berlebihan).
- **Teks Sekunder / Metadata**: Abu-abu netral (`text-slate-600`, `text-slate-500`) untuk tanggal, afiliasi, dan label kategori.
- **Warna Aksen Utama**: Biru tua akademik `#0F3D6E` (gunakan untuk tombol utama, tautan aktif, penanda kategori/aksen editorial, dan fokus interaktif).
- **Garis Pembatas (Border)**: Tipis dan halus menggunakan `border-slate-200` (`1px solid`), bukan bayangan tebal.

### Larangan Desain
- **Hindari** gradasi warna neon, efek *glow*, *glassmorphism* berlebihan, atau palet warna mencolok.
- **Hindari** tampilan *dashboard SaaS/AI generik* (misalnya kartu metrik mengambang penuh warna, sudut terlalu membulat berlebihan, atau dekorasi visual tanpa fungsi editorial).
- Gunakan elevasi minimal; utamakan hierarki visual melalui spasi putih (*whitespace*), garis tipis `slate-200`, dan kontras tipografi.

---

## 3. Tipografi

- **UI, Navigasi, Metadata, & Isi Konten**: Gunakan font **sans-serif** modern yang bersih dan mudah dibaca (misalnya `Inter`, `Plus Jakarta Sans`, atau sistem sans-serif bawaan Tailwind).
- **Judul Artikel / Tajuk Editorial (Opsional)**: Dapat menggunakan font **serif** klasik akademik (misalnya `Merriweather`, `Source Serif 4`, atau `Georgia`) untuk memberi nuansa jurnal/publikasi ilmiah yang kuat.
- Jaga ukuran huruf, *line-height*, dan panjang baris (*measure*) agar nyaman dibaca seperti artikel editorial.

---

## 4. Pemisahan Data (`src/data/mockData.js`)

- **Semua data dummy** (daftar artikel/postingan, profil peneliti, daftar komunitas riset, kategori, dan tautan navigasi bila perlu) **wajib dipisahkan** ke dalam file `src/data/mockData.js`.
- Komponen UI tidak boleh menyimpan array data dummy hardcoded di dalam file komponen; komponen hanya menerima data melalui `props` atau mengimpornya sesuai kebutuhan arsitektur halaman.

---

## 5. Arsitektur Komponen Modular (`src/components/`)

Semua komponen antarmuka wajib dipecah secara modular di dalam direktori `src/components/`, bukan ditumpuk di dalam `App.jsx` atau satu file besar.

Komponen inti yang harus tersedia secara terpisah:
- `src/components/Navbar.jsx` — Bilah navigasi atas, pencarian, dan aksi masuk/daftar.
- `src/components/HeroSection.jsx` — Tajuk pengantar platform, sorotan editorial utama, dan kartu akses cepat.
- `src/components/PostCard.jsx` — Kartu artikel, opini, atau pembaruan riset.
- `src/components/ResearcherCard.jsx` — Kartu profil peneliti beserta afiliasi, bidang riset, dan tombol *Ikuti*.
- `src/components/CommunityCard.jsx` — Kartu komunitas atau topik riset beserta ringkasan dan informasi anggota/aktivitas.
- `src/components/Footer.jsx` — Bagian kaki halaman dengan informasi platform, penyangkalan editorial, tautan legal, dan tombol lapor konten.

Setiap komponen harus fokus pada satu tanggung jawab, bersih, mudah digunakan ulang (*reusable*), dan konsisten dengan token desain proyek.

---

## 6. Bahasa Antarmuka (UI)

- Seluruh teks antarmuka—termasuk menu navigasi, tombol, *placeholder*, label, tajuk bagian, kartu akses cepat, kategori, deskripsi, penyangkalan, dan konten dummy—**wajib 100% menggunakan Bahasa Indonesia** yang baku, natural, dan akademis (tanpa campuran istilah antarmuka berbahasa Inggris).
- Pengecualian hanya berlaku untuk akronim merek platform (`IRC`) atau nama/istilah ilmiah spesifik yang memang tidak memiliki padanan baku.

---

## 7. Prinsip Pengerjaan

- Pastikan layout responsif (*mobile*, *tablet*, dan *desktop*) dengan grid dan spasi yang rapi.
- Gunakan elemen HTML semantik (`header`, `nav`, `main`, `article`, `section`, `footer`) untuk aksesibilitas dan struktur dokumen yang baik.
- Sebelum menambahkan dependensi apa pun di luar React, Vite, Tailwind CSS, dan Lucide React, **minta persetujuan pengguna terlebih dahulu**.
