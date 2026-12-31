# GALATAMA — Playable Demo v0.0.1

Demo memancing 3D. Pemain belajar memancing nila di Lapak 07 Tirta Desa bersama Pak Darto, lalu masuk mode bebas untuk mengejar rekor pribadi.

## Mainkan

GitHub Pages menampilkan versi aktif di  
https://kalaposadmin-oss.github.io/galatama/

## Jalankan lokal

Buka `index.html` dengan browser modern. Jika file module tidak terbuka langsung, jalankan server lokal dengan `python -m http.server 8000`, kemudian buka `http://localhost:8000`.

## Kontrol

| Aksi | HP mendatar | Laptop |
|---|---|---|
| Arah | Tombol kiri dan kanan | A / D atau tombol panah |
| Lempar | Tahan tombol kuning, lalu lepas | Tahan Spasi, lalu lepas |
| Sentak | Ketuk saat tanda seru muncul | Tekan Spasi saat tanda seru muncul |
| Gulung | Tahan tombol kuning | Tahan Spasi |
| Jeda | Tombol jeda | Esc |

Lepas tombol ketika tegangan tinggi atau penunjuk mendekati ujung kanan meter. Di mode latihan, Pak Darto memberi batas aman agar pemain dapat belajar. Di mode bebas, senar bisa putus atau kendur.

## Isi demo

Satu kolam, satu lapak, nila beberapa ukuran, latihan, sasaran lempar, sambaran, perlawanan ikan, serok, rekor lokal dan main ulang. Game belum memiliki poin, toko, banyak kolam, lomba, multiplayer atau akun pemain.

## Source

- `index.html` — shell game dan antarmuka
- `game.css` — tampilan responsif
- `play.js` — aturan lemparan, sentakan dan gulungan
- `scene.js` — kamera, riak, air, senar dan efek
- `model.js` — pemancing, joran, reel, serok, lapak dan nila
- `software.js` — perender 3D cadangan untuk browser tanpa WebGL 2
- `sound.js` — suara air, lempar, senar dan tangkapan
- `assets/` — gambar kolam, Three.js, font dan lisensi
- `docs/` — GDD dan rencana rilis

Rekor dan status latihan disimpan pada browser di perangkat masing-masing.

## Rilis uji

Semua nilai aturan dan target pengujian masih bahan rancangan. Demo ini untuk tinjauan internal dan uji awal. Umpan balik soal rasa tarikan, keterbacaan tanda sambaran dan posisi kontrol sangat membantu.

## Lisensi

Kode GALATAMA © 2026. Three.js memakai lisensi MIT. Berkas font menyertakan pemberitahuan OFL di `assets/`. Gambar kolam dibuat khusus untuk demo.
