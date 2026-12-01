# Panduan Memahami Smart Insight

Dokumen ini menjelaskan fungsi semua bagian pada halaman **Smart Insight** dengan bahasa sederhana. Smart Insight membaca produk, stok, dan transaksi yang sudah dicatat di Kasir Bisa. Hasilnya membantu pemilik memeriksa kondisi toko, bukan keputusan otomatis yang wajib diikuti.

## Bagian atas halaman

### Judul dan keterangan

Bagian **Smart Insight** berisi analisis usaha dari data toko. Analisis tidak dapat mengetahui hal yang belum dicatat, misalnya stok fisik yang berbeda dari aplikasi atau alasan pelanggan tidak membeli.

### Buat insight baru

Menjalankan ulang analisis memakai data toko terbaru. Halaman juga menjalankan analisis otomatis saat dibuka. Tekan tombol ini setelah mencatat transaksi atau memperbarui produk/stok agar hasil diperbarui.

### Lihat Laporan Penjualan

Membuka ringkasan penjualan dengan pilihan periode, jumlah transaksi, total penjualan, grafik per hari, dan produk terlaris. Pusat Perhatian Toko sekarang tersedia langsung dari menu navigasi.

## Memilih arah analisis

Pilihan ini menyesuaikan ringkasan dan menentukan hal yang lebih diutamakan dalam urutan saran. Pilihan fokus tidak menyaring atau menghapus pemeriksaan penting lainnya.

- **Otomatis:** sistem mengurutkan temuan yang dianggap paling penting.
- **Tingkatkan penjualan:** mengutamakan tren penjualan dan langkah yang mungkin membantu menjaga atau meningkatkan transaksi.
- **Kelola stok:** mengutamakan produk yang berisiko habis berdasarkan stok saat ini dan jumlah terjual.
- **Produk terlaris:** menempatkan informasi produk yang paling banyak terjual lebih dahulu.
- **Produk kurang laku:** mengutamakan produk yang belum terjual dalam periode pengamatan.

Pilihan fokus terakhir disimpan di browser yang digunakan. Jika membuka halaman dari perangkat/browser lain, pilihan sebelumnya mungkin tidak ikut terbawa.

## Pesan status dan ringkasan analisis

Pesan status memberi tahu apakah sistem sedang membaca data, berhasil membuat analisis, atau mengalami kendala.

Bagian ringkasan menjelaskan gambaran penjualan singkat. Periode Smart Insight adalah rentang berjalan: 7 x 24 jam sebelum analisis dibuat, dibandingkan dengan 7 x 24 jam sebelumnya. Analisis dihitung ulang saat halaman dibuka atau tombol **Buat insight baru** ditekan; tidak perlu menunggu seminggu sekali. Grafik membandingkan dua total tersebut, bukan penjualan setiap hari. Sistem menampilkan grafik jika ada transaksi pada rentang pembanding, tetapi itu tidak memastikan data toko sudah tercatat lengkap selama seluruh rentang.

## Grafik perbandingan penjualan

Grafik membandingkan total nilai penjualan pada 7 x 24 jam terakhir dengan 7 x 24 jam sebelumnya. Garis menghubungkan kedua periode; panah menunjukkan arah perubahan. Garis putus-putus mendatar menandai nilai penjualan yang lebih tinggi dari kedua periode tersebut.

Nilai rupiah tiap periode ditulis di bawah grafik. Label perubahan di kanan atas menunjukkan apakah penjualan naik, turun, atau relatif stabil. Jika belum ada transaksi pada periode pembanding, grafik tidak dibuat agar sistem tidak membandingkan penjualan dengan angka nol seolah-olah itu kenaikan.

## Laporan Penjualan

Laporan Penjualan dibuka dari tautan **Lihat Laporan Penjualan** di halaman Smart Insight. Fungsinya merangkum hasil penjualan yang sudah tercatat; berbeda dari Riwayat Transaksi yang digunakan untuk melihat transaksi satu per satu.

### Pilihan periode

