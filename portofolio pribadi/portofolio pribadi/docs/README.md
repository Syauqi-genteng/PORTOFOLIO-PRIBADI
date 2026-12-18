# Portofolio & CV — M. Syauqi Arrobani

Folder ini berisi tiga halaman siap pakai:

| File | Fungsi |
|---|---|
| `index.html` | Portofolio web untuk HR — profil, keahlian, pengalaman, proyek, galeri, kontak |
| `cv.html` | CV format A4 — tinggal klik **Cetak / Simpan PDF** |
| `editor.html` | Alat untuk mengubah semua isi tanpa menyentuh kode |

Tidak perlu instalasi apa pun. Cukup buka `index.html` dengan klik dua kali (Chrome atau Edge).

---

## 1. Cara mengubah isi (tanpa coding)

1. Buka **`editor.html`**.
2. Pilih tab di kiri: Profil, Keahlian, Pengalaman, Pendidikan, Proyek, Galeri, Kontak, Isi CV.
3. Ubah teks langsung di kolomnya.
4. Untuk foto: klik kotak foto (atau tarik file gambar ke sana). Foto otomatis dikecilkan dan dioptimalkan.
5. Klik **Simpan** di kanan atas.

Saat pertama kali menekan **Simpan**, browser akan meminta kamu memilih file. Arahkan ke:

```
assets/js/data.js
```

Setelah itu, klik **Simpan** berikutnya akan langsung menimpa file yang sama — tidak perlu memilih lagi.

> **Kalau tombol Simpan justru mengunduh file `data.js`:** pindahkan file hasil unduhan ke folder `assets/js/` dan timpa file lama. Ini terjadi jika browser memblokir penulisan langsung (biasanya saat file dibuka lewat `file://`).

### Pratinjau sebelum menyimpan

Klik **Pratinjau** → terbuka `index.html?preview=1` yang menampilkan perubahan terbaru tanpa mengubah file. Kalau sudah cocok, klik **Simpan**.

### Kalau lupa menyimpan

Setiap perubahan otomatis disimpan sebagai *draf* di browser. Saat editor dibuka lagi, akan muncul tawaran **Pulihkan draf**.

### Backup

Di bawah menu kiri ada **Backup .json** (menyimpan semua isi ke satu file) dan **Pulihkan** (mengembalikan dari file backup). Lakukan sebelum perubahan besar.

---

## 2. Membuat PDF CV

1. Buka `cv.html`.
2. Klik **Cetak / Simpan PDF**.
3. Pada dialog cetak:
   - **Destination:** Save as PDF
   - **Paper size:** A4
   - **Margins:** None
   - **Background graphics:** aktifkan (agar header gelap ikut tercetak)
4. Simpan.

Di folder ini sudah ada **`CV-M-Syauqi-Arrobani.pdf`** yang siap dilampirkan ke email lamaran. File itu adalah hasil cetak saat portofolio dibuat — kalau kamu mengubah isi CV, buat ulang PDF-nya dengan langkah di atas.

CV sudah diukur agar pas **satu halaman**. Kalau kamu menambah banyak teks, kurangi jumlah poin di tab **Isi CV** (pilih maksimal 3 proyek).

---

## 3. Menerbitkan ke internet (opsional)

Portofolio ini bisa dibagikan sebagai tautan, misalnya:

**GitHub Pages (gratis)**
1. Buat repository baru di GitHub.
2. Unggah seluruh isi folder ini.
3. Buka **Settings → Pages → Source: Deploy from a branch → main / (root)**.
4. Alamatnya menjadi `https://username.github.io/nama-repo/`.

**Netlify Drop (tanpa akun Git)**
1. Buka `app.netlify.com/drop`.
2. Tarik seluruh folder ke halaman itu.

> Sebelum menerbitkan, sebaiknya hapus `editor.html` dari folder yang diunggah. Halaman itu tidak berbahaya (sudah diberi `noindex`), tetapi tidak perlu dilihat publik.

---

## 4. Struktur file

```
FOLDER CV SYAUQI/
├── index.html              halaman portofolio
├── cv.html                 CV A4
├── editor.html             panel editor
├── README.md               panduan ini
├── assets/
│   ├── css/
│   │   ├── style.css       desain portofolio
│   │   ├── cv.css          desain CV
│   │   └── editor.css      desain panel editor
│   ├── js/
│   │   ├── data.js         ← SEMUA ISI ADA DI SINI
│   │   ├── app.js          mesin portofolio
│   │   ├── cv.js           mesin CV
│   │   └── editor.js       mesin editor
│   └── img/                foto proyek (format .webp, sudah dioptimalkan)
└── portofolio/             slide portofolio lama (arsip)
```

`assets/js/data.js` adalah satu-satunya sumber isi. Kalau file itu diubah, `index.html` dan `cv.html` ikut berubah.

---

## 5. Tips agar dilirik HR

- **Tulis hasil, bukan hanya tugas.** Contoh: “Mengurangi waktu perakitan prototipe” lebih kuat daripada “Merakit prototipe”.
- **Satu halaman untuk CV.** Portofolio web boleh panjang; CV jangan.
- **Foto proyek lebih penting daripada daftar skill.** HR melihat bukti lebih cepat daripada membaca klaim.
- **Sebut angka** bila ada: jumlah board, jumlah siswa, persentase pengurangan waktu, dsb.
- **Perbarui tanggal** di tab Kontak → Footer setiap kali ada proyek baru.

---

## 6. Jika ada masalah

| Masalah | Penyebab & solusi |
|---|---|
| Font terlihat berbeda | Google Fonts butuh koneksi internet saat halaman dibuka. Tanpa internet, font memakai bawaan sistem. |
| Foto tidak muncul | Pastikan folder `assets/img/` ikut tersalin saat folder dipindahkan. |
| Tombol Simpan mengunduh file | Browser memblokir penulisan langsung. Timpa `assets/js/data.js` secara manual. |
| CV jadi dua halaman | Kurangi proyek di tab **Isi CV**, atau persingkat ringkasan. |
| Perubahan tidak muncul di `index.html` | File `data.js` belum tersimpan, atau browser masih memuat versi lama — tekan `Ctrl + F5`. |
