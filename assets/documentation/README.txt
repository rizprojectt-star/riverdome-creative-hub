CARA MENAMBAH DOKUMENTASI PER PROGRAM

1. Pilih folder edukasi, digital, atau event.
2. Salin foto ke subfolder foto/ atau video ke subfolder video/.
   Gunakan MP4 (H.264/AAC) atau WebM untuk video agar mudah diputar.
3. Buka media.js pada folder program yang sama di VS Code atau Notepad.
4. Tambahkan entri di antara [ dan ] pada daftar yang tersedia. Contoh:

    {
        type: 'video',
        title: 'Workshop Kreatif',
        src: 'video/workshop.mp4'
    },
    {
        type: 'foto',
        title: 'Suasana Workshop',
        src: 'foto/workshop.jpg'
    },

5. Simpan media.js dan refresh halaman dokumentasi program (Ctrl+F5).
   Nama file pada src harus sama persis dengan file di folder.
   Opsional: tambahkan poster: 'foto/poster.jpg' pada entri video.

Video tidak akan muncul di homepage atau program lain. Browser tidak dapat
mendaftarkan file baru otomatis dari folder lokal, sehingga media.js perlu diedit.
Galeri publik hanya dapat melihat media yang terdaftar. Penambahan media dilakukan oleh pengelola yang memiliki akses ke file website.
Jika website di-hosting, unggah ulang file media dan media.js yang berubah.

Untuk mengganti foto pilihan di homepage, lihat folder pilihan/README.txt.
Foto pilihan tidak diambil otomatis dari galeri program.
