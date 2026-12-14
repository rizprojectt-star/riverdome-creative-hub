RIVERDOME CREATIVE HUB — LIGHT MPA

1. Ekstrak seluruh ZIP. Jangan pindahkan index.html sendirian.
2. Buka index.html dengan browser modern (Chrome, Edge, Firefox, Safari).
3. Alternatif untuk pengujian lokal: buka terminal pada folder ini,
   jalankan python -m http.server 8000, lalu buka http://localhost:8000.
4. Untuk publikasi statis, unggah seluruh isi folder ke root hosting.

Arsitektur: 19 dokumen HTML5 independen, CSS bersama di assets/style.css,
JavaScript standar ES2017+ di assets/main.js, ilustrasi SVG lokal.
Navigasi menggunakan href dan perpindahan dokumen asli, tanpa client-side router.
Tidak ada framework, CDN, font eksternal, atau kebutuhan npm.

Fitur: navigasi responsif, pencarian dan filter program, halaman detail,
form penyusunan pesan, ekspor TXT, salin pesan (jika clipboard diizinkan),
penyimpanan draf opsional, animasi dengan dukungan reduced-motion.

Batasan: ilustrasi aktivitas adalah konsep visual, program belum resmi,
tidak ada backend, akun member, email pengiriman, database atau pembayaran.
Form tidak mengirim pesan. Penyimpanan lokal bergantung pada browser dan origin.
Untuk produksi: gunakan HTTPS, backend validasi, kebijakan privasi resmi,
logo final, informasi kontak resmi, dan pengujian lintas browser.

HERO EMBOSS EDITION
Logo transparan di assets/riverdome-emboss.png.
Hero merespons pointer dan klik/tap; animasi dinonaktifkan jika reduced motion aktif.
Tidak memerlukan server atau pustaka eksternal untuk efek logo.

Brand update: navbar menggunakan logo dome emboss; footer dan favicon menggunakan SVG monokrom. Hero emboss interaktif tetap sama.

CREATIVE ACTIVITIES UPDATE
Enam kategori: Education, Creative Activities, Workshop, Events, Festivals, Community.
Halaman detail independen; contoh kegiatan merupakan rancangan, bukan jadwal resmi.
Tiga halaman divisi lama diganti dengan halaman kategori aktivitas.

PROGRAM CATEGORIES UPDATE
Section 02: Programs & Experiences (Edukasi, Digital, Event).
Section 03: Our Creative Activities (enam aktivitas lama).
Halaman Program, filter, dan formulir kolaborasi mengikuti kategori baru.

Update: logo emboss Edukasi, Digital, dan Event dari aset asli dengan alpha transparan.

DOCUMENTATION PER PROGRAM
Homepage menampilkan tiga slot foto dokumentasi pilihan.
documentation.html menampilkan tiga pintu kategori.
Video hanya dimuat dan diputar pada halaman dokumentasi program.
Buka documentation-edukasi.html, documentation-digital.html, atau documentation-event.html.
Setiap halaman punya filter Semua / Foto / Video dan viewer HTML5.
Panduan menambahkan media: assets/documentation/README.txt.
Galeri publik hanya untuk melihat foto dan video. Tidak ada tombol Choose Files atau pratinjau lokal.
Tidak ada upload permanen atau database. Perubahan file dan manifest perlu dipublikasikan ulang jika menggunakan hosting.

DOKUMENTASI PILIHAN HOMEPAGE
Ganti tiga file JPG di assets/documentation/pilihan/ dengan foto pilihan.
Nama file tetap foto-01.jpg, foto-02.jpg, foto-03.jpg.
Panduan: assets/documentation/pilihan/README.txt.

COMMUNITY & COLLABORATION HUB
Halaman community.html, style khusus assets/community.css.
Panduan logo mitra dan foto: assets/community/README.txt.
