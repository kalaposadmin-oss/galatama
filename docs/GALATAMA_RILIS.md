# GALATAMA — Rencana rilis dan uji pemain

**Pendamping GDD edisi 0.1 • 31 Desember 2026 • Demo v0.0.1 terbit; checklist pemain belum dijalankan**

Demo browser v0.0.1 terbit di https://kalaposadmin-oss.github.io/galatama/ dengan source di repo publik `kalaposadmin-oss/galatama`. Kotak di bawah tetap kosong karena uji internal terstruktur dan uji pemain belum dicatat. Gunakan salinan dokumen ini untuk setiap kandidat rilis. Nomor pekerjaan dapat dipakai sebagai judul tiket pengembangan.

## R1 / Prototipe pertama yang dapat dicoba

> Target v0.0.1 adalah satu lapak yang bisa langsung dimainkan. Pemain melempar, mengenali tanda, menyentak, melawan ikan, menerima hasil lalu mencoba lagi.

### Urutan pengerjaan

| ID | Pekerjaan | Selesai apabila |
| --- | --- | --- |
| P01 | Buat proyek GALATAMA mandiri, satu adegan kolam, kamera orang pertama dari mata pemancing, joran, tangan, senar dan air. | Satu tautan uji terbuka di HP mendatar dan laptop. Ujung joran serta titik umpan tampak jelas dari posisi pemancing. |
| P02 | Satu tombol aksi untuk tahan, lepas dan ketuk. Tambahkan kontrol arah sentuh, A/D, panah dan jeda. | Pemain bisa mengarahkan dengan dua ibu jari di HP dan dengan keyboard. Tekanan lama tidak dianggap sebagai sentakan. |
| P03 | Buat fase menunggu, riak, tipuan, sambaran sah, gagal dan coba lagi. | Pemain bisa membedakan cicipan dan sambaran dengan suara dimatikan. |
| P04 | Buat tarikan nila, arah, tegangan, kemajuan, indikator dan serok otomatis. | Menggulung terus bisa gagal di percobaan bebas. Menjaga tegangan bisa menghasilkan tangkapan. |
| P05 | Satukan animasi, bunyi, Pak Darto, hasil dan ulangi. Sediakan percobaan bebas di lapak yang sama. | Latihan terbantu sampai berhasil. Percobaan bebas memakai aturan nila tanpa pengaman tutorial. |

### Syarat uji internal

- [ ] Dari layar awal, satu ketukan membawa pemain ke lapak.
- [ ] Seluruh siklus bisa dimainkan dengan dua ibu jari atau keyboard.
- [ ] Tahan kiri/kanan di HP menggeser bidikan; melepas tombol langsung menghentikan geraknya. Pembatalan sentuhan tidak menjeda game.
- [ ] Kamera orang pertama menampilkan joran, tangan, senar dan sasaran tanpa menutupi riak atau tanda sambaran.
- [ ] Skenario dini, terlambat, terlalu tegang, terlalu kendur dan berhasil dapat diperlihatkan di percobaan bebas.
- [ ] Setelah gagal, penyebabnya jelas dan lemparan berikutnya bisa dimulai tanpa memuat ulang halaman.
- [ ] Tiga orang di luar pembuat diberi kesempatan mencoba. Sedikitnya dua dapat mendaratkan nila dalam percobaan bebas tanpa arahan lisan setelah latihan.

**Keputusan** — Jika belum lulus, perbaiki kontrol atau tanda yang membingungkan. Toko, ekonomi dan sepuluh lapak dapat menunggu. Tiga orang hanya membantu menemukan masalah awal.

## R2 / Pekerjaan menuju uji tertutup

### Target v0.1.0-alpha.1

Bangun setelah P01–P05 selesai. Gunakan aturan GDD dengan angka yang disimpan dalam konfigurasi. Nama tugas menunjukkan hasil yang harus bisa diperagakan.