- **Hari ini:** transaksi sejak pukul 00.00 hari ini menurut tanggal pada perangkat sampai laporan dibuka.
- **7 hari:** hari ini dan 6 hari kalender sebelumnya.
- **30 hari:** hari ini dan 29 hari kalender sebelumnya.
- **Semua:** seluruh transaksi yang tersimpan.

Periode ini memakai batas hari kalender, tidak sama dengan rentang berjalan 7 x 24 jam pada grafik Smart Insight. Pilihan periode dimulai kembali ke **Hari ini** saat halaman Laporan Penjualan dibuka ulang.

### Angka dan grafik yang ditampilkan

- **Jumlah transaksi:** banyaknya transaksi dalam periode pilihan.
- **Total penjualan:** penjumlahan nilai `total` pada transaksi dalam periode pilihan. Nilai ini bukan jumlah uang yang diserahkan pelanggan (`dibayar`) atau keuntungan. Pada transaksi yang disimpan aplikasi, `total` dihitung dari subtotal dikurangi diskon lalu ditambah PPN.
- **Penjualan per hari:** nilai `total` transaksi dijumlahkan per tanggal berdasarkan waktu transaksi. Sumbu X menunjukkan tanggal, sumbu Y menunjukkan nilai rupiah, dan garis kisi mendatar membantu membandingkan tinggi batang. Tanggal tanpa transaksi tidak ditampilkan sebagai batang nol. Untuk pilihan **Semua**, angka ringkasan tetap mencakup seluruh riwayat, tetapi grafik hanya menampilkan paling banyak 7 tanggal transaksi terbaru; jika ada jeda hari tanpa transaksi, tanggal-tanggal itu bisa membentang lebih dari 7 hari kalender.
- **Grafik Produk Terlaris:** unit pada item transaksi dijumlahkan per produk untuk periode pilihan. Semua produk yang terjual pada periode itu ditampilkan, dari unit terbanyak ke paling sedikit. Sumbu X menunjukkan produk, sumbu Y menunjukkan jumlah unit (hingga 100 bila jumlah tertinggi masih di bawah 100), dan garis kisi membantu membandingkan batang. Foto produk diletakkan di bawah grafik agar tidak tertimpa batang tinggi; produk tanpa foto memakai gambar cadangan. Produk tersusun rapat dari kiri, dan grafik melebar ke kanan saat produk bertambah. Grafik ini menghitung jumlah unit, bukan nilai rupiah.

Saat halaman dibuka, aplikasi mengambil daftar transaksi beserta itemnya. Mengganti pilihan periode menyaring dan menggambar ulang data yang sudah diambil, tanpa mengubah transaksi. Tekan muat ulang halaman untuk mengambil data terbaru setelah transaksi baru dicatat.

## Empat kartu angka

Kartu di bawah ringkasan menunjukkan keadaan toko dalam periode terbaru:

1. **Penjualan 7 hari:** jumlah nilai penjualan dari transaksi selama 7 hari terakhir.
2. **Transaksi 7 hari:** jumlah transaksi yang dicatat dalam 7 hari terakhir.
3. **Risiko stok:** jumlah produk yang terdeteksi berisiko cepat habis. Kartu ini juga menampilkan hingga dua contoh produk beserta stok, jumlah terjual dalam 7 hari, dan perkiraan sisa hari. Rekomendasi di bawah memberi rincian pada beberapa temuan. Perhitungan memakai jumlah terjual selama 7 hari dan stok yang tercatat; produk tanpa penjualan baru belum tentu terdeteksi sebagai berisiko.
4. **Produk bergerak:** jumlah produk berbeda yang terjual setidaknya sekali dalam 7 hari terakhir.

## Prioritas usaha Anda

Bagian ini menampilkan saran yang dibuat dari pola transaksi dan stok. Saran dapat berubah sesuai data dan pilihan fokus.

Setiap kartu saran dapat berisi:

