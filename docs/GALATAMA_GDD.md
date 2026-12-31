# GALATAMA — Game Design Document

**Dokumen desain edisi 0.1 • 31 Desember 2026 • Bahasa Indonesia**

Game memancing 3D mandiri untuk HP dan laptop. Dokumen kerja untuk pemilik produk, desainer, seniman 3D, pengembang, dan penguji. Target versi pertama yang dapat dibagikan kepada penguji adalah v0.1.0-alpha.1.

## 01 / Arah permainan dan batas rilis

> Pemain baru bisa melempar kail dalam 30 detik. Setelah satu pertandingan, ia tahu apa yang ingin dicoba pada lemparan berikutnya.

**Status sekarang.** Demo browser v0.0.1 tersedia di [live preview](https://kalaposadmin-oss.github.io/galatama/) dan source-nya ada di repo publik `kalaposadmin-oss/galatama`. Cakupan aktualnya satu lapak, satu nila, latihan dan putaran memancing yang dapat diulang. Uji pemain terstruktur, akun daring, ekonomi lengkap, dan kerja sama kolam belum tersedia. GALATAMA berdiri sendiri, terpisah dari Desa Emmaus.

### Cara membaca keputusan

- **Arah disepakati** meliputi prinsip 80% fun, 20% strategi, suasana galatama Indonesia, latihan, pilihan kolam bertingkat, poin dan XP, tiga jalur kemenangan, serta kegiatan jangka panjang.
- **Usulan awal** mencakup angka, syarat pembukaan, harga, keseimbangan, pilihan teknologi dan pembagian versi. Tim boleh memulai dari angka ini dan mencatat perubahan setelah melihat pemain mencobanya.
- **Lanjutan** menandai fitur di luar uji pertama. Aturan tiap kolam di sini adalah aturan permainan fiktif. Panitia di dunia nyata dapat menerapkan ketentuan berbeda.

### Apa yang akan dibuat

| Tahap | Pengalaman yang dituju | Tanda siap naik tahap |
| --- | --- | --- |
| v0.0.1 • Prototipe | Satu lapak latihan, satu nila, lempar sampai serok, gagal dan coba lagi. | Pemain memahami kapan menyentak dan kapan melepas gulungan. |
| v0.1.0-alpha.1 • Uji tertutup | Latihan, dua kolam Tingkat 1, santai dan lomba 5 menit dengan 9 lawan komputer, toko kecil, hasil tersimpan. | Pemain bisa memancing, ikut lomba, melihat hasil, belanja dan kembali bermain. |
| v0.1.0 • Rilis uji publik | Cakupan alpha yang sudah diperbaiki, tautan stabil, bantuan dan saluran masukan. | Lulus syarat teknis dan uji pemain di GALATAMA_RILIS.md. |

**Pertanyaan utama uji pertama** — Apakah pemain secara sukarela melempar lagi setelah merasakan tarikan, termasuk sesudah gagal? Jumlah fitur tambahan mengikuti jawaban pertanyaan ini.

## 02 / Siapa yang bermain dan apa yang mereka lakukan

### Pengalaman yang dijanjikan

**Pemain awam** cukup menekan satu tombol aksi yang berganti fungsi. **Penghobi** bisa memilih umpan, mengganti senar dan membaca tarikan. **Pemain kompetitif** bisa mengubah sasaran di tengah pertandingan sesuai sisa waktu dan posisi lawan. Ketiganya berbagi aturan yang sama.

Prinsip 80/20 mengatur beban perhatian pemain. Pengaturan otomatis langsung menghasilkan satu set alat yang layak. Pemain yang ingin bereksperimen dapat membuka rincian. Angka itu tidak mengukur peluang menang atau besarnya pengaruh keberuntungan.

### Satu sesi dari sudut pandang pemain

| Saat | Apa yang terlihat | Keputusan pemain |
| --- | --- | --- |
| Pertama datang | Pak Darto memberikan set pinjaman. Kamera sudah menghadap air. | Ketuk Mulai lalu tahan Lempar. |
| Ikan mendekat | Riak kecil dan ujung joran bergoyang. | Tunggu sampai senar tertarik jelas. |
| Ikan menyambar | Bunyi singkat, ujung joran menekuk, tombol Sentak menyala. | Ketuk sekali. |
| Ikan melawan | Joran melengkung, penunjuk tegangan bergerak dan ikan berbelok. | Gulung ketika aman. Lepas ketika tegang. |
| Berhasil | Serok bergerak, timbangan berhenti, rekor diperbarui. | Lempar lagi atau kembali ke peta. |
| Setelah latihan | Dua kolam terbuka. Masing-masing punya satu kalimat pembeda. | Pilih nila atau mas. |
| Setelah lomba | Tiga kategori, selisih dari juara, perubahan saldo dan satu saran. | Ulangi, buka toko atau berhenti. |

### Ritme dan alasan untuk kembali

- Satu lemparan memberi kesempatan memperbaiki waktu sentak atau kendali senar. Target tangkapan biasa sekitar 15–40 detik, termasuk waktu menunggu.
- Satu lomba memberi keputusan taktis. Tertinggal satu ekor dengan sisa 25 detik membuat ikan kecil menarik. Jika tertinggal jauh, peluang mengejar induk masih terbuka.
- Dalam beberapa kunjungan, pemain mengejar rekor per kolam, membeli alat yang benar-benar terasa bedanya, lalu mengoleksi penampilan. Tidak ada kewajiban masuk harian.

**Batas kerumitan** — Setiap layar menonjolkan satu tindakan utama. Jika bantuan lebih panjang dari satu kalimat, pindahkan ke menu bantuan.

## 03 / Latihan dan perjalanan pemain baru

### Latihan di Tirta Desa

Latihan selalu gratis, dapat diulang, memakai alat pinjaman dan tanpa hitung mundur lomba. Pak Darto mengajarkan satu keterampilan per momen. Kamera otomatis mengarah ke lapak. Tombol aksi tetap di kanan bawah.

| Langkah | Kalimat Pak Darto | Aturan dan kelulusan |
| --- | --- | --- |
| Lempar | “Tahan sebentar, lepas di lingkaran air.” | Percobaan pertama selalu mencapai air. Bantu mengarahkan lemparan. |
| Baca tanda | “Riak kecil dulu. Tunggu joran menunduk.” | Perlihatkan satu goyangan kecil selama 0,6 detik. Menekan terlalu awal memberi petunjuk tanpa penalti. |
| Sentak | “Sekarang, sentak!” | Beri 3 detik. Jika lewat, ulangi tanda dalam 2 detik tanpa perlu melempar kembali. |
| Gulung | “Tahan Gulung. Lepas saat senar mulai tegang.” | Satu tarikan pendek dibuat jelas. Tegangan berhenti di batas aman sampai pemain melepas tombol. |
| Serok | “Nah, sudah dekat. Kita serok!” | Angkat otomatis, tampilkan berat, lalu berikan bonus kelulusan satu kali. |

### Sesudah ikan pertama

**Kelulusan** terjadi setelah ikan latihan sah didaratkan. Buka Tingkat 1 dan dua kolam sekaligus. Simpan hadiah dan status lulus dalam satu transaksi. Jika pemain memuat ulang saat latihan, ulangi langkah dari lempar tanpa mengulang hadiah yang pernah diberikan.

- **Kolam Nila** menawarkan sambaran jelas dan tarikan pendek. Misi opsionalnya mendaratkan tiga nila.
- **Kolam Mas** mengajarkan sabar. Misi opsionalnya mendaratkan seekor mas setelah melewati satu gerakan tipuan tanpa sentakan dini.
- Pemain bebas pindah kolam. Misi memberikan tanda selesai di peta. Tidak ada kewajiban menuntaskan keduanya untuk masuk lomba.

### Bantuan yang muncul ketika diperlukan

Setelah dua kegagalan berturut-turut dengan penyebab sama, tawarkan **Coba latihan singkat**. Kembali ke lapak latihan dengan skenario yang relevan. Saat lomba, tampilkan saran di hasil akhir agar jam pertandingan tetap adil. Pemain berpengalaman dapat mempercepat petunjuk dan tetap menyelesaikan satu tangkapan latihan.

**Target uji** — Dalam 90 detik pertama, pemain awam sudah pernah melihat tanda mendekat, menyentak, melepas gulungan, dan mendaratkan ikan.

## 04 / Kontrol dan urutan satu lemparan

### Pemetaan kontrol

| Aksi | HP | Laptop | Perilaku |
| --- | --- | --- | --- |
| Lempar | Tahan lalu lepas tombol utama | Tahan dan lepas Spasi atau klik utama | Isi tenaga, lepaskan untuk melempar. |
| Sentak | Ketuk di posisi yang sama | Tekan Spasi atau klik baru | Hanya tekanan baru yang berlaku. |
| Gulung | Tahan tombol utama | Tahan Spasi atau klik | Lepaskan untuk meredakan tegangan. |
| Arah | Panah kiri atau kanan | A/D atau panah | Arahkan lemparan atau lawan arah lari ikan. |
| Jeda | Ikon jeda | Esc | Berhenti bersama jam, ikan dan AI selama main lokal. |

Gunakan jempol kiri untuk arah dan kanan untuk aksi. Setelah sentakan, minta pemain melepas tombol sebelum mulai menggulung. Abaikan pengulangan tombol dari sistem operasi. Saat sentuhan dibatalkan, jendela kehilangan fokus atau layar berputar, lepaskan semua input dan jeda. Minta satu ketukan untuk lanjut.

### Aturan transisi

| Keadaan | Berpindah ketika | Hasil |
| --- | --- | --- |
| Siap → membidik | Tekan aksi, tenaga penuh dalam 1,2 detik lalu tetap penuh. | Panah mengubah arah dalam batas lapak. |
| Membidik → menunggu | Lepas. Tekanan singkat tetap memberi jarak minimal 25%. | Umpan jatuh, lingkaran sasaran hilang. |
| Menunggu → mendekat | Waktu tunggu habis. | Riak selama 1–3 detik, lalu nol atau satu gerakan tipuan sesuai kolam. |
| Mendekat → menyambar | Senar tertarik jelas. | Mulai batas waktu sentak saat isyarat benar muncul. |
| Menyambar → melawan | Tekanan baru masuk tepat waktu. | Mulai simulasi tarikan dan penggulungan. |
| Melawan → didaratkan | Kemajuan mencapai 100 sebelum batas gagal. | Serok otomatis. Catat satu tangkapan. |
| Gagal atau berhasil → siap | Hasil ditampilkan. | Ketuk untuk lanjut atau kembali otomatis setelah 2 detik saat lomba. |

**Gagal di luar latihan.** Menyentak sebelum tanda sah atau melewatkan batas waktu mengakhiri lemparan. Tampilkan alasan, lalu izinkan mencoba lagi setelah 1 detik. Menarik kembali umpan sebelum ada tanda tersedia lewat tindakan sekunder saat santai.

## 05 / Membaca air dan mengendalikan tarikan

### Model awal yang dapat langsung dibuat

Gunakan waktu simulasi dalam detik. Hitung perubahan tiap langkah tetap 1/60 detik. Kecepatan animasi layar tidak boleh memengaruhi keberhasilan. Semua angka di bagian ini merupakan bahan penyesuaian.

**Lemparan.** Tampilkan satu area riak sasaran dalam jangkauan alat awal. Lemparan dekat sasaran mengurangi waktu tunggu 1 detik. Di luar sasaran tetap bisa mendapat ikan. Jarak terjauh tidak menjamin ikan terbesar. Setelah umpan jatuh, pilih berat dan pola ikan sesuai tabel kolam. Pertahankan hasil sampai akhir lemparan.

**Sambaran.** Goyangan tipuan berupa getar pendek yang kembali diam. Tanda sah memadukan tekukan joran yang menetap, senar menegang, tanda seru, dan perubahan tombol. Audio dan getar bersifat tambahan. Terima input jika waktu tekanan berada dalam rentang sejak tanda sah hingga tepat batas akhir.

### Tarikan sesudah kail terkait

Mulai dengan tegangan 40 dan kemajuan 0, masing-masing berskala 0–100. Ikan bergantian melawan dan beristirahat. Nilai tabel menunjukkan perubahan per detik sebelum pengaruh alat.

| Keadaan ikan | Gulung ditahan | Gulung dilepas | Kemajuan saat ditahan |
| --- | --- | --- | --- |
| Melawan | Tegangan +30 | Tegangan −12 | +3 per detik |
| Beristirahat | Tegangan +5 | Tegangan −24 | +14 per detik |

- Saat ikan lari ke kanan, arahkan joran ke kiri dan sebaliknya. Arah benar mengurangi tambahan tegangan saat menggulung melawan sebesar 8 per detik. Tanpa arah tetap mungkin menang.
- Saat dilepas, kemajuan tetap. Batasi tegangan dan kemajuan ke 0–100. Kemajuan bertambah hanya pada tegangan 10–90. Pada tegangan rendah, tahan kembali untuk mengencangkan.
- Tampilkan **Kendur** di bawah 10, **Aman** pada 10–75, **Hati-hati** di atas 75 hingga 90, **Lepas** di atas 90. Padukan warna dengan kata dan penunjuk.
- Tegangan di atas 90 selama 0,8 detik berturut-turut memutus senar. Di bawah 10 selama 2 detik berturut-turut melepas kail. Pulihkan penghitung saat kembali ke batas aman masing-masing. Jika gagal dan berhasil bersamaan, hitung kegagalan dahulu.

**Serok.** Kemajuan 100 dianggap sudah didaratkan sebelum animasi serok. Ikan yang lepas tidak menghilangkan alat permanen.

## 06 / Kolam dan perilaku ikan

### Cakupan uji tertutup

| Parameter | Tirta Desa | Kolam Nila | Kolam Mas |
| --- | --- | --- | --- |
| Fungsi | Latihan | Tingkat 1 | Tingkat 1 |
| Penghuni | Nila latihan | Nila | Ikan mas |
| Berat game | 0,65 kg tetap | 0,30–1,80 kg | 0,60–4,00 kg |
| Tunggu dasar | 2 detik | 3–6 detik | 4–8 detik |
| Tipuan | Satu, dibantu | Tidak ada | Satu pada 40% lemparan |
| Waktu sentak | 3 detik | 2,5 detik | 2,0 detik |
| Melawan | 1,5 detik | 1–2 detik | 1,5–2,5 detik |
| Istirahat | 4 detik | 3–4 detik | 2–3 detik |
| Umpan cocok | Pinjaman | Roti | Pelet pandan |
| Babon di game | Tidak ada | Mulai 1,50 kg | Mulai 3,00 kg |

**Berat dan peluang.** Setiap lemparan valid di kolam pemula berakhir dengan kesempatan sentak. Untuk prototipe, peluang kelas babon 10% per kesempatan di luar latihan. Pilih berat secara merata dalam kelas, kelipatan 10 gram. Batas bawah babon termasuk dalam kelas babon. Kelas biasa berakhir 10 gram sebelum batas itu. Simpan gram bulat, tampilkan dua angka desimal dalam kg.

**Perilaku.** Variasikan durasi dalam rentang tabel dan pilih kiri atau kanan di awal tiap tarikan. Beri isyarat gerak air 0,4 detik sebelumnya. Babon memperpanjang setiap fase melawan 0,5 detik dan melakukan satu perlawanan terakhir saat pertama melewati kemajuan 80. Beri isyarat yang sama, lalu mulai satu fase melawan baru sesudah isyarat. Pemain bisa mengantisipasinya.

### Aturan lokal dan strategi

Kedua kolam Tingkat 1 mengizinkan satu joran aktif, satu kail dan umpan yang tersedia di toko awal. Gunakan teknik dasaran tanpa pelampung. Batasi arah lempar ke wilayah lapak sendiri. Sentakan yang sah otomatis mengenai mulut ikan. Pemain melihat aturan sebelum mulai.

**Implikasi** — Lomba di satu kolam menggunakan spesies dan tabel peluang yang sama untuk semua peserta. Rekor berat selalu menyertakan kolam dan spesies. Pemain nila tidak dibandingkan langsung dengan pemain mas dalam papan berat.

## 07 / Mode santai dan lomba reguler

### Mancing santai

Bebas waktu dan biaya masuk. Pemain dapat memakai pelet dasar tanpa batas. Sesudah ikan didaratkan, berat dan XP langsung tercatat. Pemain memilih **Jual** atau **Lepas**. Hanya Jual menambah poin. Di luar latihan, simpan pilihan yang belum diselesaikan sehingga memuat ulang tidak menggandakan hasil. Tutup keputusan sebelum melempar kembali.

### Galatama reguler

| Tahap | Aturan versi uji |
| --- | --- |
| Daftar | Level 5, sudah lulus latihan, saldo sekurangnya 45 poin. Pilih Kolam Nila atau Kolam Mas. Tampilkan aturan, biaya dan hadiah sebelum konfirmasi. |
| Siap | Tawarkan set otomatis. Undi 10 lapak unik bagi pemain dan 9 lawan komputer. Semua lapak setara dalam jangkauan dan peluang ikan. |
| Mulai | Potong biaya satu kali ketika sesi tersimpan dan hitung mundur 3 detik dimulai. Semua mulai dari nol setelah aba-aba. |
| Bertanding | Waktu aktif 300 detik. Tekan papan skor untuk melihat tiga kategori tanpa menghentikan waktu. Jeda lokal menghentikan seluruh simulasi. |
| Timbang | Tiap ikan sah tercatat otomatis dalam gram dan dilepas. Tambahkan skor dan tampilkan perubahan posisi. Penimbangan tidak menunggu tombol konfirmasi. |
| Peluit akhir | Hanya tangkapan dengan waktu pendaratan kurang dari 300 detik yang sah. Ikan masih melawan saat peluit tidak dihitung. Animasi timbang boleh selesai sesudah peluit. |
| Hasil | Tampilkan juara setiap kategori, rekap pribadi, rincian poin dan XP, serta satu kiat. Sediakan Main Lagi, Toko dan Peta. |

**Aturan tercetak sebelum mulai** — “5 menit • 10 lapak • 45 poin termasuk umpan. Ikan harus masuk serok sebelum peluit. Selesaikan sesi dengan minimal 3 lemparan aktif untuk menerima 45 poin.”

### Gangguan dan pengunduran diri

Jika tab ditutup saat lomba, lanjutkan dari catatan terakhir dengan jam lokal dijeda. Jika memilih Keluar, minta konfirmasi bahwa biaya tetap terpakai dan hadiah lomba gugur. Jika permainan gagal memulihkan pertandingan yang sudah dibayar karena data sesi rusak, kembalikan biaya satu kali berdasarkan bukti transaksi. Tetap sediakan kolam gratis.

## 08 / Penimbangan, juara dan seri

Setiap ikan sah memiliki nomor tangkapan unik, sesi, peserta, lapak, spesies, berat dalam gram dan waktu pendaratan. Satu ikan menambah jumlah satu ekor dan berat total. Perbarui rekor induk bila ikan ini lebih berat. Setiap peserta otomatis bersaing dalam tiga kategori.

| Kategori | Urutan penentuan juara | Bonus poin |
| --- | --- | --- |
| Induk | Ikan tunggal terberat, lalu siapa yang lebih dahulu mendaratkan berat tersebut. | 100 |
| Prestasi | Ekor terbanyak, lalu total gram terbesar, lalu waktu mencapai jumlah akhir lebih awal. | 75 |
| Total Berat | Jumlah gram tertinggi, lalu induk terbesar, lalu waktu mencapai berat akhir lebih awal. | 75 |

Jika seluruh pembeda kategori identik sampai langkah simulasi yang sama, berikan juara bersama dan bonus penuh kepada masing-masing. Abaikan peserta tanpa tangkapan sah. Bila seluruh peserta kosong, umumkan “Belum ada ikan sah”. Satu peserta dapat meraih lebih dari satu gelar. Semua bonus juara dapat dijumlahkan sesuai syarat keaktifan di bagian 10.

**Babon** adalah kelas ukuran ikan di kolam tersebut. **Induk** adalah gelar untuk tangkapan tunggal terberat dalam lomba. Ikan biasa bisa menang Induk jika tidak ada ikan yang lebih berat. Tambahkan lencana Babon tanpa menggandakan berat atau poin.

### Contoh akhir lomba di Kolam Mas

| Lapak | Ekor sah | Total | Terbesar | Hasil |
| --- | --- | --- | --- | --- |
| 07 • Pemain | 3 | 6,20 kg | 3,80 kg | Induk |
| 02 • Pak Darto | 8 | 8,40 kg | 1,60 kg | Prestasi |
| 05 • Mas Joko | 6 | 11,10 kg | 2,70 kg | Total Berat |

Tujuh lapak lainnya dalam contoh ini tidak melampaui ketiga pemimpin. Jika lapak 07 membayar 45 poin dan menyelesaikan tiga lemparan aktif, ia menerima 45 + 15 + 100 = 160 poin. Hasil bersih setelah biaya adalah **115 poin**.

**Papan skor** — Selama bermain, tampilkan satu kategori terpilih beserta satuannya. Pemain dapat menggantinya. Saat memimpin, tampilkan selisih dari posisi kedua. Saat tertinggal, tampilkan target terkecil untuk melampaui pemimpin. Nilai seri masih mengikuti tabel.

## 09 / Lawan komputer yang bisa dipahami

### Sembilan peserta dengan kecenderungan berbeda

| Gaya | Jumlah | Keputusan yang disimulasikan |
| --- | --- | --- |
| Pemburu Prestasi | 3 | Memakai umpan cocok dan segera melempar lagi. Kadang menyentak terlalu awal. |
| Pemburu Induk | 3 | Memprioritaskan kendali saat ikan melawan kuat. Lebih sabar menggulung pada tegangan tinggi. |
| Pengejar Total | 3 | Menjaga ritme. Memilih cara aman saat ada risiko putus dan segera menggulung ketika tarikan melemah. |

AI mengikuti urutan yang sama dengan pemain. Pilih berat ikan dari tabel kolam yang sama. AI mengetahui fase tarikan dan tanda sambaran yang terlihat. Sembunyikan angka berat sampai timbang. Pengetahuan, reaksi dan jeda antarlemparan membedakan lawan. Jangan membuat skor lawan melonjak karena pemain unggul.

### Parameter awal untuk perancang

| Parameter | Prestasi | Induk | Total |
| --- | --- | --- | --- |
| Jeda persiapan sesudah kartu hasil | 0,5–1,0 dtk | 1,5–2,5 dtk | 1,0–1,5 dtk |
| Peluang tertipu jika ada tipuan | 30% | 10% | 20% |
| Peluang melewatkan sambaran sah | 15% | 10% | 15% |
| Lepas gulungan saat melawan | Tegangan 80 | Tegangan 65 | Tegangan 72 |
| Mulai menggulung kembali | Di bawah 55 | Di bawah 40 | Di bawah 50 |
| Peluang memilih arah benar per tarikan | 55% | 80% | 65% |

Jika tidak meleset, respons lawan terjadi pada 25–85% jendela waktu sentak. Lawan terlambat mengubah keputusan gulung 0,15–0,45 detik. Semua menggunakan alat yang diizinkan dan umpan standar lomba. Variasikan akurasi lempar melalui peluang mengenai sasaran sebesar 50% untuk seluruh gaya pada uji awal.

**Perasaan berada di kolam** — Tampilkan pemancing di lapak lain, joran mereka bergerak ketika ada hasil, dan pengumuman singkat ketika induk berganti. Contoh teks panitia, “Lapak 07 naik! Induk baru 3,80 kilogram.” Antarpengumuman beri jeda 8 detik. Gabungkan perubahan berikutnya dan prioritaskan hasil pemain.

**Catatan evaluasi** — Jika pemain pemula selalu kalah telak, periksa median tangkapan AI, lama tarikan, keterbacaan tanda, dan waktu persiapan. Sesuaikan parameter secara terbuka antarversi.

## 10 / Ekonomi poin, hadiah dan biaya bermain

> Poin adalah mata uang virtual yang bisa dibelanjakan. XP mengukur pengalaman dan selalu tersimpan ketika pemain berbelanja. Keduanya tak dapat diuangkan.

### Pendapatan dan pengeluaran versi alpha

| Peristiwa | Dampak poin | Dampak XP |
| --- | --- | --- |
| Membuat profil lokal | +200 satu kali | 0 |
| Menyelesaikan latihan pertama | +50 satu kali | +20 |
| Mendaratkan ikan santai | Jual 8–50 atau lepas 0 | +10 per ekor sah |
| Masuk reguler | −30 pendaftaran dan −15 umpan standar satu sesi | 0 |
| Menyelesaikan reguler secara aktif | +45 | +30 |
| Tangkapan sah reguler | +5 per ekor saat penyelesaian aktif | +10 per ekor saat penyelesaian aktif |
| Juara reguler | +100 Induk, +75 Prestasi, +75 Total Berat | 0 tambahan |
| Rekor pribadi di alpha | Catatan berat dan lencana | 0 tambahan |

**Harga jual.** Hitung 8 + pembulatan ke bawah dari berat gram dibagi 100, dengan batas 50 poin. Sebagai contoh, nila 650 g bernilai 14 poin dan mas 3.800 g bernilai 46 poin. Tampilkan nilai sebelum pemain memilih. Tangkapan latihan dan lomba selalu dilepaskan.

**Definisi aktif.** Selesaikan waktu 300 detik dengan sedikitnya tiga lemparan yang mencapai fase sambaran sah dan mendapat input sentak sejak tanda sah hingga 1 detik setelah batas. Tekanan yang terlambat bisa memenuhi syarat partisipasi meski ikan lepas. Satu tangkapan sah selalu dihitung sebagai satu lemparan aktif, satu kali saja. Tampilkan kemajuan 0/3 hingga 3/3. Kurang dari tiga berarti tanpa pembayaran dan XP lomba. Posisi skor tetap tercatat.

### Contoh uang kembali ke pemain

| Sesi dengan saldo awal 200 | Biaya | Penerimaan | Saldo akhir |
| --- | --- | --- | --- |
| Aktif, 0 ikan, kalah | 45 | 45 | 200 |
| Aktif, 6 ikan, kalah | 45 | 45 + 30 | 230 |
| Aktif, 6 ikan, juara Prestasi | 45 | 45 + 30 + 75 | 305 |
| Keluar sukarela sebelum selesai | 45 | 0 | 155 |

**Jaminan bermain** — Paket 15 poin mencakup seluruh lemparan lomba. Keluar tanpa poin tetap bisa memancing santai dengan pelet dan set awal gratis. Rekor berhadiah, promo dan bonus tambahan ditunda agar aliran poin awal mudah dibaca.

## 11 / Toko, perlengkapan dan umpan

### Apa yang dapat dibeli

| Barang | Biaya | Dampak saat dipasang |
| --- | --- | --- |
| Set Pemula | Gratis | Joran, reel, senar dan kail tetap tersedia. Cocok di dua kolam awal. |
| Pelet dasar | Gratis | Umpan santai serbaguna, persediaan tanpa batas. |
| Roti | 10 poin | 10 lemparan santai. Mengurangi tunggu 1 detik di Kolam Nila. |
| Pelet pandan | 15 poin | 10 lemparan santai. Mengurangi tunggu 1 detik di Kolam Mas. |
| Senar Lentur | 100 poin | Batas putus di atas 90 bertambah dari 0,8 menjadi 1,1 detik. |
| Reel Lancar | 150 poin | Tambah 1 poin kemajuan per detik saat menggulung ikan yang beristirahat. |
| Joran Bambu Pro | 250 poin | Lebar area sasaran lempar bertambah 20%. |

**Batas pengaruh.** Masing-masing slot hanya memakai satu alat. Efek tiap slot boleh digabung. Setelah seluruh bonus, waktu tunggu minimum 2 detik. Roti dan pandan tidak mengubah peluang babon secara langsung. Umpan lomba standar setara dengan umpan cocok untuk semua peserta, terpisah dari stok santai. Peralatan permanen berlaku di lomba reguler.

### Alur pembelian dan pemakaian

1. Tampilkan harga, kegunaan, stok atau status Dimiliki, serta saldo tersisa setelah pembelian. Jika poin kurang, sebutkan kekurangannya dan tawarkan **Mancing Gratis**.
2. Saat beli, kurangi saldo dan tambah barang bersama-sama. Abaikan ketukan ganda. Barang permanen yang sudah dimiliki hanya menawarkan **Pasang**.
3. **Pasang Otomatis** memasang alat terbaik yang dimiliki dan legal. Saat santai, tawarkan umpan yang cocok dengan jumlah tersisa. Memakai stok berbayar perlu dipilih pemain.
4. Kurangi satu umpan berbayar hanya saat menyentuh air. Saat stok habis, pasang pelet dasar otomatis dan beri tahu. Perlengkapan tetap utuh saat senar putus.

**Kecocokan untuk tahap lanjut** — Hijau dan ikon centang berarti cocok. Kuning berarti boleh ikut dengan risiko. Merah berarti melanggar aturan yang tertulis, misalnya jumlah kail. Tampilkan alasan dan solusi sebelum memotong biaya. Simulasikan beban lewat tegangan, lenturan dan rem. Berat ikan di air tidak otomatis disamakan dengan batas kekuatan senar.

## 12 / Level pemain, tingkatan dan gelar

**Level** ditentukan oleh XP. **Tingkat** mengelompokkan pilihan kolam. **Gelar** merekam prestasi. Pemain tidak perlu menentukan profesi di awal. Di alpha, tiga kategori lomba langsung memperlihatkan gaya pemain. Menu gelar lengkap hadir kemudian.

### Jalur XP untuk uji tertutup

| Level | XP terkumpul | Fitur yang terbuka |
| --- | --- | --- |
| 1 | 0–29 | Latihan. Setelah lulus, Kolam Nila dan Kolam Mas terbuka bersamaan. |
| 2 | 30–49 | Toko umpan siap pakai. |
| 3 | 50–79 | Pembelian senar, reel dan joran. |
| 4 | 80–99 | Pratinjau aturan dan papan nilai lomba. |
| 5 | 100 atau lebih | Galatama reguler di kedua kolam. Simpan XP setelah level 5. |

Setelah bonus latihan 20 XP, delapan ikan santai tambahan menghasilkan 80 XP. Boleh mencampur nila dan mas atau fokus pada satu kolam. Jual maupun lepas memberi XP yang sama. Target pemain baru dapat mendaftar dalam 10–15 menit. Bila terasa lama, sesuaikan ambang berdasarkan uji.

### Contoh perkembangan yang bisa dihitung

Setelah lulus, pemain memiliki 250 poin dan 20 XP. Ia menjual delapan nila dengan berat masing-masing 650 g. Saldo menjadi 362 poin dan XP mencapai 100. Setelah membeli Joran Bambu Pro seharga 250, ia masih punya 112 poin. Daftar lomba menyisakan 67. Selesai aktif dengan enam ekor tanpa juara mengembalikan 75 poin. Saldo akhir 142 dan XP 190.

### Peta lanjutan

| Tingkat | Dua pilihan atau format | Tantangan berikutnya |
| --- | --- | --- |
| Latihan | Tirta Desa, gratis selamanya | Membaca tanda dan mengendalikan gulungan. |
| 1 • Pemula | Kolam Nila atau Kolam Mas | Cepat menyentak atau sabar menghadapi tipuan. |
| 2 • Penghobi | Lele Makmur atau Bawal Jaya | Tarikan mendadak atau perubahan arah. |
| 3 • Terampil | Patin Perkasa atau Mas Babon | Mengatur rem dan menahan perlawanan panjang. |
| 4 • Profesional | Turnamen spesies atau campuran | Taktik lomba, alat yang lolos pemeriksaan dan lawan terampil. |

Tingkat 2 ke atas menunggu pengembangan. Usulan syarat Tingkat 2 adalah menamatkan satu lomba aktif dan tiga tangkapan dalam satu kolam pilihan Tingkat 1. Menang tidak diwajibkan. Kolam lama tetap terbuka.

## 13 / Layar, kamera dan suara

### Navigasi versi alpha

| Layar | Yang perlu diketahui pemain | Tindakan utama |
| --- | --- | --- |
| Mulai atau lanjut | Nama game, progres lokal, status sesi yang tersimpan. | Mulai Latihan atau Lanjutkan. |
| Peta kolam | Dua pilihan Tingkat 1, spesies, tingkat kesulitan, umpan dan rekor. Latihan tetap tersedia. | Pilih kolam. |
| Persiapan | Mode, saldo, paket terpasang, syarat, hadiah dan biaya bersih. | Main Santai atau Daftar 45 Poin. |
| Toko dan tas | Tab Joran, Senar, Reel, Umpan. Satu manfaat dan harga per barang. | Beli atau Pasang. |
| Lapak | Kolam, nomor, jam lomba, posisi, status tantangan dan satu tombol aksi. | Lempar, Sentak atau Gulung. |
| Hasil tangkapan | Nama ikan, kg, rekor dan nilai jual jika santai. | Jual atau Lepas. Saat lomba cukup tampilkan hasil singkat. |
| Hasil lomba | Tiga juara, hasil sendiri, untung bersih, XP, saran. | Main Lagi atau kembali ke peta. |
| Pengaturan | Suara, getar, petunjuk, kualitas grafis, pengaturan ulang dengan konfirmasi. | Simpan dan kembali. |

### Identitas visual

Game 3D semi-realistis dengan kamera orang pertama dari posisi mata pemancing. Pemain melihat joran, tangan, senar dan permukaan kolam dari lapaknya sendiri; tubuh pemancing tidak menjadi objek yang dilihat dari belakang. Titik jatuh umpan harus mudah dibaca saat diarahkan. Pertahankan riak dan senar tetap terlihat di layar HP. Prioritaskan lapak beratap, nomor kuning, ember, serok, pemancing lain dan bayangan pepohonan pada air.

Warna utama hijau tua (#073C38), gelap (#102626), kuning (#FFD03B) dan putih hangat (#F6F5EC). Simpan kuning terang untuk aksi dan tanda penting. Tombol utama berdiameter minimal 72 piksel CSS di HP; tombol arah minimal 68 piksel pada layar tegak dan 60 piksel pada layar mendatar. Letakkan arah kiri/kanan di bawah kiri dan aksi utama di bawah kanan agar bisa dijangkau dua ibu jari. Prioritas orientasi mendatar. Saat tegak, pertahankan menu berfungsi dan tawarkan putar layar sebelum masuk lapak.

### Kontrol arah layar sentuh

- Tahan tombol kiri atau kanan untuk menggeser bidikan dan titik sasaran di air. Lepaskan untuk menghentikan gerak bidik.
- Tombol arah dan tombol aksi mendukung sentuhan simultan. Pembatalan sentuhan pada arah menghentikan bidikan tanpa menjeda permainan.
- Laptop tetap mendukung A/D atau panah kiri/kanan. Tombol aksi tetap menggunakan tahan-lepas dan ketuk sesuai fase.
- Petunjuk awal menyebut tindakan secara eksplisit: “Tahan kiri/kanan untuk membidik.” Uji jangkauan dua ibu jari pada HP nyata sebelum menyebut tata letak ini final.

### Umpan balik

Audio opsional berupa percikan, derit reel mengikuti tegangan, tarikan dan peluit. Getar singkat ketika sambaran sah jika didukung. Teks panitia cukup untuk alpha. Hindari kilatan dan gerakan kamera yang mengganggu timing. Sediakan isyarat visual untuk setiap tanda suara. Saat perangkat lambat, kurangi detail refleksi dan penonton lebih dulu.

## 14 / Acuan gambar yang telah dibuat

### Momen sentak

![Konsep GALATAMA saat ikan menyambar di lapak 07](referensi/01-sentak.png)

Titik perhatian utama ada pada ujung joran, senar dan riak. Tombol Sentak berada pada posisi yang sama dengan Lempar dan Gulung. Lingkaran di luar tombol menunjukkan sisa waktu. Ikan masih berada di air. Pemain dapat mengerti momen ini ketika suara dimatikan.

### Keputusan desain dari gambar

- HUD tidak menutupi tanda sambaran. Jangan meletakkan pemberitahuan hadiah di atas riak ketika ikan memakan umpan.
- Ketika pemain baru belajar, tampilkan satu pesan singkat seperti “Senar menegang. Sentak sekarang!” Setelah mahir, pemain dapat menyembunyikan teks bantuan.
- Gunakan kontras, bentuk penanda, teks dan gerak joran secara bersamaan. Variasi bayangan ikan memperkaya suasana tanpa menjanjikan ukuran yang pasti sebelum timbang.
- Dalam lomba, angka posisi selalu dilengkapi nama kategori. Contoh “Prestasi 3/10 • 6 ekor”. Gabungan peringkat tanpa keterangan kategori pada konsep awal diperbaiki saat implementasi.

Gambar adalah acuan komposisi dan suasana. Ketajaman, kepadatan ornamen, kemiripan akhir dan performa 3D perlu dievaluasi pada perangkat nyata.

## 15 / Acuan antarmuka dan toko

![Konsep pertarungan ikan, pemilihan kolam, toko dan umpan](referensi/02-kolam-toko.png)

**Cara memakai gambar.** Panel atas memperlihatkan fase melawan ikan. Tiga panel bawah masing-masing adalah keadaan menu terpisah. Hanya satu tampilan yang aktif saat bermain. Gunakan proporsi ikan, benturan permukaan air, indikator tegangan dan identitas toko sebagai referensi visual.

**Keputusan yang memperbarui gambar.** Pada alpha, lepaskan tombol Gulung untuk meredakan tegangan. Rem manual tersedia sebagai usulan tingkat lanjut. Contoh nama barang, harga, label kolam dan level dalam gambar bersifat ilustratif. Bagian 06, 10, 11 dan 12 menjadi acuan angka pengembangan.

**Berkas pendukung.** Kedua PNG asli ada di folder referensi dalam ZIP. Gambar konsep belum menjadi model karakter, tekstur air, joran animasi atau antarmuka yang dapat dimainkan. Buat aset produksi secara terpisah dengan catatan pembuat dan izin pakainya.

## 16 / Data permainan dan pemulihan

### Usulan teknis

Bangun sebagai proyek web mandiri dengan Three.js untuk dunia 3D dan antarmuka HTML di atas kanvas. Gunakan berkas konfigurasi untuk ikan, kolam, alat, hadiah dan ambang XP. Simpan profil lokal di IndexedDB. Mekanisme lomba dapat dijalankan lokal tanpa akun. Pilihan teknologi ini masih bisa diganti saat pembuatan prototipe.

| Data | Isi minimum yang harus disimpan |
| --- | --- |
| Profil | Versi skema, ID lokal, poin, XP, status latihan, misi, preferensi dan daftar hadiah satu kali. |
| Tas | ID alat permanen yang unik, slot aktif, jumlah umpan per jenis, pilihan umpan. |
| Rekor | ID kolam, spesies, berat gram, mode, waktu dan ID tangkapan. Simpan rekam hasil meski ikan dilepas. |
| Sesi aktif | ID sesi, versi aturan, mode, lapak, benih acak dan posisinya, waktu aktif, fase, kondisi ikan, lawan, penghitung keaktifan. |
| Tangkapan | ID unik, ID sesi, nomor urut, ID pemain, gram, jenis, waktu, status timbang atau jual. |
| Buku transaksi | ID peristiwa, sebab, perubahan poin dan XP, saldo setelah transaksi, penanda penyelesaian atau pengembalian. |

### Ketentuan penyimpanan

1. Setiap pembelian, pemberian hadiah, penjualan, biaya masuk atau pengembalian dan perubahan inventaris terkait tersimpan bersama. Beri ID unik seperti `sesi-42/hasil`. Permintaan ulang untuk ID yang sama mengembalikan hasil lama.
2. Simpan sesi setiap pergantian fase penting, setiap tangkapan dan berkala per 5 detik ketika lomba berjalan. Bekukan saat tidak terlihat. Simpan sebelum menampilkan konfirmasi pembayaran atau hasil. Gunakan satu sesi aktif per profil. Tab lain hanya boleh melanjutkan setelah sesi pertama ditutup atau dijeda dan pengendalian dipindahkan.
3. Jika penyimpanan tidak tersedia, jelaskan bahwa progres belum bisa disimpan dan tawarkan latihan sementara. Hindari memulai sesi berbayar sampai bisa menyimpan. Jangan menimpa data yang belum terbaca.
4. Simpan versi format data dan versi aturan secara terpisah. Selesaikan sesi memakai aturan saat sesi dibuat atau batalkan dengan pengembalian tepat satu kali. Simpan salinan sebelum migrasi. Rekor lama tetap ditandai versi asalnya.

**Pesan bagi pemain** — “Progres tersimpan di browser ini. Menghapus data situs atau pindah perangkat bisa menghilangkan akses ke progres.” Peringkat lokal dan saldo perangkat belum dapat dipakai sebagai bukti kompetisi global.

## 17 / Pengembangan setelah rilis uji

### Variasi berbasis keahlian

| Kolam usulan | Ciri yang mudah dibaca | Keputusan baru |
| --- | --- | --- |
| Lele Makmur | Joran tersentak kuat setelah jeda pendek. | Lepas gulungan saat gerakan mendadak, coba umpan cacing bila diizinkan. |
| Bawal Jaya | Riak cepat berpindah sisi. | Ganti arah joran, kurangi tekanan saat ikan berbalik. |
| Patin Perkasa | Tarikan panjang dengan jeda lelah yang singkat. | Gunakan set lebih kuat, atur rem dan coba pelet atau sagu. |
| Mas Babon | Banyak cicipan halus dan perlawanan terakhir kuat. | Pilih senar sesuai risiko, pertahankan ruang aman saat mendekati serok. |

**Contoh pemeriksaan Patin Perkasa** — Pada satu acara fiktif, panitia bisa mewajibkan satu kail, nilon minimal 0,35 mm dan umpan sagu atau pelet. Tolak pendaftaran jika aturan dilanggar. Bila joran ringan diizinkan, beri status berisiko dan tawarkan set milik pemain atau sewa. Tampilkan biaya sewa sebelum konfirmasi. Uji perubahan satu per satu.

### Belajar racikan tanpa menghafal rumus

Mulai dari pilihan **bahan dasar → aroma → racik**. Mbah Sastro memberikan resep awal, misalnya sagu dan pandan. Selalu tersedia umpan siap pakai. Simpan nama resep, kolam, percobaan, sambaran, ikan sah dan rekor. Tampilkan ukuran sampel agar keberhasilan satu lemparan tidak dijadikan jaminan. Takaran manual dan cuaca dapat menyusul bila pemain membutuhkannya.

### Koleksi, reputasi dan umur panjang

- Berikan gelar berdasarkan perilaku. Contoh Raja Prestasi untuk lima kemenangan Prestasi, Pemburu Babon untuk sepuluh babon, Raja Timbangan untuk lima gelar Total Berat. Satu pemain bisa mengoleksi semuanya.
- Buka belanja topi dan kaus sekitar level 11, jersey sekitar level 16, tas dan kursi pada tahap berikutnya. Tampilan tidak menambah kekuatan. Evaluasi harga terhadap sisa poin setelah perlengkapan dasar.
- Lomba profesional dapat memakai 20 peserta selama 10 menit. Uji kategori tambahan satu per satu seperti ikan merah, juara wilayah, maskot atau rekor. Ikan legenda memiliki riwayat tangkap dan lepas per kolam.

## 18 / Kompetisi global dan kolam mitra

### Urutan pengembangan

| Tahap | Kemampuan baru | Bukti kesiapan sebelum dilanjutkan |
| --- | --- | --- |
| A • Perluasan lokal | Dua kolam tingkat berikutnya, buku ikan, gelar, racikan sederhana dan variasi lomba. | Pemain memahami perbedaan strategi dan tetap bisa bermain dengan alat dasar. |
| B • Akun dan teman | Simpan lintas perangkat, tambah teman, undang ke pertandingan privat. | Pemulihan akun, sinkronisasi dan penanganan data ganda berjalan. |
| C • Pertandingan daring | Lobi, klub, pertandingan langsung, papan peringkat wilayah dan global. | Server menentukan waktu, skor dan hadiah. Sambung ulang dan sengketa hasil ditangani. |
| D • Kolam mitra | Versi digital kolam yang disetujui pengelola, acara dan informasi kunjungan. | Izin penggunaan identitas dan aset, cara pembaruan jadwal serta penanggung jawab tersedia. |

### Agar kompetisi tetap adil

Gunakan kelas perlengkapan atau set pinjaman yang sama untuk pertandingan peringkat. Pisahkan aturan santai dari aturan kompetitif. Buat peringkat per kolam, kategori dan versi peraturan. Simpan berat dalam gram dan tampilkan satuan sesuai wilayah. Sediakan nama tampilan yang bisa dimoderasi, pelaporan, pemblokiran dan aturan pemulihan jika jaringan putus.

Server memvalidasi input, waktu dan penimbangan. Data lokal lama bisa menjadi kenangan pribadi. Catatan yang diakui secara global harus berasal dari pertandingan tervalidasi. Pertandingan dengan komputer diberi label yang jelas.

### Kunjungan nyata sebagai pilihan

Calon mitra menyediakan profil, jenis ikan, aturan, foto dan jadwal yang disetujui. Arena mitra diberi label. Pemain dapat mengakses informasi kunjungan secara sukarela. QR di lokasi dapat memberi lencana kunjungan atau kosmetik. Kompetisi inti tetap bisa dimainkan dari mana pun. Uji terbatas dengan satu mitra sebelum memperluas program. Tidak ada nama kolam nyata yang dijanjikan di edisi ini.

**Evaluasi bisnis** — Catat berapa pemain membuka profil dan berapa kunjungan yang terkonfirmasi secara sukarela. Hindari menyamakan jumlah klik dengan kunjungan. Nilai manfaat promosi bersama mitra sebelum menyepakati model biaya.

## 19 / Catatan keputusan dan serah terima

### Urutan sumber saat ada perbedaan

Untuk rilis awal, gunakan bagian 01–12 sebagai aturan main, bagian 13–15 sebagai pedoman visual, bagian 16 untuk data dan berkas GALATAMA_RILIS.md untuk penerimaan. Bagian 17–18 adalah rencana jangka panjang. Catat revisi keputusan sebelum mengubah aturan yang dipakai bersama.

| Topik yang pernah dibahas | Keputusan kerja edisi 0.1 |
| --- | --- |
| Satu kolam atau beberapa | Satu lapak untuk prototipe. Alpha berisi satu latihan dan dua pilihan kolam. Gunakan ulang model lapak bila perlu. |
| Nila, mas, lele | Gunakan urutan terbaru. Nila dan mas di Tingkat 1. Lele dan bawal menunggu Tingkat 2. |
| Gelar spesialis | Diberikan lewat pencapaian. Pemain bebas mengejar ketiga kategori. |
| Koin atau poin | Tampilkan istilah Poin untuk belanja dan XP untuk kemajuan di semua layar. |
| Biaya umpan | Roti 10 dan pelet pandan 15 per 10 lemparan santai. Paket lomba 15 mencakup satu sesi. |
| Rem dan serok | Lepas Gulung untuk meredakan tegangan dan serok otomatis. Uji kontrol manual kelak. |
| Bonus rekor | Simpan rekor saat alpha. Tunda pembayaran rekor sampai ekonomi dasar terukur. |

### Keputusan setelah uji

- Jika tanda sambaran sering luput, periksa arah kamera, ukuran tombol dan waktu muncul tanda sebelum menaikkan durasi.
- Jika delapan tangkapan terasa berulang, coba mempercepat akses lomba. Pertahankan latihan gratis dan dua pilihan awal.
- Jika pemain gagal memahami syarat tiga lemparan aktif, sederhanakan kriterianya sebelum rilis publik dan perbarui contoh transaksi.
- Jika hanya satu strategi menang dalam semua kategori, periksa tabel berat, perilaku lawan dan efek alat sebelum menambah jenis ikan baru.

**Serah terima.** Buka GALATAMA_RILIS.md dan mulai dari pekerjaan P01. Setelah tiap tahap, catat versi build, commit, perangkat, temuan dan keputusan. Pakai nomor dokumen baru jika rumus, syarat menang, atau isi rilis berubah.

**Riwayat edisi 0.1** — Penyusunan awal pada 31 Desember 2026 dari diskusi dan dua konsep visual proyek. Nomor dokumen berdiri sendiri dari nomor build. Belum ada pengujian pemain yang dicatat.