| ID | Pekerjaan | Acuan GDD dan bukti selesai |
| --- | --- | --- |
| A01 | Profil dan simpan lokal | §16. Profil baru memperoleh 200 poin sekali. Muat ulang mempertahankan saldo dan versi. |
| A02 | Latihan dan peta | §03, §12. Lulus memberi 50 poin dan 20 XP sekali. Nila dan Mas sama-sama dapat dipilih. |
| A03 | Dua perilaku ikan | §04–06. Goyangan tipuan, waktu sentak, berat dan perlawanan sesuai kolam. |
| A04 | Santai dan hasil | §07, §10. Jual, lepas, rekor, XP dan penyelesaian hasil yang tertunda. |
| A05 | Toko dan tas | §11. Pembelian alat, stok umpan, pergantian slot, pelet gratis dan penolakan saldo kurang. |
| A06 | Masuk lomba | §07, §12. Level 5, biaya transparan, hitung mundur, 10 lapak berbeda dan durasi 300 detik aktif. |
| A07 | Lawan komputer | §09. Sembilan rival melewati simulasi yang sama. Skor berasal dari daftar tangkapan nyata dalam simulasi. |
| A08 | Papan skor dan hadiah | §08, §10. Tiga kategori, seri, rangkap, pengembalian, hadiah, XP dan satu saran. |
| A09 | Jeda dan pemulihan | §16. Jeda adil, pemulihan sesi terbayar, transaksi tunggal dan penanganan penyimpanan gagal. |
| A10 | Tampilan dan distribusi | §13–15. HP/laptop, suara opsional, nomor build, dukungan grafis rendah, tautan uji dan formulir masukan. |

### Bukti minimum sebelum mengundang pemain

- [ ] Semua A01–A10 dapat diperagakan. Simpan nomor build, tanggal dan commit yang sama untuk putaran uji ini.
- [ ] Jalankan kasus R3 dan R4 pada kandidat alpha. Catat perangkat dan bukti untuk setiap kegagalan.
- [ ] Tidak ada masalah yang memblokir permainan, merusak progres atau mengubah pembayaran. Coba satu sesi lima menit di HP nyata dan satu di laptop.
- [ ] Sediakan tautan uji terbatas, penjelasan penyimpanan lokal dan satu cara melaporkan masalah.

## R3 / Pemeriksaan kontrol dan lomba

Gunakan salinan profil uji dan simulasi yang bisa diulang dengan pola ikan tetap. Catat Lulus, Gagal atau Belum dijalankan untuk setiap baris. Gunakan hasil yang diharapkan ini untuk menguji build yang akan dibuat.

| ID | Tindakan penguji | Hasil yang diharapkan |
| --- | --- | --- |
| C01 | Profil baru, masuki latihan, ketuk terlalu awal, tunggu lewat 3 detik. | Tidak ada biaya. Tanda diulang, latihan dapat dilanjutkan. |
| C02 | Di kolam mas, pilih pola bertipuan dan tekan saat ujung joran kembali diam. | Gagal dini, terbaca alasannya. Lempar ulang tersedia setelah 1 detik. |
| C03 | Sentak pada batas 2,0 detik di Mas, lalu satu langkah simulasi lebih lambat. | Tepat batas diterima. Sesudahnya gagal terlambat. |
| C04 | Tahan Spasi sejak sentakan sampai fase melawan. Coba hal serupa di HP. | Tidak otomatis menggulung. Tekan ulang untuk mulai. |
| C05 | Senar standar di atas 90 selama 0,7 detik lalu pulih. Ulangi selama 0,8 detik. | Percobaan pertama selamat, kedua putus. Alat tidak hilang. |
| C06 | Biarkan tegangan di bawah 10 selama 2 detik. | Kail lepas. Pesan meminta menggulung lebih awal. |
| C07 | Pertahankan tegangan aman hingga kemajuan 100. | Serok dan timbangan muncul satu kali. |
| C08 | Putar layar atau pindah aplikasi saat menggulung. | Seluruh sesi dijeda. Input lama dilepas, jam dan AI ikut berhenti. |
| C09 | Simulasikan pendaratan pada 299,98 lalu 300,00 detik. | Hanya tangkapan pertama sah walau animasi timbang belum selesai. |
| C10 | Gunakan contoh tiga lapak di GDD §08, tujuh lapak lain kosong. | 07 menang Induk, 02 Prestasi, 05 Total Berat. |
| C11 | Dua induk sama berat, berbeda waktu. Lalu coba seluruh pembeda identik. | Lebih awal menang pada kasus pertama. Kedua peserta juara bersama pada kasus kedua. |
| C12 | Semua peserta kosong, kemudian coba satu peserta saja mendapat ikan. | Tidak ada juara pada kasus pertama. Peserta tunggal memimpin tiga kategori pada kasus kedua. |
| C13 | Matikan suara dan getaran. Aktifkan grafis rendah. | Tanda sah, peringatan kendur, putus, peluit dan hasil tetap bisa dibaca. |

