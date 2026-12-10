# SMA Cendikia — Situs Profil Sekolah (Fiktif)

Situs profil sekolah fiktif **SMA Cendikia** yang dibuat sebagai tugas mata kuliah
Literasi Digital. Situs terdiri atas enam halaman statis yang saling terhubung dan
siap dipublikasikan melalui GitHub Pages.

## Halaman

| Berkas | Isi |
| --- | --- |
| `index.html` | Beranda: hero, sambutan kepala sekolah, keunggulan, berita, CTA PPDB |
| `profil.html` | Sejarah, visi & misi, nilai, struktur organisasi, kartu guru/staf |
| `program.html` | Program akademik, ekstrakurikuler lengkap dengan jadwal |
| `ppdb.html` | Alur pendaftaran, syarat, gelombang, jalur, FAQ, simulasi formulir |
| `galeri.html` | Galeri foto dengan filter kategori dan kredit sumber |
| `kontak.html` | Informasi kontak, peta, jam layanan, formulir pesan |

Aset pendukung:

- `css/style.css` — seluruh gaya tampilan (mobile-first, responsif).
- `js/script.js` — menu hamburger, filter galeri, validasi formulir, dialog PPDB.

## Teknologi

- HTML5, CSS3, dan JavaScript murni (tanpa framework atau dependensi).
- Google Fonts: **Poppins** (judul) dan **Plus Jakarta Sans** (teks).
- Gambar dari Unsplash dan Pexels; sumber dicantumkan pada setiap gambar
  atau pada bagian kredit galeri.

## Menjalankan secara lokal

Tidak diperlukan proses build. Cukup buka `index.html` di browser, atau jalankan
server statis sederhana dari folder proyek:

```bash
# Python 3
python -m http.server 8000

# atau Node.js
npx serve .
```

Lalu buka `http://localhost:8000`.

## Publikasi ke GitHub Pages

1. Unggah seluruh berkas ke repositori GitHub.
2. Buka **Settings → Pages**.
3. Pada **Source**, pilih branch `main` dan folder `/ (root)`.
4. Simpan, lalu situs dapat diakses melalui `https://<username>.github.io/<repo>/`.

## Catatan

- Seluruh sekolah, orang, alamat, nomor telepon, dan data pada situs ini adalah
  fiktif dan hanya untuk keperluan tugas.
- Formulir kontak dan formulir simulasi PPDB tidak mengirim atau menyimpan data.
  Keduanya hanya menampilkan validasi dan notifikasi di sisi klien.
- Tautan media sosial pada footer merupakan tautan contoh.

---

Dibuat untuk tugas mata kuliah Literasi Digital.