- **Judul temuan:** hal yang perlu diketahui, misalnya stok produk habis atau penjualan menurun.
- **Label prioritas:** menunjukkan tingkat perhatian, bukan jaminan bahwa kondisi tersebut pasti darurat.
- **Bukti:** angka atau periode yang menjadi dasar saran, seperti jumlah unit terjual dalam 7 hari.
- **Yang bisa dilakukan:** tindakan yang dapat dipertimbangkan pemilik.
- **Alasan:** penjelasan singkat bagaimana temuan itu diperoleh atau batasan datanya.

Contoh saran yang dapat muncul:

- memeriksa stok fisik dan mempertimbangkan restok produk yang cepat habis;
- menjaga stok produk terlaris agar tetap tersedia;
- memeriksa kemungkinan penyebab penjualan turun sebelum membuat promo;
- melihat produk yang belum terjual selama 30 hari;
- menempatkan dua produk berdekatan jika keduanya beberapa kali muncul dalam transaksi yang sama.

Saran adalah bahan pertimbangan. Periksa stok dan keadaan toko secara langsung sebelum membeli barang atau mengubah keputusan usaha.

## Empat rincian tambahan

- **Produk Terlaris:** produk dengan unit terjual terbanyak dalam 7 hari terakhir. Jika belum ada penjualan pada periode tersebut, hasil dapat menyatakan bahwa data belum tersedia.
- **Stok Menipis:** daftar/ringkasan produk yang berdasarkan laju penjualan 7 hari diperkirakan dapat habis dalam waktu dekat, termasuk stok yang tercatat habis. Ini bukan pengganti pemeriksaan stok fisik.
- **Jam Ramai:** saat ini belum menghitung jam ramai. Halaman menyatakan analisis ditunda karena zona waktu toko belum dikonfigurasi; jangan gunakan bagian ini untuk menyimpulkan jam terbaik berjualan.
- **Saran Penjualan:** satu langkah yang dipilih dari rekomendasi yang tersedia, biasanya saran teratas setelah pengurutan prioritas.

## Ringkasan fakta di bagian bawah

- **Jumlah transaksi:** jumlah seluruh transaksi yang tersimpan untuk usaha, bukan hanya 7 hari terakhir.
- **Total penjualan:** jumlah nilai seluruh transaksi yang tersimpan untuk usaha, bukan hanya 7 hari terakhir.
- **Produk terlaris:** produk terlaris dalam 7 hari terakhir.
- **Produk stok rendah:** jumlah produk yang masuk perhitungan risiko stok berdasarkan penjualan dan persediaan terbaru.

Karena periodenya berbeda, angka **Jumlah transaksi** dan **Total penjualan** di bagian bawah bisa lebih besar daripada angka pada kartu 7 hari.

## Cara kerja AI dan batasan data

- Pemeriksaan dasar dan rekomendasi berbasis aturan tetap dapat muncul tanpa AI.
- Jika pengelola mengaktifkan layanan AI, AI dapat membantu menyusun ringkasan dan satu saran penjualan. AI tambahan ini opsional; pengguna kasir tidak perlu mengatur akun atau API pihak ketiga.
- Jika layanan AI sedang tidak tersedia, analisis dasar dari data toko tetap dapat ditampilkan. Informasi pengaturan yang ditujukan untuk pengelola bukan langkah yang perlu dilakukan pengguna biasa.
- Analisis hanya berdasarkan transaksi yang tercatat. Data yang tidak dimasukkan tidak dapat ikut dihitung.
- Aplikasi tidak memiliki data harga modal, sehingga Smart Insight tidak menghitung keuntungan atau kerugian.
- Produk tidak terjual selama 30 hari tidak selalu berarti barangnya buruk: produk baru dan produk lama tidak bisa dibedakan karena tanggal produk ditambahkan belum tersedia.
- Analisis jam ramai belum aktif.

## Supaya hasil lebih berguna

1. Catat semua transaksi melalui halaman Kasir.
2. Perbarui stok setelah barang datang atau ada perubahan persediaan.
3. Periksa bukti dan periode pada setiap saran.
4. Gunakan tombol **Buat insight baru** setelah data toko berubah.
5. Cocokkan saran dengan kondisi nyata sebelum mengambil tindakan.