## R4 / Pemeriksaan ekonomi dan penyimpanan

Profil pengujian dapat dibuat dengan saldo dan XP tertentu pada salinan internal. Gunakan mata uang poin. Semua nilai merupakan hasil yang diharapkan, belum merupakan laporan pelaksanaan.

| ID | Kondisi dan aksi | Hasil yang harus terlihat |
| --- | --- | --- |
| E01 | Buka profil baru, lulus latihan, lalu ulangi dan muat ulang. | 250 poin, 20 XP. Kedua kolam tetap terbuka. |
| E02 | Jual 8 nila seberat 650 gram per ekor setelah E01. | 362 poin, 100 XP, level 5 dan lomba terbuka. |
| E03 | Lepas ikan santai 650 gram lalu buka kembali hasilnya. | +10 XP sekali, tanpa uang penjualan. Tidak dapat dijual sesudah dilepas. |
| E04 | Beli joran 250 dari saldo 362 dengan ketukan ganda. | Tersisa 112 dan satu joran. Tombol berubah menjadi Pasang. |
| E05 | Pakai roti terakhir, batalkan saat membidik, lalu benar-benar lempar ke air. | Stok berkurang hanya saat menyentuh air. Lemparan berikutnya memakai pelet gratis. |
| E06 | Mulai dengan 44 poin lalu coba dengan 45 poin, level 5. | Yang pertama ditolak dengan kekurangan 1 poin. Yang kedua bisa mulai dan saldo menjadi 0. |
| E07 | Mulai dengan 45, aktif tiga kali tetapi terlambat kurang dari satu detik tiap kali. Selesai tanpa ikan. | Saldo 45, XP +30. Dapat langsung mendaftar lagi. |
| E08 | Mulai dengan 200, 6 ekor sah, selesai aktif tanpa gelar. Muat ulang dua kali. | Saldo 230, XP +90. Tidak ada pengulangan hadiah. |
| E09 | Mulai dengan 200, 3 ekor sah dan ketiga gelar. | Saldo 465, XP +60. Bonus juara berjumlah 250 poin. |
| E10 | Masuk dengan 200 lalu keluar sukarela, atau selesai tanpa satu pun input. | Kedua kasus menyisakan 155. Tidak ada hadiah atau XP lomba. |
| E11 | Muat ulang di tengah sesi lalu pulihkan. Ulangi dengan sesi rusak yang punya bukti pembayaran. | Lanjut tanpa penagihan kedua. Sesi rusak mengembalikan 45 satu kali. |
| E12 | Simulasikan ruang simpan penuh dan dua tab terbuka. | Saldo tidak diduplikasi. Tampilkan masalah dan sediakan latihan sementara. |
| E13 | Bandingkan stok, skor, XP dan catatan saat lomba selesai. | Umpan santai tetap utuh. Ikan lomba tidak dapat dijual. Saldo sesuai buku transaksi. |

## R5 / Uji pemain selama 20 menit

### Siapa dan bagaimana

Undang 10 pemain untuk putaran awal, misalnya lima orang yang jarang mancing dan lima penghobi. Usahakan minimal enam peserta menggunakan HP fisik termasuk perangkat kelas menengah. Catat jenis perangkat dan browser tanpa meminta data identitas pribadi. Ini uji kecil untuk menemukan hambatan, bukan survei populasi.

**Kalimat pembuka untuk penguji** — “Coba mulai dari awal, tangkap ikan, lalu ikuti lomba kalau sudah bisa. Pilih sendiri alat dan kolamnya. Kalau bingung, ceritakan apa yang sedang kamu cari.” Amati tanpa membetulkan lebih dulu. Catat bila seseorang perlu dibantu.

| Bagian | Apa yang diamati |
| --- | --- |
| Menit 0–2 | Waktu dari tombol Mulai aktif ke lemparan pertama dan pendaratan pertama. |
| Menit 2–8 | Perbedaan riak, tipuan dan sambaran. Apakah pemain melepas gulungan saat tegangan tinggi? Catat lemparan ulang sukarela. |
| Menit 8–15 | Cara menemukan kolam, toko, jual ikan, XP dan biaya daftar. Bila belum sampai lomba, catat kegagalan akses dan berikan profil uji level 5. |
| 5 menit terakhir | Selesaikan satu sesi penuh. Minta pemain membaca juara, saldo, lalu memilih tindakan berikutnya. Beri tambahan waktu untuk wawancara bila perlu. |

