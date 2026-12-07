# Matematika Ekonomi dan Bisnis · FEB60004

Situs belajar berbahasa Indonesia untuk 16 pertemuan RPS, dengan materi tambahan turunan multivariabel. Ada 68 soal asli dengan pembahasan dan 13 kalkulator interaktif serta 129 visualisasi rumus yang bisa diubah langsung di modul. Topik, soal, sumber, model, dan tampilan berada di berkas terpisah di `assets/`.

## Buka di komputer

Buka `index.html` di browser. Untuk perilaku yang paling mirip dengan GitHub Pages, jalankan `python -m http.server 8000` dari folder proyek lalu buka `http://localhost:8000`. Situs tidak memerlukan paket tambahan atau proses build. Font, materi, dan simulasi disertakan di dalam proyek. Tautan rujukan eksternal memerlukan jaringan.

## Terbitkan ke GitHub Pages

1. Masukkan seluruh isi folder proyek ke root repo GitHub yang baru. Pastikan `index.html` berada di root dan sertakan `.nojekyll`.
2. Di pengaturan repo, buka **Settings → Pages**. Di bagian **Build and deployment**, pilih **Deploy from a branch**, cabang `main`, dan folder `/ (root)`.
3. Pilih **Save**. Gunakan tautan yang ditampilkan di halaman pengaturan Pages setelah deploy selesai.

Tautan bab memakai fragmen, misalnya `#optimasi/latihan` dan `#kalkulator/surplus`. Progres dan modul terakhir disimpan lokal pada browser yang sama. Dokumentasi penerbitan tersedia di [GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Memperbarui materi

- `assets/topics.js` memuat tujuan, konsep, catatan, dan formula spreadsheet.
- `assets/exercises.js` memuat soal dari mudah hingga sangat sulit.
- `assets/sources.js` memuat daftar pustaka dan tautan sumber.
- `assets/models.js` memuat parameter, persamaan, label grafik, dan langkah hitung kalkulator.
- `assets/formula-labs.js` memasangkan setiap rumus materi dengan penggeser input, visualisasi, dan perhitungan hasil.

Data pada simulasi dan soal bersifat ilustratif. Entri bibliografi RPS tercantum di halaman Referensi. Lisensi font tersedia bersama berkas font di `assets/`.

## Notasi, tema, dan gaya penjelasan

Persamaan dan simbol dikodekan dalam **Office Math Markup Language (OMML)**. Untuk merender notasi di browser, situs membentuk MathML dari XML OMML yang juga tersimpan sebagai anotasi pada setiap objek matematika. Tombol **Unduh Word (.docx)** menyertakan persamaan OMML yang dapat diedit di Word. Unduhan tersedia per bab dan untuk seluruh mata kuliah, termasuk latihan dan contoh kalkulator dengan nilai awal. Sintaks yang disalin ke Excel dan Google Sheets tetap berupa kode spreadsheet.

Pilihan **Bahasa bayi** memberi penjelasan sehari-hari di semua modul, petunjuk khusus pada setiap soal, dan bahasa yang lebih sederhana di kalkulator. Pilihan bahasa dan tema disimpan di browser. Setelan perangkat dipakai sebagai tema awal dan preferensi pengurangan gerak dihormati.

Font STIX Two Math dimuat lokal dengan lisensi yang disertakan di `assets/STIX-OFL.txt`. Pemetaan format matematika mengacu pada [dokumentasi Microsoft 365](https://learn.microsoft.com/en-us/office/math/mathml).

Teks antarmuka menggunakan susunan font Helvetica, Arial, Verdana yang dipakai pada [Paul’s Online Math Notes](https://tutorial.math.lamar.edu/Classes/DE/DE.aspx).