### Pertanyaan setelah bermain

1. Apa yang membuatmu yakin sudah waktunya menyentak?
2. Kalau senar sering putus, apa yang akan kamu coba?
3. Bagaimana orang yang mendapat tiga ikan bisa mengalahkan orang dengan delapan ikan?
4. Berapa biaya untuk main lagi? Berapa poin yang kamu dapat atau kehilangan?
5. Bagian mana yang ingin langsung kamu ulang dan bagian mana yang ingin kamu lewati?

### Catatan untuk disalin per orang

| Data | Isian |
| --- | --- |
| Kode penguji, kebiasaan mancing, perangkat, browser, versi build | … |
| Detik ke lempar pertama / ikan pertama / menit hingga lomba | … / … / … |
| Gagal dini / terlambat / putus / kendur / perlu bantuan | … / … / … / … / … |
| Masuk lomba sendiri atau profil bantuan / selesai / lempar ulang sukarela | … / … / … |
| Memahami gelar dan saldo / nilai keseruan 1–5 / komentar asli | … / … / … |

## R6 / Keputusan rilis dan pemulihan

### Kriteria usulan v0.1.0 untuk uji publik

| Bidang | Syarat lanjut |
| --- | --- |
| Mulai | Sedikitnya 8 dari 10 melempar dalam 30 detik. Sedikitnya 8 dari 10 mendaratkan ikan dalam 90 detik tanpa bantuan lisan. |
| Kesenangan | Sedikitnya 7 dari 10 dengan sukarela melempar lagi di luar latihan. Median nilai keseruan sedikitnya 4 dari 5. |
| Akses dan lomba | Sedikitnya 7 dari 10 masuk lomba dalam 15 menit dengan profil sendiri. Sedikitnya 8 dari 10 menyelesaikan lomba, termasuk yang dibantu masuk. |
| Kejelasan | Sedikitnya 8 dari 10 dapat menjelaskan selisih Induk dan Prestasi serta biaya main lagi. |
| Perangkat | Satu sesi penuh pada HP Android, satu pada iPhone dan satu pada laptop. Catat model, browser dan grafis. Target median 30 FPS atau lebih pada HP uji dengan pengaturan rendah. |
| Konsistensi | Pemeriksaan R3 dan R4 lulus. Tidak ada kegagalan kritis atau besar yang tersisa. |

**Kritis** mencakup permainan tidak dapat dibuka, progres rusak, saldo atau juara salah. **Besar** mencakup tombol inti tidak dapat dijangkau atau hambatan yang menghentikan alur biasa. Perbaiki keduanya sebelum membuka uji publik. Jika sasaran pengalaman belum tercapai, ulangi uji tertutup setelah perbaikan. Catat data yang belum ada sebagai Belum diuji.

### Daftar periksa rilis

- [ ] Simpan commit dan tag kandidat, konfigurasi angka, versi skema, daftar aset beserta izin, serta paket hasil build yang bisa dipulihkan.
- [ ] Catat URL, dukungan perangkat, perubahan, keterbatasan dan tempat laporan masalah. Beri label Uji Publik dan jelaskan penyimpanan lokal.
- [ ] Setelah terbit, periksa kembali akses, latihan, satu penjualan, pemulihan dan lomba dari tautan tujuan. Catat waktu dan pelaksana.
- [ ] Bila terjadi masalah kritis, hentikan awal sesi berbayar baru, kembalikan build stabil yang kompatibel atau tutup sementara bila belum ada versi stabil. Pertahankan data pemain.

### Format hasil akhir putaran

**Build / commit / tanggal / penanggung jawab** — …  
**Peserta / perangkat / hasil tiap indikator** — …  
**Kendala utama / langkah reproduksi / dampak / penanggung jawab** — …  
**Keputusan dan alasan** — lanjut uji publik / ulang alpha / perbaiki prototipe.  
**Perubahan GDD yang disepakati** — bagian, nilai lama, nilai baru, alasan dan versi berlaku.
