/* KasirKu v2.0.9 — logika kasir toko lokal (web standar murni).
   v2.0.9 (30 Nov 2026, perintah ARIFIN: struk layar penuh + menu
   desktop mewah, disetujui "Oke mantap semoga hasilnya kayak gini ya"):
   STRUK LAYAR PENUH — panel struk menjadi overlay layar penuh (tidak
   ada grid di belakangnya); struk HANYA tertutup lewat Cetak (sesudah
   print berhasil) atau tombol Tutup — tombol kembali dan pindah tab
   TIDAK lagi menutup struk (membalik perilaku v2.0.2); WA tidak
   menutup struk; mic mengambang disembunyikan selama struk terbuka.
   REL MENU DESKTOP (hanya >= 900px, BERSYARAT — bila hasil akhirnya
   tidak bagus, rel dicabut): rel tipis hijau zamrud + garis emas tipis
   untuk menu aktif; layar transaksi penuh; nav bawah tetap di HP.
   v2.0.8 (30 Nov 2026, laporan ARIFIN: tombol ✕ di struk menutupi grid):
   TOMBOL ✕ STRUK DIHAPUS — penutup struk kini hanya tombol "Tutup" di
   bawah panel + tombol kembali + tab Kasir (jalur itu sudah ada sejak
   v2.0.2). Tidak ada perubahan produk, harga, atau satuan apa pun.
   v2.0.7 (30 Nov 2026, laporan ARIFIN: ketuk "0,5 Liter" tidak masuk keranjang):
   PANEL JUMLAH — tombol cepat kini LANGSUNG menambah ke keranjang (dulu
   hanya mengisi kotak jumlah, produk baru masuk bila ketuk "Masukkan ke
   Keranjang"); tombol cepat Liter kini 1 dan 2 Liter saja (0,5 Liter
   dihapus atas permintaan ARIFIN); ketik "0,5" di kotak jumlah kini
   tetap terbaca 0,5 (koma Indonesia dinormalisasi jadi titik sebelum
   diurai). Satuan lain tidak berubah (Kg 0.25/0.5/1, mili/Gram
   100/250/500, Pcs 1/2/5). Tidak ada perubahan produk, harga, atau
   satuan apa pun.
   v2.0.6 (30 Nov 2026, laporan ARIFIN: tile contoh di HP masih kotak):
   FOTO CONTOH UNTUK DATA LAMA — produk contoh yang tersimpan di HP
   sebelum v2.0.5 tidak punya foto, jadi tile tetap tampil 📦 walau
   foto sudah ada di aplikasi. migrasikanProduk() kini mengisi foto
   contoh (id p1–p7) yang masih kosong saat data dimuat; foto buatan
   pengguna tidak pernah ditimpa, produk asli (Beras, Oreo) tetap
   tanpa foto. Tidak ada perubahan fitur lain dari v2.0.5.
   v2.0.5 (30 Nov 2026, perintah ARIFIN): (1) GULIR PENGATURAN — kembali
   dari halaman detail tidak lagi lompat ke atas (posisi gulir daftar
   disimpan + dipulihkan); (2) RIWAYAT + LAPORAN MODEL PENGATURAN —
   Riwayat kini hanya baris TANGGAL + ringkasan, ketuk tanggal baru
   rincian hari itu terbuka (Laporan sudah begitu sejak v1.8.3);
   (3) GAMBAR AI PRODUK CONTOH — 7 produk contoh kini punya foto
   (produk/p1..p7.jpg, AI sederhana, bisa diganti pemilik warung);
   (4) TOMBOL + DI TILE DIHAPUS — menutupi gambar produk; ketuk tile
   langsung menambah ke keranjang; stepper − jumlah + hanya muncul
   sesudah produk ada di keranjang, di baris bawah tile (di bawah
   gambar, sebaris dengan harga); (5) TRANSFER BANK — metode bayar
   ketiga (Tunai / QRIS / Transfer Bank), ikut pola QRIS (bayar =
   total, tanpa kembalian); rekening warung diisi di Pengaturan >
   Rekening Bank dan tampil jelas di halaman bayar.
   v2.0.4 (30 Nov 2026, perintah ARIFIN, uji HP): (1) UMPAN TEKAN —
   tiap tombol/tile yang ditekan mengecil ±6% + sedikit gelap minimal
   150 ms (kelas .tekan, bukan :active saja) + pop "+1" di tile tiap
   produk masuk keranjang; (2) PERINGATAN STOK TIPIS — sesudah bayar,
   produk yang stoknya kini <= batas menipis (atau habis) tampil SATU
   BARIS TIPIS di dalam panel struk (nama + sisa stok), tidak menutupi
   tile, tidak menghalangi ✕/Tutup; (3) KARTU ALA KAFE — tombol + BESAR
   nempel di tile (44px Sedang), tile yang ada isinya menampilkan
   stepper mini − jumlah + di tile; bawaan ukuran kolom kembali Sedang
   (2 kolom), Kecil/Sedang/Besar tetap bisa dipilih di Pengaturan;
   (4) HALAMAN TRANSAKSI LAYAR PENUH — SATU LAYAR SATU URUSAN: kartu
   keranjang inline di bawah grid DIHAPUS; tab Kasir hanya menampilkan
   layar produk ATAU halaman bayar penuh; tombol bar kini "Bayar"
   (membuka halaman transaksi); bolak-balik produk <-> transaksi
   bebas, keranjang TIDAK PERNAH hilang; bar bayar selalu menampilkan
   Total terkini; Simpan di halaman transaksi = alur simpan lama.
   v2.0.3 (30 Nov 2026, perintah ARIFIN, video uji HP): BAR BAYAR NEMPEL
   — tombol Simpan di bawah keranjang tidak kelihatan (ketutup keyboard /
   harus gulir dulu). Total + tombol Simpan BESAR (±56px) menyatu di satu
   bar tetap di bawah tab Kasir, tepat di atas nav bawah; SELALU kelihatan
   (tidak ikut gulir, naik ke atas keyboard saat adjustResize mengecilkan
   viewport). Satu-satunya tombol Simpan (yang di dalam keranjang DIHAPUS,
   id btn-simpan tetap sama supaya logika disabled + klik + hindari-mic
   tidak berubah); keranjang kosong = bar abu-abu + Rp0, tidak bisa diketuk.
   Bar boleh menutupi ujung bawah grid/keranjang saat gulir (ARIFIN setuju);
   isi bergulir diberi padding-bawah 76px supaya butir terakhir tetap bisa
   digulir penuh ke atas bar; gulirBayarKeTampilan menjepit batas bawah
   yang kelihatan ke tepi atas bar supaya Total + Kembalian tidak berhenti
   di balik bar; scroll-margin-bawah kolom kasir jadi 140px.
   v2.0.2 (30 Nov 2026, perintah ARIFIN): UKURAN KOLOM PRODUK
   (Kecil/Sedang/Besar di Pengaturan, bawaan Kecil — kolom v2.0.1
   masih besar, semua produk tidak kelihatan sekaligus; Kecil = 3
   kolom ringkas, Sedang = ukuran v2.0.1, Besar = 2 kolom isi
   diperbesar; tile tetap persegi 1:1) + REVISI ALUR BAYAR
   (tangkapan layar HP ARIFIN: kolom Uang diterima tidak kelihatan,
   Total terpotong, mic menutupi tombol + jumlah): panel bayar
   terpisah DIHAPUS, semua kolom bayar digabung ke DALAM keranjang
   (Uang diterima selalu kelihatan begitu keranjang muncul, grid
   tetap kelihatan); DISKON diganti KODE PROMO (kolom Kode Promo di
   keranjang + kartu manajemen Kode Promo di Pengaturan; cocok =
   potongan langsung diterapkan, tidak cocok = toast "Kode promo
   tidak dikenal"); keyboard tidak boleh menutupi kolom + Total +
   Kembalian (gulir otomatis ke kolom yang difokuskan); mic juga
   menghindar dari kontrol jumlah keranjang (- / +). + BUG STRUK
   (ARIFIN terjebak di panel "Struk tersimpan", tombol Tutup di
   bawah lipatan): panel struk bisa digulir di dalam tab + tombol
   tutup ✕ di kepala panel yang selalu kelihatan; tab Kasir dan
   tombol kembali juga menutup struk; sesudah ditutup kasir kembali
   bersih (keranjang kosong + sembunyi, kolom bayar direset); mic
   ikut menghindar dari tombol struk. + ANIMASI STOK MENIPIS
   (ARIFIN: kenapa tidak berkedip?): tile menipis ikut berdenyut
   LEMBUT 1,5 dtk (garis tepi + teks stok; beda dari habis 1,2 dtk
   yang tile-nya ikut meredup); teks stok menipis di tab Produk
   ikut berdenyut; hanya opacity/border-color supaya gulir mulus.
   + PENGATURAN GAYA WHATSAPP (ARIFIN: daftar pengaturan masih
   amburadul): tab Pengaturan jadi daftar menu rapi (ikon + judul +
   subjudul singkat, dikelompokkan per bagian); ketuk baris -> halaman
   detailnya dengan tombol kembali ke daftar; semua 11 pengaturan lama
   (Lisensi, Warung, Printer, QRIS, Cadangan, Huruf, Suara, Kolom,
   Promo, Hapus Data, Tentang) tetap ada dan berfungsi, hanya pindah
   ke dalam detail; pindah tab / tombol kembali menutup detail dulu.
   v2.0.1 (30 Nov 2026, koreksi ARIFIN + gambar referensi): KERANJANG
   SEMBUNYI di tampilan awal (muncul hanya sesudah produk dipilih/
   scan, hilang lagi sesudah bayar); TILE KOTAK 1:1 dua kolom × 3
   baris penuh (placeholder kotak bila tanpa gambar, tombol + teal);
   judul kategori per kelompok DIHAPUS (gambar referensi: satu judul
   "Produk" saja, chip kategori sebagai penyaring); bar Total hijau
   DIHAPUS (tidak ada di gambar referensi, dobel dengan Total di
   keranjang); PALET NETRAL sesuai referensi (chip abu-abu muda,
   aktif teal; harga teal; keranjang mint pucat; nav putih, aktif
   teal); FONT STANDAR layar kasir (isi 16px, nama/harga 15px,
   judul bagian 18px, Total maks 18px); mic menghindar dari baris
   Total + tombol Tunai/QRIS + Simpan (bukan hanya Total).
   v2.0.0 (30 Nov 2026, perintah ARIFIN "segera jalankan"): LAYAR
   KASIR SATU LAYAR — grid produk pindah dari tab Pilih ke tab Kasir
   (Scan + cari + chip kategori + grid 2 kolom + keranjang menempel
   di atas nav); tab Pilih dihapus (nav jadi 5). MIC BISA DISERET
   bebas di dalam aplikasi, posisi tersimpan + tidak boleh menutupi
   baris Total. KETUK SAJA — kartu produk + kolom hanya bereaksi
   pada ketuk sungguhan (gerak <= 12px, <= 600 ms); gulir tidak lagi
   memfokuskan kolom / membuka keyboard sendiri. PERBAIKAN LAYOUT
   30 Nov 18:2x (QC visual: kartu sticky MENUTUPI grid — tile tidak
   terlihat): tab Kasir jadi flex kolom setinggi viewport (100dvh -
   172px), grid mengembang + gulir di dalam, kartu keranjang
   max-height 40vh + gulir di dalam (sticky DIHAPUS). GULIR HALUS
   (18:27): -webkit-overflow-scrolling touch + overscroll-behavior
   contain + scroll-behavior smooth di grid/kartu; gulir programatik
   (scrollIntoView) smooth; foto tile loading lazy + decoding async;
   tile content-visibility auto. ANIMASI SUKSES (18:27): sesudah
   transaksi tersimpan, overlay centang beranimasi + "Pembayaran
   Berhasil" + kembalian (±1 dtk, ketuk kartu = tutup cepat, latar
   tidak menangkap ketuk supaya kasir langsung jualan lagi). BUNYI
   SUKSES (18:34, FINAL 18:37 "ini aja bro"): MP3 pilihan ARIFIN
   (Ka-Ching viral) dikunci sebagai assets/bunyi-bayar.mp3 (awal
   hening di-trim, durasi 1,58 dtk); dimainkan bersamaan dengan
   animasi sukses; BUNYI_SUKSES_SRC = "bunyi-bayar.mp3". E/F tidak
   dipakai.
   v1.8.8 (27 Nov 2026): (1) KETUK-SATU-KALI — uji HP v1.8.7: kolom
   suara harus diketuk dua kali baru jadi target mic. Sekarang ketukan
   pertama (pointerdown) langsung mendaftarkan kolom sebagai target +
   memfokuskan kolomnya ("langsung menuju ke arah kolom"); focusin
   tetap sebagai cadangan; ketuk mic juga memfokuskan kolom targetnya.
   (2) ANGKA DESIMAL LEWAT SUARA — "nol koma lima" -> 0.5, "satu koma
   dua lima" -> 1.25, "setengah" -> 0.5, "tiga perempat" -> 0.75;
   token berkoma = desimal ("20,50" -> 20.5); kolom uang tampil koma
   Indonesia ("20,5"), kolom stok bertitik ("20.5"); satuan di ujung
   ucapan jumlah mengisi f-satuan ("nol koma lima kilo" -> stok 0.5 +
   satuan Kg).
   v1.8.7 (27 Nov 2026): PERBAIKAN SUARA LANJUTAN — uji HP v1.8.6
   tetap gagal, dialog Google tidak sempat jalan: cabang else di
   onError langsung kirim "gagal" tanpa fallback. Sekarang fallback
   berlaku untuk SEMUA galat (kode API 33 baru dipetakan:
   TOO_MANY_REQUESTS -> "terlalu-sering", SERVER_DISCONNECTED ->
   "server", LANGUAGE_NOT_SUPPORTED / LANGUAGE_UNAVAILABLE ->
   "bahasa-tidak-tersedia"); galat tak dikenal membawa kode mentah
   ("gagal:N") supaya tampil di toast. EXTRA_PREFER_OFFLINE DIHAPUS
   di kedua intent — suara lewat jaringan saja (paket suara offline
   Indonesia yang belum ada di HP membuat pengenal menolak duluan).
   Target mic DIPERLUAS ke SEMUA kolom isi data (barcode, HPP, stok,
   minstok, kategori, satuan, jumlah + keterangan kasbon).
   v1.8.6 (27 Nov 2026): PERBAIKAN SUARA — bila SpeechRecognizer di
   dalam aplikasi gagal (ERROR_CLIENT / BUSY / AUDIO / SERVER),
   native otomatis lanjut ke dialog suara Google; pesan galat kini
   dirinci per penyebab (sibuk / mikrofon / server /
   dialog-tidak-tersedia) — generik "Suara gagal" hanya untuk galat
   yang benar-benar tidak dikenal. SATU mic mengambang (perintah
   07:09) ganti 4 tombol mic tetap: mengisi kolom yang sedang dipakai
   (terakhir difokuskan, bila belum ada kolom utama tab aktif).
   v1.8.5 (27 Nov 2026): PERINTAH SUARA — 4 tombol mic (cari produk,
   uang diterima, nama produk, harga) + pengurai angka Indonesia
   (angkaDariUcapan: "lima puluh ribu" -> 50000). Pengenal suara native
   (SpeechBridge, id-ID, EXTRA_PREFER_OFFLINE); bila gagal karena
   jaringan, toast "Suara butuh internet, periksa jaringan dulu".
   v1.8.4 (26 Nov 2026): FORM PRODUK DIRAPIKAN — (1) label "Nama merek"
   -> "Nama produk" (termasuk placeholder cari + toast). (2) Opsi satuan
   dipendekkan ("Pcs", "Liter", ...) supaya tidak terpotong; label harga
   jadi "Harga (Rp)". (3) Tombol "Simpan Produk" nempel di bawah layar
   (sticky, satu wadah dengan "Batal Ubah"). (4) Input barcode selebar
   layar, tombol Tambah + Scan di baris bawahnya. (5) Label Modal/HPP
   dipendekkan + keterangan kecil; tombol Kode Internal dipendekkan +
   keterangan kecil. (6) Input file foto disembunyikan, diganti tombol
   "📷 Pilih Foto" + nama berkas tampil utuh. (7) Stok keluar dari
   "Lanjutan (opsional)" ke form utama.
   v1.8.3 (26 Nov 2026): LAPORAN RAPI — (1) Produk Terlaris digabung per
   NAMA (bukan id): dua record "aqua 2 liter" harga beda jadi satu baris
   (qty + total dijumlah, nama tampil ejaan asli pertama). (2) Rekap
   Harian bisa diketuk: detail hari itu terbuka tepat di bawah barisnya
   (omset, laba, transaksi, Tunai, QRIS, produk terjual hari itu —
   digabung per nama); satu tanggal terbuka dalam satu waktu. (3) Tunai
   & QRIS di detail hari itu bisa diketuk, masing-masing membuka tampilan
   sendiri berisi daftar transaksi hari itu untuk metode tersebut (jam,
   item, total) + tombol "← Kembali". (4) Tanggal tampil rapi
   ("26 Nov 2026", bulan Indonesia). (5) Pengaturan: tombol "Hapus Semua
   Data" — hapus produk + transaksi + kasbon + terhapus (dikosingkan,
   BUKAN removeItem, supaya produk contoh tidak muncul lagi saat buka
   berikutnya); lisensi, QRIS, printer, ukuran huruf TIDAK disentuh.
   v1.8.2 (26 Nov 2026): BUNYI BEEP SCAN — saat scan barcode kasir berhasil dan produk ditemukan, aplikasi membunyikan satu beep pendek (~100 ms, 1500 Hz, WebAudio tanpa berkas, jalan offline); barcode yang tidak dikenal TIDAK dibunyikan supaya dari bunyinya ketahuan ada yang tidak beres. Konteks audio disiapkan di bukaScan() (ketuk tombol Scan = gestur pengguna) karena WebView bawaan menuntut gestur sebelum audio boleh berbunyi. Getar yang sudah ada tidak diubah. ANIMASI STOK HABIS — tile produk yang stoknya habis (terbatas dan = 0) berdenyut merah pelan (class habis, 1,2 dtk sekali); ketuk produk habis menampilkan "Stok habis" dan tidak masuk keranjang; stok menipis tetap merah polos tanpa kedip (kedip = habis, merah polos = menipis); produk tanpa batas stok tidak berkedip.
   v1.8.1 (25 Nov 2026): (1) AKTIVASI KODE SAJA — kolom email DIHAPUS dari semua tempat aktivasi (layar kunci, kartu Lisensi); aktivasi hanya butuh kode seperti dulu (perintah ARIFIN 21:15 WITA: v1.8.0 "terlalu ribet"). Email HANYA diminta di dua tempat: "Lupa kode?" (kirim ulang kode) dan "Pindah ke perangkat ini" (bila kode sudah dipakai perangkat lain + email cocok -> ikat ulang; record lama tanpa email menerima email yang dimasukkan). (2) PESAN GALAT JUJUR — fetch yang ditolak hanya disebut "tidak ada internet" bila navigator.onLine === false; bila internet menyala tapi fetch gagal -> "Tidak bisa terhubung ke server"; bila server menjawab dengan status bukan 2xx (mis. rules menolak tulis -> permission denied) -> "Server menolak, coba lagi". Berlaku di aktivasi, pindah perangkat, kirim ulang, dan keluar.
   v1.7.8 (25 Nov 2026): (1) CROP PERSEGI — satu pemotong untuk foto
   produk + gambar QRIS: sesudah pilih gambar, tampil bingkai persegi
   (geser untuk atur posisi, tombol ＋/－ untuk zoom, "Potong" simpan,
   "Batal" kembali tanpa menyimpan; tanpa pustaka luar); (2) QRIS
   TAJAM — gambar QRIS disimpan PNG (bukan JPEG 0.72) sisi terpanjang
   maks 1024px supaya tepi kode QR tetap tajam dan mudah di-scan
   (JPEG + diperkecil ke 512/320px yang membuat buram); (3) QRIS LAYAR
   PENUH — ketuk tombol QRIS di kasir (atau gambar QRIS di area QRIS)
   membuka overlay layar penuh: gambar QRIS besar + total besar +
   tombol Simpan Transaksi; Tutup kembali ke kasir (metode tetap QRIS).
   v1.7.7 (25 Nov 2026): (1) TOMBOL FLASH DI KAMERA BARCODE — tombol
   "🔦 Lampu" di modal scan (tersembunyi bila HP tidak mendukung torch;
   pustaka html5-qrcode sudah punya getRunningTrackCameraCapabilities +
   applyVideoConstraints); (2) PILIHAN PEMBAYARAN TUNAI / QRIS DI KASIR
   — dua tombol besar di keranjang (kembali ke Tunai tiap transaksi
   baru); QRIS: gambar QRIS warung diunggah di Pengaturan (diperkecil
   seperti foto produk, ikut cadangan JSON), area QRIS tampil di kasir
   (gambar + total + 1 kalimat), bayar = total, kembalian 0, transaksi
   tercatat metode tunai/qris (struk + Riwayat + Laporan dipisah).
   QRIS di sini STATIS: jumlah tetap diketik pembeli di aplikasi
   banknya — aplikasi offline tidak bisa membuat QRIS dinamis.
   v1.7.6 (25 Nov 2026): TATA LETAK TABLET OTOMATIS — aturan CSS
   @media screen (min-width: 768px): konten utama melebar (main 960px),
   grid Pilih Produk 3 kolom, tab Kasir 2 kolom (kiri keranjang +
   subtotal + total, kanan diskon/bayar/kembalian/tombol Simpan),
   dialog/modal melebar (560px). Di HP layar kecil tidak ada perubahan;
   urutan DOM dan logika JS tidak berubah.
   v1.7.5 (25 Nov 2026): PILIHAN CETAK EKSPLISIT — tiap tekan Cetak
   (label barcode maupun struk) tanya dulu lewat dialog kecil dua
   tombol besar: "PDF / Printer biasa" (dialog print sistem v1.7.4)
   atau "Printer Bluetooth" (ESC/POS 58mm; label thermal berisi nama +
   harga + barcode CODE128 GS k 73 + teks kode di bawah barcode,
   jumlah salinan ikut pemilih 1–48); bila Bluetooth belum terhubung,
   beri tahu singkat + arahkan ke Pengaturan > Printer.
   v1.7.4 (25 Nov 2026): (1) PEMBERITAHUAN UPDATE — saat layar utama
   dibuka + online, baca node /versi Firebase RTDB (fetch polos, tanpa
   secret); bila vc jarak jauh > VERSI_KODE lokal, dialog "Ada versi
   baru X — Unduh / Nanti", maks 1x sehari, tidak paksa, tidak unduh
   otomatis; (2) CETAK tersambung ke dialog print sistem Android lewat
   bridge native PrintBridge (window.print() polos di WebView tidak
   memunculkan apa-apa); lembar label barcode A4: N salinan label yang
   sama, grid 3 kolom, tiap label nama + harga + barcode CODE128 + kode.
   v1.7.3 (25 Nov 2026): URL database Firebase DI-HARDCODE, kolom URL
   dihapus dari Pengaturan; kartu Lisensi punya kolom masukkan kode +
   tombol "Aktifkan Kode"; spanduk masa percobaan bisa diketuk (buka
   Pengaturan + fokus ke kolom kode); teks versi jadi 1.7.3.
   v1.7.2 (25 Nov 2026): tautan "Beli Kode di lynk.id" (sambutan + kunci)
   langsung ke listing kode; teks versi "Tentang KasirKu" + catatan
   Laporan jadi 1.7.2.
   v1.7 (25 Nov 2026): tombol Hapus di tiap kartu Riwayat + modal 3 pilihan
   (Simpan dulu / Hapus / Batal); undo "Baru Dihapus" — transaksi terhapus
   bisa dipulihkan 1 hari; Riwayat tampil 50 terbaru + "Tampilkan lebih
   banyak" (+50); pengingat cadangan otomatis tiap 30 hari. TEKS SIMPEL
   (perintah pemilik 25 Nov 09:19): dialog dan tombol sependek mungkin,
   tanpa keterangan panjang.
   v1.6 (25 Nov 2026): Modal/HPP keluar dari "Lanjutan (opsional)" ke form
   utama; format ribuan otomatis saat mengetik uang (bayar/diskon/harga/
   modal) + pengurai bacaUang; jumlah di keranjang bisa diketik langsung;
   fokus kolom uang menggulir tombol Simpan ke tampilan (keyboard tidak
   menutupi Kembalian + Simpan); satuan baru Dus/Kg/Gram/Bungkus/Sachet/
   Renteng/Botol/Butir/Tabung (Kg/Gram curah desimal seperti Liter/mili).
   v1.5 (25 Nov 2026): layar sambutan (trial mulai HANYA sesudah tombol
   trial diketuk; masukkan kode dari sambutan); motto "Hitung cepat,
   jualan tenang."; printer hanya perangkat dipasangkan + animasi loading
   + daftar dikosongkan saat Bluetooth mati; Laporan: Produk Terlaris
   top 5 (sepanjang waktu) + Rekap Harian; Riwayat dikelompokkan per
   tanggal; tile menipis merah + batas minStok di form produk; Backup
   JSON + pulihkan + ekspor rekap CSV; tab Kasbon (tambah/lunas/tagih
   via WA); UI ramah semua usia.
   v1.4 — logika kasir toko lokal (web standar murni).
   v1.4: CETAK BLUETOOTH ESC/POS (permintaan ARIFIN 23 Nov 2026 —
   printer thermal dinyalakan tapi aplikasi tidak bisa menemukannya karena
   belum ada pencarian perangkat; tombol Cetak lama hanya dialog print
   sistem yang tidak melihat printer thermal Bluetooth). Pengaturan >
   Printer: cari perangkat (scan Bluetooth classic) + hubungkan + simpan
   + Cetak Tes; koneksi native RFCOMM SPP di MainActivity (WebView tidak
   bisa Bluetooth classic — Web Bluetooth hanya BLE GATT); byte ESC/POS
   58mm (32 kolom) dibentuk di JS (murni, bisa diuji Node) lalu dikirim
   native; tombol Cetak (sesudah bayar + riwayat) memakai Bluetooth bila
   printer tersimpan dan terhubung, bila tidak FALLBACK ke dialog print
   sistem. Isi struk TIDAK diubah (teksStruk yang sama).
   v1.4-test3: (1) IKON LAUNCHER PAS — foreground adaptive dibuat ulang
   (gambar mesin kasir diskalakan ke 62% bingkai, muat di zona aman 66dp;
   foreground lama gambar utuh terpotong masker launcher); (2) RIWAYAT:
   tiap kartu transaksi ada tombol Cetak + WA (cetak struk lewat
   window.print, WA memakai ulang teksStruk + linkWa).
   v1.4-test2: (1) TOMBOL KEMBALI pola SAMRIDE — onBackPressed native
   v1.4: KUNCI LISENSI + TRIAL 7 HARI (install -> pakai bebas 7 hari ->
   hari ke-8 terkunci -> kode unik terikat perangkat, cek ke Firebase RTDB
   sekali) + FOTO PRODUK (kamera/galeri, diperkecil sebelum simpan) +
   CETAK BARCODE SENDIRI (kode internal KSR-0001, CODE128 via JsBarcode
   bundle lokal, cetak label lewat window.print).
   v1.4-test2: (1) TOMBOL KEMBALI pola SAMRIDE — onBackPressed native
   diserahkan ke tanganiTombolKembali(): modal ditutup dulu, layar dalam
   kembali ke kasir, di kasir tampil dialog bersih "Apakah Anda ingin
   keluar?" (Ya/Tidak saja, tanpa URL/teks lain) -> Ya memanggil
   AndroidBridge.keluarAplikasi(); (2) tautan mailto:/tel: dibuka lewat
   Intent native (MainActivity), bukan WebView.
   v1.3: halaman Kasir bersih + halaman Pilih Produk (grid ketuk nama).
   Barcode BUKAN kunci produk: satu produk boleh pegang BANYAK barcode.
   Struk via WA (wa.me). Haptic: getar halus tiap ketukan tombol.
   Tanpa API khusus Android: data di localStorage, tanpa fetch/server
   kecuali SEKALI saat aktivasi kode (cek Firebase RTDB).
   Bagian logika (KasirLogic) tidak menyentuh DOM supaya bisa diuji di Node. */
(function (root) {
  "use strict";

  var KEY_PRODUK = "kasirku_products_v1";
  var KEY_TRX = "kasirku_txns_v1";
  var KEY_HURUF = "kasirku_huruf_v1";
  /* v2.0.2 — ukuran kolom produk + daftar kode promo (Pengaturan). */
  var KEY_UKURAN_KOLOM = "kasirku_ukuran_kolom_v1";
  var KEY_PROMO = "kasirku_promo_v1";
  var MIN_STOK_DEFAULT = 5;
  var DURASI_GETAR = 12; /* ms — getar halus tiap ketukan tombol */
  /* v1.4 — lisensi + trial */
  var KEY_LISENSI = "kasirku_lisensi_v1";
  /* v1.4 — printer Bluetooth tersimpan (nama + MAC) */
  var KEY_PRINTER = "kasirku_printer_v1";
  /* v1.7.7 — gambar QRIS warung tersimpan (data URL, di Pengaturan) */
  var KEY_QRIS = "kasirku_qris_v1";
  /* v2.0.5 — rekening bank warung (Pengaturan > Rekening Bank) */
  var KEY_REKENING = "kasirku_rekening_v1";
  /* v1.9.3 — nama + logo warung (Pengaturan > Warung) dan kontrol
     tombol suara (Pengaturan > Tombol Suara), tersimpan di perangkat. */
  var KEY_WARUNG = "kasirku_warung_v1";
  var KEY_MIC = "kasirku_mic_v1";
  var TRIAL_HARI = 7;          /* install -> pakai bebas 7 hari, hari ke-8 terkunci */
  var MASA_KODE_HARI = 30;     /* kode berlaku 30 hari sejak diterbitkan */
  /* v1.9.0 — LANGGANAN BULANAN: kode bulanan berlaku 30 hari SEJAK
     DIMASUKKAN ke aplikasi (aktifMs), bukan sejak dibeli/diterbitkan.
     Sekali bayar tetap selamanya (tanpa aktifMs). */
  var MASA_LANGGANAN_HARI = 30;

  /* Skala ukuran huruf: Normal 1, Besar 1.15, Sangat Besar 1.3. */
  var SKALA_HURUF = { normal: 1, besar: 1.15, sangat: 1.3 };
  function skalaHuruf(nama) {
    var s = SKALA_HURUF[String(nama || "").toLowerCase()];
    return s ? s : 1;
  }

  /* v2.0.2 — ukuran kolom produk: kecil / sedang / besar.
     v2.0.4 — bawaan kembali Sedang (ARIFIN 30 Nov 2026: tile Kecil
     kecil-kecil banget, samakan yang di kafe-kafe). Nilai apa pun di
     luar itu (termasuk kosong) jatuh ke "sedang". */
  var UKURAN_KOLOM_VALID = ["kecil", "sedang", "besar"];
  function normalisasiUkuranKolom(nama) {
    var n = String(nama || "").toLowerCase();
    return UKURAN_KOLOM_VALID.indexOf(n) !== -1 ? n : "sedang";
  }

  /* Getar aman: panggil vibrate bila tersedia, diam bila tidak ada/tidak
     didukung — tidak pernah melempar galat. */
  function getarAman(vibrateFn) {
    if (typeof vibrateFn !== "function") return false;
    try { vibrateFn(DURASI_GETAR); return true; }
    catch (e) { return false; }
  }

  function rupiah(n) {
    n = Math.round(Number(n) || 0);
    return "Rp" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function angka(v, def) {
    var n = parseFloat(v);
    return isNaN(n) ? (def || 0) : n;
  }

  /* v1.6 — baca uang yang diketik dengan pemisah ribuan ("20.000" -> 20000).
     angka() memakai parseFloat mentah ("20.000" terbaca 20), jadi uang yang
     tampil berformat ribuan WAJIB dibaca lewat helper ini, bukan angka().
     v1.8.8 — desimal koma Indonesia: "20,5" -> 20.5, "20.000,50" -> 20000.5
     (titik = ribuan dihapus, koma = desimal diganti titik). */
  function bacaUang(v) {
    var s = String(v == null ? "" : v).replace(/\./g, "").replace(",", ".").trim();
    var n = parseFloat(s);
    return isNaN(n) ? 0 : n;
  }

  /* v1.6 — format ribuan tanpa "Rp": 20000 -> "20.000". */
  function formatRibu(n) {
    n = Math.round(Number(n) || 0);
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  /* v1.8.5 — ubah ucapan angka Indonesia jadi digit ("lima puluh ribu"
     -> 50000, "50 ribu" -> 50000, "50.000" -> 50000, "dua juta" ->
     2000000). Dipakai tombol mic di kolom uang (bayar + harga).
     v1.8.8 — DESIMAL: "nol koma lima" -> 0.5, "dua puluh koma lima
     puluh" -> 20.5, "nol koma nol lima" -> 0.05, "satu koma dua lima"
     -> 1.25 (kata "koma"/"titik" = pemisah desimal; bagian pecahan
     dibaca sebagai rangkaian digit); token digit berkoma = desimal
     ("20,50" -> 20.5, titik tetap pemisah ribuan: "1.000" -> 1000);
     kata pecahan: "setengah" -> 0.5, "seperempat" -> 0.25, "tiga
     perempat" -> 0.75 (boleh sesudah bilangan bulat: "satu setengah"
     -> 1.5). Mengembalikan angka, atau null bila tidak ada angka
     yang dikenali. */
  var SATUAN_KATA = { nol: 0, satu: 1, dua: 2, tiga: 3, empat: 4, lima: 5, enam: 6, tujuh: 7, delapan: 8, sembilan: 9 };
  /* v1.8.8 — parse bilangan BULAT dari daftar kata (logika v1.8.5,
     dipindah ke helper supaya dipakai ulang untuk bagian sebelum koma).
     Token digit berkoma = desimal ("20,50" -> 20.5); token bertitik
     = ribuan ("1.000" -> 1000). */
  function angkaBulatDariKata(kata) {
    var hasil = 0, sementara = 0, satuanTerakhir = 0, ketemu = false;
    function tambahSatuan(n) { sementara += n; satuanTerakhir = n; ketemu = true; }
    for (var i = 0; i < kata.length; i++) {
      var k = kata[i];
      if (!k) continue;
      if (SATUAN_KATA[k] !== undefined) { tambahSatuan(SATUAN_KATA[k]); continue; }
      if (/^\d+([.,]\d+)*$/.test(k)) {
        var tokenAngka;
        if (k.indexOf(",") !== -1) tokenAngka = parseFloat(k.replace(/\./g, "").replace(",", "."));
        else tokenAngka = parseInt(k.replace(/\./g, ""), 10);
        tambahSatuan(tokenAngka); continue;
      }
      if (k === "sepuluh") { tambahSatuan(10); continue; }
      if (k === "sebelas") { tambahSatuan(11); continue; }
      if (k === "belas") { sementara += 10; ketemu = true; continue; } /* "dua belas" */
      if (k === "puluh") { sementara = sementara - satuanTerakhir + satuanTerakhir * 10; ketemu = true; continue; } /* "dua puluh" */
      if (k === "seratus") { sementara += 100; ketemu = true; continue; }
      if (k === "ratus") { sementara = sementara === 0 ? 100 : sementara * 100; ketemu = true; continue; } /* "dua ratus" */
      if (k === "seribu") { hasil += 1000; sementara = 0; satuanTerakhir = 0; ketemu = true; continue; }
      if (k === "ribu") { hasil += sementara * 1000; sementara = 0; satuanTerakhir = 0; ketemu = true; continue; }
      if (k === "sejuta") { hasil += 1000000; sementara = 0; satuanTerakhir = 0; ketemu = true; continue; }
      if (k === "juta") { hasil += (sementara === 0 ? 1000000 : sementara * 1000000); sementara = 0; satuanTerakhir = 0; ketemu = true; continue; }
      var gabung = k.match(/^(satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan)(belas|puluh|ratus)$/);
      if (gabung) {
        var n = SATUAN_KATA[gabung[1]];
        if (gabung[2] === "belas") sementara += 10 + n;
        else if (gabung[2] === "puluh") sementara += n * 10;
        else sementara += n * 100;
        ketemu = true; continue;
      }
      /* kata lain (mis. "rupiah") diabaikan */
    }
    if (!ketemu) return null;
    return hasil + sementara;
  }
  /* v1.8.8 — parse bagian PECAHAN sesudah "koma"/"titik" sebagai
     rangkaian digit ("lima" -> 0.5, "lima puluh" -> 0.50, "nol lima"
     -> 0.05, "dua lima" -> 0.25). Kata yang bukan angka menghentikan
     pembacaan (mis. satuan "kilo" di ujung ucapan). */
  function pecahanDigitDariKata(kata) {
    var digit = "";
    for (var i = 0; i < kata.length; i++) {
      var k = kata[i];
      if (!k) continue;
      if (/^\d[\d.,]*$/.test(k)) { digit += k.replace(/[.,]/g, ""); continue; }
      if (SATUAN_KATA[k] !== undefined) {
        var n = SATUAN_KATA[k];
        var berikut = kata[i + 1];
        if (berikut === "puluh") { digit += String(n * 10); i++; continue; }
        if (berikut === "belas") { digit += String(10 + n); i++; continue; }
        if (berikut === "ratus") { digit += String(n * 100); i++; continue; }
        digit += String(n); continue;
      }
      if (k === "sepuluh") { digit += "10"; continue; }
      if (k === "sebelas") { digit += "11"; continue; }
      if (k === "seratus") { digit += "100"; continue; }
      var gabung = k.match(/^(satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan)(belas|puluh|ratus)$/);
      if (gabung) {
        var m = SATUAN_KATA[gabung[1]];
        if (gabung[2] === "belas") digit += String(10 + m);
        else if (gabung[2] === "puluh") digit += String(m * 10);
        else digit += String(m * 100);
        continue;
      }
      break;
    }
    if (!digit) return null;
    return parseInt(digit, 10) / Math.pow(10, digit.length);
  }
  function angkaDariUcapan(teks) {
    if (teks == null) return null;
    var bersih = String(teks).toLowerCase().replace(/rp(?=\d)/g, "").replace(/[^a-z0-9.,]/g, " ");
    var kata = bersih.split(/\s+/).filter(function (k) { return !!k; });
    if (!kata.length) return null;
    /* kata pecahan: "setengah" / "seperempat" / "<n> perempat" */
    var idxSeperempat = kata.indexOf("seperempat");
    if (idxSeperempat !== -1) {
      var bulatSeperempat = angkaBulatDariKata(kata.slice(0, idxSeperempat));
      return (bulatSeperempat || 0) + 0.25;
    }
    var idxSetengah = kata.indexOf("setengah");
    if (idxSetengah !== -1) {
      var bulatSetengah = angkaBulatDariKata(kata.slice(0, idxSetengah));
      return (bulatSetengah || 0) + 0.5;
    }
    var idxPerempat = kata.indexOf("perempat");
    if (idxPerempat !== -1) {
      var pembilangKata = kata[idxPerempat - 1];
      var pembilang = pembilangKata !== undefined && SATUAN_KATA[pembilangKata] !== undefined ? SATUAN_KATA[pembilangKata] : null;
      if (pembilang !== null) {
        var bulatPerempat = angkaBulatDariKata(kata.slice(0, idxPerempat - 1));
        return (bulatPerempat || 0) + pembilang / 4;
      }
    }
    /* pemisah desimal: kata "koma" / "titik" */
    var idxDes = -1;
    for (var i = 0; i < kata.length; i++) { if (kata[i] === "koma" || kata[i] === "titik") { idxDes = i; break; } }
    if (idxDes !== -1) {
      var bulat = angkaBulatDariKata(kata.slice(0, idxDes));
      var pecah = pecahanDigitDariKata(kata.slice(idxDes + 1));
      if (bulat === null && pecah === null) return null;
      return (bulat || 0) + (pecah || 0);
    }
    return angkaBulatDariKata(kata);
  }

  /* v1.8.7 — barcode dari ucapan: kata digit (nol–sembilan) digabung
     jadi rangkaian digit ("delapan sembilan sembilan" -> "899");
     token yang sudah berupa digit dipakai apa adanya (termasuk
     campuran kata + digit: "delapan 99" -> "899"); bila ada kata
     lain, teks mentah dipakai dengan spasi dibersihkan. */
  function digitDariUcapan(teks) {
    if (teks == null) return "";
    var bersih = String(teks).trim().toLowerCase().replace(/[^a-z0-9]/g, " ");
    var kata = bersih.split(/\s+/).filter(function (k) { return !!k; });
    if (!kata.length) return "";
    var digit = [];
    for (var i = 0; i < kata.length; i++) {
      var k = kata[i];
      if (/^\d+$/.test(k)) { digit.push(k); continue; }
      if (SATUAN_KATA[k] !== undefined) { digit.push(String(SATUAN_KATA[k])); continue; }
      return bersih.replace(/\s+/g, "");
    }
    return digit.join("");
  }

  /* Format jumlah: 2 -> "2", 0.5 -> "0,5", 100 -> "100". */
  function formatQty(q) {
    var s = String(Math.round(angka(q) * 100) / 100);
    return s.replace(".", ",");
  }

  function tanggalHariIni(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, t = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (t < 10 ? "0" : "") + t;
  }

  function isBulk(p) {
    var s = (p && p.satuan) || "Pcs";
    return s === "Liter" || s === "mili" || s === "Kg" || s === "Gram";
  }

  function satuanLabel(p) {
    return (p && p.satuan) || "Pcs";
  }

  /* Stok terbatas = ada angka stok. Stok kosong/null = tidak dibatasi. */
  function stokTerbatas(p) {
    return p && p.stok !== null && p.stok !== undefined && p.stok !== "" && !isNaN(parseFloat(p.stok));
  }

  /* v1.5 — stok menipis: stok terbatas dan sudah di batas (minStok) atau
     di bawahnya. Produk lama tanpa minStok memakai bawaan 5. */
  function stokMenipis(p) {
    return !!stokTerbatas(p) && angka(p.stok) <= angka(p.minStok, MIN_STOK_DEFAULT);
  }

  /* Langkah + / - di keranjang: Pcs 1, Liter 0.5, mili 100, Kg 0.25, Gram 100. */
  function langkahQty(p) {
    var s = satuanLabel(p);
    if (s === "Liter") return 0.5;
    if (s === "mili") return 100;
    if (s === "Kg") return 0.25;
    if (s === "Gram") return 100;
    return 1;
  }

  /* Tombol cepat jumlah (v2.0.7: Liter 0,5 dihapus atas permintaan
     ARIFIN): Liter -> 1, 2 ; mili -> 100, 250, 500 ;
     Kg -> 1/4, 1/2, 1 ; Gram -> 100, 250, 500. */
  function jumlahCepat(p) {
    var s = satuanLabel(p);
    if (s === "Liter") return [1, 2];
    if (s === "mili") return [100, 250, 500];
    if (s === "Kg") return [0.25, 0.5, 1];
    if (s === "Gram") return [100, 250, 500];
    return [1, 2, 5];
  }

  /* v2.0.0 — KETUK SAJA (keluhan ARIFIN 30 Nov 2026: gulir ke bawah
     langsung membuka kolom sendiri). Ketuk = jari naik dengan gerak
     <= 12px dalam <= 600 ms; selebihnya itu gulir. Murni (tanpa DOM)
     supaya bisa diuji langsung. */
  var KETUK_GERAK_MAKS_PX = 12;
  var KETUK_WAKTU_MAKS_MS = 600;
  function ketukAdalahTap(awal, akhir) {
    if (!awal || !akhir) return false;
    var dx = (akhir.x || 0) - (awal.x || 0);
    var dy = (akhir.y || 0) - (awal.y || 0);
    var gerak = Math.sqrt(dx * dx + dy * dy);
    var lama = (akhir.t || 0) - (awal.t || 0);
    return gerak <= KETUK_GERAK_MAKS_PX && lama >= 0 && lama <= KETUK_WAKTU_MAKS_MS;
  }

  function produkContoh() {
    return [
      { id: "p1", nama: "Minyak Goreng 2L", kategori: "Sembako", harga: 42000, hpp: 36000, stok: 12, satuan: "Pcs", barcodes: ["899123456001"], minStok: 5, foto: "produk/p1-minyak-goreng-2l.jpg" },
      { id: "p2", nama: "Minyak Goreng Curah", kategori: "Sembako", harga: 15000, hpp: 12000, stok: 50, satuan: "Liter", barcodes: ["899123456002"], minStok: 5, foto: "produk/p2-minyak-goreng-curah.jpg" },
      { id: "p3", nama: "Kopi Sachet", kategori: "Minuman", harga: 1500, hpp: 1000, stok: 48, satuan: "Pcs", barcodes: ["899123456003"], minStok: 10, foto: "produk/p3-kopi-sachet.jpg" },
      { id: "p4", nama: "Mie Instan", kategori: "Makanan", harga: 3500, hpp: 2800, stok: 30, satuan: "Pcs", barcodes: ["899123456004"], minStok: 5, foto: "produk/p4-mie-instan.jpg" },
      { id: "p5", nama: "Sirup Melon", kategori: "Minuman", harga: 25, hpp: 18, stok: 5000, satuan: "mili", barcodes: ["899123456005"], minStok: 5, foto: "produk/p5-sirup-melon.jpg" },
      { id: "p6", nama: "Gorengan Pisang", kategori: "Gorengan", harga: 2000, hpp: 1200, stok: null, satuan: "Pcs", barcodes: [], minStok: 5, foto: "produk/p6-gorengan-pisang.jpg" },
      { id: "p7", nama: "Es Teh Manis", kategori: "Minuman", harga: 5000, hpp: 2000, stok: null, satuan: "Pcs", barcodes: [], minStok: 5, foto: "produk/p7-es-teh-manis.jpg" }
    ];
  }

  /* Migrasi data v1.0/v1.1/v1.2 -> v1.3: semua field lama dipertahankan apa
     adanya, field yang belum ada diisi default. Barcode tunggal lama
     (field `barcode`) diubah jadi array `barcodes` berisi satu barcode.
     Tidak ada data yang dihapus. */
  function migrasikanProduk(products) {
    /* v2.0.6: peta foto contoh — data lama (sebelum v2.0.5) tersimpan tanpa
       foto; produk contoh (id p1–p7) diisi fotonya otomatis di bawah. */
    var fotoContoh = {};
    produkContoh().forEach(function (x) { fotoContoh[x.id] = x.foto; });
    return (products || []).map(function (p) {
      var c = {}; for (var k in p) c[k] = p[k];
      if (!c.satuan) c.satuan = "Pcs";
      if (c.minStok === undefined || c.minStok === null || c.minStok === "") c.minStok = MIN_STOK_DEFAULT;
      if (!c.kategori) c.kategori = "Umum";
      /* hpp kosong (undefined/null/"") = tidak diketahui -> laba tidak dihitung */
      if (c.hpp === undefined || c.hpp === null || c.hpp === "") c.hpp = 0;
      /* v1.4: foto produk — dipertahankan bila ada, null bila belum ada */
      if (c.foto === undefined) c.foto = null;
      /* v2.0.6: foto contoh yang hilang diisi ulang — hanya bila produk ini
         memang produk contoh (id p1–p7) dan belum punya foto; foto buatan
         pengguna tidak pernah ditimpa. */
      if (!c.foto && fotoContoh[c.id]) c.foto = fotoContoh[c.id];
      /* v1.3: barcode tunggal -> array barcodes (satu produk boleh banyak barcode) */
      if (!c.barcodes || !c.barcodes.length) {
        c.barcodes = c.barcode ? [String(c.barcode).trim()] : [];
      }
      delete c.barcode;
      return c;
    });
  }

  /* Semua barcode milik satu produk (array; produk tanpa barcode -> []). */
  function barcodes(p) {
    if (!p) return [];
    if (p.barcodes && p.barcodes.length) return p.barcodes.slice();
    if (p.barcode) return [String(p.barcode).trim()];
    return [];
  }

  /* Sambungkan barcode baru ke produk (murni, tanpa mutasi): bila sudah ada,
     kembalikan salinan apa adanya; bila belum, tambahkan ke akhir array. */
  function tambahBarcode(products, idProduk, kode) {
    kode = String(kode == null ? "" : kode).trim();
    var salin = products.map(function (p) {
      var c = {}; for (var k in p) c[k] = p[k];
      c.barcodes = barcodes(p);
      delete c.barcode;
      return c;
    });
    if (!kode) return salin;
    for (var i = 0; i < salin.length; i++) {
      if (salin[i].id === idProduk) {
        var ada = false;
        for (var j = 0; j < salin[i].barcodes.length; j++)
          if (salin[i].barcodes[j] === kode) ada = true;
        if (!ada) salin[i].barcodes.push(kode);
      }
    }
    return salin;
  }

  /* Kelompokkan produk per kategori untuk grid Pilih Produk. Produk tanpa
     kategori masuk "Lainnya" (selalu paling akhir). */
  function susunKategori(products) {
    var urutan = [], kelompok = {};
    (products || []).forEach(function (p) {
      var kat = (p.kategori || "").trim() || "Lainnya";
      if (!kelompok[kat]) { kelompok[kat] = []; urutan.push(kat); }
      kelompok[kat].push(p);
    });
    urutan.sort(function (a, b) {
      if (a === "Lainnya") return 1;
      if (b === "Lainnya") return -1;
      return a < b ? -1 : a > b ? 1 : 0;
    });
    return urutan.map(function (kat) { return { kategori: kat, items: kelompok[kat] }; });
  }

  /* Ketuk nama produk: Pcs langsung masuk keranjang (false = tidak perlu
     panel jumlah); barang curah (Liter/mili/Kg/Gram) perlu panel jumlah dulu (true). */
  function butuhJumlah(p) {
    return isBulk(p);
  }

  function hitungSubtotal(items) {
    var s = 0;
    for (var i = 0; i < items.length; i++) s += angka(items[i].harga) * angka(items[i].qty);
    return s;
  }

  function hitungTotal(subtotal, diskon) {
    var d = Math.max(0, angka(diskon));
    return Math.max(0, angka(subtotal) - d);
  }

  function hitungKembalian(bayar, total) {
    return angka(bayar) - angka(total);
  }

  /* ---------- KODE PROMO (v2.0.2, ganti Diskon Rp) ----------
     Daftar kode disimpan di localStorage (KEY_PROMO): [{kode, diskon}].
     Kode dinormalisasi (huruf besar, tanpa spasi) supaya "kopi10" dan
     "KOPI10" sama. Diskon Rp dipotong dari subtotal lewat hitungTotal
     yang sama (diskon = potongan promo). Fungsi-fungsi ini murni
     (tanpa DOM) supaya bisa diuji di Node. */
  function normalisasiKodePromo(kode) {
    return String(kode || "").trim().toUpperCase().replace(/\s+/g, "");
  }
  function cariPromo(daftar, kode) {
    var k = normalisasiKodePromo(kode);
    if (!k) return null;
    var list = Array.isArray(daftar) ? daftar : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && normalisasiKodePromo(list[i].kode) === k) return list[i];
    }
    return null;
  }
  function validasiPromo(daftar, kode, diskon) {
    var k = normalisasiKodePromo(kode);
    if (!k) return { ok: false, pesan: "Isi kode promonya dulu." };
    if (k.length > 20) return { ok: false, pesan: "Kode promo maksimal 20 huruf/angka." };
    if (/[^A-Z0-9]/.test(k)) return { ok: false, pesan: "Kode promo hanya boleh huruf dan angka." };
    var d = Math.floor(angka(diskon));
    if (!(d > 0)) return { ok: false, pesan: "Isi diskonnya (Rp, lebih dari 0)." };
    if (d > 10000000) return { ok: false, pesan: "Diskon maksimal Rp10.000.000." };
    if (cariPromo(daftar, k)) return { ok: false, pesan: "Kode " + k + " sudah ada." };
    return { ok: true, kode: k, diskon: d };
  }
  function tambahPromo(daftar, kode, diskon) {
    var v = validasiPromo(daftar, kode, diskon);
    if (!v.ok) return { ok: false, pesan: v.pesan, daftar: Array.isArray(daftar) ? daftar.slice() : [] };
    var baru = (Array.isArray(daftar) ? daftar.slice() : []);
    baru.push({ kode: v.kode, diskon: v.diskon });
    return { ok: true, daftar: baru, pesan: "Kode promo " + v.kode + " ditambah." };
  }
  function hapusPromo(daftar, kode) {
    var k = normalisasiKodePromo(kode);
    var list = Array.isArray(daftar) ? daftar : [];
    return list.filter(function (p) { return p && normalisasiKodePromo(p.kode) !== k; });
  }

  function hitungLaba(items) {
    var l = 0;
    for (var i = 0; i < items.length; i++)
      l += (angka(items[i].harga) - angka(items[i].hpp)) * angka(items[i].qty);
    return l;
  }

  /* Apakah ada HPP yang diketahui di item-item ini (untuk tampilkan laba)? */
  function adaHpp(items) {
    for (var i = 0; i < items.length; i++) if (angka(items[i].hpp) > 0) return true;
    return false;
  }

  function cariProduk(products, q) {
    q = (q || "").toLowerCase().trim();
    if (!q) return products.slice();
    return products.filter(function (p) {
      return (p.nama + " " + (p.kategori || "") + " " + barcodes(p).join(" "))
        .toLowerCase().indexOf(q) !== -1;
    });
  }

  function cariByBarcode(products, kode) {
    kode = String(kode == null ? "" : kode).trim();
    if (!kode) return null;
    for (var i = 0; i < products.length; i++) {
      var daftar = barcodes(products[i]);
      for (var j = 0; j < daftar.length; j++)
        if (String(daftar[j]).trim() === kode) return products[i];
    }
    return null;
  }

  /* Teks struk untuk dikirim via WhatsApp. */
  /* v1.9.3 (koreksi ARIFIN 27 Nov 16:03): baris pertama struk memakai
     NAMA WARUNG bila sudah diisi di Pengaturan, fallback "KasirKu"
     bila kosong. Satu teksStruk dipakai WA + printer + PDF, jadi nama
     warung otomatis tampil di ketiganya. Logo TIDAK ikut dicetak
     (bitmap printer + logo PDF ditunda ARIFIN). */
  function teksStruk(trx, namaWarung) {
    var garis = "------------------------------";
    var nama = String(namaWarung || "").trim() || "KasirKu";
    var baris = ["*" + nama + "*", trx.waktu, garis];
    trx.items.forEach(function (it) {
      baris.push(it.nama + " x " + formatQty(it.qty) + " " + (it.satuan || "Pcs")
        + " = " + rupiah(it.harga * it.qty));
    });
    baris.push(garis);
    baris.push("Subtotal: " + rupiah(trx.subtotal));
    if (trx.diskon > 0) baris.push(trx.promoKode ? "Kode promo " + trx.promoKode + ": -" + rupiah(trx.diskon) : "Diskon: " + rupiah(trx.diskon));
    baris.push("*Total: " + rupiah(trx.total) + "*");
    /* v1.7.7 — baris Metode; QRIS: bayar = total, tanpa kembalian.
       v2.0.5 — Transfer Bank ikut pola QRIS (bayar = total, tanpa kembalian). */
    baris.push("Metode: " + (trx.metode === "qris" ? "QRIS" : trx.metode === "transfer" ? "Transfer Bank" : "Tunai"));
    if (trx.metode === "qris") {
      baris.push("QRIS: " + rupiah(trx.bayar));
    } else if (trx.metode === "transfer") {
      baris.push("Transfer Bank: " + rupiah(trx.bayar));
    } else {
      baris.push("Tunai: " + rupiah(trx.bayar));
      baris.push("Kembalian: " + rupiah(trx.kembalian));
    }
    baris.push("Terima kasih sudah berbelanja!");
    return baris.join("\n");
  }

  /* Tautan WA: nomor terisi -> wa.me/nomor; kosong -> api.whatsapp.com/send
     (pengguna pilih kontak sendiri). Nomor dibersihkan ke digit saja. */
  function linkWa(nomor, teks) {
    var digit = String(nomor || "").replace(/[^0-9]/g, "");
    if (digit.indexOf("0") === 0) digit = "62" + digit.slice(1);
    var isi = encodeURIComponent(teks);
    if (digit) return "https://wa.me/" + digit + "?text=" + isi;
    return "https://api.whatsapp.com/send?text=" + isi;
  }

  /* ================= ESC/POS 58mm — printer thermal Bluetooth (v1.4)
     WebView tidak bisa Bluetooth classic (Web Bluetooth hanya BLE GATT),
     sedangkan printer thermal pakai SPP — jadi byte dibentuk di sini
     (logika murni, bisa diuji di Node) lalu dikirim native lewat
     PrinterBridge.printBase64. Lebar struk 58mm = 32 kolom.
     Isi struk TIDAK diubah: teksStruk yang sama dengan struk WA / cetak
     sistem, hanya jalurnya yang baru. */
  var ESCPOS_LEBAR = 32;
  function escposBersih(teks) {
    // buang penanda tebal WA (*) + ganti karakter non-Latin-1 (mis. —) jadi "-"
    return String(teks == null ? "" : teks).replace(/\*/g, "")
      .replace(/[^\x00-\xFF]/g, "-");
  }
  function escposPotongBaris(baris) {
    // potong baris yang lebih panjang dari 32 kolom; usahakan putus di spasi
    var bersih = escposBersih(baris), keluar = [];
    while (bersih.length > ESCPOS_LEBAR) {
      var pot = bersih.lastIndexOf(" ", ESCPOS_LEBAR);
      if (pot <= 0) pot = ESCPOS_LEBAR;
      keluar.push(bersih.slice(0, pot));
      bersih = bersih.slice(pot).replace(/^ +/, "");
    }
    keluar.push(bersih);
    return keluar;
  }
  function escposBytes(teks) {
    var b = [0x1B, 0x40]; /* ESC @ = init printer */
    String(teks == null ? "" : teks).split("\n").forEach(function (baris) {
      escposPotongBaris(baris).forEach(function (p) {
        for (var i = 0; i < p.length; i++) b.push(p.charCodeAt(i) & 0xFF);
        b.push(0x0A); /* LF */
      });
    });
    b.push(0x0A, 0x0A, 0x0A, 0x1D, 0x56, 0x00); /* feed 3 baris + GS V = potong kertas */
    return b;
  }
  function escposBase64(teks) {
    var b = escposBytes(teks), s = "";
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    if (typeof btoa !== "undefined") return btoa(s);
    return ""; /* Node (uji) tidak punya btoa — byte diuji langsung via escposBytes */
  }
  function teksStrukTes(namaPrinter) {
    return "KasirKu\nTes Printer Bluetooth\n" + (namaPrinter || "Printer thermal 58mm")
      + "\n------------------------------\nCetak tes berhasil\nTerima kasih";
  }

  /* ============ LABEL THERMAL 58mm via Bluetooth (v1.7.5) ============
     Satu label: nama produk + harga + barcode CODE128 + teks kode di
     bawah barcode (HRI). Barcode dibentuk dengan perintah ESC/POS baku
     GS k 73 (CODE128, Code Set B — awalan "{B"), lebar modul GS w 2
     (lebar total ±290 dot < 384 dot lebar kertas 58mm; w 3 akan
     meluber), tinggi GS h 64, HRI di bawah barcode (GS H 2, font A).
     Byte dibentuk murni di sini (bisa diuji Node) lalu dikirim native
     lewat PrinterBridge.printBase64 — pola yang sama dengan struk. */
  function jepitJumlahLabel(n) {
    n = parseInt(n, 10);
    if (isNaN(n)) return 12; /* bawaan pemilih jumlah label */
    return Math.max(1, Math.min(48, n));
  }
  function escposKodeBarcode(kode) {
    /* hanya karakter ASCII yang bisa dikode Code Set B (0x20-0x7E) */
    return String(kode == null ? "" : kode).replace(/[^\x20-\x7E]/g, "");
  }
  function escposTengah(baris) {
    var b = escposBersih(baris);
    if (b.length >= ESCPOS_LEBAR) return b;
    var kiri = Math.floor((ESCPOS_LEBAR - b.length) / 2);
    return new Array(kiri + 1).join(" ") + b;
  }
  function escposLabelBytes(nama, hargaRupiah, kode) {
    var k = escposKodeBarcode(kode);
    if (!k) return [];
    var b = [0x1B, 0x40]; /* ESC @ = init printer */
    b.push(0x1B, 0x61, 0x01); /* ESC a 1 = rata tengah */
    escposPotongBaris(nama || "").forEach(function (p) {
      var t = escposTengah(p);
      for (var i = 0; i < t.length; i++) b.push(t.charCodeAt(i) & 0xFF);
      b.push(0x0A);
    });
    var h = escposTengah(hargaRupiah || "");
    for (var j = 0; j < h.length; j++) b.push(h.charCodeAt(j) & 0xFF);
    b.push(0x0A);
    b.push(0x1D, 0x77, 0x02); /* GS w 2 = lebar modul barcode */
    b.push(0x1D, 0x68, 0x40); /* GS h 64 = tinggi barcode */
    b.push(0x1D, 0x66, 0x00); /* GS f 0 = font HRI A */
    b.push(0x1D, 0x48, 0x02); /* GS H 2 = teks kode di bawah barcode */
    var data = "{B" + k;
    b.push(0x1D, 0x6B, 0x49, data.length); /* GS k 73 = CODE128 */
    for (var d = 0; d < data.length; d++) b.push(data.charCodeAt(d) & 0xFF);
    b.push(0x1B, 0x61, 0x00); /* ESC a 0 = rata kiri lagi */
    b.push(0x0A, 0x0A, 0x0A, 0x1D, 0x56, 0x00); /* feed + GS V = potong */
    return b;
  }
  function escposLabelBanyakBytes(nama, hargaRupiah, kode, jumlah) {
    var satu = escposLabelBytes(nama, hargaRupiah, kode);
    if (!satu.length) return [];
    var n = jepitJumlahLabel(jumlah), keluar = [];
    for (var i = 0; i < n; i++) keluar = keluar.concat(satu);
    return keluar;
  }
  function escposBytesKeBase64(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i] & 0xFF);
    if (typeof btoa !== "undefined") return btoa(s);
    return ""; /* Node (uji) tidak punya btoa — byte diuji langsung */
  }
  function escposLabelBase64(nama, hargaRupiah, kode, jumlah) {
    return escposBytesKeBase64(escposLabelBanyakBytes(nama, hargaRupiah, kode, jumlah));
  }

  /* Tambah item ke keranjang (murni, tanpa mutasi): produk yang sama bergabung
     di satu baris, jumlahnya dijumlah. qty default 1 (untuk Pcs hasil scan). */
  function tambahItem(cart, produk, qty) {
    var q = angka(qty, 0);
    if (!(q > 0)) q = 1;
    var baru = cart.map(function (c) { return { id: c.id, qty: c.qty }; });
    var ada = null;
    baru.forEach(function (c) { if (c.id === produk.id) ada = c; });
    if (ada) ada.qty = Math.round((angka(ada.qty) + q) * 100) / 100;
    else baru.push({ id: produk.id, qty: q });
    return baru;
  }

  function stokKurang(products, items) {
    var kurang = [];
    for (var i = 0; i < items.length; i++) {
      var p = null;
      for (var j = 0; j < products.length; j++) if (products[j].id === items[i].id) p = products[j];
      if (!p) { kurang.push({ id: items[i].id, nama: items[i].nama, perlu: items[i].qty, ada: 0 }); continue; }
      if (!stokTerbatas(p)) continue; /* stok tidak dibatasi */
      if (angka(p.stok) < angka(items[i].qty))
        kurang.push({ id: p.id, nama: p.nama, perlu: items[i].qty, ada: p.stok });
    }
    return kurang;
  }

  /* Kembalikan salinan produk dengan stok sudah dikurangi (tidak mutasi input).
     Produk tanpa batas stok tidak berubah. */
  function terapkanPenjualan(products, items) {
    var salin = products.map(function (p) {
      var c = {}; for (var k in p) c[k] = p[k]; return c;
    });
    for (var i = 0; i < items.length; i++)
      for (var j = 0; j < salin.length; j++)
        if (salin[j].id === items[i].id && stokTerbatas(salin[j]))
          salin[j].stok = Math.round((angka(salin[j].stok) - angka(items[i].qty)) * 100) / 100;
    return salin;
  }

  function ringkasan(txns, tanggal) {
    var omset = 0, laba = 0, n = 0, labaAda = false;
    for (var i = 0; i < txns.length; i++) {
      if (txns[i].tanggal === tanggal) {
        omset += angka(txns[i].total); laba += angka(txns[i].laba); n++;
        if (adaHpp(txns[i].items)) labaAda = true;
      }
    }
    return { omset: omset, laba: laba, jumlah: n, labaAda: labaAda };
  }

  /* v1.7.7 — omset hari ini dipisah Tunai vs QRIS (untuk Laporan).
     v2.0.5 — ditambah Transfer Bank (keranjang ketiga).
     Transaksi lama tanpa field metode dihitung Tunai (bawaan). */
  function ringkasanMetode(txns, tanggal) {
    var t = { tunaiOmset: 0, tunaiJumlah: 0, qrisOmset: 0, qrisJumlah: 0, transferOmset: 0, transferJumlah: 0 };
    for (var i = 0; i < txns.length; i++) {
      if (txns[i].tanggal !== tanggal) continue;
      if (txns[i].metode === "qris") { t.qrisOmset += angka(txns[i].total); t.qrisJumlah++; }
      else if (txns[i].metode === "transfer") { t.transferOmset += angka(txns[i].total); t.transferJumlah++; }
      else { t.tunaiOmset += angka(txns[i].total); t.tunaiJumlah++; }
    }
    return t;
  }

  /* v1.5 — rekap harian: kelompokkan transaksi per tanggal (YYYY-MM-DD),
     tanggal terbaru dulu. Tiap baris: tanggal, omset, laba, jumlah
     transaksi, labaAda (true bila ada HPP diketahui hari itu). */
  function rekapHarian(txns) {
    var map = {}, urutan = [];
    (txns || []).forEach(function (t) {
      var k = (t && t.tanggal) || "";
      if (!k) return;
      if (!map[k]) { map[k] = { tanggal: k, omset: 0, laba: 0, jumlah: 0, labaAda: false }; urutan.push(k); }
      map[k].omset += angka(t.total);
      map[k].laba += angka(t.laba);
      map[k].jumlah += 1;
      if (t.labaAda) map[k].labaAda = true;
    });
    urutan.sort().reverse();
    return urutan.map(function (k) { return map[k]; });
  }

  /* v1.5 — kelompokkan riwayat per tanggal (terbaru dulu), tiap kelompok
     berisi transaksi hari itu + total omset hari itu. Urutan transaksi
     di dalam kelompok dipertahankan apa adanya (paling baru dulu). */
  function kelompokRiwayat(txns) {
    var map = {}, urutan = [];
    (txns || []).forEach(function (t) {
      var k = (t && t.tanggal) || "";
      if (!k) return;
      if (!map[k]) { map[k] = { tanggal: k, omset: 0, jumlah: 0, trx: [] }; urutan.push(k); }
      map[k].omset += angka(t.total);
      map[k].jumlah += 1;
      map[k].trx.push(t);
    });
    urutan.sort().reverse();
    return urutan.map(function (k) { return map[k]; });
  }

  /* v1.8.3 — format tanggal rapi untuk tampilan: "2026-11-26" ->
     "26 Nov 2026" (bulan Indonesia). Internal tetap YYYY-MM-DD.
     Bila bukan pola tanggal, kembalikan apa adanya (jangan crash). */
  var BULAN_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  function formatTanggalRapi(iso) {
    var s = String(iso == null ? "" : iso);
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return s;
    var bln = BULAN_ID[parseInt(m[2], 10) - 1];
    if (!bln) return s;
    return parseInt(m[3], 10) + " " + bln + " " + m[1];
  }

  /* v1.8.3 — nama produk dinormalisasi untuk pengelompokan: buang spasi
     ujung + huruf kecil semua. "Aqua 2 Liter" dan " aqua 2 liter "
     dianggap produk yang sama. */
  function normalisasiNamaProduk(nama) {
    return String(nama == null ? "" : nama).trim().toLowerCase();
  }

  /* v1.8.3 — gabung daftar item (datar) per nama produk yang
     dinormalisasi: qty dijumlah, total (harga x qty) dijumlah. Nama
     tampil memakai ejaan asli (di-trim) yang pertama ditemui. Urutan =
     pertama kali nama muncul. */
  function gabungProdukItems(items) {
    var map = {}, urutan = [];
    (items || []).forEach(function (it) {
      var namaAsli = String((it && it.nama) || "?").trim() || "?";
      var k = normalisasiNamaProduk(namaAsli);
      if (!map[k]) { map[k] = { nama: namaAsli, qty: 0, total: 0 }; urutan.push(k); }
      map[k].qty = Math.round((map[k].qty + angka(it.qty)) * 100) / 100;
      map[k].total += angka(it.harga) * angka(it.qty);
    });
    return urutan.map(function (k) { return map[k]; });
  }

  /* v1.8.3 — transaksi hari + metode: "qris" hanya yang metodenya qris;
     "transfer" hanya yang metodenya transfer; "tunai" = tunai +
     transaksi lama tanpa field metode (bawaan tunai). */
  function transaksiMetode(txns, tanggal, metode) {
    return (txns || []).filter(function (t) {
      if (!t || t.tanggal !== tanggal) return false;
      if (metode === "qris") return t.metode === "qris";
      if (metode === "transfer") return t.metode === "transfer";
      return t.metode !== "qris" && t.metode !== "transfer";
    });
  }

  /* v2.0.5 — rekening bank warung: {bank, nomor, nama}; yang tidak
     lengkap / bukan objek -> null (dipakai Pengaturan + cadangan). */
  function validasiRekening(r) {
    if (!r || typeof r !== "object") return null;
    var bank = String(r.bank || "").trim();
    var nomor = String(r.nomor || "").trim();
    var nama = String(r.nama || "").trim();
    if (!bank || !nomor || !nama) return null;
    return { bank: bank, nomor: nomor, nama: nama };
  }
  function rekeningAda(r) { return !!validasiRekening(r); }

  /* v1.8.3 — jam transaksi "HH:MM" dari id TRX-<ms>; bila id tidak ada,
     coba baca dari teks waktu ("26/11/2026, 17.45.00" -> "17:45");
     bila tidak ketemu, "—". */
  function jamTransaksi(t) {
    var ms = parseInt(String((t && t.id) || "").slice(4), 10);
    if (!isNaN(ms) && ms > 0) {
      var d = new Date(ms);
      var j = d.getHours(), m = d.getMinutes();
      return (j < 10 ? "0" : "") + j + ":" + (m < 10 ? "0" : "") + m;
    }
    var w = String((t && t.waktu) || "");
    var c = w.match(/(\d{1,2})[:.](\d{2})/);
    if (c) {
      var jj = parseInt(c[1], 10);
      return (jj < 10 ? "0" : "") + jj + ":" + c[2];
    }
    return "—";
  }

  /* v1.5 — Produk Terlaris: jumlah terjual per produk di seluruh
     transaksi, urut terbanyak dulu, maksimal 5 produk. Kalau baru 2
     produk yang pernah terjual, tampilkan 2 saja — tanpa slot kosong.
     Periode: sepanjang waktu (paling sederhana dan konsisten).
     v1.8.3 — digabung per NAMA yang dinormalisasi (bukan id): dua
     record "aqua 2 liter" harga beda jadi satu baris. */
  var TERLARIS_MAKS = 5;
  function produkTerlaris(txns, maks) {
    var m = (maks == null) ? TERLARIS_MAKS : Math.max(0, Math.floor(maks));
    var semuaItem = [];
    (txns || []).forEach(function (t) {
      (t.items || []).forEach(function (it) { semuaItem.push(it); });
    });
    var daftar = gabungProdukItems(semuaItem);
    daftar.sort(function (a, b) {
      if (b.qty !== a.qty) return b.qty - a.qty;
      return a.nama < b.nama ? -1 : a.nama > b.nama ? 1 : 0;
    });
    return daftar.slice(0, m);
  }

  /* ============ HAPUS TRANSAKSI + UNDO 1 HARI + BATAS TAMPIL (v1.7) ============
     Teks aplikasi dibuat SIMPEL (perintah pemilik 25 Nov 09:19): dialog dan
     tombol sependek mungkin, tanpa keterangan panjang. */
  var KEY_TERHAPUS = "kasirku_terhapus_v1";
  var KEY_CADANGAN_TERAKHIR = "kasirku_cadangan_terakhir_v1";
  var KEY_CADANGAN_INGAT_TERAKHIR = "kasirku_cadangan_ingat_terakhir_v1"; /* v1.7.1 — kapan pengingat terakhir DITAMPILKAN */
  var TERHAPUS_MAKS = 50;                 /* simpanan "Baru Dihapus" maks 50 entri */
  var TERHAPUS_MASA_MS = 24 * 3600 * 1000; /* bisa dipulihkan 1 hari */
  var RIWAYAT_TAMPIL_AWAL = 50;           /* tampil 50 terbaru (batas tampilan saja) */
  var RIWAYAT_TAMBAH = 50;                /* "Tampilkan lebih banyak" +50 tiap ketuk */
  var CADANGAN_INGAT_HARI = 30;           /* pengingat cadangan tiap 30 hari */

  /* Urutan riwayat dari yang terbaru (kelompok per tanggal, terbaru dulu;
     di dalam satu tanggal mengikuti urutan txns — transaksi baru di depan). */
  function urutRiwayatBaru(list) {
    var hasil = [];
    kelompokRiwayat(list).forEach(function (g) { hasil = hasil.concat(g.trx); });
    return hasil;
  }
  /* Batas TAMPILAN saja: ambil N transaksi terbaru, tanpa mengubah data. */
  function batasTampilRiwayat(list, batas) {
    return urutRiwayatBaru(list).slice(0, Math.max(0, batas || 0));
  }
  /* Sisa transaksi yang belum tampil (untuk label tombol "lebih banyak"). */
  function sisaRiwayat(jumlah, batas) {
    return Math.max(0, angka(jumlah) - Math.max(0, batas || 0));
  }
  /* Hapus satu transaksi ke "Baru Dihapus" (murni, tanpa mutasi). */
  function hapusTransaksiKeTempatSampah(list, terhapus, idx, sekarangMs) {
    var tx = (list || []).slice();
    var th = (terhapus || []).slice();
    if (idx == null || idx < 0 || idx >= tx.length) return { txns: tx, terhapus: th, dihapus: null };
    var t = tx[idx];
    tx.splice(idx, 1);
    th.unshift({ trx: t, dihapusMs: Number(sekarangMs) || Date.now() });
    if (th.length > TERHAPUS_MAKS) th.length = TERHAPUS_MAKS;
    return { txns: tx, terhapus: th, dihapus: t };
  }
  /* Pulihkan transaksi terhapus ke urutan kronologis yang benar (murni).
     txns tersimpan terbaru dulu (id TRX-<ms> menurun), jadi sisipkan
     berdasarkan angka di id. */
  function pulihkanTransaksi(list, terhapus, id) {
    var tx = (list || []).slice();
    var th = (terhapus || []).slice();
    var pos = -1, entri = null;
    for (var i = 0; i < th.length; i++) {
      if (th[i] && th[i].trx && th[i].trx.id === id) { pos = i; entri = th[i]; break; }
    }
    if (!entri) return { txns: tx, terhapus: th, dipulihkan: false };
    th.splice(pos, 1);
    var ms = 0;
    var m = String(entri.trx.id || "").match(/^TRX-(\d+)/);
    if (m) ms = Number(m[1]);
    var sisip = tx.length;
    for (var j = 0; j < tx.length; j++) {
      var mj = String(tx[j].id || "").match(/^TRX-(\d+)/);
      var msj = mj ? Number(mj[1]) : 0;
      if (ms > msj) { sisip = j; break; }
    }
    tx.splice(sisip, 0, entri.trx);
    return { txns: tx, terhapus: th, dipulihkan: true };
  }
  /* Buang entri terhapus yang sudah lebih dari 24 jam (murni). */
  function buangTerhapusKedaluarsa(terhapus, sekarangMs) {
    var kini = Number(sekarangMs) || Date.now();
    return (terhapus || []).filter(function (e) {
      return e && e.trx && e.trx.id && (kini - Number(e.dihapusMs || 0)) <= TERHAPUS_MASA_MS;
    });
  }
  /* Perlu ingatkan cadangan? Ada transaksi DAN jatuh tempo (belum pernah
     cadangan ATAU cadangan terakhir sudah >= 30 hari) DAN pengingat belum
     pernah ditampilkan ATAU sudah >= 30 hari sejak terakhir ditampilkan
     (v1.7.1 — supaya tidak muncul tiap buka aplikasi). Argumen ke-4 boleh
     kosong (pemanggil lama): dianggap belum pernah ditampilkan. */
  function perluIngatCadangan(terakhirMs, jumlahTxns, sekarangMs, ditampilkanMs) {
    if (!(angka(jumlahTxns) >= 1)) return false;
    var kini = Number(sekarangMs);
    var jatuhTempo;
    if (terakhirMs == null || isNaN(Number(terakhirMs))) jatuhTempo = true;
    else jatuhTempo = (kini - Number(terakhirMs)) >= CADANGAN_INGAT_HARI * 86400000;
    if (!jatuhTempo) return false;
    if (ditampilkanMs == null || isNaN(Number(ditampilkanMs))) return true;
    return (kini - Number(ditampilkanMs)) >= CADANGAN_INGAT_HARI * 86400000;
  }

  function buatTransaksi(items, diskon, bayar, sekarang, metode, promoKode) {
    var subtotal = hitungSubtotal(items);
    var total = hitungTotal(subtotal, diskon);
    var d = sekarang || new Date();
    return {
      id: "TRX-" + d.getTime(),
      waktu: d.toLocaleString("id-ID"),
      tanggal: tanggalHariIni(d),
      /* v1.7.7 — metode pembayaran ("tunai" bawaan; "qris" bila dipilih
         di kasir). v2.0.5 — "transfer" (Transfer Bank) bila dipilih.
         Transaksi lama tanpa field ini dihitung Tunai. */
      metode: metode === "qris" ? "qris" : metode === "transfer" ? "transfer" : "tunai",
      /* v2.0.2 — kode promo yang dipakai (null bila tanpa promo; diskon
         lama tanpa kode tetap tercatat sebagai "Diskon" di struk). */
      promoKode: promoKode ? normalisasiKodePromo(promoKode) : null,
      items: items.map(function (it) {
        return { id: it.id, nama: it.nama, harga: angka(it.harga), hpp: angka(it.hpp), qty: angka(it.qty), satuan: it.satuan || "Pcs" };
      }),
      subtotal: subtotal,
      diskon: Math.max(0, angka(diskon)),
      total: total,
      bayar: angka(bayar),
      kembalian: hitungKembalian(bayar, total),
      laba: hitungLaba(items),
      labaAda: adaHpp(items)
    };
  }

  /* ================= LISENSI + TRIAL (v1.4) =================
     Trial 7 hari otomatis sejak install pertama; hari ke-8 terkunci.
     Kode unik (KSR-XXXX-XXXX-XXXX) dicek ke Firebase RTDB SEKALI saat
     aktivasi, lalu terikat perangkat itu dan kebuka selamanya; pakai
     harian tetap offline. Kode berlaku 30 hari sejak diterbitkan. */

  /* ID perangkat: dibuat sekali, tersimpan di localStorage. Install ulang
     = ID baru (trial mulai lagi dari nol — penahan alami, data warung
     ikut hilang tiap install ulang). */
  function buatIdPerangkat() {
    var h = "0123456789abcdef", s = "";
    for (var i = 0; i < 8; i++) s += h[Math.floor(Math.random() * 16)];
    return "KSR-DEV-" + s;
  }

  /* Hari penuh yang berlalu sejak install (negatif -> 0). */
  function hariBerlalu(installMs, sekarangMs) {
    var d = Math.floor((Number(sekarangMs) - Number(installMs)) / 86400000);
    return d < 0 ? 0 : d;
  }

  /* Status lisensi: {status: "belum-mulai"|"trial"|"aktif"|"langganan"|"terkunci", sisaHari, alasan?}.
     Aktif = sudah masukkan kode sekali bayar (selamanya). Langganan =
     kode bulanan masih dalam 30 hari sejak dimasukkan (aktifMs).
     Belum-mulai (v1.5) = layar sambutan belum dijawab — trial BELUM
     jalan. Trial = sisa hari hitung mundur sejak tombol trial diketuk.
     Terkunci = trial habis / langganan habis dan belum aktif; alasan
     "langganan-habis" hanya untuk langganan yang kedaluwarsa (dipakai
     layar kunci supaya pesannya "Perpanjang", bukan "Masa Percobaan
     Habis"). Lisensi lama tanpa jenis/aktifMs = sekali bayar. */
  function statusLisensi(lisensi, sekarangMs) {
    var l = lisensi || {};
    if (l.aktif) {
      if (l.jenis === "bulanan" && l.aktifMs) {
        var berlalu = hariBerlalu(l.aktifMs, sekarangMs);
        if (berlalu < MASA_LANGGANAN_HARI) return { status: "langganan", sisaHari: MASA_LANGGANAN_HARI - berlalu };
        return { status: "terkunci", sisaHari: 0, alasan: "langganan-habis" };
      }
      return { status: "aktif", sisaHari: null };
    }
    /* v1.9.0 — server menemukan langganan habis lebih dulu dari jam
       lokal (periksaIkatanKode): alasan tersimpan supaya layar kunci
       tetap menampilkan pesan perpanjang. */
    if (l.alasanTerkunci === "langganan-habis") return { status: "terkunci", sisaHari: 0, alasan: "langganan-habis" };
    if (!l.installMs) return { status: "belum-mulai", sisaHari: null };
    var berlaluTrial = hariBerlalu(l.installMs, sekarangMs);
    if (berlaluTrial < TRIAL_HARI) return { status: "trial", sisaHari: TRIAL_HARI - berlaluTrial };
    return { status: "terkunci", sisaHari: 0 };
  }

  /* Jenis kode dari record RTDB: "bulanan" bila record ditulis webhook
     v1.9.0 untuk order langganan; apapun selain itu = sekali bayar. */
  function jenisKodeRek(rek) {
    return (rek && rek.jenis === "bulanan") ? "bulanan" : "sekali";
  }

  function normalisasiKode(kode) {
    return String(kode == null ? "" : kode).trim().toUpperCase();
  }

  function validasiFormatKode(kode) {
    return /^KSR-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(normalisasiKode(kode));
  }

  /* Sisa hari berlakunya kode (boleh negatif bila sudah lewat). */
  function sisaHariKode(berlakuSampaiMs, sekarangMs) {
    return Math.ceil((Number(berlakuSampaiMs) - Number(sekarangMs)) / 86400000);
  }

  /* Record kode seperti yang ditulis Worker ke RTDB (dipakai Worker juga). */
  function buatRecordKode(kode, sekarangMs) {
    var m = Number(sekarangMs) || Date.now();
    return {
      kode: normalisasiKode(kode),
      dibuat: new Date(m).toISOString(),
      dibuatMs: m,
      berlakuSampaiMs: m + MASA_KODE_HARI * 86400000,
      status: "belum",
      deviceId: null
    };
  }

  /* Kode lisensi baru: KSR-XXXX-XXXX-XXXX, huruf tanpa O/I dan angka
     tanpa 0/1 supaya gampang dibaca/diketik pembeli. */
  function buatKodeBaru() {
    var abjad = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    function satu() {
      var g = "";
      for (var i = 0; i < 4; i++) g += abjad[Math.floor(Math.random() * abjad.length)];
      return g;
    }
    return "KSR-" + satu() + "-" + satu() + "-" + satu();
  }

  /* URL database RTDB yang ditempel di pengaturan: harus https + domain
     Firebase RTDB. Kosong/salah -> null (aplikasi memberi pesan jelas). */
  function normalisasiUrlDatabase(url) {
    var u = String(url == null ? "" : url).trim().replace(/\/+$/, "");
    if (!u) return null;
    if (u.indexOf("https://") !== 0) return null;
    if (u.indexOf("firebaseio.com") === -1 && u.indexOf("firebasedatabase.app") === -1) return null;
    if (/\s/.test(u)) return null;
    return u;
  }

  /* Perkiraan ukuran byte sebuah data URL (base64 -> byte). */
  function hitungUkuranDataUrl(dataUrl) {
    var s = String(dataUrl || "");
    var i = s.indexOf(",");
    var b64 = i === -1 ? s : s.slice(i + 1);
    return Math.floor(b64.length * 3 / 4);
  }

  /* Kode barcode internal berikutnya: KSR-0001, KSR-0002, ... — lanjut
     dari nomor terbesar yang sudah dipakai produk mana pun. */
  function buatKodeInternal(products) {
    var maks = 0;
    (products || []).forEach(function (p) {
      barcodes(p).forEach(function (k) {
        var m = /^KSR-(\d{4})$/.exec(String(k).trim());
        if (m) maks = Math.max(maks, parseInt(m[1], 10));
      });
    });
    var n = maks + 1;
    return "KSR-" + ("000" + n).slice(-4);
  }

  /* v1.8.0 — email pembeli: huruf kecil + tanpa spasi (perbandingan
     abaikan huruf besar/kecil). */
  function normalisasiEmail(email) {
    return String(email == null ? "" : email).trim().toLowerCase();
  }
  function validasiEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalisasiEmail(email));
  }

  /* v1.8.1 — bedakan "benar-benar offline" dari "server menjawab tapi
     menolak/gagal" (temuan ARIFIN 25 Nov 21:17 WITA: internet HP menyala
     tapi aplikasi menulis "tidak ada internet"). Aturan: fetch yang
     DITOLAK (jaringan) hanya boleh disebut "tidak ada internet" bila
     navigator.onLine === false; bila internet menyala tapi fetch gagal
     -> "tidak-bisa-terhubung"; bila server menjawab dengan status bukan
     2xx (mis. rules menolak tulis -> permission denied) -> "server-
     menolak". JANGAN tulis "tidak ada internet" bila server sempat
     menjawab. */
  function alasanJaringan() {
    try {
      if (typeof navigator !== "undefined" && navigator && navigator.onLine === false) return "tidak-ada-internet";
    } catch (e) {}
    return "tidak-bisa-terhubung";
  }

  /* Cek kode ke Firebase RTDB (REST) — fetchFn disuntik supaya bisa diuji.
     Mengembalikan Promise {ok, alasan?, sudah?}.
     Alasan: format-salah | belum-diatur | tidak-ditemukan | kedaluwarsa |
     dipakai | tidak-ada-internet | tidak-bisa-terhubung | server-menolak.
     v1.8.1 — AKTIVASI KODE SAJA (perintah ARIFIN 25 Nov 21:15 WITA):
     email TIDAK lagi diminta/dicocokkan di sini; bila status "dipakai"
     + deviceId perangkat lain -> "dipakai" (pindah diurus fungsi
     pindahPerangkat, bukan di sini). Slot kosong sesudah keluar
     (dipakai + deviceId kosong) langsung diikat tanpa email.
     PATCH mengikat deviceId (+ status "dipakai" bila masih "belum")
     SEKALIGUS (satu panggilan, fetch polos TANPA secret); rules RTDB
     mengizinkan tulis bila kode belum kedaluwarsa dan status "belum"
     atau "dipakai" (berkas backend/firebase-rules.json WAJIB
     diterbitkan ulang di console). */
  /* v1.9.0 — hasil ok membawa jenis + masa pakai dari record:
     {ok, jenis: "sekali"|"bulanan", aktifMs?, berlakuPakaiMs?, sudah?}.
     Kode bulanan: aktivasi PERTAMA menulis aktifMs + berlakuPakaiMs
     (30 hari sejak dimasukkan) ke record — SEKALIGUS dengan ikat
     deviceId (satu PATCH); rules mengizinkan tulis-sekali kedua
     field itu (backend/firebase-rules.json). Aktivasi ulang di
     perangkat yang sama TIDAK menulis ulang (masa pakai jalan terus
     dari aktivasi pertama). */
  function cekKodeFirebase(dbUrl, kode, deviceId, fetchFn, sekarangMs) {
    kode = normalisasiKode(kode);
    if (!validasiFormatKode(kode)) return Promise.resolve({ ok: false, alasan: "format-salah" });
    var url = normalisasiUrlDatabase(dbUrl);
    if (!url) return Promise.resolve({ ok: false, alasan: "belum-diatur" });
    var f = fetchFn || (typeof fetch !== "undefined" ? fetch : null);
    if (!f) return Promise.resolve({ ok: false, alasan: alasanJaringan() });
    var sekarang = Number(sekarangMs) || Date.now();
    var alamat = url + "/kode/" + encodeURIComponent(kode) + ".json";
    return f(alamat).then(function (r) {
      if (!r || r.ok === false) return { ok: false, alasan: "server-menolak" };
      return r.json().then(function (rek) {
        if (!rek) return { ok: false, alasan: "tidak-ditemukan" };
        var jenis = jenisKodeRek(rek);
        if (rek.status === "dipakai" && rek.deviceId && rek.deviceId !== deviceId)
          return { ok: false, alasan: "dipakai" };
        if (rek.status === "dipakai" && rek.deviceId === deviceId)
          return { ok: true, sudah: true, jenis: jenis, aktifMs: rek.aktifMs || null, berlakuPakaiMs: rek.berlakuPakaiMs || null };
        if (rek.berlakuSampaiMs && Number(rek.berlakuSampaiMs) < sekarang)
          return { ok: false, alasan: "kedaluwarsa" };
        var patch = { deviceId: deviceId };
        /* Status hanya ditulis bila masih "belum" — menulis status
           "dipakai" di atas status "dipakai" ditolak rules. */
        if (rek.status !== "dipakai") patch.status = "dipakai";
        var aktifMs = null, berlakuPakaiMs = null;
        if (jenis === "bulanan") {
          aktifMs = sekarang;
          berlakuPakaiMs = sekarang + MASA_LANGGANAN_HARI * 86400000;
          patch.aktifMs = aktifMs;
          patch.berlakuPakaiMs = berlakuPakaiMs;
        }
        return f(alamat, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch)
        }).then(function (r2) {
          if (!r2 || r2.ok === false) return { ok: false, alasan: "server-menolak" };
          return { ok: true, jenis: jenis, aktifMs: aktifMs, berlakuPakaiMs: berlakuPakaiMs };
        });
      }, function () { return { ok: false, alasan: "server-menolak" }; });
    }).catch(function () { return { ok: false, alasan: alasanJaringan() }; });
  }

  /* v1.8.1 — pindah lisensi ke perangkat ini (tombol "Pindah ke
     perangkat ini" sesudah aktivasi ditolak "dipakai"). Email pembeli
     HARUS cocok dengan email di record (abaikan huruf besar/kecil);
     bila record LAMA tanpa email tersimpan, email yang dimasukkan
     diterima dan ikut diikat ke record (migrasi). PATCH memakai
     mekanisme yang SAMA dengan aktivasi (fetch polos TANPA secret):
     {deviceId, perangkatLama, email?} (+ status bila masih "belum").
     Mengembalikan Promise {ok, alasan?, sudah?, ikatUlang?, jenis?,
     aktifMs?, berlakuPakaiMs?}. v1.9.0 — pindah kode bulanan MEMBAWA
     masa pakai lama (aktifMs/berlakuPakaiMs dari record), bukan mulai
     30 hari baru; bila record bulanan belum punya aktifMs (aktivasi
     pertama sebelum v1.9.0), ditulis sekarang sebagai fallback. */
  function pindahPerangkat(dbUrl, kode, deviceId, email, fetchFn, sekarangMs) {
    kode = normalisasiKode(kode);
    if (!validasiFormatKode(kode)) return Promise.resolve({ ok: false, alasan: "format-salah" });
    var emailDiketik = normalisasiEmail(email);
    if (!validasiEmail(emailDiketik)) return Promise.resolve({ ok: false, alasan: "email-salah" });
    var url = normalisasiUrlDatabase(dbUrl);
    if (!url) return Promise.resolve({ ok: false, alasan: "belum-diatur" });
    var f = fetchFn || (typeof fetch !== "undefined" ? fetch : null);
    if (!f) return Promise.resolve({ ok: false, alasan: alasanJaringan() });
    var sekarang = Number(sekarangMs) || Date.now();
    var alamat = url + "/kode/" + encodeURIComponent(kode) + ".json";
    return f(alamat).then(function (r) {
      if (!r || r.ok === false) return { ok: false, alasan: "server-menolak" };
      return r.json().then(function (rek) {
        if (!rek) return { ok: false, alasan: "tidak-ditemukan" };
        var jenis = jenisKodeRek(rek);
        if (rek.status === "dipakai" && rek.deviceId === deviceId)
          return { ok: true, sudah: true, jenis: jenis, aktifMs: rek.aktifMs || null, berlakuPakaiMs: rek.berlakuPakaiMs || null };
        var emailRek = normalisasiEmail(rek.email);
        if (emailRek && emailDiketik !== emailRek)
          return { ok: false, alasan: "email-tidak-cocok" };
        if (rek.berlakuSampaiMs && Number(rek.berlakuSampaiMs) < sekarang)
          return { ok: false, alasan: "kedaluwarsa" };
        var patch = { deviceId: deviceId, perangkatLama: rek.deviceId || null };
        if (rek.status !== "dipakai") patch.status = "dipakai";
        if (!emailRek && emailDiketik) patch.email = emailDiketik;
        var aktifMs = rek.aktifMs || null, berlakuPakaiMs = rek.berlakuPakaiMs || null;
        if (jenis === "bulanan" && !aktifMs) {
          aktifMs = sekarang;
          berlakuPakaiMs = sekarang + MASA_LANGGANAN_HARI * 86400000;
          patch.aktifMs = aktifMs;
          patch.berlakuPakaiMs = berlakuPakaiMs;
        }
        return f(alamat, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch)
        }).then(function (r2) {
          if (!r2 || r2.ok === false) return { ok: false, alasan: "server-menolak" };
          return { ok: true, ikatUlang: true, jenis: jenis, aktifMs: aktifMs, berlakuPakaiMs: berlakuPakaiMs };
        });
      }, function () { return { ok: false, alasan: "server-menolak" }; });
    }).catch(function () { return { ok: false, alasan: alasanJaringan() }; });
  }

  /* v1.8.0 — lepas ikatan kode dari perangkat ini (tombol Keluar):
     PATCH deviceId jadi null (di RTDB, null = hapus isi), status
     TETAP "dipakai" supaya jendela 30 hari tidak ke-reset. Mekanisme
     yang SAMA dengan aktivasi: fetch polos TANPA secret; rules
     mengizinkan hapus deviceId bila status "dipakai". */
  function lepasIkatanKode(dbUrl, kode, fetchFn) {
    kode = normalisasiKode(kode);
    if (!validasiFormatKode(kode)) return Promise.resolve({ ok: false, alasan: "format-salah" });
    var url = normalisasiUrlDatabase(dbUrl);
    if (!url) return Promise.resolve({ ok: false, alasan: "belum-diatur" });
    var f = fetchFn || (typeof fetch !== "undefined" ? fetch : null);
    if (!f) return Promise.resolve({ ok: false, alasan: alasanJaringan() });
    var alamat = url + "/kode/" + encodeURIComponent(kode) + ".json";
    return f(alamat, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: null })
    }).then(function (r) {
      if (!r || r.ok === false) return { ok: false, alasan: "server-menolak" };
      return { ok: true };
    }).catch(function () { return { ok: false, alasan: alasanJaringan() }; });
  }

  /* v1.8.0 — cek ulang ikatan saat aplikasi dibuka (hanya instalasi
     berlisensi): terkunci = record punya deviceId yang BUKAN perangkat
     ini (lisensi pindah / ikat ulang darurat dari perangkat lain).
     Gagal baca / tidak ada record / deviceId kosong = tidak terkunci
     (jangan kunci pengguna karena gangguan jaringan). v1.9.0 —
     terkunci juga bila masa pakai langganan di server sudah lewat
     (berlakuPakaiMs < sekarang): alasan "langganan-habis" supaya layar
     kunci menampilkan pesan perpanjang. */
  function periksaIkatanKode(dbUrl, kode, deviceId, fetchFn) {
    kode = normalisasiKode(kode);
    if (!validasiFormatKode(kode)) return Promise.resolve({ terkunci: false });
    var url = normalisasiUrlDatabase(dbUrl);
    if (!url) return Promise.resolve({ terkunci: false });
    var f = fetchFn || (typeof fetch !== "undefined" ? fetch : null);
    if (!f) return Promise.resolve({ terkunci: false });
    var alamat = url + "/kode/" + encodeURIComponent(kode) + ".json";
    return f(alamat).then(function (r) {
      if (!r || r.ok === false) return { terkunci: false };
      return r.json();
    }).then(function (rek) {
      if (!rek || !rek.deviceId) return { terkunci: false };
      if (rek.berlakuPakaiMs && Number(rek.berlakuPakaiMs) < Date.now())
        return { terkunci: true, alasan: "langganan-habis" };
      if (rek.deviceId !== deviceId) return { terkunci: true, alasan: "pindah" };
      return { terkunci: false };
    }).catch(function () { return { terkunci: false }; });
  }

  /* v1.8.0 — minta kirim ulang kode ke email (tombol Lupa kode?).
     URL web app Apps Script TANPA token (?k= TIDAK ditempel di sini):
     aksi kirimUlang memang dibolehkan server tanpa token karena ia
     HANYA mengirim kode ke email yang sudah tercatat pernah membeli,
     dan TIDAK PERNAH mengembalikan kode di dalam respons — jadi
     tidak ada yang bocor bila dipanggil siapa pun. Penerbitan kode
     baru tetap butuh ?k= dan hanya lynk.id yang tahu URL lengkapnya.
     Hasilnya sengaja tidak dibedakan (ok:true untuk jawaban server
     apa pun) supaya tampilan di aplikasi selalu memakai pesan generik
     yang sama; hanya gagal jaringan yang dibedakan. */
  var WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbx5tlcEQTfQImgejkJxaQ3CtwPK_8nvXiZQm_fLS3Yb26pM9Ym_cps-M204veAb8Ko0YA/exec";
  function mintaKirimUlang(webhookUrl, email, fetchFn) {
    email = normalisasiEmail(email);
    if (!validasiEmail(email)) return Promise.resolve({ ok: false, alasan: "email-salah" });
    var f = fetchFn || (typeof fetch !== "undefined" ? fetch : null);
    if (!f) return Promise.resolve({ ok: false, alasan: alasanJaringan() });
    return f(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ aksi: "kirimUlang", email: email })
    }).then(function (r) {
      if (r && r.ok === false) return { ok: false, alasan: "server-menolak" };
      return { ok: true };
    }).catch(function () { return { ok: false, alasan: alasanJaringan() }; });
  }

  /* ================= CROP PERSEGI (v1.7.8) =================
     Geometri pemotong gambar — murni, bisa diuji di Node. Bingkai
     persegi sisi vp (px CSS); gambar ditampilkan dengan skala cover
     dan digeser (offX/offY = posisi kiri/atas gambar relatif ke
     bingkai, dalam px CSS). */
  var CROP_VP = 300; /* sisi bingkai crop di layar (px CSS) */
  function cropSkalaPas(imgW, imgH, vp) {
    if (!(imgW > 0) || !(imgH > 0) || !(vp > 0)) return 1;
    return Math.max(vp / imgW, vp / imgH);
  }
  function cropJepitOffset(off, ukuranTampil, vp) {
    if (!(ukuranTampil > vp)) return (vp - ukuranTampil) / 2;
    if (off > 0) return 0;
    if (off < vp - ukuranTampil) return vp - ukuranTampil;
    return off;
  }
  function cropPersegi(imgW, imgH, skala, offX, offY, vp) {
    var sisi = vp / skala;
    var x = -offX / skala, y = -offY / skala;
    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (x + sisi > imgW) sisi = imgW - x;
    if (y + sisi > imgH) sisi = imgH - y;
    if (sisi < 1) sisi = 1;
    return { x: Math.round(x), y: Math.round(y), sisi: Math.round(sisi) };
  }
  function cropUkuranKeluaran(sisiSumber, maks) {
    return Math.max(1, Math.min(maks, Math.round(sisiSumber)));
  }

  /* ================= PEMBERITAHUAN UPDATE (v1.7.4) =================
     Baca node /versi Firebase RTDB (REST) — fetchFn disuntik supaya
     bisa diuji. Pola yang SAMA dengan cekKodeFirebase: fetch polos
     TANPA ?auth=, TANPA secret (secret TIDAK PERNAH masuk aplikasi).
     Mengembalikan Promise berisi isi node {versi, vc, tautan} atau
     null bila node tidak ada / fetch gagal / tidak ada internet. */
  var VERSI_KODE = 45;   /* HARUS sama dengan versionCode AndroidManifest */
  var LINK_UPDATE = "https://lynk.id/immangarif/4dvo1rqp7r3v"; /* listing gratis */
  var KEY_UPDATE_TERAKHIR = "kasirku_update_terakhir_v1"; /* tanggal YYYY-MM-DD terakhir dialog tampil */
  function bacaInfoVersi(dbUrl, fetchFn) {
    var url = normalisasiUrlDatabase(dbUrl);
    if (!url) return Promise.resolve(null);
    var f = fetchFn || (typeof fetch !== "undefined" ? fetch : null);
    if (!f) return Promise.resolve(null);
    return f(url + "/versi.json").then(function (r) { return r.json(); }).catch(function () { return null; });
  }
  /* Putuskan apakah dialog update boleh tampil (murni, bisa diuji):
     tampil hanya bila vc jarak jauh berupa angka DAN lebih besar dari
     kode lokal, DAN dialog belum tampil hari ini (terakhirTampil =
     "YYYY-MM-DD" atau null). */
  function perluTampilkanUpdate(infoVersi, kodeLokal, terakhirTampil, sekarangMs) {
    if (!infoVersi || typeof infoVersi !== "object") return false;
    if (typeof infoVersi.vc !== "number" || !(infoVersi.vc > kodeLokal)) return false;
    var hariIni = tanggalHariIni(new Date(Number(sekarangMs) || Date.now()));
    if (terakhirTampil && String(terakhirTampil) === hariIni) return false;
    return true;
  }

  /* ================= KASBON (v1.5) =================
     Catatan hutang pelanggan warung: nama + jumlah + keterangan +
     tanggal; lunas ditandai beserta tanggal lunas. Disimpan di
     localStorage terpisah, ikut masuk file backup JSON. */
  var KEY_KASBON = "kasirku_kasbon_v1";

  /* v1.8.3 — kunci yang dihapus tombol "Hapus Semua Data" (data uji
     coba): produk, transaksi, kasbon, terhapus. SENGAJA TIDAK ADA
     kasirku_lisensi_v1, kasirku_qris_v1, kasirku_printer_v1,
     kasirku_huruf_v1, kasirku_update_terakhir_v1, kunci cadangan.
     Didefinisikan DI SINI (sesudah KEY_KASBON) supaya nilainya sudah
     terisi — bila didefinisikan lebih awal, KEY_KASBON masih undefined. */
  var KUNCI_DATA_UJI = [KEY_PRODUK, KEY_TRX, KEY_KASBON, KEY_TERHAPUS];
  /* Kosongkan keempat kunci ("[]") dan kembalikan daftar kunci yang
     dikosongkan. DIKOSONGKAN, bukan removeItem: bila kunci produk
     dihapus, muat() menganggap install baru dan produk contoh muncul
     lagi — padahal pengguna mau mulai bersih. Storage di luar daftar
     tidak disentuh. */
  function hapusDataUji(storage) {
    var kosong = [];
    if (!storage) return kosong;
    KUNCI_DATA_UJI.forEach(function (k) {
      try { storage.setItem(k, "[]"); kosong.push(k); }
      catch (e) { /* diam — storage penuh/rusak: jangan gagalkan */ }
    });
    return kosong;
  }

  function buatKasbon(nama, jumlah, keterangan, sekarang) {
    nama = String(nama == null ? "" : nama).trim();
    var j = angka(jumlah, 0);
    if (!nama || !(j > 0)) return null;
    var d = sekarang || new Date();
    return {
      id: "KSB-" + d.getTime(),
      nama: nama,
      jumlah: j,
      keterangan: String(keterangan == null ? "" : keterangan).trim(),
      tanggal: tanggalHariIni(d),
      waktu: d.toLocaleString("id-ID"),
      lunas: false,
      lunasTanggal: null
    };
  }
  function tambahKasbon(list, kasbon) {
    var salin = (list || []).slice();
    if (!kasbon || !kasbon.id) return salin;
    salin.unshift(kasbon);
    return salin;
  }
  /* Tandai kasbon lunas (tanpa mutasi): kembalikan salinan baru. */
  function lunasiKasbon(list, id, sekarang) {
    var d = sekarang || new Date();
    return (list || []).map(function (k) {
      if (k.id !== id) return k;
      var c = {}; for (var f in k) c[f] = k[f];
      c.lunas = true;
      c.lunasTanggal = tanggalHariIni(d);
      return c;
    });
  }
  /* Total kasbon: bila hanyaBelumLunas true, yang sudah lunas tidak dihitung. */
  function totalKasbon(list, hanyaBelumLunas) {
    var s = 0;
    (list || []).forEach(function (k) {
      if (hanyaBelumLunas && k.lunas) return;
      s += angka(k.jumlah);
    });
    return s;
  }
  /* Normalisasi kasbon dari backup / data lama (field hilang diisi default). */
  function migrasikanKasbon(list) {
    return (list || []).map(function (k) {
      var c = {}; for (var f in k) c[f] = k[f];
      if (!c.id) c.id = "KSB-" + Date.now() + "-" + Math.floor(Math.random() * 100000);
      if (!c.nama) c.nama = "?";
      c.jumlah = angka(c.jumlah, 0);
      if (!c.keterangan) c.keterangan = "";
      if (!c.tanggal) c.tanggal = tanggalHariIni();
      if (!c.waktu) c.waktu = c.tanggal;
      if (c.lunas === undefined || c.lunas === null) c.lunas = false;
      if (!c.lunasTanggal) c.lunasTanggal = null;
      return c;
    }).filter(function (k) { return k.jumlah > 0; });
  }

  /* ================= BACKUP + REKAP CSV (v1.5) =================
     Backup = SATU file JSON berisi produk + transaksi + kasbon +
     pengaturan huruf. SENGAJA TIDAK berisi lisensi/kode/deviceId —
     lisensi tetap terikat perangkat dan tidak boleh pindah lewat backup.
     v1.7.7 — gambar QRIS ikut cadangan (pengaturan.qrisGambar).
     v1.9.3 — nama + logo warung dan kontrol mic ikut cadangan.
     v2.0.2 — ukuran kolom produk + daftar kode promo ikut cadangan.
     Pulihkan menimpa data di HP, jadi minta konfirmasi dulu di DOM. */
  function buatBackup(products, txns, kasbon, pengaturan) {
    return {
      aplikasi: "KasirKu",
      format: 1,
      tanggal: new Date().toISOString(),
      produk: products || [],
      transaksi: txns || [],
      kasbon: kasbon || [],
      pengaturan: { huruf: (pengaturan && pengaturan.huruf) || "normal", qrisGambar: (pengaturan && pengaturan.qrisGambar) || null,
        rekening: validasiRekening(pengaturan && pengaturan.rekening),
        namaWarung: (pengaturan && pengaturan.namaWarung) || "", logoWarung: (pengaturan && pengaturan.logoWarung) || null,
        micTampil: (pengaturan && typeof pengaturan.micTampil === "boolean") ? pengaturan.micTampil : true,
        micOpacity: (pengaturan && pengaturan.micOpacity) || "0.9",
        ukuranKolom: normalisasiUkuranKolom(pengaturan && pengaturan.ukuranKolom),
        promo: (pengaturan && Array.isArray(pengaturan.promo) ? pengaturan.promo : []).filter(function (p) {
          return p && normalisasiKodePromo(p.kode) && angka(p.diskon) > 0;
        }).map(function (p) { return { kode: normalisasiKodePromo(p.kode), diskon: Math.floor(angka(p.diskon)) }; }) }
    };
  }
  /* Periksa isi file backup sebelum dipulihkan. Mengembalikan
     {ok:true, produk, transaksi, kasbon, pengaturan} atau
     {ok:false, alasan}. Field lisensi/kode/deviceId bila ada diabaikan
     (tidak pernah dipulihkan). */
  function validasiBackup(obj) {
    if (!obj || typeof obj !== "object") return { ok: false, alasan: "bukan-json" };
    if (obj.aplikasi !== "KasirKu") return { ok: false, alasan: "bukan-backup-kasirku" };
    if (!obj.produk || !obj.transaksi || !obj.kasbon
        || !Array.isArray(obj.produk) || !Array.isArray(obj.transaksi)
        || !Array.isArray(obj.kasbon))
      return { ok: false, alasan: "isi-tidak-lengkap" };
    var produk = null;
    try { produk = migrasikanProduk(obj.produk); } catch (e) { return { ok: false, alasan: "produk-rusak" }; }
    var transaksi = obj.transaksi.filter(function (t) {
      return t && t.id && t.tanggal && Array.isArray(t.items);
    });
    var kasbon = migrasikanKasbon(obj.kasbon);
    var huruf = (obj.pengaturan && obj.pengaturan.huruf) || "normal";
    if (["normal", "besar", "sangat"].indexOf(huruf) === -1) huruf = "normal";
    /* v1.7.7 — gambar QRIS ikut pulih; yang bukan data URL gambar dibuang. */
    var qrisGambar = (obj.pengaturan && obj.pengaturan.qrisGambar) || null;
    if (qrisGambar && (typeof qrisGambar !== "string" || qrisGambar.indexOf("data:image/") !== 0)) qrisGambar = null;
    /* v2.0.5 — rekening bank ikut pulih; yang tidak lengkap dibuang. */
    var rekening = validasiRekening(obj.pengaturan && obj.pengaturan.rekening);
    /* v1.9.3 — nama + logo warung dan kontrol mic ikut pulih. */
    var namaWarung = (obj.pengaturan && typeof obj.pengaturan.namaWarung === "string") ? obj.pengaturan.namaWarung : "";
    var logoWarung = (obj.pengaturan && obj.pengaturan.logoWarung) || null;
    if (logoWarung && (typeof logoWarung !== "string" || logoWarung.indexOf("data:image/") !== 0)) logoWarung = null;
    var micTampil = (obj.pengaturan && typeof obj.pengaturan.micTampil === "boolean") ? obj.pengaturan.micTampil : true;
    var micOpacity = (obj.pengaturan && obj.pengaturan.micOpacity) || "0.9";
    if (["1", "0.9", "0.5", "0.1"].indexOf(micOpacity) === -1) micOpacity = "0.9";
    /* v2.0.2 — ukuran kolom + daftar kode promo ikut pulih (entri
       rusak/dobel dibuang, kode dinormalisasi). */
    var ukuranKolom = normalisasiUkuranKolom(obj.pengaturan && obj.pengaturan.ukuranKolom);
    var promo = [];
    if (obj.pengaturan && Array.isArray(obj.pengaturan.promo)) {
      obj.pengaturan.promo.forEach(function (p) {
        var k = p && normalisasiKodePromo(p.kode);
        var d = p ? Math.floor(angka(p.diskon)) : 0;
        if (k && d > 0 && !cariPromo(promo, k)) promo.push({ kode: k, diskon: d });
      });
    }
    return { ok: true, produk: produk, transaksi: transaksi, kasbon: kasbon, pengaturan: { huruf: huruf, qrisGambar: qrisGambar, rekening: rekening, namaWarung: namaWarung, logoWarung: logoWarung, micTampil: micTampil, micOpacity: micOpacity, ukuranKolom: ukuranKolom, promo: promo } };
  }
  /* Rekap harian sebagai CSV (pemisah titik koma — Excel Indonesia).
     Baris pertama judul kolom, lalu satu baris per tanggal. */
  function rekapCsv(rekap) {
    var baris = ["Tanggal;Omset (Rp);Laba (Rp);Transaksi"];
    (rekap || []).forEach(function (r) {
      baris.push(r.tanggal + ";" + Math.round(angka(r.omset)) + ";"
        + (r.labaAda ? Math.round(angka(r.laba)) : "") + ";" + r.jumlah);
    });
    return baris.join("\n");
  }

  /* v1.4-test2 — keputusan tombol kembali (pola SAMRIDE, aturan pemilik):
     modal terbuka ditutup dulu; di layar dalam kembali ke kasir; di kasir
     tampilkan dialog konfirmasi keluar. Murni (tanpa DOM) supaya bisa diuji. */
  function keputusanKembali(tabAktif, adaModal) {
    if (adaModal) return "tutup-modal";
    if (tabAktif && tabAktif !== "kasir") return "ke-kasir";
    return "tanya-keluar";
  }

  root.KasirLogic = {
    KEY_PRODUK: KEY_PRODUK, KEY_TRX: KEY_TRX, KEY_HURUF: KEY_HURUF,
    MIN_STOK_DEFAULT: MIN_STOK_DEFAULT, DURASI_GETAR: DURASI_GETAR,
    SKALA_HURUF: SKALA_HURUF, skalaHuruf: skalaHuruf, getarAman: getarAman,
    rupiah: rupiah, angka: angka, formatQty: formatQty,
    bacaUang: bacaUang, formatRibu: formatRibu,
    /* v1.8.5 — pengurai angka ucapan */
    angkaDariUcapan: angkaDariUcapan,
    /* v1.8.7 — pengurai digit barcode dari ucapan */
    digitDariUcapan: digitDariUcapan,
    tanggalHariIni: tanggalHariIni,
    isBulk: isBulk, butuhJumlah: butuhJumlah,
    satuanLabel: satuanLabel, stokTerbatas: stokTerbatas,
    langkahQty: langkahQty, jumlahCepat: jumlahCepat,
    produkContoh: produkContoh, migrasikanProduk: migrasikanProduk,
    barcodes: barcodes, tambahBarcode: tambahBarcode,
    susunKategori: susunKategori,
    teksStruk: teksStruk, linkWa: linkWa,
    /* v1.9.3 — kunci setting nama/logo warung + kontrol mic */
    KEY_WARUNG: KEY_WARUNG, KEY_MIC: KEY_MIC,
    /* v1.4 — ESC/POS 58mm + kunci printer tersimpan */
    ESCPOS_LEBAR: ESCPOS_LEBAR, KEY_PRINTER: KEY_PRINTER,
    escposBersih: escposBersih, escposPotongBaris: escposPotongBaris,
    escposBytes: escposBytes, escposBase64: escposBase64,
    teksStrukTes: teksStrukTes,
    /* v1.7.5 — label thermal Bluetooth + jepit jumlah label */
    jepitJumlahLabel: jepitJumlahLabel,
    escposKodeBarcode: escposKodeBarcode, escposTengah: escposTengah,
    escposLabelBytes: escposLabelBytes,
    escposLabelBanyakBytes: escposLabelBanyakBytes,
    escposBytesKeBase64: escposBytesKeBase64,
    escposLabelBase64: escposLabelBase64,
    hitungSubtotal: hitungSubtotal,
    hitungTotal: hitungTotal, hitungKembalian: hitungKembalian,
    hitungLaba: hitungLaba, adaHpp: adaHpp,
    /* v2.0.2 — kode promo + ukuran kolom produk */
    normalisasiKodePromo: normalisasiKodePromo, cariPromo: cariPromo,
    validasiPromo: validasiPromo, tambahPromo: tambahPromo, hapusPromo: hapusPromo,
    normalisasiUkuranKolom: normalisasiUkuranKolom, UKURAN_KOLOM_VALID: UKURAN_KOLOM_VALID,
    cariProduk: cariProduk, cariByBarcode: cariByBarcode,
    tambahItem: tambahItem,
    stokKurang: stokKurang, terapkanPenjualan: terapkanPenjualan,
    ringkasan: ringkasan, buatTransaksi: buatTransaksi,
    /* v1.7.7 — pemisah omset Tunai vs QRIS + kunci gambar QRIS */
    ringkasanMetode: ringkasanMetode, KEY_QRIS: KEY_QRIS,
    /* v2.0.5 — rekening bank (Transfer Bank) */
    KEY_REKENING: KEY_REKENING,
    validasiRekening: validasiRekening, rekeningAda: rekeningAda,
    /* v1.7.8 — crop persegi */
    CROP_VP: CROP_VP,
    cropSkalaPas: cropSkalaPas, cropJepitOffset: cropJepitOffset,
    cropPersegi: cropPersegi, cropUkuranKeluaran: cropUkuranKeluaran,
    /* v1.5 — terlaris + rekap harian + kelompok riwayat + stok menipis */
    stokMenipis: stokMenipis,
    TERLARIS_MAKS: TERLARIS_MAKS, produkTerlaris: produkTerlaris,
    rekapHarian: rekapHarian, kelompokRiwayat: kelompokRiwayat,
    /* v1.8.3 — laporan rapi: gabung per nama, tanggal rapi, detail
       metode, jam transaksi, hapus data uji coba */
    formatTanggalRapi: formatTanggalRapi,
    normalisasiNamaProduk: normalisasiNamaProduk,
    gabungProdukItems: gabungProdukItems,
    transaksiMetode: transaksiMetode, jamTransaksi: jamTransaksi,
    KUNCI_DATA_UJI: KUNCI_DATA_UJI, hapusDataUji: hapusDataUji,
    KEY_PRODUK: KEY_PRODUK, KEY_TRX: KEY_TRX,
    /* v1.5 — kasbon + backup + rekap CSV */
    KEY_KASBON: KEY_KASBON,
    buatKasbon: buatKasbon, tambahKasbon: tambahKasbon,
    lunasiKasbon: lunasiKasbon, totalKasbon: totalKasbon,
    migrasikanKasbon: migrasikanKasbon,
    buatBackup: buatBackup, validasiBackup: validasiBackup,
    rekapCsv: rekapCsv,
    /* v1.7 — hapus transaksi + undo 1 hari + batas tampil + ingat cadangan */
    KEY_TERHAPUS: KEY_TERHAPUS, KEY_CADANGAN_TERAKHIR: KEY_CADANGAN_TERAKHIR,
    KEY_CADANGAN_INGAT_TERAKHIR: KEY_CADANGAN_INGAT_TERAKHIR,
    TERHAPUS_MAKS: TERHAPUS_MAKS, TERHAPUS_MASA_MS: TERHAPUS_MASA_MS,
    RIWAYAT_TAMPIL_AWAL: RIWAYAT_TAMPIL_AWAL, RIWAYAT_TAMBAH: RIWAYAT_TAMBAH,
    CADANGAN_INGAT_HARI: CADANGAN_INGAT_HARI,
    urutRiwayatBaru: urutRiwayatBaru, batasTampilRiwayat: batasTampilRiwayat,
    sisaRiwayat: sisaRiwayat,
    hapusTransaksiKeTempatSampah: hapusTransaksiKeTempatSampah,
    pulihkanTransaksi: pulihkanTransaksi,
    buangTerhapusKedaluarsa: buangTerhapusKedaluarsa,
    perluIngatCadangan: perluIngatCadangan,
    /* v1.4 — lisensi + trial + kode + barcode internal + foto */
    /* v1.4-test2 — keputusan tombol kembali */
    keputusanKembali: keputusanKembali,
    KEY_LISENSI: KEY_LISENSI,
    TRIAL_HARI: TRIAL_HARI, MASA_KODE_HARI: MASA_KODE_HARI,
    MASA_LANGGANAN_HARI: MASA_LANGGANAN_HARI,
    buatIdPerangkat: buatIdPerangkat, hariBerlalu: hariBerlalu,
    statusLisensi: statusLisensi, validasiFormatKode: validasiFormatKode,
    normalisasiKode: normalisasiKode, sisaHariKode: sisaHariKode,
    buatRecordKode: buatRecordKode, buatKodeBaru: buatKodeBaru,
    normalisasiUrlDatabase: normalisasiUrlDatabase,
    hitungUkuranDataUrl: hitungUkuranDataUrl, buatKodeInternal: buatKodeInternal,
    cekKodeFirebase: cekKodeFirebase,
    /* v1.8.1 — lisensi kode saja + pindah perangkat + pesan galat jujur */
    normalisasiEmail: normalisasiEmail, validasiEmail: validasiEmail,
    alasanJaringan: alasanJaringan, pindahPerangkat: pindahPerangkat,
    lepasIkatanKode: lepasIkatanKode, periksaIkatanKode: periksaIkatanKode,
    WEBHOOK_URL: WEBHOOK_URL, mintaKirimUlang: mintaKirimUlang,
    /* v1.7.4 — pemberitahuan update */
    VERSI_KODE: VERSI_KODE, LINK_UPDATE: LINK_UPDATE,
    KEY_UPDATE_TERAKHIR: KEY_UPDATE_TERAKHIR,
    perluTampilkanUpdate: perluTampilkanUpdate, bacaInfoVersi: bacaInfoVersi,
    /* v2.0.0 — ketuk saja (logika murni, bisa diuji) */
    ketukAdalahTap: ketukAdalahTap,
    /* v2.0.0 — animasi + bunyi sukses (bisa diuji) */
    tampilAnimSukses: tampilAnimSukses, sembunyiAnimSukses: sembunyiAnimSukses,
    bunyiSukses: bunyiSukses, aturBunyiSukses: aturBunyiSukses
  };

  /* ================= LAPISAN DOM (hanya jalan di browser) ================= */
  if (typeof document === "undefined" || typeof localStorage === "undefined") return;

  var L = root.KasirLogic;
  var products = [];
  var txns = [];
  var cart = [];       // [{id, qty}] — qty boleh desimal untuk Liter/mili
  var editId = null;

  /* ---------- lisensi + trial (v1.4) ---------- */
  var lisensi = null;       // {installMs, aktif, kode, deviceId}
  /* v1.7.3 (25 Nov 2026, perintah ARIFIN): URL database Firebase
     DI-HARDCODE — kolom URL dihapus dari Pengaturan; semua cek kode
     memakai konstanta ini. Nilai dbUrl lama di localStorage diabaikan. */
  var DB_URL = "https://kasirku-lisensi-default-rtdb.asia-southeast1.firebasedatabase.app";
  /* v1.5.1 (25 Nov 2026, perintah ARIFIN): nomor WA + email penjual
     TIDAK lagi tampil/diatur di Pengaturan — email pengembang hanya ada
     di layar sambutan + layar kunci, dan beli kode lewat lynk.id. */
  var EMAIL_PENGEMBANG = "arifinskansal@gmail.com";
  var LINK_BELI_KODE = "https://lynk.id/immangarif/gz5eplyzomoo"; /* v1.7.2 — langsung ke listing kode */
  /* v1.9.0 — LANGGANAN BULANAN: tautan listing langganan lynk.id
     diambil dari node /versi (field "langganan") supaya listing bisa
     dibuat SESUDAH aplikasi dibangun tanpa build ulang; parent
     mengisi /versi.langganan = URL listing sesudah membuatnya.
     Fallback = toko lynk.id (pembeli mencari "Langganan KasirKu
     1 Bulan" di daftar produk). Disimpan di localStorage supaya
     tetap bisa dipakai offline. */
  var LINK_TOKO = "https://lynk.id/immangarif";
  var KEY_TAUTAN_LANGGANAN = "kasirku_tautan_langganan_v1";
  function tautanLangganan() {
    try {
      var t = localStorage.getItem(KEY_TAUTAN_LANGGANAN);
      if (t && t.indexOf("https://lynk.id/") === 0) return t;
    } catch (e) {}
    return LINK_TOKO;
  }
  function muatTautanLangganan() {
    try {
      return L.bacaInfoVersi(DB_URL, (typeof fetch !== "undefined" ? fetch : null))
        .then(function (info) {
          if (info && typeof info.langganan === "string" && info.langganan.indexOf("https://lynk.id/") === 0) {
            var lama = null;
            try { lama = localStorage.getItem(KEY_TAUTAN_LANGGANAN); } catch (e) {}
            if (lama !== info.langganan) {
              try { localStorage.setItem(KEY_TAUTAN_LANGGANAN, info.langganan); } catch (e) {}
              /* Tautan baru: segarkan layar supaya href perpanjang /
                 kunci-beli memakai listing langsung (terapkanLisensi
                 pertama jalan sebelum fetch ini selesai). */
              terapkanLisensi();
            }
          }
        }).catch(function () {});
    } catch (e) { return Promise.resolve(); }
  }
  var formFoto = null;      // data URL foto produk yang sedang diisi di form
  var formFotoNama = null;  // nama berkas foto yang dipilih di form (v1.8.4)

  function muatLisensi() {
    try { lisensi = JSON.parse(localStorage.getItem(KEY_LISENSI) || "null"); } catch (e) { lisensi = null; }
    /* v1.7.3: simpanan pengaturan lisensi lama (termasuk dbUrl) TIDAK
       dibaca lagi — URL database hardcode di DB_URL. */
    /* v1.5 — install baru: trial BELUM jalan (installMs null) sampai
       pengguna mengetuk "Coba Gratis 7 Hari" di layar sambutan. Data
       lama (v1.4, installMs sudah ada) langsung dianggap sudah lewat
       sambutan supaya tidak muncul lagi. */
    if (!lisensi) {
      lisensi = { installMs: null, aktif: false, kode: null, deviceId: L.buatIdPerangkat(), sambutan: false };
      simpanLisensi();
    } else {
      if (!lisensi.deviceId) lisensi.deviceId = L.buatIdPerangkat();
      if (lisensi.installMs) lisensi.sambutan = true;
      simpanLisensi();
    }
  }
  function simpanLisensi() { try { localStorage.setItem(KEY_LISENSI, JSON.stringify(lisensi)); } catch (e) {} }
  function statusLisensiSekarang() { return L.statusLisensi(lisensi, Date.now()); }

  function perbaruiTautanPenjual() {
    /* v1.5.1: tanpa WhatsApp — hubungi lewat email pengembang, beli kode
       lewat lynk.id (tautan statis di HTML). */
    var mail = el("kunci-email");
    var pesan = "Halo, saya mau memasukkan kode KasirKu. ID perangkat saya: " + lisensi.deviceId;
    if (mail) mail.href = "mailto:" + EMAIL_PENGEMBANG
      + "?subject=" + encodeURIComponent("Kode KasirKu — " + lisensi.deviceId)
      + "&body=" + encodeURIComponent(pesan);
    /* v1.5 — email penjual di layar sambutan (bertanya sebelum beli). */
    var mailS = el("sambutan-email");
    if (mailS) mailS.href = "mailto:" + EMAIL_PENGEMBANG
      + "?subject=" + encodeURIComponent("Tanya KasirKu");
  }

  /* v1.5 — layar sambutan: "Coba Gratis 7 Hari" baru memulai trial. */
  function mulaiTrial() {
    if (!lisensi) return;
    lisensi.installMs = Date.now();
    lisensi.sambutan = true;
    simpanLisensi();
    terapkanLisensi();
    toast("Masa percobaan 7 hari dimulai — selamat mencoba!");
  }
  /* Entri kode dari layar sambutan: tampilkan layar kunci dengan judul
     yang sesuai (bukan "Masa Percobaan Habis"), plus tombol kembali. */
  function tampilkanLayarKunci(dariSambutan) {
    var kunci = el("layar-kunci");
    if (!kunci) return;
    var judul = el("kunci-judul"), sub = el("kunci-subjudul"), kembali = el("btn-kunci-kembali");
    if (dariSambutan) {
      if (judul) judul.textContent = "Masukkan Kode Unik";
      if (sub) sub.textContent = "Masukkan kode lisensi yang dikirim ke email sesudah pembayaran. Sekali masuk, aplikasi kebuka selamanya.";
      if (kembali) kembali.style.display = "";
    } else {
      if (judul) judul.textContent = "🔒 Masa Percobaan Habis";
      if (sub) sub.textContent = "Masa percobaan 7 hari sudah habis. Masukkan kode lisensi untuk membuka KasirKu selamanya. Kode dikirim ke email sesudah pembayaran.";
      if (kembali) kembali.style.display = "none";
    }
    kunci.style.display = "flex";
  }
  function sembunyikanLayarKunci() {
    var kunci = el("layar-kunci");
    if (kunci) kunci.style.display = "none";
  }

  function terapkanLisensi() {
    var st = statusLisensiSekarang();
    var banner = el("trial-banner");
    if (banner) {
      if (st.status === "trial") {
        banner.style.display = "";
        banner.textContent = "Masa percobaan: sisa " + st.sisaHari + " hari — sesudah itu aplikasi terkunci sampai kode dimasukkan. Ketuk untuk masukkan kode.";
      } else if (st.status === "langganan" && st.sisaHari <= 7) {
        /* v1.9.0 — pengingat perpanjang: muncul 7 hari terakhir. */
        banner.style.display = "";
        banner.textContent = "Langganan: sisa " + st.sisaHari + " hari — ketuk untuk perpanjang.";
      } else banner.style.display = "none";
    }
    /* v1.5 — layar sambutan hanya bila trial belum pernah dimulai dan
       belum berlisensi; pengguna lama (trial sudah jalan / aktif) tidak
       pernah melihatnya. */
    var sambutan = el("layar-sambutan");
    if (sambutan) sambutan.style.display = st.status === "belum-mulai" ? "flex" : "none";
    var kunci = el("layar-kunci");
    if (kunci) kunci.style.display = st.status === "terkunci" ? "flex" : "none";
    /* v1.9.0 — layar kunci ikut alasan terkunci: langganan habis
       menampilkan pesan perpanjang + tautan listing langganan
       (bukan "Masa Percobaan Habis" + tautan kode sekali bayar). */
    if (st.status === "terkunci") {
      var kj = el("kunci-judul"), ks = el("kunci-subjudul"), kb = el("kunci-beli");
      if (st.alasan === "langganan-habis") {
        if (kj) kj.textContent = "🔒 Langganan Habis";
        if (ks) ks.textContent = "Langganan bulanan sudah habis. Perpanjang di lynk.id, lalu masukkan kode baru.";
        if (kb) { kb.href = tautanLangganan(); kb.textContent = "🛒 Perpanjang di lynk.id"; }
      } else {
        if (kj) kj.textContent = "🔒 Masa Percobaan Habis";
        if (ks) ks.textContent = "Masa percobaan 7 hari sudah habis. Masukkan kode lisensi untuk membuka KasirKu selamanya. Kode dikirim ke email sesudah pembayaran.";
        if (kb) { kb.href = LINK_BELI_KODE; kb.textContent = "🛒 Beli Kode di lynk.id"; }
      }
    }
    var info = el("lisensi-status");
    if (info) {
      info.textContent = st.status === "aktif" ? "Aktif selamanya (kode " + (lisensi.kode || "") + ")"
        : st.status === "langganan" ? "Langganan aktif — sisa " + st.sisaHari + " hari (kode " + (lisensi.kode || "") + ")"
        : st.status === "trial" ? "Masa percobaan — sisa " + st.sisaHari + " hari"
        : st.status === "belum-mulai" ? "Belum dimulai — pilih Coba Gratis 7 Hari atau Masukkan Kode Unik"
        : st.alasan === "langganan-habis" ? "TERKUNCI — langganan habis"
        : "TERKUNCI — masa percobaan habis";
    }
    var dev = el("lisensi-device");
    if (dev) dev.textContent = "ID perangkat: " + lisensi.deviceId;
    /* v1.9.0 — keterangan kartu Lisensi ikut jenis lisensi (langganan
       BUKAN selamanya) + tautan perpanjang bila berlangganan / habis. */
    var ket = el("lisensi-keterangan");
    if (ket) {
      if (st.status === "langganan") ket.textContent = "Langganan aktif 30 hari sejak kode dimasukkan. Perpanjang tiap bulan di lynk.id.";
      else if (st.status === "aktif") ket.textContent = "Aplikasi kebuka selamanya dan tetap offline.";
      else if (st.status === "terkunci" && st.alasan === "langganan-habis") ket.textContent = "Langganan habis. Perpanjang di lynk.id, lalu masukkan kode baru di bawah ini.";
      else ket.textContent = "Masa percobaan 7 hari sejak install pertama. Sesudah aktif dengan kode, aplikasi kebuka selamanya dan tetap offline.";
    }
    var perpanjang = el("lisensi-perpanjang-bungkus");
    if (perpanjang) {
      var tampilPerpanjang = st.status === "langganan" || (st.status === "terkunci" && st.alasan === "langganan-habis");
      perpanjang.style.display = tampilPerpanjang ? "" : "none";
      if (tampilPerpanjang) { var pl = el("lisensi-perpanjang"); if (pl) pl.href = tautanLangganan(); }
    }
    /* v1.7.3 — kolom masukkan kode di kartu Lisensi hanya bila belum
       aktif SEKALI BAYAR; langganan tetap butuh kolomnya (perpanjang =
       masukkan kode bulanan baru). */
    var kodeWrap = el("lisensi-kode-bungkus");
    if (kodeWrap) kodeWrap.style.display = st.status === "aktif" ? "none" : "";
    /* v1.8.1 — tombol Keluar hanya bila berlisensi kode (sekali bayar
       atau langganan). */
    var keluar = el("btn-keluar-perangkat");
    if (keluar) keluar.style.display = (st.status === "aktif" || st.status === "langganan") ? "" : "none";
    perbaruiTautanPenjual();
    /* v1.7 — pengingat cadangan 30 hari (hanya bila layar utama terbuka). */
    periksaPengingatCadangan();
    /* v1.7.4 — pemberitahuan update (hanya bila layar utama terbuka). */
    periksaPembaruan();
    /* v1.8.0 — cek ulang ikatan lisensi (hanya instalasi berlisensi). */
    periksaLisensiUlang();
  }

  /* v1.7.3 — aktivasi kode dari kolom mana pun (layar kunci / kartu
     Lisensi di Pengaturan): jalur yang sama, URL database hardcode.
     v1.8.1 — aktivasi KODE SAJA (tanpa email); bila kode sudah dipakai
     perangkat lain, tampilkan tombol "Pindah ke perangkat ini"
     (pindahTampilEl) — pindah diurus pindahPerangkatDari. */
  function aktifkanKodeDari(kodeInput, pesanEl, pindahTampilEl, pindahBungkusEl) {
    var kode = kodeInput ? kodeInput.value : "";
    if (!L.validasiFormatKode(kode)) {
      if (pesanEl) pesanEl.textContent = "Format kode salah. Contoh: KSR-AB12-CD34-EF56";
      return;
    }
    if (pesanEl) pesanEl.textContent = "Memeriksa kode...";
    sembunyikanPindah(pindahTampilEl, pindahBungkusEl);
    L.cekKodeFirebase(DB_URL, kode, lisensi.deviceId,
      (typeof fetch !== "undefined" ? fetch : null), Date.now())
      .then(function (hasil) {
        if (hasil.ok) {
          lisensi.aktif = true;
          lisensi.kode = L.normalisasiKode(kode);
          lisensi.email = null;
          /* v1.9.0 — simpan jenis + awal masa pakai: bulanan tanpa
             aktifMs dari server = mulai sekarang (fallback); sekali
             bayar tidak memakai aktifMs. */
          lisensi.jenis = hasil.jenis || "sekali";
          if (lisensi.jenis === "bulanan") lisensi.aktifMs = hasil.aktifMs || lisensi.aktifMs || Date.now();
          else lisensi.aktifMs = null;
          lisensi.alasanTerkunci = null;
          simpanLisensi();
          terapkanLisensi();
          toast(lisensi.jenis === "bulanan" ? "Kode diterima — langganan aktif 30 hari" : "Kode diterima — aplikasi aktif selamanya");
        } else {
          var teks = {
            "belum-diatur": "Pengaturan database belum diisi — hubungi penjual.",
            "tidak-ditemukan": "Kode tidak ditemukan. Periksa lagi ejaannya.",
            "kedaluwarsa": "Kode sudah kedaluwarsa (berlaku 30 hari). Hubungi penjual.",
            "dipakai": "Kode sudah dipakai di perangkat lain.",
            "tidak-ada-internet": "Tidak ada internet — nyalakan internet sekali untuk aktivasi.",
            "tidak-bisa-terhubung": "Tidak bisa terhubung ke server — coba lagi.",
            "server-menolak": "Server menolak — coba lagi.",
            "format-salah": "Format kode salah."
          }[hasil.alasan] || "Kode tidak bisa dipakai.";
          if (pesanEl) pesanEl.textContent = teks;
          if (hasil.alasan === "dipakai" && pindahTampilEl) pindahTampilEl.style.display = "";
        }
      });
  }
  function aktifkanKode() {
    aktifkanKodeDari(el("kunci-kode"), el("kunci-pesan"), el("btn-pindah-tampil"), el("pindah-bungkus"));
  }
  function aktifkanKodePengaturan() {
    aktifkanKodeDari(el("lisensi-kode"), el("lisensi-pesan"), el("btn-pindah-tampil-pengaturan"), el("lisensi-pindah-bungkus"));
  }
  function sembunyikanPindah(tampilEl, bungkusEl) {
    if (tampilEl) tampilEl.style.display = "none";
    if (bungkusEl) bungkusEl.style.display = "none";
  }
  /* v1.8.1 — pindah lisensi ke perangkat ini: baca kode dari kolom
     aktivasi yang sama, email dari form pindah. */
  function tampilkanPindah(tampilEl, bungkusEl, emailInput) {
    if (tampilEl) tampilEl.style.display = "none";
    if (bungkusEl) bungkusEl.style.display = "";
    if (emailInput && emailInput.focus) emailInput.focus();
  }
  function pindahPerangkatDari(kodeInput, emailInput, pesanEl) {
    var kode = kodeInput ? kodeInput.value : "";
    var email = emailInput ? emailInput.value : "";
    if (!L.validasiEmail(email)) {
      if (pesanEl) pesanEl.textContent = "Masukkan email pembeli yang benar.";
      return;
    }
    if (pesanEl) pesanEl.textContent = "Memeriksa...";
    L.pindahPerangkat(DB_URL, kode, lisensi.deviceId, email,
      (typeof fetch !== "undefined" ? fetch : null), Date.now())
      .then(function (hasil) {
        if (hasil.ok) {
          lisensi.aktif = true;
          lisensi.kode = L.normalisasiKode(kode);
          lisensi.email = null;
          /* v1.9.0 — pindah kode bulanan MEMBAWA masa pakai lama dari
             server (bukan mulai baru); fallback = sekarang bila
             server tidak memberi aktifMs. */
          lisensi.jenis = hasil.jenis || "sekali";
          if (lisensi.jenis === "bulanan") lisensi.aktifMs = hasil.aktifMs || lisensi.aktifMs || Date.now();
          else lisensi.aktifMs = null;
          lisensi.alasanTerkunci = null;
          simpanLisensi();
          terapkanLisensi();
          toast(lisensi.jenis === "bulanan" ? "Kode diterima — langganan pindah ke perangkat ini" : "Kode diterima — lisensi pindah ke perangkat ini");
        } else {
          var teks = {
            "belum-diatur": "Pengaturan database belum diisi — hubungi penjual.",
            "tidak-ditemukan": "Kode tidak ditemukan. Periksa lagi ejaannya.",
            "kedaluwarsa": "Kode sudah kedaluwarsa (berlaku 30 hari). Hubungi penjual.",
            "email-tidak-cocok": "Email tidak cocok dengan pembelian kode ini.",
            "email-salah": "Masukkan email pembeli yang benar.",
            "tidak-ada-internet": "Tidak ada internet — nyalakan internet sekali untuk aktivasi.",
            "tidak-bisa-terhubung": "Tidak bisa terhubung ke server — coba lagi.",
            "server-menolak": "Server menolak — coba lagi.",
            "format-salah": "Format kode salah."
          }[hasil.alasan] || "Kode tidak bisa dipakai.";
          if (pesanEl) pesanEl.textContent = teks;
        }
      });
  }
  function pindahPerangkatKunci() {
    pindahPerangkatDari(el("kunci-kode"), el("kunci-pindah-email"), el("kunci-pindah-pesan"));
  }
  function pindahPerangkatPengaturan() {
    pindahPerangkatDari(el("lisensi-kode"), el("lisensi-pindah-email"), el("lisensi-pindah-pesan"));
  }

  /* v1.8.0 — lupa kode: kirim ulang kode ke email pembeli. Pesan yang
     tampil SELALU sama ("Bila email ini pernah membeli, kode sudah
     dikirim.") apapun jawaban server, supaya tidak bocor apakah email
     itu ada atau tidak; hanya gagal jaringan yang dibedakan. */
  function tampilkanLupaKode() {
    var b = el("lupa-kode-bungkus");
    if (b) b.style.display = "";
    var inp = el("kunci-lupa-email");
    if (inp && inp.focus) inp.focus();
  }
  function kirimUlangKode() {
    var inp = el("kunci-lupa-email"), pesan = el("kunci-lupa-pesan");
    var email = inp ? inp.value : "";
    if (!L.validasiEmail(email)) {
      if (pesan) pesan.textContent = "Masukkan email pembeli yang benar.";
      return;
    }
    if (pesan) pesan.textContent = "Mengirim...";
    L.mintaKirimUlang(WEBHOOK_URL, email, (typeof fetch !== "undefined" ? fetch : null))
      .then(function (hasil) {
        if (!pesan) return;
        if (hasil.ok) { pesan.textContent = "Bila email ini pernah membeli, kode sudah dikirim."; return; }
        var teks = {
          "tidak-ada-internet": "Tidak ada internet — nyalakan internet, lalu coba lagi.",
          "tidak-bisa-terhubung": "Tidak bisa terhubung ke server — coba lagi.",
          "server-menolak": "Server menolak — coba lagi."
        }[hasil.alasan] || "Tidak bisa mengirim — coba lagi.";
        pesan.textContent = teks;
      });
  }

  /* v1.8.0 — keluar dari perangkat ini: lepas ikatan di RTDB dulu,
     baru lisensi lokal dihapus (kembali ke layar sambutan). Data warung
     (produk, riwayat, kasbon) TIDAK ikut dihapus — hanya lisensi yang
     dilepas, jadi sesudah masuk lagi semuanya tetap ada. Bila lepas
     ikatan gagal (offline), lisensi lokal tetap dipertahankan. */
  function tampilkanModalKeluar() {
    var u = el("keluar-latar");
    if (u) u.style.display = "flex";
  }
  function tutupModalKeluar() {
    var u = el("keluar-latar");
    if (u) u.style.display = "none";
  }
  function jalankanKeluar() {
    tutupModalKeluar();
    var kode = lisensi && lisensi.kode;
    if (!kode) { resetLisensiLokal(); return; }
    L.lepasIkatanKode(DB_URL, kode, (typeof fetch !== "undefined" ? fetch : null))
      .then(function (hasil) {
        if (!hasil.ok) {
          var teks = {
            "tidak-ada-internet": "Tidak ada internet — coba lagi.",
            "tidak-bisa-terhubung": "Tidak bisa terhubung ke server — coba lagi.",
            "server-menolak": "Server menolak — coba lagi."
          }[hasil.alasan] || "Gagal keluar — coba lagi.";
          toast(teks);
          return;
        }
        resetLisensiLokal();
        toast("Sudah keluar — lisensi bisa dipakai di perangkat lain.");
      });
  }
  function resetLisensiLokal() {
    /* Seperti install baru (layar sambutan tampil), tapi ID perangkat
       tetap sama dan data warung tetap ada. Trial BISA dimulai lagi —
       sama seperti pasang ulang hari ini. */
    var deviceId = lisensi ? lisensi.deviceId : null;
    lisensi = { installMs: null, aktif: false, kode: null, email: null, jenis: null, aktifMs: null, alasanTerkunci: null, deviceId: deviceId || L.buatIdPerangkat(), sambutan: false };
    simpanLisensi();
    terapkanLisensi();
  }

  /* v1.8.0 — cek ulang ikatan lisensi saat aplikasi dibuka (HANYA
     instalasi berlisensi kode, HANYA bila online, sekali per sesi):
     bila record di server kini terikat perangkat lain (lisensi pindah
     / ikat ulang darurat dari perangkat lain), perangkat ini dikunci
     dan diminta masukkan kode lagi. Diam bila offline / fetch gagal /
     record tidak ada / deviceId kosong — jangan kunci pengguna karena
     gangguan jaringan. Pengecekan ditunda 1,5 detik seperti
     pemberitahuan update. */
  var lisensiUlangSudah = false;      /* hasil cek sudah diproses sesi ini */
  var lisensiUlangDijadwalkan = false;
  function periksaLisensiUlang() {
    if (lisensiUlangSudah || lisensiUlangDijadwalkan) return;
    var st = statusLisensiSekarang();
    if (st.status !== "aktif" && st.status !== "langganan") return;
    if (!lisensi.kode) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    lisensiUlangDijadwalkan = true;
    setTimeout(function () {
      lisensiUlangSudah = true;
      L.periksaIkatanKode(DB_URL, lisensi.kode, lisensi.deviceId,
        (typeof fetch !== "undefined" ? fetch : null))
        .then(function (hasil) {
          if (!hasil || !hasil.terkunci) return;
          lisensi.aktif = false;
          /* v1.9.0 — server menemukan langganan habis: simpan alasan
             supaya layar kunci menampilkan pesan perpanjang. */
          if (hasil.alasan === "langganan-habis") lisensi.alasanTerkunci = "langganan-habis";
          simpanLisensi();
          terapkanLisensi();
          toast(hasil.alasan === "langganan-habis" ? "Langganan sudah habis — perpanjang di lynk.id." : "Lisensi sudah pindah ke perangkat lain.");
        });
    }, 1500);
  }

  /* ---------- foto produk (v1.4) ---------- */
  function bacaFoto(file) {
    if (!file) return;
    if (file.type.indexOf("image/") !== 0) { toast("Pilih berkas gambar"); return; }
    var reader = new FileReader();
    reader.onload = function () { bukaCrop(reader.result, "foto"); };
    reader.onerror = function () { toast("Foto tidak bisa dibaca"); };
    reader.readAsDataURL(file);
  }
  /* Perkecil lewat canvas: sisi terpanjang maks 512px, JPEG 0.72. Bila
     hasil masih >120 KB, ulangi di 320px (localStorage cuma ~5 MB). */
  function perkecilFoto(dataUrl, maksPx) {
    var img = new Image();
    img.onload = function () {
      var skala = Math.min(1, maksPx / Math.max(img.width, img.height));
      var w = Math.max(1, Math.round(img.width * skala));
      var h = Math.max(1, Math.round(img.height * skala));
      var c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      var hasil = c.toDataURL("image/jpeg", 0.72);
      if (L.hitungUkuranDataUrl(hasil) > 120000 && maksPx > 320) { perkecilFoto(dataUrl, 320); return; }
      formFoto = hasil;
      tampilkanPratinjauFoto();
      toast("Foto ditambahkan (" + Math.round(L.hitungUkuranDataUrl(hasil) / 1024) + " KB)");
    };
    img.onerror = function () { toast("Foto tidak bisa dibaca"); };
    img.src = dataUrl;
  }
  function tampilkanPratinjauFoto() {
    var b = el("f-foto-pratinjau");
    if (!b) return;
    b.innerHTML = formFoto
      ? '<img src="' + formFoto + '" alt="Foto produk" style="max-width:120px;border-radius:10px;display:block;margin-top:6px">'
      : "";
    /* v1.8.4 — nama berkas tampil utuh di bawah tombol Pilih Foto. */
    var n = el("f-foto-nama");
    if (n) n.textContent = formFoto ? (formFotoNama || "Foto tersimpan") : "Belum ada foto";
  }

  /* ---------- gambar QRIS warung (v1.7.7; v1.7.8: disimpan PNG) ----------
     Tiap warung memakai QRIS-nya sendiri: gambar diunggah di Pengaturan,
     dipotong persegi dulu (crop), lalu disimpan PNG supaya tepi kode QR
     tetap tajam (JPEG 0.72 + diperkecil yang membuat buram), disimpan di
     localStorage (KEY_QRIS) dan ikut cadangan JSON. Tanpa gambar, QRIS
     tidak bisa dipilih di kasir. Gambar QRIS lama (JPEG) yang sudah
     tersimpan tetap dipakai sampai pengguna unggah ulang. */
  var KEY_QRIS_DOM = L.KEY_QRIS;
  var qrisGambar = null;
  function muatQris() {
    try { qrisGambar = JSON.parse(localStorage.getItem(KEY_QRIS_DOM) || "null"); } catch (e) { qrisGambar = null; }
    if (qrisGambar && (typeof qrisGambar !== "string" || qrisGambar.indexOf("data:image/") !== 0)) qrisGambar = null;
  }
  function simpanQris() { try { localStorage.setItem(KEY_QRIS_DOM, JSON.stringify(qrisGambar)); } catch (e) { toast("Penyimpanan penuh — hapus foto produk yang besar, lalu coba lagi"); } }
  function tampilkanPratinjauQris() {
    var b = el("qris-pratinjau");
    if (!b) return;
    b.innerHTML = qrisGambar
      ? '<img src="' + qrisGambar + '" alt="Kode QRIS" style="max-width:200px;border-radius:10px;display:block;margin-top:6px">'
      : "";
  }
  function bacaQris(file) {
    if (!file) return;
    if (file.type.indexOf("image/") !== 0) { toast("Pilih berkas gambar"); return; }
    var reader = new FileReader();
    reader.onload = function () { bukaCrop(reader.result, "qris"); };
    reader.onerror = function () { toast("Gambar tidak bisa dibaca"); };
    reader.readAsDataURL(file);
  }
  /* v1.7.8 — QRIS disimpan PNG (tanpa kompresi JPEG) supaya tepi kode
     QR tetap tajam dan mudah di-scan; sisi terpanjang maks 1024px.
     Bila hasil masih >200 KB, ulangi di 768px lalu 512px (jangan ke
     320px — kode QR butuh detail; PNG kode QR 2 warna biasanya jauh
     di bawah 200 KB). */
  function perkecilQris(dataUrl, maksPx) {
    var img = new Image();
    img.onload = function () {
      var skala = Math.min(1, maksPx / Math.max(img.width, img.height));
      var w = Math.max(1, Math.round(img.width * skala));
      var h = Math.max(1, Math.round(img.height * skala));
      var c = document.createElement("canvas");
      c.width = w; c.height = h;
      c.getContext("2d").drawImage(img, 0, 0, w, h);
      var hasil = c.toDataURL("image/png");
      if (L.hitungUkuranDataUrl(hasil) > 200000 && maksPx > 512) { perkecilQris(dataUrl, maksPx === 1024 ? 768 : 512); return; }
      qrisGambar = hasil;
      simpanQris();
      tampilkanPratinjauQris();
      toast("QRIS ditambahkan (" + Math.round(L.hitungUkuranDataUrl(hasil) / 1024) + " KB)");
    };
    img.onerror = function () { toast("Gambar tidak bisa dibaca"); };
    img.src = dataUrl;
  }
  function hapusQris() {
    qrisGambar = null;
    simpanQris();
    var inp = el("qris-file");
    if (inp) inp.value = "";
    tampilkanPratinjauQris();
    toast("QRIS dihapus");
  }

  /* ---------- rekening bank warung (v2.0.5 — Transfer Bank) ----------
     Mirip gambar QRIS: diisi di Pengaturan > Rekening Bank, tersimpan
     di localStorage (KEY_REKENING) dan ikut cadangan JSON. Tiga isian
     wajib (nama bank, nomor rekening, nama pemilik); yang tidak
     lengkap tidak disimpan (validasiRekening -> null). */
  var KEY_REKENING_DOM = L.KEY_REKENING;
  var rekening = null;
  function muatRekening() {
    try { rekening = L.validasiRekening(JSON.parse(localStorage.getItem(KEY_REKENING_DOM) || "null")); } catch (e) { rekening = null; }
  }
  function simpanRekening() { try { localStorage.setItem(KEY_REKENING_DOM, JSON.stringify(rekening)); } catch (e) { toast("Penyimpanan penuh — hapus foto produk yang besar, lalu coba lagi"); } }
  function tampilkanRekening() {
    var b = el("rekening-bank"), n = el("rekening-nomor"), p = el("rekening-nama");
    if (b) b.value = rekening ? rekening.bank : "";
    if (n) n.value = rekening ? rekening.nomor : "";
    if (p) p.value = rekening ? rekening.nama : "";
    var info = el("rekening-info");
    if (info) info.textContent = rekening ? ("Tersimpan: " + rekening.bank + " • " + rekening.nomor + " • " + rekening.nama) : "Belum ada rekening tersimpan.";
  }
  function simpanRekeningDariForm() {
    var r = L.validasiRekening({
      bank: el("rekening-bank") ? el("rekening-bank").value : "",
      nomor: el("rekening-nomor") ? el("rekening-nomor").value : "",
      nama: el("rekening-nama") ? el("rekening-nama").value : ""
    });
    if (!r) { toast("Isi dulu nama bank, nomor rekening, dan nama pemilik."); return; }
    rekening = r;
    simpanRekening();
    tampilkanRekening();
    toast("Rekening bank tersimpan.");
  }
  function hapusRekening() {
    rekening = null;
    simpanRekening();
    tampilkanRekening();
    toast("Rekening bank dihapus.");
  }

  /* ---------- nama + logo warung (v1.9.3) ----------
     Diisi di Pengaturan > Warung, tersimpan di localStorage (KEY_WARUNG),
     tampil di header aplikasi + layar sambutan + baris pertama struk
     (teksStruk, via namaWarungTampil()). Logo dipilih dari galeri/kamera
     lalu dipotong persegi (crop yang sama dengan foto produk/QRIS),
     disimpan JPEG latar putih maks 512px. Logo TIDAK dicetak (bitmap
     printer + logo PDF ditunda ARIFIN) dan ikon launcher tidak berubah. */
  var warungNama = "";
  var warungLogo = null;
  function muatWarung() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY_WARUNG) || "null");
      if (o && typeof o === "object") {
        warungNama = typeof o.nama === "string" ? o.nama : "";
        warungLogo = (typeof o.logo === "string" && o.logo.indexOf("data:image/") === 0) ? o.logo : null;
      }
    } catch (e) { warungNama = ""; warungLogo = null; }
  }
  function simpanWarung() {
    try { localStorage.setItem(KEY_WARUNG, JSON.stringify({ nama: warungNama, logo: warungLogo })); }
    catch (e) { toast("Penyimpanan penuh — hapus foto produk yang besar, lalu coba lagi"); }
  }
  function namaWarungTampil() {
    var n = String(warungNama || "").trim();
    return n || "KasirKu";
  }
  function terapkanWarung() {
    var img = el("logo-depan");
    if (img) img.src = warungLogo || "icon-192.png";
    var j = el("judul-warung");
    if (j) j.textContent = namaWarungTampil();
    var s = el("sambutan-judul");
    if (s) s.textContent = "Selamat datang di " + namaWarungTampil() + " 👋";
    var inp = el("warung-nama");
    if (inp && document.activeElement !== inp) inp.value = warungNama;
    var pr = el("warung-logo-pratinjau");
    if (pr) pr.src = warungLogo || "icon-192.png";
  }
  function bacaLogo(file) {
    if (!file) return;
    if (file.type.indexOf("image/") !== 0) { toast("Pilih berkas gambar"); return; }
    var reader = new FileReader();
    reader.onload = function () { bukaCrop(reader.result, "logo"); };
    reader.onerror = function () { toast("Gambar tidak bisa dibaca"); };
    reader.readAsDataURL(file);
  }
  /* Logo disimpan JPEG latar putih (logo transparan tidak jadi kotak
     hitam), sisi maks 512px; bila hasil masih >120 KB, ulangi di 320px
     (localStorage cuma ~5 MB) — pola yang sama dengan perkecilFoto. */
  function perkecilLogo(dataUrl, maksPx) {
    var img = new Image();
    img.onload = function () {
      var skala = Math.min(1, maksPx / Math.max(img.width, img.height));
      var w = Math.max(1, Math.round(img.width * skala));
      var h = Math.max(1, Math.round(img.height * skala));
      var c = document.createElement("canvas");
      c.width = w; c.height = h;
      var g = c.getContext("2d");
      g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
      g.drawImage(img, 0, 0, w, h);
      var hasil = c.toDataURL("image/jpeg", 0.85);
      if (L.hitungUkuranDataUrl(hasil) > 120000 && maksPx > 320) { perkecilLogo(dataUrl, 320); return; }
      warungLogo = hasil;
      simpanWarung();
      terapkanWarung();
      toast("Logo diganti (" + Math.round(L.hitungUkuranDataUrl(hasil) / 1024) + " KB)");
    };
    img.onerror = function () { toast("Gambar tidak bisa dibaca"); };
    img.src = dataUrl;
  }
  function hapusLogo() {
    if (!warungLogo) { toast("Logo masih bawaan"); return; }
    warungLogo = null;
    simpanWarung();
    terapkanWarung();
    var inp = el("logo-file");
    if (inp) inp.value = "";
    toast("Logo dihapus");
  }

  /* ---------- kontrol tombol suara (v1.9.3) ----------
     Diatur di Pengaturan > Tombol Suara, tersimpan di localStorage
     (KEY_MIC): tampil/sembunyi + 4 tingkat transparansi (Jelas 1,
     Terlihat 0.9, Samar 0.5, Sangat samar 0.1; bawaan Terlihat 0.9).
     Transparansi lewat kelas mic-op-* (CSS) supaya saat mendengarkan
     (.mendengarkan, opacity 1) tetap menang. Bila mic disembunyikan,
     tidak ada ketukan mic — dan ketukan mic satu-satunya pemicu bridge
     suara — jadi suara tidak bisa jalan tanpa sengaja. */
  var MIC_OPACITY_KELAS = { "1": "mic-op-1", "0.9": "mic-op-09", "0.5": "mic-op-05", "0.1": "mic-op-01" };
  var micTampil = true;
  var micOpacity = "0.9";
  /* v2.0.0 — posisi mic (piksel dari kiri/atas viewport). null = posisi
     bawaan CSS (kanan 16px, bawah 140px). */
  var micPos = { x: null, y: null };
  function muatMic() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY_MIC) || "null");
      if (o && typeof o === "object") {
        if (typeof o.tampil === "boolean") micTampil = o.tampil;
        if (typeof o.opacity === "string" && MIC_OPACITY_KELAS[o.opacity]) micOpacity = o.opacity;
        if (typeof o.x === "number" && typeof o.y === "number") micPos = { x: o.x, y: o.y };
      }
    } catch (e) { micTampil = true; micOpacity = "0.9"; micPos = { x: null, y: null }; }
  }
  function simpanMic() {
    try { localStorage.setItem(KEY_MIC, JSON.stringify({ tampil: micTampil, opacity: micOpacity, x: micPos.x, y: micPos.y })); }
    catch (e) {}
  }
  function terapkanMic() {
    var t = el("mic-mengambang");
    if (t) {
      t.style.display = micTampil ? "" : "none";
      if (t.classList) {
        var k;
        for (k in MIC_OPACITY_KELAS) t.classList.remove(MIC_OPACITY_KELAS[k]);
        t.classList.add(MIC_OPACITY_KELAS[micOpacity]);
      }
    }
    var cb = el("mic-tampil");
    if (cb) cb.checked = micTampil;
    var sel = el("mic-opacity");
    if (sel) sel.value = micOpacity;
    micTerapkanPos();
    micHindariTotal();
  }

  /* ---------- mic bisa diseret (v2.0.0) ----------
     Tekan-seret untuk pindah ke mana saja DI DALAM aplikasi (bukan
     overlay sistem); ketuk biasa tetap memicu suara. Posisi tersimpan
     di KEY_MIC dan dipulihkan saat buka aplikasi. Mic tidak boleh
     menutupi baris Total: sesudah seret / pulih / gulir berhenti,
     bila menutupi, mic digeser ke atas baris Total. */
  var micSeret = null;   // {awalX, awalY, micX, micY, geser} saat seret berjalan
  var micAbaikanKlik = false;   // sesudah seret, klik yang mengikut diabaikan
  function micUkuranLayar() {
    var w = 390, h = 844;
    try { if (typeof window !== "undefined" && window.innerWidth) w = window.innerWidth; } catch (e) {}
    try { if (typeof window !== "undefined" && window.innerHeight) h = window.innerHeight; } catch (e) {}
    return { w: w, h: h };
  }
  function micJepitPos(x, y) {
    var layar = micUkuranLayar();
    var maksX = Math.max(8, layar.w - 56 - 8);
    var maksY = Math.max(8, layar.h - 56 - 8);
    return { x: Math.max(8, Math.min(maksX, x)), y: Math.max(8, Math.min(maksY, y)) };
  }
  function micTerapkanPos() {
    var t = el("mic-mengambang");
    if (!t) return;
    if (micPos.x === null || micPos.y === null) {
      t.style.left = ""; t.style.top = "";
      t.style.right = ""; t.style.bottom = "";
      return;
    }
    var p = micJepitPos(micPos.x, micPos.y);
    t.style.left = p.x + "px"; t.style.top = p.y + "px";
    t.style.right = "auto"; t.style.bottom = "auto";
  }
  /* v2.0.3 — BAR BAYAR NEMPEL: tepi bawah bar = tepat di atas nav bawah.
     Tinggi nav diukur live (bukan angka mati 61px) supaya bar tidak pernah
     menutupi nav di perangkat apa pun; dipanggil saat mulai + saat resize
     (keyboard naik/turun mengubah viewport). Dijaga try/catch + cek
     offsetHeight supaya aman di harness uji DOM (tanpa layout). */
  function aturBarBayar() {
    var bar = el("bar-bayar");
    if (!bar || !bar.style) return;
    try {
      var nav = document.querySelector ? document.querySelector("nav") : null;
      var tinggi = nav && nav.offsetHeight ? nav.offsetHeight : 0;
      if (tinggi > 0) bar.style.bottom = tinggi + "px";
      /* v2.0.9 — layar lebar: nav disembunyikan oleh CSS rel menu desktop
         (display none -> offsetHeight 0) — inline bottom HARUS
         dibersihkan supaya aturan CSS "#bar-bayar { bottom: 0; }" yang
         berlaku. */
      else bar.style.bottom = "";
    } catch (e) {}
  }
  /* v2.0.1 (koreksi ARIFIN 30 Nov 2026, gambar referensi): mic TIDAK
     boleh menutupi baris Total, tombol Tunai/QRIS, atau tombol
     Simpan — di gambar referensi mic menutupi sebagian tombol QRIS
     (itu CACAT, bukan contoh). Bar Total hijau v2.0.0 sudah dihapus,
     jadi sasaran total-besar dihapus; yang dijaga sekarang: baris
     Total di dalam keranjang + kedua tombol metode + Simpan.
     v2.0.2 (tangkapan layar HP ARIFIN): mic juga TIDAK boleh menutupi
     kontrol jumlah item keranjang (tombol - / + dan kolom jumlah) —
     di tangkapan layar mic menutupi tombol + jumlah. Diulang maks
     5 kali: sesudah digeser ke atas satu sasaran, mic bisa mendarat
     di sasaran lain (mis. di atas QRIS ada baris Total) — perulangan
     membereskannya dalam satu panggilan.
     v2.0.3 — Simpan pindah ke bar bayar nempel (tetap id btn-simpan,
     jadi tetap dijaga di sini) + Total di bar (#bar-total) ikut dijaga. */
  function micHindariTotal() {
    var t = el("mic-mengambang");
    if (!t || !t.getBoundingClientRect) return;
    var r = t.getBoundingClientRect();
    if (!r || (r.width === 0 && r.height === 0)) return;
    var sasaran = [];
    var bTotal = el("total");
    if (bTotal) {
      var baris = null;
      try { baris = bTotal.closest ? bTotal.closest(".ringkas") : null; } catch (e) {}
      sasaran.push(baris || bTotal);
    }
    ["btn-metode-tunai", "btn-metode-qris", "btn-metode-transfer", "btn-simpan"].forEach(function (id) {
      var b = el(id);
      if (b) sasaran.push(b);
    });
    /* v2.0.3 — Total di bar bayar nempel: mic tidak boleh menutupinya. */
    var barTotal = el("bar-total");
    if (barTotal) sasaran.push(barTotal);
    /* v2.0.2 — kontrol jumlah tiap baris keranjang (tombol - / + /
       hapus + kolom jumlah): mic tidak boleh menutupinya. */
    var wadahKeranjang = el("keranjang");
    if (wadahKeranjang && wadahKeranjang.querySelectorAll) {
      var kontrol = wadahKeranjang.querySelectorAll(".ci-aksi button, .ci-aksi input");
      for (var k = 0; k < kontrol.length; k++) sasaran.push(kontrol[k]);
    }
    /* v2.0.2 — tombol panel struk bila panel terbuka (bug ARIFIN 30 Nov:
       ia terjebak di struk; mic tidak boleh menutupi WA/Cetak/Tutup). */
    var panelStruk = el("panel-struk");
    if (panelStruk && panelStruk.style.display === "block" && panelStruk.querySelectorAll) {
      var tombolStruk = panelStruk.querySelectorAll(".btn");
      for (var q = 0; q < tombolStruk.length; q++) sasaran.push(tombolStruk[q]);
    }
    for (var percobaan = 0; percobaan < 5; percobaan++) {
      var kena = false;
      for (var i = 0; i < sasaran.length; i++) {
        var b = sasaran[i];
        if (!b || !b.getBoundingClientRect) continue;
        var rb = b.getBoundingClientRect();
        if (!rb || (rb.width === 0 && rb.height === 0)) continue;
        var tumpang = r.left < rb.right && r.right > rb.left && r.top < rb.bottom && r.bottom > rb.top;
        if (!tumpang) continue;
        var yBaru = rb.top - 56 - 8;
        if (yBaru < 8) yBaru = rb.bottom + 8;
        micPos = { x: (micPos.x === null ? Math.max(8, r.left) : micPos.x), y: Math.max(8, yBaru) };
        micTerapkanPos();
        try { r = t.getBoundingClientRect(); } catch (e) {}
        kena = true;
        break;
      }
      if (!kena) return;
    }
  }
  function micMulaiSeret(e) {
    var t = el("mic-mengambang");
    if (!t) return;
    var r = null;
    try { r = t.getBoundingClientRect ? t.getBoundingClientRect() : null; } catch (err) {}
    var x0 = (e && e.clientX) || 0, y0 = (e && e.clientY) || 0;
    micSeret = {
      awalX: x0, awalY: y0,
      micX: (r ? r.left : (micPos.x === null ? 0 : micPos.x)),
      micY: (r ? r.top : (micPos.y === null ? 0 : micPos.y)),
      geser: false
    };
    try { if (t.setPointerCapture && e && e.pointerId !== undefined) t.setPointerCapture(e.pointerId); } catch (err) {}
  }
  function micGerakSeret(e) {
    if (!micSeret) return;
    var x = (e && e.clientX) || 0, y = (e && e.clientY) || 0;
    var dx = x - micSeret.awalX, dy = y - micSeret.awalY;
    if (!micSeret.geser && Math.sqrt(dx * dx + dy * dy) <= 8) return;
    micSeret.geser = true;
    var p = micJepitPos(micSeret.micX + dx, micSeret.micY + dy);
    micPos = { x: p.x, y: p.y };
    micTerapkanPos();
  }
  function micAkhirSeret() {
    if (!micSeret) return;
    var geser = micSeret.geser;
    micSeret = null;
    if (!geser) return;   /* ketuk biasa — klik yang mengurus suara */
    micAbaikanKlik = true;
    setTimeout(function () { micAbaikanKlik = false; }, 300);
    simpanMic();
    micHindariTotal();
    simpanMic();   /* simpan lagi bila micHindariTotal menggeser */
  }
  var micGulirTimer = null;
  function micHindariTotalTertunda() {
    /* Gulir berhenti = cek ulang (mic fixed, baris Total bergerak
       saat halaman digulir; debounce 200 ms supaya tidak bergerak
       di tengah gulir). */
    if (micGulirTimer) clearTimeout(micGulirTimer);
    micGulirTimer = setTimeout(function () {
      micGulirTimer = null;
      var sebelum = JSON.stringify(micPos);
      micHindariTotal();
      if (JSON.stringify(micPos) !== sebelum) simpanMic();
    }, 200);
  }

  /* ---------- animasi + bunyi sukses (v2.0.0, tambahan ARIFIN
     30 Nov 18:27-18:29) ---------- */
  /* BUNYI SUKSES — FINAL, dikunci ARIFIN "ini aja bro" (30 Nov 18:37):
     efek "Ka-Ching" kasir viral (denting mekanis + lonceng terang),
     MP3 pilihan ARIFIN (Cash_Register...KaChing_SFX___38_xyda.mp3).
     Versi E/F induk TIDAK dipakai. Awal hening ±0,65 dtk DIPOTONG
     (silenceremove -40 dB, 18:37) supaya bunyi langsung keluar
     begitu dibayar; isi bunyi tidak diubah. Hasil: assets/
     bunyi-bayar.mp3 (26.659 byte, MP3 128 kbps 44,1 kHz stereo,
     durasi 1,58 dtk, volume normal max -5,1 dB, tanpa jeda hening
     di awal; gambar sampul album art dibuang). Lisensi: sumber
     bilang open source (ARIFIN 18:36), MP3 BOLEH dipakai.
     Bila berkas hilang, bunyiSukses() diam (tanpa galat/toast). */
  var BUNYI_SUKSES_SRC = "bunyi-bayar.mp3";
  function aturBunyiSukses(src) { BUNYI_SUKSES_SRC = src || ""; }
  function bunyiSukses() {
    if (!BUNYI_SUKSES_SRC) return;   /* belum ada berkas disetujui */
    try {
      var a = el("audio-sukses");
      if (!a || !a.play) return;
      if (a.getAttribute && a.setAttribute && !a.getAttribute("src")) a.setAttribute("src", BUNYI_SUKSES_SRC);
      try { a.currentTime = 0; } catch (e2) {}
      var janji = a.play();
      if (janji && janji.catch) janji.catch(function () {});
    } catch (err) {}
  }
  var animSuksesTimer = null;
  function tampilAnimSukses(kembalian) {
    var lapis = el("anim-sukses");
    if (!lapis) return;
    var ket = el("anim-sukses-kembalian");
    if (ket) ket.textContent = (kembalian && kembalian > 0) ? ("Kembalian: " + L.rupiah(kembalian)) : "";
    /* Tampil ulang = animasi SVG mulai dari awal (display none ->
       flex me-restart animasi CSS; bila sudah tampil, matikan dulu
       + paksa reflow supaya tidak diam di frame akhir). */
    lapis.style.display = "none";
    try { void lapis.offsetWidth; } catch (e) {}
    lapis.style.display = "flex";
    if (animSuksesTimer) clearTimeout(animSuksesTimer);
    animSuksesTimer = setTimeout(sembunyiAnimSukses, 1000);
    bunyiSukses();   /* bersamaan dengan animasi */
  }
  function sembunyiAnimSukses() {
    if (animSuksesTimer) { clearTimeout(animSuksesTimer); animSuksesTimer = null; }
    var lapis = el("anim-sukses");
    if (lapis) lapis.style.display = "none";
  }

  /* ---------- potong gambar persegi / crop (v1.7.8) ----------
     Satu pemotong untuk foto produk + gambar QRIS: sesudah pilih
     gambar, tampil bingkai persegi — geser untuk atur posisi,
     tombol ＋/－ untuk perbesar/perkecil, "Potong" menyimpan,
     "Batal" kembali tanpa menyimpan (gambar lama tetap).
     Tanpa pustaka luar (aplikasi offline). */
  var cropImg = null;      // Image sumber yang sedang dipotong
  var cropMode = null;     // "foto" | "qris" | "logo"
  var cropSkala = 1, cropOffX = 0, cropOffY = 0;
  var cropSeret = null;    // {x, y, offX, offY} saat drag berjalan
  function cropTitik(e) {
    var vp = el("crop-viewport");
    var r = vp && vp.getBoundingClientRect ? vp.getBoundingClientRect() : { left: 0, top: 0 };
    return { x: (e.clientX == null ? 0 : e.clientX) - (r.left || 0), y: (e.clientY == null ? 0 : e.clientY) - (r.top || 0) };
  }
  function cropTerapkanTampilan() {
    var g = el("crop-gambar");
    if (!g || !cropImg) return;
    g.style.width = Math.round(cropImg.width * cropSkala) + "px";
    g.style.height = Math.round(cropImg.height * cropSkala) + "px";
    g.style.left = Math.round(cropOffX) + "px";
    g.style.top = Math.round(cropOffY) + "px";
  }
  function bukaCrop(dataUrl, mode) {
    if (!dataUrl) return;
    cropMode = mode;
    var img = new Image();
    img.onload = function () {
      cropImg = img;
      cropSkala = L.cropSkalaPas(img.width, img.height, L.CROP_VP);
      cropOffX = (L.CROP_VP - img.width * cropSkala) / 2;
      cropOffY = (L.CROP_VP - img.height * cropSkala) / 2;
      var g = el("crop-gambar");
      if (g) g.src = dataUrl;
      cropTerapkanTampilan();
      el("crop-modal").style.display = "flex";
    };
    img.onerror = function () { toast("Gambar tidak bisa dibaca"); };
    img.src = dataUrl;
  }
  function tutupCrop() {
    var m = el("crop-modal");
    if (m) m.style.display = "none";
    cropImg = null; cropMode = null; cropSeret = null;
  }
  function cropMulaiSeret(e) {
    if (!cropImg) return;
    var t = cropTitik(e);
    cropSeret = { x: t.x, y: t.y, offX: cropOffX, offY: cropOffY };
    if (e.preventDefault) e.preventDefault();
  }
  function cropGerakSeret(e) {
    if (!cropSeret || !cropImg) return;
    var t = cropTitik(e);
    cropOffX = L.cropJepitOffset(cropSeret.offX + (t.x - cropSeret.x), cropImg.width * cropSkala, L.CROP_VP);
    cropOffY = L.cropJepitOffset(cropSeret.offY + (t.y - cropSeret.y), cropImg.height * cropSkala, L.CROP_VP);
    cropTerapkanTampilan();
    if (e.preventDefault) e.preventDefault();
  }
  function cropAkhirSeret() { cropSeret = null; }
  function cropZoom(faktor) {
    if (!cropImg) return;
    var pas = L.cropSkalaPas(cropImg.width, cropImg.height, L.CROP_VP);
    var baru = cropSkala * faktor;
    if (baru < pas) baru = pas;
    if (baru > pas * 4) baru = pas * 4;
    if (baru === cropSkala) return;
    /* zoom dari tengah bingkai: titik di tengah bingkai tetap di tempatnya */
    var px = (L.CROP_VP / 2 - cropOffX) / cropSkala;
    var py = (L.CROP_VP / 2 - cropOffY) / cropSkala;
    cropSkala = baru;
    cropOffX = L.cropJepitOffset(L.CROP_VP / 2 - px * baru, cropImg.width * baru, L.CROP_VP);
    cropOffY = L.cropJepitOffset(L.CROP_VP / 2 - py * baru, cropImg.height * baru, L.CROP_VP);
    cropTerapkanTampilan();
  }
  function terapkanCrop() {
    if (!cropImg || !cropMode) return;
    var rect = L.cropPersegi(cropImg.width, cropImg.height, cropSkala, cropOffX, cropOffY, L.CROP_VP);
    var maks = cropMode === "qris" ? 1024 : 512;
    var uk = L.cropUkuranKeluaran(rect.sisi, maks);
    var c = document.createElement("canvas");
    c.width = uk; c.height = uk;
    c.getContext("2d").drawImage(cropImg, rect.x, rect.y, rect.sisi, rect.sisi, 0, 0, uk, uk);
    var hasil = (cropMode === "qris" || cropMode === "logo") ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", 0.72);
    var mode = cropMode;
    tutupCrop();
    if (mode === "qris") perkecilQris(hasil, 1024);
    else if (mode === "logo") perkecilLogo(hasil, 512);
    else perkecilFoto(hasil, 512);
  }

  /* ---------- QRIS layar penuh (v1.7.8) ----------
     Ketuk tombol QRIS di kasir (atau gambar QRIS di area QRIS) ->
     overlay layar penuh: gambar QRIS besar + total besar + Simpan.
     "Tutup" kembali ke kasir, metode tetap QRIS. */
  function bukaQrisFullscreen() {
    if (metodeBayar !== "qris" || !qrisGambar) return;
    var g = el("qris-full-gambar");
    if (g) g.src = qrisGambar;
    var items = cartItems();
    var total = L.hitungTotal(L.hitungSubtotal(items), diskonAktif());
    var t = el("qris-full-total");
    if (t) t.textContent = L.rupiah(total);
    var s = el("btn-qris-full-simpan");
    if (s) s.disabled = items.length === 0 || total <= 0;
    el("qris-fullscreen").style.display = "flex";
  }
  function tutupQrisFullscreen() {
    var m = el("qris-fullscreen");
    if (m) m.style.display = "none";
  }

  /* ---------- cetak barcode (v1.4) ---------- */
  var cetakProdukId = null;
  function bukaCetakBarcode(id) {
    var p = produkById(id);
    if (!p) return;
    if (!L.barcodes(p).length) {
      toast("Produk ini belum punya barcode — buat kode internal dulu");
      return;
    }
    cetakProdukId = id;
    el("cetak-nama").textContent = p.nama;
    el("cetak-kode").innerHTML = L.barcodes(p).map(function (k) {
      return '<option value="' + esc(k) + '">' + esc(k) + "</option>";
    }).join("");
    el("cetak-modal").style.display = "flex";
  }
  function jalankanCetak() {
    var p = produkById(cetakProdukId);
    if (!p) return;
    var kode = el("cetak-kode").value;
    var jumlah = L.jepitJumlahLabel(el("cetak-jumlah").value);
    el("cetak-modal").style.display = "none";
    /* v1.7.5 — jangan langsung cetak: tanya dulu PDF atau Bluetooth. */
    tampilkanDialogPilihCetak({ jenis: "label", produkId: cetakProdukId, kode: kode, jumlah: jumlah });
  }

  function muat() {
    try { products = JSON.parse(localStorage.getItem(KEY_PRODUK) || "null") || null; } catch (e) { products = null; }
    try { txns = JSON.parse(localStorage.getItem(KEY_TRX) || "[]"); } catch (e) { txns = []; }
    /* v1.5 — kasbon dimuat di sini juga (didefinisikan di bawah). */
    try { kasbon = L.migrasikanKasbon(JSON.parse(localStorage.getItem(L.KEY_KASBON) || "[]")); } catch (e) { kasbon = []; }
    /* v1.7 — muat "Baru Dihapus": hanya entri yang bentuknya benar, dan
       buang yang sudah lebih dari 24 jam. */
    try { terhapus = JSON.parse(localStorage.getItem(KEY_TERHAPUS) || "[]"); } catch (e) { terhapus = []; }
    if (!Array.isArray(terhapus)) terhapus = [];
    terhapus = terhapus.filter(function (e) { return e && e.trx && e.trx.id && typeof e.dihapusMs === "number"; });
    var terhapusBersih = L.buangTerhapusKedaluarsa(terhapus, Date.now());
    if (terhapusBersih.length !== terhapus.length) { terhapus = terhapusBersih; simpanTerhapus(); }
    if (!products) {
      products = produkContoh();
      localStorage.setItem(KEY_PRODUK, JSON.stringify(products));
    } else {
      /* Migrasi v1.0/v1.1 -> v1.2: data lama dipertahankan, field baru diisi default. */
      products = L.migrasikanProduk(products);
    }
  }
  function simpanProduk() {
    try { localStorage.setItem(KEY_PRODUK, JSON.stringify(products)); }
    catch (e) { toast("Penyimpanan penuh — hapus foto produk yang besar, lalu coba lagi"); }
  }
  function simpanTrx() { localStorage.setItem(KEY_TRX, JSON.stringify(txns)); }

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var toastTimer = null;
  function toast(pesan) {
    var t = el("toast");
    t.textContent = pesan; t.classList.add("tampil");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("tampil"); }, 2500);
  }

  /* ---------- haptic + ukuran huruf ---------- */
  function getar() {
    if (typeof navigator !== "undefined" && navigator.vibrate)
      L.getarAman(function (ms) { navigator.vibrate(ms); });
  }

  /* ---------- bunyi beep scan berhasil (v1.8.2) ----------
     Satu bunyi pendek lewat WebAudio (tanpa berkas, jalan offline).
     WebView bawaan menuntut gestur pengguna sebelum audio boleh
     berbunyi, jadi konteks audio disiapkan di bukaScan() (ketuk
     tombol Scan = gestur) dan dipakai lagi saat scan berhasil.
     Dipanggil HANYA saat scan kasir berhasil dan produk ditemukan,
     supaya dari bunyinya ketahuan scan sudah beres. Barcode yang
     tidak dikenal TIDAK dibunyikan. Semua dibungkus try/catch:
     bunyi itu opsional, jangan pernah gagalkan scan. */
  var bunyiCtx = null;
  function siapkanBunyi() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!bunyiCtx) bunyiCtx = new AC();
      if (bunyiCtx.state === "suspended" && bunyiCtx.resume) bunyiCtx.resume();
    } catch (e) { /* diam — bunyi opsional */ }
  }
  function bunyiBeep() {
    try {
      siapkanBunyi();
      if (!bunyiCtx) return;
      var osc = bunyiCtx.createOscillator();
      var gain = bunyiCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = 1500;
      gain.gain.setValueAtTime(0.15, bunyiCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, bunyiCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(bunyiCtx.destination);
      osc.start();
      osc.stop(bunyiCtx.currentTime + 0.12);
    } catch (e) { /* diam — bunyi opsional, jangan gagalkan scan */ }
  }

  function terapkanHuruf(nama) {
    var skala = L.skalaHuruf(nama);
    document.body.style.zoom = skala === 1 ? "" : String(skala);
    try { localStorage.setItem(KEY_HURUF, nama || "normal"); } catch (e) {}
    var radios = document.querySelectorAll('input[name="huruf"]');
    for (var i = 0; i < radios.length; i++)
      radios[i].checked = radios[i].value === (nama || "normal");
  }

  /* ---------- ukuran kolom produk (v2.0.2) ----------
     Diatur di Pengaturan > Ukuran Kolom Produk (Kecil/Sedang/Besar),
     tersimpan di localStorage (KEY_UKURAN_KOLOM), bawaan Sedang
     (v2.0.4 — dulu Kecil). Diterapkan SEGERA lewat kelas ukuran-* di
     #tab-kasir (tanpa buka ulang aplikasi) — CSS yang mengatur grid +
     judul. Radio di Pengaturan ikut dicentang. */
  var ukuranKolom = "sedang";
  function terapkanUkuranKolom(nama) {
    ukuranKolom = L.normalisasiUkuranKolom(nama);
    try { localStorage.setItem(KEY_UKURAN_KOLOM, ukuranKolom); } catch (e) {}
    var tab = el("tab-kasir");
    if (tab && tab.classList) {
      L.UKURAN_KOLOM_VALID.forEach(function (u) { tab.classList.remove("ukuran-" + u); });
      tab.classList.add("ukuran-" + ukuranKolom);
    }
    var radios = document.querySelectorAll('input[name="ukuran-kolom"]');
    for (var i = 0; i < radios.length; i++)
      radios[i].checked = radios[i].value === ukuranKolom;
  }

  /* ---------- navigasi tab ---------- */
  function pindahTab(nama) {
    /* v1.8.6 — pindah tab: lupakan kolom suara terakhir, supaya mic
       mengambang memakai kolom utama tab baru (bukan kolom tab lama). */
    suaraKolomTerakhir = null;
    /* v2.0.9 — pindah tab TIDAK lagi menutup panel struk (perintah
       ARIFIN 30 Nov 23:19: struk baru tertutup sesudah print atau tombol
       Tutup — membalik perilaku v2.0.2). Selama struk layar penuh
       terbuka, nav/rel tertutup overlay sehingga pindah tab tidak bisa
       diketuk; satu-satunya pengecualian adalah jalan memutar Bluetooth
       di cetakPilihBluetooth (menutup struk dulu secara eksplisit). */
    /* v2.0.4 — pindah tab menutup halaman transaksi (keranjang tetap
       utuh, hanya tampilannya yang kembali ke layar produk). */
    if (transaksiTerbuka) tutupTransaksi();
    /* v2.0.2 — pindah tab kembali ke daftar Pengaturan (bukan detail
       yang terakhir dibuka). */
    if (pengaturanDetail) tutupPengaturanDetail();
    var tabs = ["kasir", "produk", "riwayat", "laporan", "pengaturan", "kasbon"];
    tabs.forEach(function (t) {
      var s = el("tab-" + t);
      if (s) s.classList.toggle("aktif", t === nama);
      var n = el("nav-" + t);
      if (n) n.classList.toggle("aktif", t === nama);
      /* v2.0.9 — rel menu desktop ikut menandai menu aktif (garis emas). */
      var r = el("rel-" + t);
      if (r) r.classList.toggle("aktif", t === nama);
    });
    if (nama === "kasir") renderGridKasir();
    if (nama === "produk") renderProduk();
    if (nama === "riwayat") { riwayatBatas = RIWAYAT_TAMPIL_AWAL; renderRiwayat(); }
    if (nama === "laporan") { tutupDetailMetode(); renderLaporan(); }
    if (nama === "kasbon") renderKasbon();
  }

  /* ---------- halaman transaksi layar penuh (v2.0.4) ----------
     SATU LAYAR SATU URUSAN (perintah ARIFIN 30 Nov 2026): tab Kasir
     hanya menampilkan layar produk ATAU halaman transaksi — tidak
     keduanya sekaligus. Bolak-balik BEBAS dan fleksibel, berapa kali
     pun: keranjang (cart) TIDAK PERNAH disentuh di sini, jadi isinya
     tidak pernah hilang; bar bayar di layar produk selalu menampilkan
     Total terkini (renderKeranjang tetap jalan); tiap masuk lagi ke
     halaman transaksi, isinya sudah yang terbaru karena renderKasir
     jalan saat kembali ke produk dan renderKeranjang saat membuka
     transaksi. */
  var transaksiTerbuka = false;
  function bukaTransaksi() {
    if (cartItems().length === 0) return;
    /* v2.0.4 — panel jumlah (barang curah) yang tertinggal terbuka
       ditutup dulu: entri jumlah yang ditinggalkan tidak boleh ikut
       ke halaman bayar, dan panelnya tidak boleh menjepit layar produk
       saat kembali dari transaksi. */
    tutupPanelJumlah();
    var produk = el("layar-produk"), trx = el("layar-transaksi");
    if (!produk || !trx) return;
    transaksiTerbuka = true;
    produk.style.display = "none";
    trx.style.display = "";
    var tab = el("tab-kasir");
    if (tab && tab.classList) tab.classList.add("ada-transaksi");
    var isi = el("transaksi-isi");
    if (isi) isi.scrollTop = 0;
    renderKeranjang();
    micHindariTotal();
  }
  function tutupTransaksi() {
    if (!transaksiTerbuka) return;
    transaksiTerbuka = false;
    var produk = el("layar-produk"), trx = el("layar-transaksi");
    if (produk) produk.style.display = "";
    if (trx) trx.style.display = "none";
    var tab = el("tab-kasir");
    if (tab && tab.classList) tab.classList.remove("ada-transaksi");
    renderKasir();
    micHindariTotal();
  }

  /* ---------- Pengaturan gaya WhatsApp (v2.0.2) ----------
     Daftar menu rapi (ikon + judul + subjudul) sebagai tampilan utama;
     ketuk baris -> halaman detailnya; tombol kembali di detail /
     tombol kembali Android / pindah tab -> kembali ke daftar.
     Semua kartu lama tetap ada (hanya pindah ke dalam detail),
     tidak ada pengaturan yang dihapus. */
  var pengaturanDetail = null;
  /* v2.0.5 — posisi gulir daftar Pengaturan sebelum buka detail (bug
     30 Nov 2026: kembali dari detail selalu lompat ke atas karena
     tutupPengaturanDetail() memaksa scrollTop = 0). */
  /* v2.0.5 — POSISI GULIR PENGATURAN: daftar digulir lewat JENDELA
     (tab-pengaturan sendiri display:block biasa, bukan wadah gulir —
     scrollTop-nya selalu 0 di browser sungguhan; yang bergulir adalah
     window). Simpan window.scrollY saat masuk dari daftar; pulihkan
     saat kembali. Baris tab.scrollTop dipertahankan sebagai cadangan
     (dipakai harness DOM tiruan yang scrollY-nya bukan angka). */
  var pengaturanScrollTersimpan = 0;
  function gulirPengaturanSaatIni() {
    try { if (typeof window !== "undefined" && typeof window.scrollY === "number") return window.scrollY || 0; } catch (e) {}
    var t = el("tab-pengaturan");
    return t ? (t.scrollTop || 0) : 0;
  }
  function aturGulirPengaturan(y) {
    try { if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, y || 0); } catch (e) {}
    var t = el("tab-pengaturan");
    if (t) t.scrollTop = y || 0;
  }
  var PENGATURAN_DETAIL = ["lisensi", "warung", "printer", "qris", "rekening", "cadangan", "huruf", "suara", "kolom", "promo", "hapus", "tentang"];
  function bukaPengaturanDetail(nama) {
    if (PENGATURAN_DETAIL.indexOf(nama) === -1) return;
    /* Simpan posisi gulir daftar HANYA saat masuk dari daftar (bukan
       pindah antar detail); detail sendiri tetap dibuka dari atas. */
    if (!pengaturanDetail) pengaturanScrollTersimpan = gulirPengaturanSaatIni();
    pengaturanDetail = nama;
    var daftar = el("pengaturan-daftar");
    if (daftar) daftar.style.display = "none";
    var judul = el("pengaturan-judul");
    if (judul) judul.style.display = "none";
    PENGATURAN_DETAIL.forEach(function (n) {
      var d = el("pengaturan-detail-" + n);
      if (d) d.style.display = n === nama ? "" : "none";
    });
    /* v2.0.5 — detail dibuka dari atas. */
    aturGulirPengaturan(0);
  }
  function tutupPengaturanDetail() {
    pengaturanDetail = null;
    PENGATURAN_DETAIL.forEach(function (n) {
      var d = el("pengaturan-detail-" + n);
      if (d) d.style.display = "none";
    });
    var daftar = el("pengaturan-daftar");
    if (daftar) daftar.style.display = "";
    var judul = el("pengaturan-judul");
    if (judul) judul.style.display = "";
    /* v2.0.5 — kembali ke posisi gulir semula (bukan ke atas). */
    aturGulirPengaturan(pengaturanScrollTersimpan);
  }

  /* ---------- tombol kembali + dialog konfirmasi keluar (v1.4-test2) ----
     Pola SAMRIDE (aturan pemilik 18 Okt 2026): onBackPressed native
     diserahkan ke tanganiTombolKembali() di bawah ini. Dialognya dialog
     halaman sendiri (BUKAN dialog bawaan WebView) supaya yang tampil
     HANYA pertanyaan + Ya/Tidak — tanpa judul "Halaman pada file://",
     tanpa URL, tanpa teks lain (penegasan pemilik 23 Nov 2026). */
  var dlgSelesai = null;
  function dialogTanya(teks) {
    return new Promise(function (res) {
      dlgSelesai = res;
      el("dlg-teks").textContent = teks;
      el("dlg-latar").style.display = "flex";
    });
  }
  function dlgKlik(ya) {
    el("dlg-latar").style.display = "none";
    if (dlgSelesai) { var r = dlgSelesai; dlgSelesai = null; r(!!ya); }
  }
  function modalTerbuka() {
    var s = el("scan-modal"), c = el("cetak-modal");
    var h = el("hapus-latar"), d = el("cadangan-latar"), u = el("update-latar");
    var p = el("cetak-pilih-latar");
    var k = el("crop-modal"), q = el("qris-fullscreen");
    var kl = el("keluar-latar"); /* v1.8.0 — dialog konfirmasi keluar perangkat */
    return (s && s.style.display === "flex") || (c && c.style.display === "flex")
      || (h && h.style.display === "flex") || (d && d.style.display === "flex")
      || (u && u.style.display === "flex") || (p && p.style.display === "flex")
      || (k && k.style.display === "flex") || (q && q.style.display === "flex")
      || (kl && kl.style.display === "flex");
  }
  function tabAktifSekarang() {
    var tabs = ["kasir", "produk", "riwayat", "laporan", "pengaturan", "kasbon"];
    for (var i = 0; i < tabs.length; i++) {
      var s = el("tab-" + tabs[i]);
      if (s && s.classList.contains("aktif")) return tabs[i];
    }
    return "kasir";
  }
  function tanganiTombolKembali() {
    /* v2.0.9 — struk layar penuh TIDAK ditutup tombol kembali (perintah
       ARIFIN 30 Nov 23:19: struk baru tertutup sesudah print atau tombol
       Tutup). Bila dialog cetak sedang terbuka, kembali menutup dialog
       itu dulu (lewat putusan "tutup-modal" di bawah); bila tidak ada
       dialog, kembali jatuh ke putusan biasa (ke-kasir / tanya-keluar)
       dan struk TETAP terbuka. */
    /* v2.0.4 — halaman transaksi terbuka: tombol kembali menutupnya
       dulu (kembali ke layar produk, keranjang utuh — bukan dialog
       keluar aplikasi). */
    if (transaksiTerbuka) { tutupTransaksi(); return; }
    /* v2.0.2 — halaman detail Pengaturan terbuka: tombol kembali
       menutup detailnya dulu (kembali ke daftar Pengaturan). */
    if (pengaturanDetail) { tutupPengaturanDetail(); return; }
    /* v1.8.3 — tampilan Tunai/QRIS terbuka: tombol kembali menutupnya
       dulu (kembali ke Laporan), bukan ke Kasir. */
    if (metodeLihat) { tutupDetailMetode(); return; }
    var putusan = L.keputusanKembali(tabAktifSekarang(), modalTerbuka());
    if (putusan === "tutup-modal") {
      if (el("scan-modal") && el("scan-modal").style.display === "flex") { tutupScan(); return; }
      if (el("hapus-latar") && el("hapus-latar").style.display === "flex") { tutupModalHapus(); return; }
      if (el("cadangan-latar") && el("cadangan-latar").style.display === "flex") { tutupModalCadangan(); return; }
      if (el("update-latar") && el("update-latar").style.display === "flex") { tutupDialogUpdate(); return; }
      if (el("cetak-pilih-latar") && el("cetak-pilih-latar").style.display === "flex") { tutupDialogPilihCetak(); return; }
      if (el("crop-modal") && el("crop-modal").style.display === "flex") { tutupCrop(); return; }
      if (el("qris-fullscreen") && el("qris-fullscreen").style.display === "flex") { tutupQrisFullscreen(); return; }
      if (el("keluar-latar") && el("keluar-latar").style.display === "flex") { tutupModalKeluar(); return; }
      if (el("cetak-modal")) el("cetak-modal").style.display = "none";
      return;
    }
    if (putusan === "ke-kasir") { pindahTab("kasir"); return; }
    dialogTanya("Apakah Anda ingin keluar?").then(function (ya) {
      if (!ya) return;
      try { if (typeof AndroidBridge !== "undefined" && AndroidBridge.keluarAplikasi) AndroidBridge.keluarAplikasi(); } catch (e) {}
    });
  }
  root.tanganiTombolKembali = tanganiTombolKembali;
  root.mulaiTrial = mulaiTrial;
  root.tampilkanLayarKunci = tampilkanLayarKunci;
  root.tambahKasbonForm = tambahKasbonForm;

  /* ---------- kasir (halaman bersih: scan + keranjang + total) ---------- */
  function produkById(id) {
    for (var i = 0; i < products.length; i++) if (products[i].id === id) return products[i];
    return null;
  }
  function cartItems() {
    return cart.map(function (c) {
      var p = produkById(c.id);
      return { id: c.id, nama: p ? p.nama : "?", harga: p ? p.harga : 0, hpp: p ? p.hpp : 0, qty: c.qty, satuan: p ? L.satuanLabel(p) : "Pcs" };
    });
  }

  function stokTeks(p) {
    if (!L.stokTerbatas(p)) return "Stok: tidak dibatasi";
    var menipis = angka(p.stok) <= angka(p.minStok, MIN_STOK_DEFAULT);
    return "Stok: " + L.formatQty(p.stok) + " " + L.satuanLabel(p) + (angka(p.stok) <= 0 ? " • Habis" : menipis ? " • Menipis" : "");
  }

  function renderKasir() {
    renderKeranjang();
    renderGridKasir();
  }

  /* ---------- umpan tekan (v2.0.4) ----------
     :active saja di WebView sering tidak sempat tampil pada ketuk cepat,
     jadi umpan tekan dipegang JS lewat kelas .tekan (mengecil ±6% +
     sedikit gelap, CSS): pointerdown langsung menempel, pointerup /
     batal menahan minimal 150 ms supaya ketuk secepat apa pun tetap
     KELIHATAN. Dipasang di pasangKetuk (tile + chip) dan, untuk semua
     tombol lain, lewat pendengar dokumen (tekanDokumenAwal) — satu
     jalan untuk semua tombol, tanpa mengubah tiap pendengar klik. */
  var tekanElm = null;
  function tekanMulai(elm) {
    if (!elm || elm.disabled || !elm.classList) return;
    if (elm._tekanTimer) { clearTimeout(elm._tekanTimer); elm._tekanTimer = null; }
    elm.classList.add("tekan");
    tekanElm = elm;
  }
  function tekanAkhir() {
    var elm = tekanElm; tekanElm = null;
    if (!elm || !elm.classList) return;
    if (elm._tekanTimer) clearTimeout(elm._tekanTimer);
    elm._tekanTimer = setTimeout(function () { elm.classList.remove("tekan"); elm._tekanTimer = null; }, 150);
  }
  function tekanDokumenAwal(e) {
    var t = e && e.target && e.target.closest ? e.target.closest("button") : null;
    if (t) tekanMulai(t);
  }

  /* v2.0.4 — jam render grid terakhir: melindungi dari klik-gema.
     tambahKeKeranjang kini merender ulang grid (supaya stepper di tile
     langsung tampil); node tile di bawah jari ikut diganti — klik yang
     mendarat < 300 ms sesudah render ulang adalah gema dari ketuk yang
     sama dan diabaikan pasangKetuk (lihat di bawah). */
  var gridDirenderPada = 0;

  /* ---------- ketuk saja (v2.0.0) ----------
     Pasang ke tombol/kartu yang hanya boleh bereaksi pada KETUK
     sungguhan (jari naik, gerak <= 12px, <= 600 ms). Gulir (jari
     bergeser jauh) TIDAK memicu apa-apa. Klik sesudah pointerup
     diabaikan supaya tidak dua kali; klik tanpa pointerdown
     (keyboard / klik sintetis / harness uji) tetap jalan. */
  function pasangKetuk(elm, fn) {
    if (!elm || !elm.addEventListener) return;
    var awal = null;
    elm.addEventListener("pointerdown", function (e) {
      awal = { x: (e && e.clientX) || 0, y: (e && e.clientY) || 0, t: Date.now() };
      elm._ketukTap = false; elm._ketukGeser = false;
      tekanMulai(elm);   /* v2.0.4 — umpan tekan langsung saat jari menyentuh */
    }, { passive: true });
    elm.addEventListener("pointerup", function (e) {
      tekanAkhir();   /* v2.0.4 — lepas sesudah 150 ms, ketuk cepat tetap kelihatan */
      if (!awal) return;
      var akhir = { x: (e && e.clientX) || 0, y: (e && e.clientY) || 0, t: Date.now() };
      var tap = L.ketukAdalahTap(awal, akhir);
      awal = null;
      if (tap) { elm._ketukTap = true; fn.call(elm, e); }
      else { elm._ketukGeser = true; }
      setTimeout(function () { elm._ketukTap = false; elm._ketukGeser = false; }, 800);
    }, { passive: true });
    elm.addEventListener("pointercancel", function () { awal = null; tekanAkhir(); }, { passive: true });
    elm.addEventListener("click", function (e) {
      if (elm._ketukTap || elm._ketukGeser) { elm._ketukTap = false; elm._ketukGeser = false; return; }
      /* v2.0.4 — klik < 300 ms sesudah grid dirender ulang = gema dari
         ketuk yang sama (tile di bawah jari sudah diganti node baru
         saat tambah produk); abaikan supaya tidak dobel. */
      if (Date.now() - gridDirenderPada < 300) return;
      fn.call(elm, e);
    });
  }

  /* ---------- grid produk di tab Kasir (v2.0.0) ----------
     Dulu tab Pilih terpisah; sekarang grid tinggal di tab Kasir
     (Scan + cari + chip + grid + keranjang dalam satu layar).
     Ketuk kartu = langsung masuk keranjang, total langsung berubah. */
  var gridKategori = "Semua";
  var gridCari = "";

  function renderGridKasir() {
    var list = L.cariProduk(products, gridCari);
    var kelompok = L.susunKategori(list);
    /* chip kategori */
    var semuaKat = ["Semua"].concat(L.susunKategori(products).map(function (k) { return k.kategori; }));
    var htmlKat = "";
    semuaKat.forEach(function (kat) {
      htmlKat += '<button type="button" class="chip' + (gridKategori === kat ? " chip-aktif" : "") + '" data-kat="' + esc(kat) + '">' + esc(kat) + "</button>";
    });
    el("kasir-kategori").innerHTML = htmlKat;
    var chips = el("kasir-kategori").querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      pasangKetuk(chips[i], function () {
        gridKategori = this.getAttribute("data-kat");
        renderGridKasir();
      });
    }
    /* grid produk — v2.0.1: SATU grid 2 kolom, tanpa judul kategori per
       kelompok (gambar referensi ARIFIN: satu judul "Produk" saja di
       atas grid; chip kategori sebagai penyaring). Tanpa judul di
       dalam grid, 3 baris tile penuh muat di layar. */
    var html = '<div class="grid-pilih">';
    var tampil = 0;
    kelompok.forEach(function (k) {
      if (gridKategori !== "Semua" && k.kategori !== gridKategori) return;
      k.items.forEach(function (p) {
        tampil++;
        var habis = L.stokTerbatas(p) && angka(p.stok) <= 0;
        /* v1.5 — stok menipis: tile merah + teks "Stok X • Menipis".
           v1.8.2 — stok habis: tile berdenyut merah pelan (class habis);
           tombol TIDAK disabled supaya ketukan menampilkan peringatan
           "Stok habis" lewat ketukProduk(), bukan diam saja. */
        var menipis = !habis && L.stokMenipis(p);
        /* v2.0.5 — TOMBOL + DI TILE DIHAPUS (perintah ARIFIN 30 Nov
           2026: tombol + menutupi gambar produk); ketuk tile langsung
           menambah ke keranjang (perilaku lama dipertahankan). Stepper
           − jumlah + HANYA muncul sesudah produk ada di keranjang, dan
           duduk di BARIS BAWAH tile sebaris dengan harga (di bawah
           gambar) — TIDAK PERNAH menutupi gambar. Garis teal
           "di-keranjang" v2.0.4 ikut dihapus. */
        var qtyTile = qtyDiKeranjang(p.id);
        var stepperTile = qtyTile > 0
          ? '<span class="tile-stepper"><button type="button" data-aksi="kurang" data-id="' + p.id + '" aria-label="Kurangi">−</button><span class="tile-qty">' + L.formatQty(qtyTile) + '</span><button type="button" data-aksi="tambah" data-id="' + p.id + '" aria-label="Tambah">+</button></span>'
          : "";
        html += '<div class="tile' + (habis ? " habis" : "") + (menipis ? " menipis" : "") + '" data-id="' + p.id + '" role="button" tabindex="0">'
          + (p.foto ? '<img class="tile-foto" loading="lazy" decoding="async" src="' + esc(p.foto) + '" alt="">' : '<span class="tile-foto-kosong" aria-hidden="true">📦</span>')
          + '<span class="tile-nama">' + esc(p.nama) + "</span>"
          + '<span class="tile-harga-baris"><span class="tile-harga">' + L.rupiah(p.harga) + "</span>" + stepperTile + "</span>"
          + '<span class="tile-stok">' + (L.stokTerbatas(p) ? "Stok " + L.formatQty(p.stok) + (habis ? " • Habis" : menipis ? " • Menipis" : "") : "Tanpa barcode") + "</span>"
          + '</div>';
      });
    });
    html += "</div>";
    el("grid-kasir").innerHTML = html || '<p class="kosong">Tidak ada produk yang cocok.</p>';
    gridDirenderPada = Date.now();
    var tombol = el("grid-kasir").querySelectorAll(".tile");
    for (var j = 0; j < tombol.length; j++) {
      pasangKetuk(tombol[j], function () { ketukProduk(this.getAttribute("data-id")); });
    }
    /* v2.0.5 — kontrol di tile (stepper − + di baris bawah, hanya bila
       produk sudah di keranjang): ketuknya TIDAK boleh ikut
       mengaktifkan tile (yang akan menambah sekali lagi) — hentikan
       rambatan pointerdown / pointerup / klik supaya pasangKetuk di
       tile tidak ikut jalan. */
    var kontrol = el("grid-kasir").querySelectorAll(".tile-stepper button");
    for (var k = 0; k < kontrol.length; k++) {
      (function (btn) {
        btn.addEventListener("pointerdown", function (e) { e.stopPropagation(); }, true);
        btn.addEventListener("pointerup", function (e) { e.stopPropagation(); }, true);
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var id = btn.getAttribute("data-id"), aksi = btn.getAttribute("data-aksi");
          if (aksi === "tambah") ketukProduk(id);
          else kurangiDariTile(id);
        });
      })(kontrol[k]);
    }
  }

  /* Jumlah produk di keranjang (untuk stepper/jumlah di tile). */
  function qtyDiKeranjang(id) {
    var q = 0;
    cart.forEach(function (c) { if (c.id === id) q = c.qty; });
    return q;
  }

  /* v2.0.4 — tombol − di stepper tile: kurangi satu langkah (atau hapus
     bila tinggal satu langkah); grid + keranjang + bar ikut segar. */
  function kurangiDariTile(id) {
    var c = null;
    cart.forEach(function (x) { if (x.id === id) c = x; });
    if (!c) return;
    var p = produkById(id);
    var langkah = p ? L.langkahQty(p) : 1;
    c.qty = Math.round((c.qty - langkah) * 100) / 100;
    if (c.qty <= 0) cart = cart.filter(function (x) { return x.id !== id; });
    renderKasir();
  }

  /* Ketuk produk di grid: Pcs langsung masuk; Liter/mili buka panel jumlah
     (panel jumlah ada di tab Kasir yang sama). */
  function ketukProduk(id) {
    var p = produkById(id);
    if (!p) return;
    /* v1.8.2 — stok habis: beri tahu, jangan masukkan ke keranjang. */
    if (L.stokTerbatas(p) && angka(p.stok) <= 0) { toast("Stok habis"); return; }
    if (L.butuhJumlah(p)) {
      bukaPanelJumlah(p);
      return;
    }
    tambahKeKeranjang(id, 1);
    toast("Ditambahkan: " + p.nama);
  }

  function tambahKeKeranjang(id, qty) {
    var p = produkById(id);
    if (!p) return;
    var q = angka(qty, 0);
    if (!(q > 0)) q = 1;
    if (L.stokTerbatas(p)) {
      var diKeranjang = 0;
      cart.forEach(function (c) { if (c.id === id) diKeranjang = c.qty; });
      if (angka(p.stok) < diKeranjang + q) { toast("Stok " + p.nama + " tidak cukup"); return; }
    }
    cart = L.tambahItem(cart, p, q);
    renderKeranjang();
    /* v2.0.4 — grid ikut segar supaya stepper/jumlah di tile langsung
       tampil (tile dirender ulang di sini; renderKasir memanggil
       keduanya, jadi tidak dobel di jalur itu). */
    renderGridKasir();
    /* v2.0.4 — pop "+1" di tile: berjangkar di sudut kanan ATAS tile
       (v2.0.5 — dulu di atas tombol + yang kini dihapus), muncul
       sebentar lalu naik + memudar supaya kasir melihat ketukannya
       terdaftar. */
    try {
      var wadah = el("grid-kasir");
      var tile = wadah && wadah.querySelector ? wadah.querySelector('.tile[data-id="' + id + '"]') : null;
      if (tile) {
        var lama = tile.querySelector ? tile.querySelector(".tile-pop") : null;
        if (lama && lama.remove) lama.remove();
        var pop = document.createElement("span");
        pop.className = "tile-pop";
        pop.textContent = "+" + L.formatQty(q);
        if (tile.appendChild) tile.appendChild(pop);
        setTimeout(function () { if (pop.remove) pop.remove(); }, 650);
      }
    } catch (e) {}
  }

  /* ---------- panel jumlah (barang curah: Liter/mili/Kg/Gram) ---------- */
  var panelProdukId = null;
  function bukaPanelJumlah(p) {
    panelProdukId = p.id;
    el("jml-nama").textContent = p.nama;
    el("jml-harga").textContent = L.rupiah(p.harga) + " / " + L.satuanLabel(p);
    el("jml-input").value = "";
    el("jml-input").placeholder = "Jumlah (" + L.satuanLabel(p) + ")";
    var cepat = L.jumlahCepat(p);
    var html = "";
    cepat.forEach(function (v) {
      html += '<button type="button" class="chip" data-v="' + v + '">' + L.formatQty(v) + " " + L.satuanLabel(p) + "</button>";
    });
    el("jml-cepat").innerHTML = html;
    var chips = el("jml-cepat").querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      /* v2.0.7 — ketuk chip LANGSUNG menambah ke keranjang (dulu hanya
         mengisi kotak, produk baru masuk bila ketuk "Masukkan ke
         Keranjang" — laporan ARIFIN: ketuk "0,5 Liter" tidak ada
         hasilnya). Toast sama seperti masukkanJumlah(). */
      pasangKetuk(chips[i], function () {
        var q = angka(this.getAttribute("data-v"), 0);
        if (!(q > 0)) return;
        tambahKeKeranjang(p.id, q);
        toast(p.nama + " " + L.formatQty(q) + " " + L.satuanLabel(p) + " masuk keranjang");
        tutupPanelJumlah();
      });
    }
    el("panel-jumlah").style.display = "block";
    el("jml-input").focus();
    window.scrollTo(0, 0);
  }
  function tutupPanelJumlah() {
    el("panel-jumlah").style.display = "none";
    panelProdukId = null;
  }
  function masukkanJumlah() {
    var p = produkById(panelProdukId);
    if (!p) { tutupPanelJumlah(); return; }
    /* v2.0.7 — normalisasi koma Indonesia: ketik "0,5" tetap terbaca
       0,5 (angka() memakai parseFloat mentah: "0,5" terbaca 0). Pola
       sama seperti ubahQtyKeranjang. */
    var q = angka(String(el("jml-input").value || "").replace(",", "."), 0);
    if (!(q > 0)) { toast("Isi jumlahnya dulu"); return; }
    tambahKeKeranjang(p.id, q);
    toast(p.nama + " " + L.formatQty(q) + " " + L.satuanLabel(p) + " masuk keranjang");
    tutupPanelJumlah();
  }

  /* v1.6 — jumlah di keranjang bisa diketik langsung (bukan hanya -/+).
     Nilai tidak valid / <= 0 / melebihi stok ditolak: kembali ke nilai lama. */
  function ubahQtyKeranjang(inputEl) {
    var id = inputEl.getAttribute("data-id");
    var c = null;
    cart.forEach(function (x) { if (x.id === id) c = x; });
    if (!c) { renderKeranjang(); return; }
    var p = produkById(id);
    var q = angka(String(inputEl.value || "").replace(",", "."), 0);
    if (!(q > 0)) { renderKeranjang(); return; }
    if (p && L.stokTerbatas(p) && angka(p.stok) < q) { toast("Stok " + p.nama + " tidak cukup"); renderKeranjang(); return; }
    c.qty = Math.round(q * 100) / 100;
    renderKeranjang();
    renderGridKasir();   /* v2.0.4 — jumlah ketik ikut mengubah stepper di tile */
  }

  /* v1.6 — format ribuan langsung saat mengetik uang: 20000 -> "20.000".
     Kursor diletakkan di akhir supaya tidak lompat.
     v1.8.8 — desimal dipertahankan: "20,5" tetap "20,5" (koma Indonesia);
     bagian bulat diformat ribuan, bagian pecahan dibiarkan apa adanya. */
  function formatInputUang(inputEl) {
    var mentah = String(inputEl.value || "");
    var bagian = mentah.split(",");
    var bulat = bagian[0].replace(/\./g, "").replace(/[^0-9]/g, "");
    var pecah = bagian.length > 1 ? bagian.slice(1).join("").replace(/[^0-9]/g, "") : null;
    if (!bulat && pecah === null) { inputEl.value = ""; return; }
    var hasil = bulat ? L.formatRibu(parseInt(bulat, 10)) : "0";
    if (pecah !== null) hasil += "," + pecah;
    inputEl.value = hasil;
    try { inputEl.setSelectionRange(inputEl.value.length, inputEl.value.length); } catch (e) {}
  }

  /* ---------- KODE PROMO (v2.0.2, ganti Diskon Rp) ----------
     Daftar kode disimpan di localStorage (KEY_PROMO): [{kode, diskon}],
     diatur di Pengaturan > Kode Promo (tambah/hapus; bawaan kosong,
     ARIFIN mengisi sendiri). Di kasir, kode diketik di kolom Kode
     Promo di keranjang: cocok = potongan langsung diterapkan (baris
     "Kode promo X: -RpY" muncul, Total berkurang); tidak cocok =
     toast "Kode promo tidak dikenal", tanpa diskon. promoAktif =
     kode yang sedang dipakai transaksi ini (null bila tanpa promo);
     direset tiap keranjang dibersihkan / sesudah bayar. diskonAktif()
     dipakai semua tempat yang dulu membaca kolom Diskon. */
  var daftarPromo = [];
  var promoAktif = null;
  function muatPromo() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY_PROMO) || "null");
      daftarPromo = Array.isArray(o) ? o.filter(function (p) {
        return p && L.normalisasiKodePromo(p.kode) && L.angka(p.diskon) > 0;
      }).map(function (p) {
        return { kode: L.normalisasiKodePromo(p.kode), diskon: Math.floor(L.angka(p.diskon)) };
      }) : [];
    } catch (e) { daftarPromo = []; }
  }
  function simpanPromo() {
    try { localStorage.setItem(KEY_PROMO, JSON.stringify(daftarPromo)); } catch (e) {}
  }
  function diskonAktif() {
    /* Promo yang sudah dihapus pemilik di Pengaturan tidak boleh
       tetap menempel di keranjang. */
    if (promoAktif && !L.cariPromo(daftarPromo, promoAktif.kode)) promoAktif = null;
    return promoAktif ? promoAktif.diskon : 0;
  }
  function terapkanKodePromo(pesanBilaTakDikenal) {
    var inp = el("kode-promo");
    var mentah = inp ? inp.value : "";
    var kode = L.normalisasiKodePromo(mentah);
    if (!kode) { promoAktif = null; }
    else {
      var cocok = L.cariPromo(daftarPromo, kode);
      if (cocok) { promoAktif = { kode: cocok.kode, diskon: cocok.diskon }; }
      else {
        promoAktif = null;
        if (pesanBilaTakDikenal) toast("Kode promo tidak dikenal");
      }
    }
    var baris = el("baris-promo");
    if (baris) {
      baris.style.display = promoAktif ? "" : "none";
      if (promoAktif) {
        var lbl = el("promo-label");
        if (lbl) lbl.textContent = "Kode promo " + promoAktif.kode;
        var nil = el("promo-nilai");
        if (nil) nil.textContent = "-" + L.rupiah(promoAktif.diskon);
      }
    }
    return promoAktif;
  }
  function renderPromo() {
    var wadah = el("promo-daftar");
    if (!wadah) return;
    var html = "";
    daftarPromo.forEach(function (p) {
      html += '<div class="promo-item"><span><b>' + esc(p.kode) + '</b> <span class="promo-diskon">−' + L.rupiah(p.diskon) + "</span></span>"
        + '<button type="button" data-kode="' + esc(p.kode) + '">Hapus</button></div>';
    });
    wadah.innerHTML = html || '<p class="kosong">Belum ada kode promo. Tambah kode di bawah.</p>';
    var tombol = wadah.querySelectorAll("button");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        var kode = this.getAttribute("data-kode");
        daftarPromo = L.hapusPromo(daftarPromo, kode);
        simpanPromo();
        renderPromo();
        toast("Kode promo " + kode + " dihapus");
      });
    }
  }

  /* ---------- pilihan pembayaran Tunai / QRIS (v1.7.7) ----------
     Pilihan berlaku per transaksi: tiap transaksi baru kembali ke Tunai.
     QRIS butuh gambar QRIS di Pengaturan; bila belum ada, kembali ke
     Tunai dengan toast. Saat QRIS: area QRIS tampil (gambar + total),
     baris Uang diterima + Kembalian disembunyikan, tombol Simpan aktif
     tanpa syarat bayar >= total (bayar = total). */
  var metodeBayar = "tunai";
  function perbaruiTombolMetode() {
    var t = el("btn-metode-tunai"), q = el("btn-metode-qris"), r = el("btn-metode-transfer");
    if (t && t.classList) t.classList.toggle("chip-aktif", metodeBayar === "tunai");
    if (q && q.classList) q.classList.toggle("chip-aktif", metodeBayar === "qris");
    if (r && r.classList) r.classList.toggle("chip-aktif", metodeBayar === "transfer");
  }
  function perbaruiAreaQris() {
    var qris = metodeBayar === "qris";
    var transfer = metodeBayar === "transfer";
    var area = el("area-qris");
    if (area) {
      area.style.display = qris ? "" : "none";
      if (qris) {
        var img = el("qris-gambar-kasir");
        if (img) img.src = qrisGambar || "";
      }
    }
    /* v2.0.5 — area Transfer Bank: detail rekening tersimpan tampil
       jelas di halaman bayar (bank, nomor, nama pemilik + total). */
    var at = el("area-transfer");
    if (at) {
      at.style.display = transfer ? "" : "none";
      if (transfer && rekening) {
        var b = el("transfer-bank"), n = el("transfer-nomor"), p = el("transfer-nama");
        if (b) b.textContent = rekening.bank;
        if (n) n.textContent = rekening.nomor;
        if (p) p.textContent = rekening.nama;
      }
    }
    /* v2.0.5 — Transfer Bank ikut pola QRIS: Uang diterima + Kembalian
       disembunyikan (bayar = total), tombol Simpan aktif tanpa syarat
       bayar >= total. */
    var nonTunai = qris || transfer;
    var lb = el("label-bayar"), ib = el("bayar"), km = el("baris-kembalian");
    if (lb) lb.style.display = nonTunai ? "none" : "";
    if (ib) ib.style.display = nonTunai ? "none" : "";
    if (km) km.style.display = nonTunai ? "none" : "";
  }
  /* ---------- PILIH METODE BAYAR (v2.0.2, revisi alur bayar) ----------
     v2.0.1 memakai "sesi pembayaran" (panel bayar terpisah, grid
     disembunyikan) — DIBATALKAN ARIFIN 30 Nov 2026: di HP, kolom
     Uang diterima tidak kelihatan karena panelnya di bawah keranjang.
     Sekarang SEMUA kolom bayar ada di DALAM keranjang (Uang diterima
     selalu kelihatan begitu keranjang muncul, grid tetap kelihatan).
     Mengetuk Tunai/QRIS HANYA memilih metode (chip aktif + area
     QRIS + hitung ulang Simpan); ketuk QRIS tetap membuka layar
     penuh QRIS (v1.7.8). Tiap transaksi baru kembali ke Tunai. */
  function pilihMetode(metode) {
    if (metode === "qris" && !qrisGambar) {
      toast("Belum ada gambar QRIS — tambahkan di Pengaturan.");
      metode = "tunai";
    }
    /* v2.0.5 — Transfer Bank tanpa rekening tersimpan: beri tahu jelas
       + kembali ke Tunai (mirip QRIS tanpa gambar); jangan tampilkan
       detail kosong, jangan crash. */
    if (metode === "transfer" && !rekening) {
      toast("Belum ada rekening bank — isi dulu di Pengaturan > Rekening Bank.");
      metode = "tunai";
    }
    metodeBayar = metode;
    perbaruiTombolMetode();
    perbaruiAreaQris();
    renderKeranjang();
    /* v1.7.8 — ketuk QRIS langsung tampil layar penuh. */
    if (metode === "qris") bukaQrisFullscreen();
  }
  function resetMetode() {
    metodeBayar = "tunai";
    perbaruiTombolMetode();
    perbaruiAreaQris();
  }

  /* ---------- tampil/sembunyi keranjang (v2.0.1, diubah v2.0.4) ----------
     v2.0.4 — kartu keranjang inline DIHAPUS, jadi tidak ada lagi yang
     ditampilkan/disembunyikan berdasarkan isi keranjang — halaman
     transaksi dibuka/ditutup lewat bukaTransaksi()/tutupTransaksi()
     (tombol bar "Bayar", "‹ Produk", tombol kembali Android, pindah
     tab). Fungsi ini tinggal menjaga mic supaya tidak menutupi
     Total/tombol bila keranjang ada isi. */
  function perbaruiTampilKeranjang() {
    if (cartItems().length > 0) micHindariTotal();
  }

  function renderKeranjang() {
    var items = cartItems();
    var html = "";
    items.forEach(function (it) {
      var p = produkById(it.id);
      html += '<div class="cart-item">' + (p && p.foto ? '<img class="ci-foto" src="' + esc(p.foto) + '" alt="">' : "")
        + '<div class="ci-info"><b>' + esc(it.nama) + "</b><span>"
        + L.rupiah(it.harga) + " × " + L.formatQty(it.qty) + " " + esc(it.satuan)
        + " = " + L.rupiah(it.harga * it.qty) + "</span></div>"
        + '<div class="ci-aksi"><button data-aksi="kurang" data-id="' + it.id + '">−</button>'
        + '<input class="ci-qty" type="text" inputmode="decimal" data-id="' + it.id + '" value="' + L.formatQty(it.qty) + '" aria-label="Jumlah">'
        + '<button data-aksi="tambah" data-id="' + it.id + '">+</button>'
        + '<button class="hapus" data-aksi="hapus" data-id="' + it.id + '">×</button></div></div>';
    });
    el("keranjang").innerHTML = html || '<p class="kosong">Keranjang masih kosong. Scan barcode atau ketuk produk di atas.</p>';
    var tombol = el("keranjang").querySelectorAll("button");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        var id = this.getAttribute("data-id"), aksi = this.getAttribute("data-aksi");
        var c = null;
        cart.forEach(function (x) { if (x.id === id) c = x; });
        if (!c) return;
        var p = produkById(id);
        var langkah = p ? L.langkahQty(p) : 1;
        if (aksi === "tambah") {
          if (p && L.stokTerbatas(p) && angka(p.stok) < c.qty + langkah) { toast("Stok " + p.nama + " tidak cukup"); return; }
          c.qty = Math.round((c.qty + langkah) * 100) / 100;
        } else if (aksi === "kurang") {
          c.qty = Math.round((c.qty - langkah) * 100) / 100;
          if (c.qty <= 0) cart = cart.filter(function (x) { return x.id !== id; });
        } else if (aksi === "hapus") {
          cart = cart.filter(function (x) { return x.id !== id; });
        }
        renderKeranjang();
        renderGridKasir();   /* v2.0.4 — stepper keranjang ikut mengubah stepper di tile */
      });
    }
    /* v1.6 — jumlah ketik: tiap baris keranjang punya input jumlah. */
    var qtyInputs = el("keranjang").querySelectorAll(".ci-qty");
    for (var qi = 0; qi < qtyInputs.length; qi++) {
      qtyInputs[qi].addEventListener("change", function () { ubahQtyKeranjang(this); });
    }
    var subtotal = L.hitungSubtotal(items);
    /* v2.0.2 — potongan dari KODE PROMO yang cocok (bukan kolom Diskon
       Rp lagi); bila pemilik menghapus kode itu di Pengaturan,
       diskonAktif() membersihkan promoAktif. Baris promo tampil
       hanya bila ada promo yang cocok. */
    var diskon = diskonAktif();
    var total = L.hitungTotal(subtotal, diskon);
    var bayar = L.bacaUang(el("bayar").value);
    el("subtotal").textContent = L.rupiah(subtotal);
    var barisPromo = el("baris-promo");
    if (barisPromo) barisPromo.style.display = promoAktif ? "" : "none";
    if (promoAktif) {
      var lbl = el("promo-label");
      if (lbl) lbl.textContent = "Kode promo " + promoAktif.kode;
      var nil = el("promo-nilai");
      if (nil) nil.textContent = "-" + L.rupiah(promoAktif.diskon);
    }
    el("total").textContent = L.rupiah(total);
    /* v2.0.3 — Total di bar bayar nempel ikut berubah (satu sumber: total
       yang sama dengan baris Total di keranjang). */
    var barTotal = el("bar-total");
    if (barTotal) barTotal.textContent = L.rupiah(total);
    var kembali = L.hitungKembalian(bayar, total);
    el("kembalian").textContent = bayar > 0 ? L.rupiah(kembali) : "Rp0";
    el("kembalian").classList.toggle("negatif", bayar > 0 && kembali < 0);
    /* v1.7.7 — QRIS: Simpan aktif tanpa syarat bayar >= total. */
    el("btn-simpan").disabled = items.length === 0 || total <= 0 || (metodeBayar === "tunai" && bayar < total);
    /* v2.0.4 — tombol bar "Bayar" hanya aktif bila keranjang ada isi
       (membuka halaman transaksi); Simpan di halaman transaksi tetap
       memakai validasi di atas. */
    var buka = el("btn-buka-transaksi");
    if (buka) buka.disabled = items.length === 0;
    var qt = el("qris-total");
    if (qt) qt.textContent = L.rupiah(total);
    /* v2.0.5 — Total di area Transfer Bank ikut berubah. */
    var tt = el("transfer-total");
    if (tt) tt.textContent = L.rupiah(total);
    perbaruiTampilKeranjang();
  }

  /* ---------- struk via WA ---------- */
  var trxTerakhir = null;
  /* ---------- peringatan stok menipis (v2.0.4) ----------
     Sesudah transaksi tersimpan, periksa tiap produk yang baru dijual:
     bila stoknya kini <= batas menipis (minStok, bawaan 5 — ambang yang
     sama dengan penanda "Menipis" di tile) atau habis (0), ia masuk
     daftar peringatan. Teks singkat: nama + sisa stok, maks 3 nama
     lalu "dan N lagi". Tampil sebagai SATU BARIS TIPIS di dalam panel
     struk (bukan dialog besar, bukan overlay) — tidak menutupi tile,
     tidak menghalangi Tutup. */
  function stokMenipisSesudahJual(items) {
    var daftar = [];
    items.forEach(function (it) {
      var p = produkById(it.id);
      if (!p || !L.stokTerbatas(p)) return;
      if (angka(p.stok) <= angka(p.minStok, MIN_STOK_DEFAULT)) {
        daftar.push({ nama: p.nama, stok: angka(p.stok), satuan: L.satuanLabel(p) });
      }
    });
    return daftar;
  }
  function teksPeringatanStok(daftar) {
    if (!daftar || !daftar.length) return "";
    var tampil = daftar.slice(0, 3).map(function (d) {
      return d.nama + " (" + (d.stok <= 0 ? "habis" : "sisa " + L.formatQty(d.stok) + " " + d.satuan) + ")";
    });
    var teks = "⚠ Stok menipis: " + tampil.join(", ");
    if (daftar.length > 3) teks += " dan " + (daftar.length - 3) + " lagi";
    return teks + " — segera restok!";
  }
  /* v2.0.9 — tutup panel struk (STRUK LAYAR PENUH). Penutup struk
     HANYA: tombol Tutup, Cetak (sesudah print berhasil). Tombol
     kembali + pindah tab TIDAK lagi menutup struk (perintah ARIFIN
     30 Nov 23:19: "ketika sudah di-print atau saya tekan tombol Tutup
     baru tutup" — membalik perilaku v2.0.2). Mic dikembalikan lewat
     terapkanMic() (sesuai pengaturan tampil/sembunyi). Sesudah ditutup
     kasir kembali ke tampilan awal yang bersih: keranjang kosong +
     sembunyi, kolom bayar direset. */
  function tutupStruk() {
    var p = el("panel-struk");
    if (p) {
      p.style.display = "none";
      if (p.classList) p.classList.remove("struk-penuh");
    }
    if (document.body && document.body.classList) document.body.classList.remove("struk-terbuka");
    terapkanMic();   /* v2.0.9 — mic kembali sesudah struk tertutup */
    var w = el("struk-stok-menipis");
    if (w) w.style.display = "none";   /* v2.0.4 — peringatan ikut hilang */
    var t = el("tab-kasir");
    if (t) t.classList.remove("ada-struk");
    trxTerakhir = null;
    /* Keranjang sudah dikosongkan saat simpan; jaga-jaga bila ada sisa:
       kosongkan + reset kolom bayar supaya kasir siap jualan lagi. */
    if (cart.length === 0) {
      var b = el("bayar"); if (b) b.value = "";
      var kp = el("kode-promo"); if (kp) kp.value = "";
      promoAktif = null;
      resetMetode();
    }
    renderKasir();
  }
  function tampilkanStruk(trx, menipis) {
    trxTerakhir = trx;
    /* v2.0.4 — panel jumlah (barang curah) yang tertinggal terbuka
       ditutup dulu: di v2.0.4 panel struk satu kolom flex dengan
       panel-jumlah, jadi panel jumlah yang terbuka menjepit panel struk
       sampai tombol Tutup tidak terjangkau gulir (ditemukan uji Chrome
       v2.0.4: panel struk cuma 103px saat panel-jumlah 308px terbuka). */
    tutupPanelJumlah();
    el("struk-teks").textContent = L.teksStruk(trx, namaWarungTampil());
    /* v2.0.4 — baris tipis peringatan stok (bila ada): tepat di bawah
       kepala panel, tidak menghalangi Tutup, tidak menutupi tile. */
    var w = el("struk-stok-menipis");
    if (w) {
      var teks = teksPeringatanStok(menipis || []);
      w.textContent = teks;
      w.style.display = teks ? "" : "none";
    }
    el("panel-struk").style.display = "block";
    /* v2.0.9 — STRUK LAYAR PENUH: panel menjadi overlay layar penuh
       (kelas struk-penuh); mic mengambang DISEMBUNYIKAN selama struk
       terbuka (pernah menutupi teks struk) — inline display none +
       kelas body (CSS !important) supaya tidak ada jalur yang
       mengembalikannya sebelum struk tertutup. */
    var p2 = el("panel-struk");
    if (p2 && p2.classList) p2.classList.add("struk-penuh");
    if (document.body && document.body.classList) document.body.classList.add("struk-terbuka");
    var m = el("mic-mengambang");
    if (m) m.style.display = "none";
    /* v2.0.2 — panel digulir dari atas (kepala kelihatan dulu);
       mic menjauh dari tombol struk (kini mic disembunyikan — panggilan
       ini menjadi tanpa-op bila mic display none). */
    var p = el("panel-struk");
    if (p) p.scrollTop = 0;
    var t = el("tab-kasir");
    if (t) t.classList.add("ada-struk");
    micHindariTotal();
  }
  function kirimStrukWa() {
    if (!trxTerakhir) return;
    var nomor = el("wa-nomor").value.trim();
    window.location.href = L.linkWa(nomor, L.teksStruk(trxTerakhir, namaWarungTampil()));
  }

  function simpanTransaksi() {
    var items = cartItems();
    if (items.length === 0) return;
    var diskon = diskonAktif();
    var promoKode = promoAktif ? promoAktif.kode : null;
    /* v1.7.7 — QRIS: bayar = total (tidak ada uang diterima + kembalian).
       v2.0.5 — Transfer Bank ikut pola QRIS. */
    var totalSementara = L.hitungTotal(L.hitungSubtotal(items), diskon);
    var bayar = (metodeBayar === "qris" || metodeBayar === "transfer") ? totalSementara : L.bacaUang(el("bayar").value);
    var kurang = L.stokKurang(products, items);
    if (kurang.length) { toast("Stok kurang: " + kurang[0].nama); return; }
    var trx = L.buatTransaksi(items, diskon, bayar, undefined, metodeBayar, promoKode);
    if (trx.bayar < trx.total) { toast("Uang diterima kurang dari total"); return; }
    products = L.terapkanPenjualan(products, items);
    /* v2.0.4 — peringatan stok TIPIS: produk yang baru dijual dan
       stoknya kini <= batas menipis (atau habis). Dihitung SEBELUM
       cart dikosongkan, dari stok sesudah penjualan. */
    var menipis = stokMenipisSesudahJual(items);
    simpanProduk();
    txns.unshift(trx);
    simpanTrx();
    cart = [];
    var kp = el("kode-promo");
    if (kp) kp.value = "";
    promoAktif = null;
    el("bayar").value = "";
    /* v1.7.7 — transaksi baru kembali ke Tunai. */
    resetMetode();
    renderKasir();
    if (trx.metode === "qris") toast("Transaksi QRIS tersimpan.");
    else if (trx.metode === "transfer") toast("Transaksi Transfer Bank tersimpan.");
    else toast("Transaksi tersimpan. Kembalian " + L.rupiah(trx.kembalian));
    /* v2.0.4 — struk tampil di LAYAR PRODUK: bila simpan dilakukan
       dari halaman transaksi, tutup dulu halaman itu (keranjang sudah
       kosong, tidak ada yang hilang), baru tampilkan struk. */
    if (transaksiTerbuka) tutupTransaksi();
    tampilkanStruk(trx, menipis);
    tampilAnimSukses(trx.kembalian);   /* v2.0.0 — centang + "Pembayaran Berhasil" ±1 dtk */
  }

  /* ---------- produk (form sederhana: 3 isian + banyak barcode) ---------- */
  var formBarcodes = []; /* barcode yang sedang diisi di form (boleh banyak) */

  function renderBarcodeChips() {
    var html = "";
    formBarcodes.forEach(function (kode, i) {
      html += '<span class="chip-barcode">' + esc(kode)
        + ' <button type="button" data-i="' + i + '" aria-label="Hapus barcode">×</button></span>';
    });
    el("f-barcode-chips").innerHTML = html || '<span class="kosong">Belum ada barcode — produk tanpa barcode tetap bisa dijual lewat ketuk nama.</span>';
    var tombol = el("f-barcode-chips").querySelectorAll("button");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        formBarcodes.splice(Number(this.getAttribute("data-i")), 1);
        renderBarcodeChips();
      });
    }
  }

  function tambahBarcodeForm(kode) {
    kode = String(kode || "").trim();
    if (!kode) return;
    if (formBarcodes.indexOf(kode) === -1) formBarcodes.push(kode);
    el("f-barcode").value = "";
    renderBarcodeChips();
  }

  function isiForm(p) {
    el("f-nama").value = p ? p.nama : "";
    el("f-harga").value = p ? L.formatRibu(p.harga) : "";
    el("f-satuan").value = p ? (p.satuan || "Pcs") : "Pcs";
    el("f-barcode").value = "";
    formBarcodes = p ? L.barcodes(p) : [];
    renderBarcodeChips();
    formFoto = p ? (p.foto || null) : null;
    formFotoNama = null; /* v1.8.4 — foto lama tampil sebagai "Foto tersimpan" */
    var inputFoto = el("f-foto");
    if (inputFoto) inputFoto.value = "";
    tampilkanPratinjauFoto();
    el("f-kategori").value = p ? (p.kategori || "") : "";
    el("f-stok").value = (p && L.stokTerbatas(p)) ? p.stok : "";
    /* v1.5 — batas menipis per produk (bawaan 5; produk lama fallback 5). */
    el("f-minstok").value = p ? angka(p.minStok, MIN_STOK_DEFAULT) : MIN_STOK_DEFAULT;
    el("f-hpp").value = (p && angka(p.hpp) > 0) ? L.formatRibu(p.hpp) : "";
    el("f-judul").textContent = p ? "Ubah Produk" : "Tambah Produk";
    el("btn-batal-edit").style.display = p ? "" : "none";
  }

  function renderProduk() {
    var html = "";
    products.forEach(function (p) {
      /* v1.8.2 — habis dan menipis dipisah: kedip = habis, merah polos = menipis. */
      var habis = L.stokTerbatas(p) && angka(p.stok) <= 0;
      var menipis = !habis && L.stokTerbatas(p) && angka(p.stok) <= angka(p.minStok, MIN_STOK_DEFAULT);
      html += '<div class="produk-kartu">' + (p.foto ? '<img class="pk-foto" src="' + esc(p.foto) + '" alt="">' : "")
        + '<div class="pk-info"><b>' + esc(p.nama) + "</b>"
        + "<span>" + esc(p.kategori || "Umum") + " • " + esc(L.satuanLabel(p))
        + (L.barcodes(p).length ? " • " + esc(L.barcodes(p).join(", ")) : " • tanpa barcode") + "</span>"
        + "<span>Jual " + L.rupiah(p.harga) + " / " + esc(L.satuanLabel(p))
        + (angka(p.hpp) > 0 ? " • Modal " + L.rupiah(p.hpp) : "") + "</span>"
        + '<span class="pk-stok' + (habis ? " habis" : "") + (menipis ? " menipis" : "") + '">' + stokTeks(p)
        + (menipis ? " • Stok menipis!" : "") + "</span></div>"
        + '<div class="pk-aksi"><button data-aksi="cetak" data-id="' + p.id + '">🖨️ Cetak Barcode</button>'
        + '<button data-aksi="edit" data-id="' + p.id + '">Ubah</button>'
        + '<button class="hapus" data-aksi="hapus" data-id="' + p.id + '">Hapus</button></div></div>';
    });
    el("daftar-produk-penuh").innerHTML = html || '<p class="kosong">Belum ada produk.</p>';
    var tombol = el("daftar-produk-penuh").querySelectorAll("button");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        var id = this.getAttribute("data-id"), aksi = this.getAttribute("data-aksi");
        var p = produkById(id);
        if (aksi === "cetak") { bukaCetakBarcode(id); return; }
        if (aksi === "edit" && p) {
          editId = id; isiForm(p);
          window.scrollTo(0, 0);
        } else if (aksi === "hapus" && p) {
          if (window.confirm("Hapus produk " + p.nama + "?")) {
            products = products.filter(function (x) { return x.id !== id; });
            simpanProduk(); renderProduk(); renderKasir();
            toast("Produk dihapus");
          }
        }
      });
    }
  }

  function simpanProdukForm() {
    var nama = el("f-nama").value.trim();
    var harga = L.bacaUang(el("f-harga").value);
    var stokRaw = el("f-stok").value.trim();
    var hppRaw = el("f-hpp").value.trim();
    if (!nama) { toast("Nama produk wajib diisi"); return; }
    if (harga <= 0) { toast("Harga per satuan harus lebih dari 0"); return; }
    var stok = stokRaw === "" ? null : L.angka(stokRaw);
    var hpp = hppRaw === "" ? 0 : L.bacaUang(hppRaw);
    if (stok !== null && stok < 0) { toast("Stok tidak boleh negatif"); return; }
    if (hpp < 0) { toast("Modal tidak boleh negatif"); return; }
    /* v1.5 — batas menipis dari form (kosong = bawaan 5; negatif -> 0). */
    var minStokRaw = el("f-minstok").value.trim();
    var minStok = minStokRaw === "" ? MIN_STOK_DEFAULT : Math.max(0, Math.floor(L.angka(minStokRaw, MIN_STOK_DEFAULT)));
    var data = {
      nama: nama,
      kategori: el("f-kategori").value.trim() || "Umum",
      harga: harga, hpp: hpp, stok: stok,
      satuan: el("f-satuan").value || "Pcs",
      barcodes: formBarcodes.slice(),
      foto: formFoto,
      minStok: minStok
    };
    if (editId) {
      var p = produkById(editId);
      if (p) for (var k in data) p[k] = data[k];
      toast("Produk diubah");
      editId = null;
    } else {
      data.id = "p" + Date.now();
      products.push(data);
      if (dariScan) {
        /* produk baru dari hasil scan: kembali ke kasir supaya langsung bisa di-scan */
        dariScan = false;
        toast("Produk tersimpan — silakan scan lagi");
        simpanProduk();
        isiForm(null);
        renderProduk(); renderKasir();
        pindahTab("kasir");
        return;
      }
      toast("Produk ditambahkan");
    }
    simpanProduk();
    isiForm(null);
    renderProduk(); renderKasir();
  }

  /* ---------- scan barcode kamera ---------- */
  var scanMode = null;      // 'kasir' | 'produk'
  var scanner = null;
  var scannerJalan = false;
  var dariScan = false;     // form produk dibuka dari hasil scan barcode tak dikenal

  function formatScan() {
    if (typeof Html5QrcodeSupportedFormats === "undefined") return undefined;
    var F = Html5QrcodeSupportedFormats;
    return [F.QR_CODE, F.EAN_13, F.EAN_8, F.CODE_128, F.CODE_39, F.CODE_93,
      F.UPC_A, F.UPC_E, F.ITF, F.CODABAR, F.RSS_14, F.RSS_EXPANDED, F.DATA_MATRIX];
  }

  function bukaScan(mode) {
    siapkanBunyi();   /* v1.8.2 — siapkan konteks audio di dalam gestur ketuk tombol */
    if (typeof Html5Qrcode === "undefined") {
      toast("Pustaka scan tidak tersedia di perangkat ini");
      return;
    }
    if (typeof navigator === "undefined" || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast("Kamera tidak didukung di perangkat ini");
      return;
    }
    scanMode = mode;
    el("scan-modal").style.display = "flex";
    el("scan-status").textContent = "Arahkan kamera ke barcode produk...";
    try { scanner = new Html5Qrcode("scan-reader"); } catch (e) {
      toast("Gagal membuka pemindai: " + e.message);
      el("scan-modal").style.display = "none";
      return;
    }
    var cfg = { fps: 10, qrbox: { width: 250, height: 250 }, aspectRatio: 1.0 };
    var fmt = formatScan();
    if (fmt) cfg.formatsToSupport = fmt;
    scanner.start({ facingMode: "environment" }, cfg, onScanSukses, function () { /* abaikan gagal baca frame */ })
      .then(function () { scannerJalan = true; tampilkanTombolFlash(); })
      .catch(function (err) {
        scannerJalan = false;
        el("scan-modal").style.display = "none";
        toast("Kamera tidak bisa dibuka. Izinkan akses kamera untuk KasirKu, lalu coba lagi. (" + (err && err.message ? err.message : err) + ")");
      });
  }

  function tutupScan() {
    el("scan-modal").style.display = "none";
    /* v1.7.7 — matikan lampu bila menyala (best effort, jangan gagalkan
       tutup scan). */
    if (lampuNyala && scanner) {
      try {
        var p = scanner.applyVideoConstraints({ advanced: [{ torch: false }] });
        if (p && typeof p.catch === "function") p.catch(function () {});
      } catch (e) {}
    }
    lampuNyala = false;
    var bf = el("btn-flash");
    if (bf) { bf.style.display = "none"; perbaruiTombolFlash(); }
    if (scanner && scannerJalan) {
      scannerJalan = false;
      scanner.stop().then(function () { try { scanner.clear(); } catch (e) {} }).catch(function () {});
    } else if (scanner) {
      try { scanner.clear(); } catch (e) {}
    }
    scanner = null;
    scanMode = null;
  }

  /* ---------- lampu flash kamera barcode (v1.7.7) ----------
     Pustaka html5-qrcode sudah punya API torch: sesudah scanner.start()
     berhasil, getRunningTrackCameraCapabilities() (sinkron; melempar
     bila scan tidak jalan) memberi tahu torch didukung atau tidak — bila
     ya, tombol Lampu tampil. Ketuk tombol -> applyVideoConstraints
     ({advanced:[{torch:true/false}]}) — Promise. Bila HP tidak
     mendukung, tombol tetap sembunyi tanpa galat dan tanpa toast.
     Berlaku untuk kedua mode scan (kasir + produk). */
  var lampuNyala = false;
  function tampilkanTombolFlash() {
    var b = el("btn-flash");
    if (!b || !scanner) return;
    try {
      if (typeof scanner.getRunningTrackCameraCapabilities !== "function") return;
      var cap = scanner.getRunningTrackCameraCapabilities();
      if (cap && cap.torch === true) b.style.display = "";
    } catch (e) { /* diam — tombol tetap sembunyi */ }
  }
  function perbaruiTombolFlash() {
    var b = el("btn-flash");
    if (!b) return;
    b.textContent = lampuNyala ? "🔦 Lampu Nyala" : "🔦 Lampu";
    if (b.classList) b.classList.toggle("nyala", lampuNyala);
  }
  function toggleFlash() {
    if (!scanner) return;
    var mauNyala = !lampuNyala;
    var janji = null;
    try {
      janji = scanner.applyVideoConstraints({ advanced: [{ torch: mauNyala }] });
    } catch (e) {
      toast("Lampu tidak didukung di HP ini");
      var b0 = el("btn-flash");
      if (b0) b0.style.display = "none";
      return;
    }
    if (janji && typeof janji.then === "function") {
      janji.then(function () {
        lampuNyala = mauNyala;
        perbaruiTombolFlash();
      }).catch(function () {
        toast("Lampu tidak didukung di HP ini");
        var b = el("btn-flash");
        if (b) b.style.display = "none";
      });
    } else {
      lampuNyala = mauNyala;
      perbaruiTombolFlash();
    }
  }

  function onScanSukses(kode) {
    kode = String(kode || "").trim();
    if (!kode) return;
    if (scanMode === "produk") {
      tutupScan();
      tambahBarcodeForm(kode);
      toast("Barcode ditambahkan: " + kode);
      return;
    }
    /* mode kasir */
    tutupScan();
    var p = L.cariByBarcode(products, kode);
    if (p) {
      bunyiBeep();   /* v1.8.2 — produk ditemukan: bunyi tanda scan beres */
      if (L.isBulk(p)) {
        /* barang curah: minta jumlah dulu (tombol cepat 1/2, 1, 2 Liter / 100, 250, 500 mili) */
        bukaPanelJumlah(p);
        toast("Ditemukan: " + p.nama + " — isi jumlahnya");
      } else {
        tambahKeKeranjang(p.id, 1);
        toast("Ditambahkan: " + p.nama);
      }
      return;
    }
    /* barcode belum terdaftar -> tawarkan: sambungkan ke produk lama atau buat baru */
    bukaPanelSambung(kode);
  }

  /* v1.8.2 — kait uji: paparkan jalur scan/ketuk lewat KasirLogic supaya
     suite DOM + Chrome bisa menguji beep dan stok habis tanpa kamera.
     Tanpa perubahan perilaku aplikasi. */
  L.ujiScan = {
    aturModeScan: function (m) { scanMode = m; },
    onScanSukses: onScanSukses,
    bukaScan: bukaScan,
    ketukProduk: ketukProduk,
    bunyiBeep: bunyiBeep,
    siapkanBunyi: siapkanBunyi,
    /* v2.0.4 — kait uji: umpan tekan + peringatan stok + transaksi. */
    tekanMulai: tekanMulai,
    tekanAkhir: tekanAkhir,
    stokMenipisSesudahJual: stokMenipisSesudahJual,
    teksPeringatanStok: teksPeringatanStok,
    bukaTransaksi: bukaTransaksi,
    tutupTransaksi: tutupTransaksi,
    transaksiTerbuka: function () { return transaksiTerbuka; },
    kurangiDariTile: kurangiDariTile,
    qtyDiKeranjang: qtyDiKeranjang,
    /* v2.0.5 — kait uji: buka tanggal Riwayat (DOM tiruan tidak bisa
       mengklik tombol tanggal karena querySelectorAll-nya kosong). */
    bukaTanggalRiwayat: function (tgl) { riwayatTanggalTerbuka = tgl; renderRiwayat(); },
    tanggalRiwayatTerbuka: function () { return riwayatTanggalTerbuka; }
  };

  /* ---------- sambung barcode baru ke produk ---------- */
  var barcodeBaru = null;
  function bukaPanelSambung(kode) {
    barcodeBaru = kode;
    el("sambung-kode").textContent = kode;
    var html = "";
    products.forEach(function (p) {
      html += '<button class="produk-item" data-id="' + p.id + '">'
        + '<span class="pi-nama">' + esc(p.nama) + "</span>"
        + '<span class="pi-harga">' + L.rupiah(p.harga) + " / " + esc(L.satuanLabel(p)) + "</span></button>";
    });
    el("sambung-daftar").innerHTML = html || '<p class="kosong">Belum ada produk.</p>';
    var tombol = el("sambung-daftar").querySelectorAll(".produk-item");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        var id = this.getAttribute("data-id");
        products = L.tambahBarcode(products, id, barcodeBaru);
        simpanProduk();
        var p = produkById(id);
        tutupPanelSambung();
        toast("Barcode disambungkan ke " + (p ? p.nama : "produk"));
        if (p) {
          if (L.isBulk(p)) bukaPanelJumlah(p);
          else { tambahKeKeranjang(p.id, 1); toast("Ditambahkan: " + p.nama); }
        }
      });
    }
    el("panel-sambung").style.display = "block";
    window.scrollTo(0, 0);
  }
  function tutupPanelSambung() {
    el("panel-sambung").style.display = "none";
    barcodeBaru = null;
  }
  function sambungProdukBaru() {
    if (!barcodeBaru) return;
    var kode = barcodeBaru;
    dariScan = true;
    editId = null;
    tutupPanelSambung();
    pindahTab("produk");
    isiForm(null);
    formBarcodes = [kode];
    renderBarcodeChips();
    toast("Barcode " + kode + " sudah terisi — isi nama produk, harga, lalu simpan");
    setTimeout(function () { el("f-nama").focus(); }, 300);
  }

  /* ---------- riwayat (v1.5: dikelompokkan per tanggal) ---------- */
  /* v2.0.5 — tanggal Riwayat yang sedang terbuka (null = tidak ada);
     satu tanggal terbuka dalam satu waktu, mirip rekapTerbuka di Laporan. */
  var riwayatTanggalTerbuka = null;
  function renderRiwayat() {
    /* v1.7 — buang entri "Baru Dihapus" yang sudah lebih dari 24 jam. */
    var terhapusBersih = L.buangTerhapusKedaluarsa(terhapus, Date.now());
    if (terhapusBersih.length !== terhapus.length) { terhapus = terhapusBersih; simpanTerhapus(); }
    var wadah = el("daftar-riwayat");
    if (!txns.length) {
      wadah.innerHTML = '<p class="kosong">Belum ada transaksi.</p>';
    } else {
      /* v1.7 — tampil 50 terbaru saja (batas tampilan, data tetap utuh). */
      var tampil = L.batasTampilRiwayat(txns, riwayatBatas);
      var html = "";
      /* v2.0.5 — Riwayat model Pengaturan (perintah ARIFIN 30 Nov 2026):
         daftar hanya baris TANGGAL + ringkasan (jumlah + omset); rincian
         transaksi hari itu HANYA muncul sesudah tanggal diketuk (satu
         tanggal terbuka dalam satu waktu, mirip Rekap Harian di Laporan)
         supaya tidak ada lagi daftar panjang semua catatan sekaligus.
         Indeks global (data-i) tetap dipakai tombol Cetak/WA/Hapus
         supaya perilakunya tidak berubah. */
      L.kelompokRiwayat(tampil).forEach(function (g) {
        var buka = riwayatTanggalTerbuka === g.tanggal;
        html += '<button type="button" class="baris-rekap baris-rekap-tombol riwayat-tanggal' + (buka ? " terbuka" : "")
          + '" data-tanggal="' + esc(g.tanggal) + '"><span>📅 ' + esc(L.formatTanggalRapi(g.tanggal)) + " • " + g.jumlah + ' transaksi</span><b>'
          + L.rupiah(g.omset) + "</b><span>" + (buka ? "⌄" : "›") + "</span></button>";
        if (!buka) return;
        g.trx.forEach(function (t) {
          var i = txns.indexOf(t);
          html += '<div class="trx"><button class="trx-head" data-i="' + i + '"><span><b>' + t.id + "</b><br>"
            + esc(t.waktu) + " • " + (t.metode === "qris" ? "📱 QRIS" : t.metode === "transfer" ? "🏦 Transfer" : "💵 Tunai") + "</span><b>" + L.rupiah(t.total) + "</b></button>"
            + '<div class="trx-detail" id="trx-d-' + i + '" style="display:none">';
          t.items.forEach(function (it) {
            html += "<div>" + esc(it.nama) + " × " + L.formatQty(it.qty) + " " + esc(it.satuan || "Pcs") + " — " + L.rupiah(it.harga * it.qty) + "</div>";
          });
          html += "<div>Subtotal: " + L.rupiah(t.subtotal) + "</div>"
            + "<div>" + (t.promoKode ? "Kode promo " + esc(t.promoKode) + ": -" + L.rupiah(t.diskon) : "Diskon: " + L.rupiah(t.diskon)) + "</div>"
            + (t.metode === "qris"
              ? "<div>QRIS: " + L.rupiah(t.bayar) + "</div>"
              : t.metode === "transfer"
              ? "<div>Transfer Bank: " + L.rupiah(t.bayar) + "</div>"
              : "<div>Bayar: " + L.rupiah(t.bayar) + " • Kembalian: " + L.rupiah(t.kembalian) + "</div>")
            + (t.labaAda ? "<div>Laba kotor: " + L.rupiah(t.laba) + "</div>" : "")
            + '<div class="trx-aksi"><button type="button" class="btn-trx" data-aksi="cetak" data-i="' + i + '">🖨️ Cetak</button>'
            + '<button type="button" class="btn-trx" data-aksi="wa" data-i="' + i + '">💬 WA</button>'
            + '<button type="button" class="btn-trx" data-aksi="hapus" data-i="' + i + '">🗑️ Hapus</button></div>'
            + "</div></div>";
        });
      });
      wadah.innerHTML = html;
      /* v2.0.5 — ketuk baris tanggal: buka/tutup rincian hari itu. */
      var tglBtn = el("daftar-riwayat").querySelectorAll(".riwayat-tanggal");
      for (var k = 0; k < tglBtn.length; k++) {
        tglBtn[k].addEventListener("click", function () {
          var tgl = this.getAttribute("data-tanggal");
          riwayatTanggalTerbuka = (riwayatTanggalTerbuka === tgl) ? null : tgl;
          renderRiwayat();
        });
      }
      var heads = el("daftar-riwayat").querySelectorAll(".trx-head");
      for (var i = 0; i < heads.length; i++) {
        heads[i].addEventListener("click", function () {
          var d = el("trx-d-" + this.getAttribute("data-i"));
          d.style.display = d.style.display === "none" ? "" : "none";
        });
      }
      var aksi = el("daftar-riwayat").querySelectorAll(".btn-trx");
      for (var j = 0; j < aksi.length; j++) {
        aksi[j].addEventListener("click", function () {
          var idx = parseInt(this.getAttribute("data-i"), 10);
          var a = this.getAttribute("data-aksi");
          if (a === "cetak") cetakStrukRiwayat(idx);
          else if (a === "hapus") bukaModalHapus(idx);
          else kirimStrukRiwayatWa(idx);
        });
      }
    }
    /* v1.7 — tombol "lebih banyak" (sisa yang belum tampil). */
    var sisa = L.sisaRiwayat(txns.length, riwayatBatas);
    var btnLebih = el("btn-riwayat-lebih");
    if (btnLebih) {
      if (sisa > 0) { btnLebih.style.display = ""; btnLebih.textContent = "Tampilkan " + sisa + " transaksi lagi"; }
      else btnLebih.style.display = "none";
    }
    renderTerhapus();
  }

  /* ---------- hapus transaksi + "Baru Dihapus" (v1.7) ---------- */
  var hapusIdx = null;
  function bukaModalHapus(idx) {
    if (idx == null || idx < 0 || idx >= txns.length) return;
    hapusIdx = idx;
    el("hapus-latar").style.display = "flex";
  }
  function tutupModalHapus() {
    hapusIdx = null;
    el("hapus-latar").style.display = "none";
  }
  function lakukanHapus(idx) {
    var hasil = L.hapusTransaksiKeTempatSampah(txns, terhapus, idx, Date.now());
    if (!hasil.dihapus) return;
    txns = hasil.txns; terhapus = hasil.terhapus;
    simpanTrx(); simpanTerhapus();
    riwayatBatas = RIWAYAT_TAMPIL_AWAL;
    renderRiwayat(); renderLaporan();
    toast("Transaksi dihapus.");
  }
  function renderTerhapus() {
    var wadah = el("daftar-terhapus");
    if (!wadah) return;
    if (!terhapus.length) { wadah.innerHTML = ""; return; }
    var html = '<h3 class="grid-judul">🗑️ Baru Dihapus</h3>';
    terhapus.forEach(function (e) {
      var t = e.trx;
      html += '<div class="trx"><div class="trx-detail" style="display:block;border-top:none">'
        + "<b>" + esc(t.id) + "</b> • " + esc(t.waktu) + " • <b>" + L.rupiah(t.total) + "</b>"
        + '<div class="trx-aksi"><button type="button" class="btn-trx" data-aksi="pulihkan" data-id="' + esc(t.id) + '">↩️ Pulihkan</button></div>'
        + "</div></div>";
    });
    wadah.innerHTML = html;
    var tombol = wadah.querySelectorAll(".btn-trx");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        pulihkanTransaksiDom(this.getAttribute("data-id"));
      });
    }
  }
  function pulihkanTransaksiDom(id) {
    var hasil = L.pulihkanTransaksi(txns, terhapus, id);
    if (!hasil.dipulihkan) return;
    txns = hasil.txns; terhapus = hasil.terhapus;
    simpanTrx(); simpanTerhapus();
    riwayatBatas = RIWAYAT_TAMPIL_AWAL;
    renderRiwayat(); renderLaporan();
    toast("Transaksi dipulihkan");
  }

  /* ---------- struk riwayat: cetak / WA (v1.4-test3) ----------
     Isi SAMA seperti struk sesudah bayar (teksStruk — tidak diubah);
     versi cetak menambah nomor TRX di baris pertama. WA memakai ulang
     teksStruk + linkWa persis seperti tombol struk sesudah bayar. */
  function teksStrukRiwayat(t) {
    return t.id + "\n" + L.teksStruk(t, namaWarungTampil());
  }
  function cetakStrukRiwayat(i) {
    var t = txns[i];
    if (!t) return;
    /* v1.7.5 — rute cetak lewat dialog pilihan (PDF atau Bluetooth). */
    cetakTeks(teksStrukRiwayat(t));
  }
  function kirimStrukRiwayatWa(i) {
    var t = txns[i];
    if (!t) return;
    window.location.href = L.linkWa("", L.teksStruk(t, namaWarungTampil()));
  }
  root.cetakStrukRiwayat = cetakStrukRiwayat;
  root.kirimStrukRiwayatWa = kirimStrukRiwayatWa;

  /* ---------- kasbon (v1.5) ---------- */
  var kasbon = [];      /* [{id, nama, jumlah, keterangan, tanggal, waktu, lunas, lunasTanggal}] — dimuat di muat() */
  function simpanKasbon() { try { localStorage.setItem(L.KEY_KASBON, JSON.stringify(kasbon)); } catch (e) {} }
  /* v1.7 — transaksi yang baru dihapus (bisa dipulihkan 1 hari) + batas
     tampil riwayat + pengingat cadangan (sekali per sesi). */
  var terhapus = [];    /* [{trx, dihapusMs}] — dimuat di muat() */
  var riwayatBatas = RIWAYAT_TAMPIL_AWAL;
  var pengingatCadanganSudah = false;
  function simpanTerhapus() { try { localStorage.setItem(KEY_TERHAPUS, JSON.stringify(terhapus)); } catch (e) {} }
  function tambahKasbonForm() {
    var nama = el("kb-nama").value.trim();
    var jumlah = L.angka(el("kb-jumlah").value, 0);
    var ket = el("kb-ket").value.trim();
    var baru = L.buatKasbon(nama, jumlah, ket);
    if (!baru) { toast("Isi nama pelanggan dan jumlah kasbon (lebih dari 0)"); return; }
    kasbon = L.tambahKasbon(kasbon, baru);
    simpanKasbon();
    el("kb-nama").value = ""; el("kb-jumlah").value = ""; el("kb-ket").value = "";
    renderKasbon();
    toast("Kasbon ditambahkan: " + baru.nama + " " + L.rupiah(baru.jumlah));
  }
  function renderKasbon() {
    var belum = kasbon.filter(function (k) { return !k.lunas; });
    var sudah = kasbon.filter(function (k) { return k.lunas; });
    var total = el("kb-total");
    if (total) total.textContent = belum.length
      ? "Belum lunas: " + L.rupiah(L.totalKasbon(kasbon, true)) + " (" + belum.length + " orang)"
      : "Tidak ada kasbon yang belum lunas.";
    function kartu(k) {
      return '<div class="produk-kartu"><div class="pk-info"><b>' + esc(k.nama) + "</b>"
        + "<span>" + L.rupiah(k.jumlah) + " • " + esc(k.tanggal)
        + (k.keterangan ? " • " + esc(k.keterangan) : "") + "</span>"
        + (k.lunas ? "<span>Lunas " + esc(k.lunasTanggal || "") + "</span>" : "")
        + '</div><div class="pk-aksi">'
        + (k.lunas ? ""
          : '<button data-aksi="lunas" data-id="' + k.id + '">✅ Lunas</button>'
          + '<button data-aksi="tagih" data-id="' + k.id + '">💬 Tagih via WA</button>')
        + "</div></div>";
    }
    var dBelum = el("daftar-kasbon-belum"), dSudah = el("daftar-kasbon-lunas");
    if (dBelum) dBelum.innerHTML = belum.length ? belum.map(kartu).join("") : '<p class="kosong">Tidak ada kasbon yang belum lunas.</p>';
    if (dSudah) dSudah.innerHTML = sudah.length ? sudah.map(kartu).join("") : '<p class="kosong">Belum ada kasbon yang lunas.</p>';
    [dBelum, dSudah].forEach(function (wadah) {
      if (!wadah) return;
      var tombol = wadah.querySelectorAll("button");
      for (var i = 0; i < tombol.length; i++) {
        tombol[i].addEventListener("click", function () {
          var id = this.getAttribute("data-id"), aksi = this.getAttribute("data-aksi");
          var k = null;
          kasbon.forEach(function (x) { if (x.id === id) k = x; });
          if (!k) return;
          if (aksi === "lunas") {
            kasbon = L.lunasiKasbon(kasbon, id);
            simpanKasbon();
            renderKasbon();
            toast("Kasbon " + k.nama + " lunas");
          } else if (aksi === "tagih") {
            var pesan = "Halo " + k.nama + ", ini tagihan kasbon di warung kami: "
              + L.rupiah(k.jumlah) + " (" + k.tanggal
              + (k.keterangan ? ", " + k.keterangan : "") + "). Terima kasih!";
            window.location.href = L.linkWa("", pesan);
          }
        });
      }
    });
  }
  root.renderKasbon = renderKasbon;

  /* ---------- backup + pulihkan + ekspor CSV (v1.5) ---------- */
  /* Simpan berkas: di aplikasi Android pakai bridge native (WebView
     tidak mengunduh sendiri); di web/PWA pakai unduhan browser biasa. */
  function simpanBerkas(nama, isi, mime) {
    try {
      if (typeof AndroidBridge !== "undefined" && AndroidBridge && AndroidBridge.simpanCadangan) {
        var hasil = AndroidBridge.simpanCadangan(nama, isi, mime || "application/json");
        if (hasil === "OK") { toast("Tersimpan di folder Unduhan: " + nama); return true; }
        toast("Tidak bisa menyimpan: " + hasil);
        return false;
      }
    } catch (e) {}
    if (typeof Blob !== "undefined" && typeof URL !== "undefined" && URL.createObjectURL) {
      try {
        var blob = new Blob([isi], { type: mime || "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url; a.download = nama;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e2) {} }, 1000);
        toast("Mengunduh: " + nama);
        return true;
      } catch (e) { toast("Tidak bisa mengunduh berkas di perangkat ini"); return false; }
    }
    toast("Penyimpanan berkas tidak tersedia di perangkat ini");
    return false;
  }
  function buatCadangan() {
    var huruf = "normal";
    try { huruf = localStorage.getItem(KEY_HURUF) || "normal"; } catch (e) {}
    var data = L.buatBackup(products, txns, kasbon, { huruf: huruf, qrisGambar: qrisGambar, rekening: rekening, namaWarung: warungNama, logoWarung: warungLogo, micTampil: micTampil, micOpacity: micOpacity, ukuranKolom: ukuranKolom, promo: daftarPromo });
    var nama = "KasirKu-backup-" + L.tanggalHariIni() + ".json";
    /* v1.7 — catat waktu cadangan terakhir bila berhasil disimpan. */
    if (simpanBerkas(nama, JSON.stringify(data, null, 2), "application/json")) {
      try { localStorage.setItem(KEY_CADANGAN_TERAKHIR, String(Date.now())); } catch (e) {}
      perbaruiTeksCadanganTerakhir();
    }
  }
  /* v1.7 — teks singkat "Cadangan terakhir: <tanggal> / Belum pernah". */
  function perbaruiTeksCadanganTerakhir() {
    var p = el("cadangan-terakhir");
    if (!p) return;
    var ms = null;
    try { var v = localStorage.getItem(KEY_CADANGAN_TERAKHIR); if (v) ms = Number(v); } catch (e) {}
    if (ms && !isNaN(ms)) {
      var d = new Date(ms);
      p.textContent = "Cadangan terakhir: " + d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
    } else {
      p.textContent = "Cadangan terakhir: Belum pernah";
    }
  }
  /* v1.7 — pengingat cadangan tiap 30 hari: sekali per sesi, hanya sesudah
     layar utama terbuka (trial/aktif, bukan sambutan/kunci). */
  function tutupModalCadangan() {
    el("cadangan-latar").style.display = "none";
  }
  function periksaPengingatCadangan() {
    if (pengingatCadanganSudah) return;
    var st = statusLisensiSekarang();
    /* v1.9.0 — langganan ikut dapat pengingat (sebelumnya hanya trial/aktif). */
    if (st.status !== "trial" && st.status !== "aktif" && st.status !== "langganan") return;
    var sekarang = Date.now();
    var terakhir = null, ditampilkan = null;
    try { var v = localStorage.getItem(KEY_CADANGAN_TERAKHIR); if (v) terakhir = Number(v); } catch (e) {}
    try { var w = localStorage.getItem(KEY_CADANGAN_INGAT_TERAKHIR); if (w) ditampilkan = Number(w); } catch (e) {}
    if (!L.perluIngatCadangan(terakhir, txns.length, sekarang, ditampilkan)) return;
    pengingatCadanganSudah = true;
    /* v1.7.1 — catat waktu DITAMPILKAN saat modal tampil (bukan saat ditutup),
       supaya "Nanti", tombol kembali, maupun ketuk di luar sama-sama membuat
       aplikasi diam 30 hari. */
    try { localStorage.setItem(KEY_CADANGAN_INGAT_TERAKHIR, String(sekarang)); } catch (e) {}
    var teks = el("cadangan-teks");
    if (teks) teks.textContent = (terakhir && !isNaN(terakhir)) ? "Sudah 30 hari sejak cadangan terakhir." : "Belum pernah membuat cadangan.";
    el("cadangan-latar").style.display = "flex";
  }
  /* v1.7.4 — pemberitahuan update: saat layar utama dibuka (trial/aktif,
     bukan sambutan/kunci), bila online, baca node /versi Firebase RTDB
     (fetch polos, TANPA secret — pola yang sama dengan cekKodeFirebase).
     Bila vc jarak jauh > VERSI_KODE lokal -> dialog "Ada versi baru X —
     Unduh / Nanti", maks 1x sehari, tidak paksa, tidak unduh otomatis.
     Diam bila offline / fetch gagal / node tidak ada / vc <= lokal.
     Pengecekan ditunda 1,5 detik supaya layar utama sempat tampil dan
     tidak berebut dengan aktivasi kode saat aplikasi baru dibuka. */
  var pembaruanSudah = false;      /* dialog sudah tampil sekali sesi ini */
  var pembaruanDijadwalkan = false;
  var updateTautan = null;
  function periksaPembaruan() {
    if (pembaruanSudah || pembaruanDijadwalkan) return;
    var st = statusLisensiSekarang();
    if (st.status !== "trial" && st.status !== "aktif" && st.status !== "langganan") return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;
    pembaruanDijadwalkan = true;
    setTimeout(function () {
      L.bacaInfoVersi(DB_URL, (typeof fetch !== "undefined" ? fetch : null))
        .then(function (info) {
          if (pembaruanSudah) return;
          var terakhir = null;
          try { terakhir = localStorage.getItem(KEY_UPDATE_TERAKHIR); } catch (e) {}
          if (!L.perluTampilkanUpdate(info, VERSI_KODE, terakhir, Date.now())) return;
          pembaruanSudah = true;
          try { localStorage.setItem(KEY_UPDATE_TERAKHIR, L.tanggalHariIni()); } catch (e) {}
          tampilkanDialogUpdate(info);
        });
    }, 1500);
  }
  function tampilkanDialogUpdate(info) {
    var versi = (info && info.versi) ? String(info.versi) : "";
    updateTautan = (info && info.tautan) ? String(info.tautan) : LINK_UPDATE;
    var teks = el("update-teks");
    if (teks) teks.textContent = "Ada versi baru " + versi + ".";
    var u = el("update-latar");
    if (u) u.style.display = "flex";
  }
  function tutupDialogUpdate() {
    var u = el("update-latar");
    if (u) u.style.display = "none";
  }
  /* Buka tautan luar lewat <a> biasa supaya MainActivity membukanya
     lewat Intent (bukan memuat di WebView). */
  function bukaTautanLuar(url) {
    try {
      var a = document.createElement("a");
      a.href = url;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {}
  }
  function pulihkanDariBerkas(file) {
    if (!file) return;
    if (typeof FileReader === "undefined") { toast("Perangkat ini tidak bisa membaca berkas"); return; }
    var reader = new FileReader();
    reader.onload = function () {
      var hasil = null;
      try { hasil = L.validasiBackup(JSON.parse(reader.result)); } catch (e) { hasil = null; }
      if (!hasil || !hasil.ok) {
        toast("Berkas ini bukan cadangan KasirKu yang benar");
        return;
      }
      var info = hasil.produk.length + " produk, " + hasil.transaksi.length
        + " transaksi, " + hasil.kasbon.length + " kasbon.";
      if (!window.confirm("Pulihkan cadangan ini? Data yang ada sekarang di HP akan diganti. (" + info + ")")) return;
      products = hasil.produk;
      txns = hasil.transaksi;
      kasbon = hasil.kasbon;
      simpanProduk(); simpanTrx(); simpanKasbon();
      terapkanHuruf(hasil.pengaturan.huruf);
      /* v1.7.7 — gambar QRIS ikut pulih. */
      qrisGambar = hasil.pengaturan.qrisGambar || null;
      simpanQris();
      tampilkanPratinjauQris();
      /* v1.9.3 — nama + logo warung dan kontrol mic ikut pulih. */
      warungNama = hasil.pengaturan.namaWarung || "";
      warungLogo = hasil.pengaturan.logoWarung || null;
      simpanWarung();
      terapkanWarung();
      micTampil = hasil.pengaturan.micTampil;
      micOpacity = hasil.pengaturan.micOpacity;
      simpanMic();
      terapkanMic();
      /* v2.0.2 — ukuran kolom + daftar kode promo ikut pulih. */
      daftarPromo = hasil.pengaturan.promo || [];
      simpanPromo();
      renderPromo();
      terapkanUkuranKolom(hasil.pengaturan.ukuranKolom);
      isiForm(null); renderKasir(); renderProduk(); renderRiwayat(); renderLaporan(); renderKasbon();
      toast("Cadangan dipulihkan (" + info + ")");
    };
    reader.onerror = function () { toast("Berkas cadangan tidak bisa dibaca"); };
    reader.readAsText(file);
  }
  function eksporRekapCsv() {
    if (!txns.length) { toast("Belum ada transaksi untuk diekspor"); return; }
    var csv = L.rekapCsv(L.rekapHarian(txns));
    simpanBerkas("KasirKu-rekap-" + L.tanggalHariIni() + ".csv", csv, "text/csv");
  }
  root.buatCadangan = buatCadangan;
  root.pulihkanDariBerkas = pulihkanDariBerkas;
  root.eksporRekapCsv = eksporRekapCsv;

  /* ---------- printer Bluetooth ESC/POS 58mm (v1.4) ----------
     Permintaan ARIFIN 23 Nov 2026: printer thermal dinyalakan tapi aplikasi
     tidak bisa menemukannya — belum ada pencarian perangkat, dan tombol
     Cetak lama hanya dialog print sistem yang tidak melihat printer
     thermal Bluetooth. WebView tidak bisa Bluetooth classic (Web Bluetooth
     hanya BLE GATT), jadi scan + koneksi + kirim byte dikerjakan native
     (PrinterBridge di MainActivity, RFCOMM SPP) dan halaman ini hanya
     mengatur alurnya. Isi struk TIDAK diubah (teksStruk yang sama).
     Aturan cetak (v1.7.5): tiap tekan Cetak tanya dulu lewat dialog
     pilihan — "PDF / Printer biasa" atau "Printer Bluetooth"; tidak
     lagi memilih otomatis. Bila Bluetooth dipilih tapi belum
     terhubung, beri tahu + arahkan ke Pengaturan > Printer. */
  var KEY_PRINTER_DOM = L.KEY_PRINTER;
  var printerTersimpan = null;   /* {nama, mac} — tersimpan di localStorage */
  var printerDitemukan = [];     /* [{nama, mac, dipasangkan}] — hasil scan */
  var printerMauScan = false;    /* true bila pengguna sudah ketuk Cari tapi Bluetooth/izin belum siap */
  function muatPrinter() {
    try { printerTersimpan = JSON.parse(localStorage.getItem(KEY_PRINTER_DOM) || "null"); } catch (e) { printerTersimpan = null; }
    if (printerTersimpan && !printerTersimpan.mac) printerTersimpan = null;
  }
  function simpanPrinter() { try { localStorage.setItem(KEY_PRINTER_DOM, JSON.stringify(printerTersimpan)); } catch (e) {} }
  function printerAda() { return (typeof PrinterBridge !== "undefined") && !!PrinterBridge; }
  /* Status native (sinkron, JSON): {didukung, nyala, terhubung, nama, mac}.
     Aman bila bridge tidak ada / metodenya belum ada (build lama). */
  function statusPrinterNative() {
    var kosong = { didukung: false, nyala: false, terhubung: false, nama: "", mac: "" };
    if (!printerAda() || !PrinterBridge.getStatus) return kosong;
    try {
      var s = JSON.parse(PrinterBridge.getStatus() || "{}");
      return { didukung: !!s.didukung, nyala: !!s.nyala, terhubung: !!s.terhubung, nama: String(s.nama || ""), mac: String(s.mac || "") };
    } catch (e) { return kosong; }
  }
  function perbaruiStatusPrinter() {
    var st = el("printer-status");
    if (!st) return;
    if (!printerAda()) {
      st.textContent = "Cetak Bluetooth tidak tersedia di versi web — tombol Cetak memakai dialog print sistem.";
      return;
    }
    var n = statusPrinterNative();
    if (n.terhubung && n.nama) st.textContent = "Terhubung: " + n.nama + (n.mac ? " (" + n.mac + ")" : "");
    else if (printerTersimpan) st.textContent = "Tersimpan: " + printerTersimpan.nama + " (" + printerTersimpan.mac + ") — belum terhubung. Ketuk Cari Perangkat lalu hubungkan.";
    else if (!n.nyala) st.textContent = "Bluetooth mati — nyalakan Bluetooth dulu, lalu ketuk Cari Perangkat.";
    else st.textContent = "Belum ada printer. Nyalakan printer Bluetooth, lalu ketuk Cari Perangkat.";
  }
  function tambahPerangkat(nama, mac, dipasangkan) {
    if (!mac) return;
    for (var i = 0; i < printerDitemukan.length; i++)
      if (printerDitemukan[i].mac === mac) { printerDitemukan[i].dipasangkan = printerDitemukan[i].dipasangkan || !!dipasangkan; return; }
    printerDitemukan.push({ nama: nama || mac, mac: mac, dipasangkan: !!dipasangkan });
  }
  function renderDaftarPrinter() {
    var wadah = el("printer-daftar");
    if (!wadah) return;
    if (!printerDitemukan.length) { wadah.innerHTML = ""; return; }
    var html = "";
    printerDitemukan.forEach(function (d) {
      var tersimpan = printerTersimpan && printerTersimpan.mac === d.mac;
      html += '<button type="button" class="printer-item" data-mac="' + esc(d.mac) + '" data-nama="' + esc(d.nama) + '">'
        + "<b>" + esc(d.nama) + "</b><br><span>" + esc(d.mac) + "</span>"
        + (d.dipasangkan ? " • sudah dipasangkan" : "") + (tersimpan ? " • ✓ tersimpan" : "")
        + "</button>";
    });
    wadah.innerHTML = html;
    var tombol = wadah.querySelectorAll(".printer-item");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        hubungkanPrinter(this.getAttribute("data-mac"), this.getAttribute("data-nama"));
      });
    }
  }
  /* v1.5 — hanya perangkat yang sudah dipasangkan (bonded). Discovery
     dimatikan: daftar tidak lagi bercampur jam/speaker yang belum tentu
     printer. Spinner tampil selama memuat supaya ketahuan sedang bekerja. */
  var scanTimer = null;
  function tampilkanLoadingPrinter(nyala) {
    var wadah = el("printer-loading");
    if (wadah) wadah.style.display = nyala ? "flex" : "none";
    var tombol = el("btn-cari-printer");
    if (tombol) tombol.disabled = !!nyala;
  }
  function mulaiScan() {
    printerDitemukan = [];
    renderDaftarPrinter();
    var st = el("printer-status");
    if (st) st.textContent = "Mencari perangkat...";
    tampilkanLoadingPrinter(true);
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(function () {
      try {
        var bonded = JSON.parse(PrinterBridge.getBonded() || "[]");
        bonded.forEach(function (d) { tambahPerangkat(d.nama, d.mac, true); });
      } catch (e) {}
      tampilkanLoadingPrinter(false);
      renderDaftarPrinter();
      if (st) st.textContent = printerDitemukan.length
        ? printerDitemukan.length + " perangkat dipasangkan ditemukan. Ketuk perangkat untuk menghubungkan."
        : "Tidak ada perangkat Bluetooth yang dipasangkan. Pasangkan printer dulu di Pengaturan Bluetooth HP, lalu ketuk Cari Perangkat lagi.";
    }, 300);
  }
  function cariPrinter() {
    if (!printerAda()) { toast("Cetak Bluetooth hanya di aplikasi Android"); return; }
    var st = statusPrinterNative();
    if (!st.didukung) { toast("HP ini tidak punya Bluetooth"); return; }
    if (!st.nyala) {
      printerMauScan = true;
      try { PrinterBridge.requestEnable(); } catch (e) { toast("Tidak bisa meminta nyalakan Bluetooth"); }
      return;
    }
    if (PrinterBridge.hasPermissions && !PrinterBridge.hasPermissions()) {
      printerMauScan = true;
      try { PrinterBridge.requestPermissions(); } catch (e) { toast("Tidak bisa meminta izin Bluetooth"); }
      return;
    }
    mulaiScan();
  }
  function hubungkanPrinter(mac, nama) {
    if (!printerAda() || !mac) return;
    toast("Menghubungkan ke " + (nama || mac) + "...");
    try { PrinterBridge.connect(mac, nama || mac); } catch (e) { toast("Tidak bisa menghubungkan printer"); }
  }
  function lupakanPrinter() {
    try { if (printerAda() && PrinterBridge.disconnect) PrinterBridge.disconnect(); } catch (e) {}
    printerTersimpan = null;
    try { localStorage.removeItem(KEY_PRINTER_DOM); } catch (e) {}
    perbaruiStatusPrinter();
    toast("Printer dilupakan");
  }
  function cetakTesPrinter() {
    var n = statusPrinterNative();
    if (!n.terhubung) { toast("Hubungkan printer dulu di atas"); return; }
    var hasil = "";
    try { hasil = PrinterBridge.printBase64(L.escposBase64(L.teksStrukTes(n.nama))); } catch (e) { hasil = "GAGAL"; }
    if (hasil === "OK") toast("Struk tes tercetak via Bluetooth");
    else { toast("Printer tidak bisa mencetak — periksa printer lalu coba lagi"); perbaruiStatusPrinter(); }
  }
  /* v1.7.4 — cetak lewat dialog print sistem Android: window.print()
     polos di WebView TIDAK memunculkan apa-apa (tidak tersambung ke
     PrintManager), jadi halaman memanggil bridge native PrintBridge
     bila ada; fallback ke window.print() hanya bila bridge tidak ada
     (mis. pratinjau web). Dialog sistem berisi pilihan "Simpan sebagai
     PDF" + daftar printer. */
  function cetakHalaman() {
    try {
      if (typeof PrintBridge !== "undefined" && PrintBridge && PrintBridge.cetakHalaman) {
        PrintBridge.cetakHalaman("KasirKu");
        return;
      }
    } catch (e) {}
    try { window.print(); } catch (e) {}
  }
  /* Cetak lewat dialog print sistem (jalur "PDF / Printer biasa" —
     di sana ada "Simpan sebagai PDF" + daftar printer). */
  function cetakSistem(teks) {
    el("area-cetak").innerHTML = '<div class="struk-cetak">' + esc(teks) + "</div>";
    setTimeout(cetakHalaman, 150);
    return "sistem";
  }
  /* Rute cetak (v1.7.5): tanya dulu lewat dialog pilihan — "PDF /
     Printer biasa" atau "Printer Bluetooth". Tidak lagi memilih
     otomatis seperti v1.7.4. */
  function cetakTeks(teks) {
    tampilkanDialogPilihCetak({ jenis: "struk", teks: teks });
    return "pilih";
  }
  /* ---------- pilihan cetak eksplisit (v1.7.5) ----------
     Perintah ARIFIN 25 Nov 2026 (dikonfirmasi dari HP: saat Cetak hanya
     muncul PDF, tidak ada pilihan printer Bluetooth): tiap tekan Cetak
     — label maupun struk — tanya dulu lewat dialog kecil dua tombol
     besar. Tanya SETIAP kali (tanpa simpan preferensi) supaya mudah
     ditebak pengguna warung. Bila Bluetooth belum terhubung: beri tahu
     singkat + arahkan ke Pengaturan > Printer — jangan diam tanpa
     penjelasan. */
  var cetakPilihTugas = null; /* {jenis:"label", produkId, kode, jumlah} atau {jenis:"struk", teks} */
  function tampilkanDialogPilihCetak(tugas) {
    cetakPilihTugas = tugas;
    var d = el("cetak-pilih-latar");
    if (d) d.style.display = "flex";
  }
  function tutupDialogPilihCetak() {
    var d = el("cetak-pilih-latar");
    if (d) d.style.display = "none";
    cetakPilihTugas = null;
  }
  function cetakLabelPdf(tugas) {
    var p = produkById(tugas.produkId);
    if (!p) return;
    var html = "";
    for (var i = 0; i < tugas.jumlah; i++) {
      html += '<div class="label-barcode"><div class="label-nama">' + esc(p.nama) + '</div>'
        + '<div class="label-harga">' + esc(L.rupiah(p.harga)) + '</div>'
        + '<svg class="label-svg" data-kode="' + esc(tugas.kode) + '"></svg>'
        + '<div class="label-kode">' + esc(tugas.kode) + "</div></div>";
    }
    el("area-cetak").innerHTML = html;
    var svgs = el("area-cetak").querySelectorAll("svg.label-svg");
    for (var j = 0; j < svgs.length; j++) {
      try {
        if (typeof JsBarcode !== "undefined")
          JsBarcode(svgs[j], tugas.kode, { format: "CODE128", width: 2, height: 56, displayValue: false, margin: 4 });
      } catch (e) {}
    }
    setTimeout(cetakHalaman, 150);
  }
  function cetakPilihPdf() {
    var tugas = cetakPilihTugas; tutupDialogPilihCetak();
    if (!tugas) return;
    if (tugas.jenis === "label") cetakLabelPdf(tugas);
    else {
      cetakSistem(tugas.teks);
      /* v2.0.9 — struk layar penuh tertutup sesudah print DIPERINTAHKAN
         (tugas diserahkan ke dialog print sistem: "Simpan sebagai PDF"
         / printer). Tugas print sudah di tangan sistem; struk tidak
         perlu menunggu dialog itu selesai. */
      var ps = el("panel-struk");
      if (ps && ps.style.display === "block") tutupStruk();
    }
  }
  function cetakPilihBluetooth() {
    var tugas = cetakPilihTugas; tutupDialogPilihCetak();
    if (!tugas) return;
    if (!printerAda() || !printerTersimpan || !printerTersimpan.mac || !statusPrinterNative().terhubung) {
      toast("Hubungkan printer dulu");
      /* v2.0.9 — PENGECUALIAN dari "struk hanya tertutup via Cetak /
         Tutup": pengguna memilih cetak Bluetooth tanpa printer
         terhubung, jadi harus ke Pengaturan > Printer — struk ditutup
         dulu secara eksplisit supaya layar Pengaturan kelihatan
         (struk bisa dicetak ulang dari Riwayat sesudah printer
         terhubung). */
      var ps = el("panel-struk");
      if (ps && ps.style.display === "block") tutupStruk();
      pindahTab("pengaturan");
      /* v2.0.2 — Pengaturan gaya WhatsApp: buka halaman detail Printer
         (bukan gulir ke kartu yang kini tersembunyi di dalam detail). */
      bukaPengaturanDetail("printer");
      return;
    }
    var hasil = "";
    try {
      if (tugas.jenis === "label") {
        var p = produkById(tugas.produkId);
        if (!p) return;
        hasil = PrinterBridge.printBase64(L.escposLabelBase64(p.nama, L.rupiah(p.harga), tugas.kode, tugas.jumlah));
      } else {
        hasil = PrinterBridge.printBase64(L.escposBase64(tugas.teks));
      }
    } catch (e) { hasil = "GAGAL"; }
    if (hasil === "OK") {
      toast(tugas.jenis === "label" ? "Label tercetak via Bluetooth" : "Struk tercetak via Bluetooth");
      /* v2.0.9 — print Bluetooth BERHASIL (OK) -> struk layar penuh
         tertutup. Bila gagal, struk TETAP terbuka (bisa coba lagi /
         Tutup). */
      if (tugas.jenis === "struk") {
        var ps2 = el("panel-struk");
        if (ps2 && ps2.style.display === "block") tutupStruk();
      }
    }
    else toast("Printer Bluetooth tidak bisa dipakai — periksa printer lalu coba lagi");
  }
  function cetakStrukTerakhir() {
    if (!trxTerakhir) return;
    cetakTeks(L.teksStruk(trxTerakhir, namaWarungTampil()));
  }
  /* Event dari native (MainActivity kirim via evaluateJavascript).
     Dipanggil sebagai fungsi global onPrinterEvent(jsonString). */
  function onPrinterEvent(json) {
    var ev = null;
    try { ev = JSON.parse(json); } catch (e) { return; }
    if (!ev || !ev.tipe) return;
    if (ev.tipe === "perangkat") {
      /* v1.5 — discovery dimatikan: hasil discovery yang belum
         dipasangkan SENGAJA diabaikan, daftar hanya berisi bonded. */
      return;
    } else if (ev.tipe === "selesai-scan") {
      tampilkanLoadingPrinter(false);
      var st = el("printer-status");
      if (st) st.textContent = printerDitemukan.length
        ? "Pencarian selesai — " + printerDitemukan.length + " perangkat ditemukan. Ketuk perangkat untuk menghubungkan."
        : "Pencarian selesai — tidak ada perangkat Bluetooth ditemukan.";
      toast(printerDitemukan.length ? "Pencarian selesai" : "Tidak ada perangkat ditemukan");
    } else if (ev.tipe === "terhubung") {
      printerTersimpan = { nama: ev.nama || ev.mac, mac: ev.mac };
      simpanPrinter();
      renderDaftarPrinter();
      perbaruiStatusPrinter();
      toast("Terhubung ke " + printerTersimpan.nama);
    } else if (ev.tipe === "gagal-hubung") {
      perbaruiStatusPrinter();
      toast("Tidak bisa terhubung ke printer" + (ev.pesan ? " — " + ev.pesan : ""));
    } else if (ev.tipe === "terputus") {
      perbaruiStatusPrinter();
    } else if (ev.tipe === "tercetak") {
      toast("Struk tercetak via Bluetooth");
      /* v2.0.9 — cadangan: bila printBase64 tidak mengembalikan "OK"
         tetapi native melaporkan tercetak, struk tetap ditutup. */
      var ps = el("panel-struk");
      if (ps && ps.style.display === "block") tutupStruk();
    } else if (ev.tipe === "gagal-cetak") {
      toast("Printer Bluetooth tidak bisa mencetak — periksa printer lalu coba lagi");
      perbaruiStatusPrinter();
    } else if (ev.tipe === "izin") {
      if (ev.diberikan) { if (printerMauScan) { printerMauScan = false; mulaiScan(); } }
      else { printerMauScan = false; toast("Izin Bluetooth ditolak — pencarian perangkat tidak bisa dipakai"); }
    } else if (ev.tipe === "bluetooth") {
      if (ev.nyala) { if (printerMauScan) { printerMauScan = false; mulaiScan(); } perbaruiStatusPrinter(); }
      else {
        printerMauScan = false;
        /* v1.5 — Bluetooth mati: kosongkan daftar yang tampil (printer
           tersimpan tetap tampil di teks status via perbaruiStatusPrinter). */
        printerDitemukan = [];
        renderDaftarPrinter();
        tampilkanLoadingPrinter(false);
        perbaruiStatusPrinter();
        toast("Bluetooth masih mati");
      }
    }
  }
  root.onPrinterEvent = onPrinterEvent;
  root.cetakTeks = cetakTeks;

  /* ================= PERINTAH SUARA (v1.8.5, fallback dialog v1.8.6) =================
     Native (MainActivity, SpeechBridge) memanggil onSuaraHasil /
     onSuaraGalat sebagai fungsi global. Bila bridge tidak ada
     (versi web), ketuk mic memberi tahu singkat. Tombol mic yang
     sedang mendengarkan berwarna merah (class "mendengarkan").
     v1.8.6: bila pengenal di dalam aplikasi gagal, native lanjut ke
     dialog suara Google; galat dirinci (sibuk / mikrofon / server /
     dialog-tidak-tersedia) supaya penyebabnya terbaca. SATU mic
     mengambang ganti 4 tombol tetap: target dari kolom terakhir
     yang difokuskan, bila belum ada dari tab aktif.
     v1.8.7: target mic diperluas ke SEMUA kolom isi data (cari,
     bayar, nama, harga, HPP, stok, barcode, minstok, kategori,
     satuan, nama/jumlah/keterangan kasbon); kolom angka pakai
     angkaDariUcapan, barcode pakai digitDariUcapan, satuan dipilih
     dari opsi yang cocok dengan ucapan.
     v1.8.8: (1) KETUK-SATU-KALI — target mic dicatat pada pointerdown
     (ketukan pertama) + kolom langsung difokuskan; focusin tetap
     cadangan; ketuk mic memfokuskan kolom targetnya. (2) DESIMAL —
     angkaDariUcapan bisa "nol koma lima" (0.5), "setengah" (0.5),
     "tiga perempat" (0.75); kolom uang tampil koma Indonesia,
     kolom stok bertitik; satuan di ujung ucapan jumlah mengisi
     f-satuan ("nol koma lima kilo" -> stok 0.5 + Kg). */
  var suaraTargetAktif = null;
  function suaraTersedia() {
    return typeof SpeechBridge !== "undefined" && SpeechBridge && typeof SpeechBridge.mulaiDengar === "function";
  }
  /* v1.8.6 — SATU mic mengambang: target = kolom suara terakhir yang
     difokuskan; bila belum ada, kolom utama tab aktif (kasir -> bayar,
     pilih -> cari, produk -> nama, kasbon -> nama pelanggan, lain ->
     cari). v1.8.7 — SEMUA kolom isi data jadi target (bukan hanya 5):
     cari, bayar, nama, harga, HPP, stok, barcode, minstok, kategori,
     satuan, nama/jumlah/keterangan kasbon. */
  var SUARA_KOLOM_KE_TARGET = {
    "cari-kasir": "cari", "bayar": "bayar", "kode-promo": "promo",
    "f-nama": "nama", "f-harga": "harga", "f-hpp": "hpp", "f-stok": "stok",
    "f-barcode": "barcode", "f-minstok": "minstok", "f-kategori": "kategori",
    "f-satuan": "satuan",
    "kb-nama": "kasbon", "kb-jumlah": "kasbon-jumlah", "kb-ket": "kasbon-ket"
  };
  var SUARA_PETUNJUK = {
    cari: "Sebut nama produk", bayar: "Sebut jumlah uang", promo: "Sebut kode promo",
    nama: "Sebut nama produk", harga: "Sebut harga produk",
    hpp: "Sebut modal produk", stok: "Sebut jumlah stok",
    barcode: "Sebut kode barcode", minstok: "Sebut batas stok minimal",
    kategori: "Sebut kategori produk", satuan: "Sebut satuan produk",
    kasbon: "Sebut nama pelanggan", "kasbon-jumlah": "Sebut jumlah kasbon",
    "kasbon-ket": "Sebut keterangan kasbon"
  };
  /* v2.0.0 — tab Pilih dihapus; kolom cari kini di tab Kasir
     ("cari-kasir"); ketuk kolom cari -> target "cari". */
  var suaraKolomTerakhir = null;
  function suaraTargetOtomatis() {
    if (suaraKolomTerakhir && SUARA_KOLOM_KE_TARGET[suaraKolomTerakhir]) {
      var t = SUARA_KOLOM_KE_TARGET[suaraKolomTerakhir];
      /* v2.0.2 — target "bayar" hanya berlaku bila keranjang ada isi
         (kolom bayar tersembunyi bila keranjang kosong); bila
         keranjang kosong, jatuh ke "cari" supaya mic tidak
         memfokuskan kolom tersembunyi. */
      if (t !== "bayar" || cartItems().length > 0) return t;
    }
    var tab = "kasir";
    try { tab = tabAktifSekarang(); } catch (e) {}
    if (tab === "kasir") return cartItems().length > 0 ? "bayar" : "cari";
    if (tab === "produk") return "nama";
    if (tab === "kasbon") return "kasbon";
    return "cari";
  }
  function mulaiSuara() {
    /* v1.9.3 — mic disembunyikan di Pengaturan = suara tidak jalan
       (ketukan mic satu-satunya pemicu bridge suara). */
    if (!micTampil) return;
    if (!suaraTersedia()) { toast("Suara hanya bisa di aplikasi Android"); return; }
    var target = suaraTargetOtomatis();
    suaraTargetAktif = target;
    /* v1.8.8 — langsung menuju kolom target: gulir + fokuskan kolom
       supaya pengguna melihat kolom mana yang akan diisi suara. */
    var kolomTarget = null;
    for (var idKolom in SUARA_KOLOM_KE_TARGET) {
      if (SUARA_KOLOM_KE_TARGET[idKolom] === target) { kolomTarget = el(idKolom); break; }
    }
    if (kolomTarget) {
      /* v1.9.0 — ketuk-gulir: gulir ke TENGAH layar (bukan "nearest",
         yang bisa meninggalkan kolom di tepi di balik tombol nempel). */
      gulirKolomKeTampilan(kolomTarget);
      try { if (kolomTarget.focus) kolomTarget.focus(); } catch (e) {}
    }
    var tombol = el("mic-mengambang");
    if (tombol && tombol.classList) tombol.classList.add("mendengarkan");
    try { SpeechBridge.mulaiDengar(target, SUARA_PETUNJUK[target] || "Sebut nama produk"); }
    catch (e) { suaraSelesai(); toast("Suara tidak bisa dimulai"); }
  }
  /* v1.8.8 — format angka hasil suara untuk kolom uang: ribuan
     bertitik + pecahan berkoma ala Indonesia ("20.5" -> "20,5",
     "1000.25" -> "1.000,25"); nol di ujung pecahan dipangkas. */
  function formatUangDesimal(n) {
    var s = String(n);
    var bagian = s.split(".");
    var bulat = L.formatRibu(parseInt(bagian[0], 10) || 0);
    if (bagian.length < 2) return bulat;
    var pecah = bagian[1].replace(/0+$/, "");
    return pecah ? bulat + "," + pecah : bulat;
  }
  /* v1.8.8 — satuan di ujung ucapan jumlah ("nol koma lima kilo" ->
     stok 0.5 + satuan Kg): padanan kata satuan ke nilai opsi f-satuan. */
  var SATUAN_ALIAS = {
    kilo: "Kg", kilogram: "Kg", kg: "Kg",
    liter: "Liter", mili: "mili", mililiter: "mili",
    gram: "Gram", pcs: "Pcs", dus: "Dus", bungkus: "Bungkus",
    sachet: "Sachet", renteng: "Renteng", botol: "Botol",
    butir: "Butir", tabung: "Tabung"
  };
  /* Ambil satuan dari kata TERAKHIR ucapan (murni, tanpa efek samping);
     kembalikan {satuan, teks} (teks tanpa kata satuan itu) atau null
     bila kata terakhir bukan satuan. */
  function satuanAkhirUcapan(teks) {
    var kata = String(teks || "").trim().toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (k) { return !!k; });
    if (!kata.length) return null;
    var terakhir = kata[kata.length - 1];
    var satuan = SATUAN_ALIAS[terakhir] || null;
    if (!satuan) {
      var pilih = el("f-satuan");
      if (pilih && pilih.options) {
        for (var i = 0; i < pilih.options.length; i++) {
          var label = String(pilih.options[i].text || pilih.options[i].value || "").trim().toLowerCase();
          if (label && (label === terakhir || terakhir.indexOf(label) !== -1 || label.indexOf(terakhir) !== -1)) { satuan = pilih.options[i].value; break; }
        }
      }
    }
    if (!satuan) return null;
    return { satuan: satuan, teks: kata.slice(0, kata.length - 1).join(" ") };
  }
  /* v1.9.0 — KETUK-GULIR (bukti foto uji HP v1.8.8, 27 Nov 08:43):
     penyebab dari kode + foto: (1) ketuk kolom HANYA memanggil
     .focus() tanpa scrollIntoView — WebView tidak selalu menggulir
     sendiri, jadi kolom bisa tetap di balik keyboard / di bawah
     tombol nempel; (2) tombol "Simpan Produk" (dan "Lihat
     Keranjang") position:sticky bottom:76px — saat keyboard terbuka
     (adjustResize mengecilkan viewport), tombol itu menempel di
     bawah viewport yang menyusut dan MENUTUPI kolom di bawah kolom
     yang difokuskan; (3) mic mengambang fixed bottom:140px menutupi
     ujung tombol nempel bila tombol itu sedang di posisi alirannya
     (bukan menempel). Perbaikan: kolom yang difokuskan digulir ke
     TENGAH layar (segera + ulang 350 ms sesudah keyboard naik),
     dan selama keyboard buka, badan bertanda "keyboard-buka":
     tombol nempel jadi statis (ikut mengalir, tidak menutupi).
     v1.9.1 (perintah ARIFIN 27 Nov 09:09): mic TIDAK lagi
     disembunyikan saat keyboard buka — aturan display:none di
     index.html DIHAPUS; mic selalu tampil, transparan 90%
     (opacity: 0.1 — TAFSIRAN AGEN, KELIRU: maksud ARIFIN 90%
     TERLIHAT, dibetulkan jadi 0.9 di v1.9.2), dan menarget kolom
     tertentu lewat suara kini bisa langsung saat keyboard buka
     (ketuk mic, tanpa tutup keyboard dulu).
     v1.9.2 (bukti video uji HP v1.9.1, 27 Nov 13:11): gulir v1.9.0
     TERNYATA MELOMPAT — satu ketuk = scrollIntoView center dari
     pointerdown + focusin + gulir bawaan WebView + ulang 350 ms,
     semua dihitung ulang saat viewport menyusut (adjustResize),
     jadi kolom yang diketuk mendarat di tempat yang salah (video:
     Modal terpotong di tepi bawah, Nama di tepi atas). Perbaikan:
     SATU gulir tertunda di-debounce (timer 300 ms, dibatalkan bila
     fokus pindah; hanya menggulir activeElement dengan
     block:"nearest" — bergerak seminimal mungkin, no-op bila kolom
     sudah terlihat); pemicu focusin + resize + mulaiSuara memakai
     timer yang sama; pointerdown TIDAK lagi menggulir (hanya fokus
     + catat target suara). */
  var keyboardTutupTimer = null;
  function kolomBisaDiketik(n) {
    if (!n || !n.tagName) return false;
    var tag = String(n.tagName).toUpperCase();
    if (tag === "TEXTAREA" || tag === "SELECT") return true;
    if (tag !== "INPUT") return false;
    var tipe = String(n.type || "text").toLowerCase();
    return ["text", "number", "tel", "email", "search", "password", "url"].indexOf(tipe) !== -1;
  }
  var gulirTundaTimer = null;
  function gulirKolomKeTampilan(kolom) {
    if (!kolom || !kolom.scrollIntoView) return;
    /* v1.9.2 — SATU gulir tertunda, di-debounce: tiap pemanggilan
       membatalkan timer sebelumnya, jadi satu ketuk / satu buka
       keyboard = paling banyak SATU gulir, 300 ms sesudah pemicu
       terakhir (keyboard + viewport sudah stabil). "nearest":
       bergerak seminimal mungkin dan no-op bila kolom sudah
       terlihat — tidak melawan gulir bawaan WebView. Hanya
       menggulir bila kolom itu MASIH yang aktif (fokus sudah
       pindah / keyboard sudah turun = batal). */
    if (gulirTundaTimer) { clearTimeout(gulirTundaTimer); gulirTundaTimer = null; }
    gulirTundaTimer = setTimeout(function () {
      gulirTundaTimer = null;
      try { if (document.activeElement === kolom && kolom.scrollIntoView) kolom.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
    }, 300);
  }
  /* v2.0.2 — GULIR BAYAR SAAT KEYBOARD BUKA (koreksi ARIFIN, tangkapan
     layar HP: baris Total terpotong saat keyboard terbuka). "nearest"
     saja tidak cukup: kolom Uang diterima / Kode Promo ada di DALAM
     halaman transaksi yang bergulir sendiri, dan baris Total +
     Kembalian ada TEPAT di bawah kolom — bila hanya kolomnya yang
     digulir ke tampilan, Total bisa tetap terpotong di bawah. Fungsi
     ini (di-debounce 300 ms seperti di atas, dipanggil saat fokus +
     saat resize/keyboard naik) menggulir isi transaksi dulu supaya
     baris Total utuh kelihatan, lalu kolom yang difokuskan digulir
     ke tampilan. v2.0.4 — yang bergulir kini #transaksi-isi (bukan
     kartu keranjang lagi); batas bawah yang kelihatan adalah tepi
     atas footer Simpan. Semua dibungkus try/catch + cek
     getBoundingClientRect supaya aman di harness uji DOM (tanpa
     layout). */
  var gulirBayarTimer = null;
  function gulirBayarKeTampilan() {
    if (gulirBayarTimer) { clearTimeout(gulirBayarTimer); gulirBayarTimer = null; }
    gulirBayarTimer = setTimeout(function () {
      gulirBayarTimer = null;
      var aktif = null;
      try { aktif = document.activeElement; } catch (e) { return; }
      if (!aktif || (aktif.id !== "bayar" && aktif.id !== "kode-promo")) return;
      var isi = el("transaksi-isi");
      var kembalian = el("baris-kembalian");
      if (!isi || !kembalian) return;
      try {
        if (!isi.getBoundingClientRect || !aktif.getBoundingClientRect || !kembalian.getBoundingClientRect) return;
        var rIsi = isi.getBoundingClientRect();
        var rAktif = aktif.getBoundingClientRect();
        var rKemb = kembalian.getBoundingClientRect();
        var awal = isi.scrollTop || 0;
        /* v2.0.4 — footer Simpan menutupi ±64px bawah halaman: batas
           bawah yang KELIHATAN adalah tepi atas footer (bila tampil),
           bukan tepi bawah isi — kalau tidak, Kembalian bisa berhenti
           DI BALIK footer walau di dalam isi ia sudah kelihatan. */
        var bawahTerlihat = rIsi.bottom;
        var bawah = null;
        try { bawah = document.querySelector ? document.querySelector(".transaksi-bawah") : null; } catch (e) {}
        if (bawah && bawah.getBoundingClientRect) {
          try {
            var rBawah = bawah.getBoundingClientRect();
            if (rBawah && rBawah.height > 0) bawahTerlihat = Math.min(bawahTerlihat, rBawah.top);
          } catch (e) {}
        }
        /* Rentang scrollTop yang menampilkan SEMUA yang dibutuhkan
           sekaligus: kolom yang difokuskan (paling atas) + baris
           Kembalian (paling bawah, di bawah Total) di dalam viewport
           isi. */
        var rendah = (rKemb.bottom - bawahTerlihat) + awal + 8;
        var tinggi = (rAktif.top - rIsi.top) + awal - 4;
        var target = awal;
        if (rendah > target) target = rendah;
        if (tinggi < target) target = tinggi;
        /* Bila rentang kosong (layar sangat pendek / isi sangat
           panjang), utamakan kolom + Total: kolom di atas. */
        if (rendah > tinggi) target = tinggi;
        if (target < 0) target = 0;
        /* SATU gulir ke SATU target (behavior auto = ikut
           scroll-behavior smooth isi, jadi tetap halus). */
        if (isi.scrollTo) isi.scrollTo({ top: target, behavior: "auto" });
        else isi.scrollTop = target;
      } catch (e) {}
    }, 300);
  }
  function tandaiKeyboardBuka(n) {
    if (!kolomBisaDiketik(n)) return;
    if (keyboardTutupTimer) { clearTimeout(keyboardTutupTimer); keyboardTutupTimer = null; }
    if (document.body && document.body.classList) document.body.classList.add("keyboard-buka");
    /* v2.0.2 — kolom bayar/promo digulir oleh gulirBayarKeTampilan
       (kolom + Total + Kembalian sekaligus, instan); scrollIntoView
       dari gulirKolomKeTampilan di sini balapan dengannya dan membuat
       Total berhenti di bawah lipatan — jangan gulir dari sini. */
    if (n && (n.id === "bayar" || n.id === "kode-promo")) return;
    gulirKolomKeTampilan(n);
  }
  function tandaiKeyboardTutup() {
    if (keyboardTutupTimer) clearTimeout(keyboardTutupTimer);
    keyboardTutupTimer = setTimeout(function () {
      keyboardTutupTimer = null;
      /* Fokus pindah ke kolom lain = keyboard tetap buka. */
      if (kolomBisaDiketik(document.activeElement)) return;
      if (document.body && document.body.classList) document.body.classList.remove("keyboard-buka");
    }, 150);
  }
  /* v1.8.8 — KETUK-SATU-KALI: catat kolom target suara pada ketukan
     pertama (pointerdown), bukan menunggu focusin yang di WebView bisa
     tertunda/dimakan sehingga ketukan pertama tidak terdaftar. Ketuk
     pada label ikut dihitung (label "for" menunjuk kolomnya). Kolom
     langsung difokuskan supaya pengguna langsung menuju ke kolom itu.
     v1.9.0 — id dicari dengan jalan NAIK dari target (anak di dalam
     label, mis. <span> di dalam <label>, ikut ketemu). */
  function idKolomDariKetuk(t) {
    var n = t;
    while (n) {
      if (n.id && SUARA_KOLOM_KE_TARGET[n.id]) return n.id;
      if (n.tagName === "LABEL" && n.getAttribute) {
        var untuk = n.getAttribute("for");
        if (untuk && SUARA_KOLOM_KE_TARGET[untuk]) return untuk;
      }
      n = n.parentNode;
    }
    return null;
  }
  function suaraCatatKolom(id) {
    if (id && SUARA_KOLOM_KE_TARGET[id]) suaraKolomTerakhir = id;
  }
  function suaraCatatDariKetuk(e) {
    var t = e && e.target;
    if (!t) return;
    var id = idKolomDariKetuk(t);
    if (!id) return;
    suaraCatatKolom(id);
    /* v2.0.0 — TIDAK lagi memfokuskan di sini: fokus diurus ketuk
       (pointerup, lihat ketukKolomAkhir) supaya gulir tidak membuka
       kolom. Klik sebagai jaring pengaman hanya mencatat target.
       v1.9.2 — TIDAK lagi menggulir di sini: gulir diurus SATU kali
       oleh focusin (debounce 300 ms, nearest). */
  }
  /* v2.0.0 — KETUK SAJA UNTUK KOLOM (keluhan ARIFIN 30 Nov 2026):
     pointerdown v1.8.8 langsung memfokuskan kolom saat jari menyentuh
     layar — termasuk saat sentuhan itu awal gulir — sehingga gulir ke
     bawah membuka kolom/keyboard sendiri. Sekarang pointerdown HANYA
     mencatat awal gestur; fokus + catat target baru terjadi di
     pointerup BILA itu ketuk (gerak <= 12px, <= 600 ms). Bila gestur
     berubah jadi gulir, kolom yang sempat terfokus selama gestur itu
     di-blur supaya keyboard turun. */
  var ketukKolomTunda = null;   // {x, y, t, id, awalAktif}
  function ketukKolomAwal(e) {
    var t = e && e.target;
    var id = t ? idKolomDariKetuk(t) : null;
    var awalAktif = null;
    try { awalAktif = document.activeElement; } catch (err) {}
    ketukKolomTunda = { x: (e && e.clientX) || 0, y: (e && e.clientY) || 0, t: Date.now(), id: id, awalAktif: awalAktif };
  }
  function ketukKolomGerak(e) {
    if (!ketukKolomTunda) return;
    /* Hanya saat jari masih menekan (sentuh/mouse-drag); gerak hover
       mouse (buttons 0) diabaikan. */
    if (e && typeof e.buttons === "number" && e.buttons === 0) return;
    var akhir = { x: (e && e.clientX) || 0, y: (e && e.clientY) || 0, t: Date.now() };
    if (L.ketukAdalahTap({ x: ketukKolomTunda.x, y: ketukKolomTunda.y, t: ketukKolomTunda.t }, akhir)) return;
    /* Ini gulir, bukan ketuk: bila ada kolom yang terfokus SELAMA
       gestur ini (bukan yang sudah fokus sejak awal), turunkan
       keyboard supaya kolom tidak kebuka sendiri saat gulir. */
    var aktif = null;
    try { aktif = document.activeElement; } catch (err) {}
    if (aktif && aktif !== ketukKolomTunda.awalAktif && aktif.blur) {
      try { aktif.blur(); } catch (err2) {}
    }
    ketukKolomTunda = null;
  }
  function ketukKolomAkhir(e) {
    if (!ketukKolomTunda) return;
    var akhir = { x: (e && e.clientX) || 0, y: (e && e.clientY) || 0, t: Date.now() };
    var tunda = ketukKolomTunda;
    ketukKolomTunda = null;
    if (!L.ketukAdalahTap({ x: tunda.x, y: tunda.y, t: tunda.t }, akhir)) return;   /* gulir — diam */
    if (!tunda.id) return;
    suaraCatatKolom(tunda.id);
    var kolom = el(tunda.id);
    if (kolom && kolom.focus && document.activeElement !== kolom) {
      try { kolom.focus(); } catch (err) {}
    }
    /* v1.9.2 — TIDAK lagi menggulir di sini: gulir diurus SATU kali
       oleh focusin (debounce 300 ms, nearest). */
  }
  function suaraSelesai() {
    var tombol = el("mic-mengambang");
    if (tombol && tombol.classList) tombol.classList.remove("mendengarkan");
    suaraTargetAktif = null;
  }
  /* v1.8.7 — pilih satuan dari ucapan: cocokkan teks dengan label
     opsi (tidak peka huruf besar/kecil, boleh terkandung: "satu dus"
     cocok ke "Dus"); bila tidak ada yang cocok, kembalikan false
     supaya halaman menampilkan toast, jangan paksakan. */
  function pilihSatuanDariUcapan(teks) {
    var pilih = el("f-satuan");
    if (!pilih || !pilih.options) return false;
    var cari = String(teks || "").trim().toLowerCase();
    if (!cari) return false;
    for (var i = 0; i < pilih.options.length; i++) {
      var label = String(pilih.options[i].text || pilih.options[i].value || "").trim().toLowerCase();
      if (label && (label === cari || cari.indexOf(label) !== -1 || label.indexOf(cari) !== -1)) {
        pilih.value = pilih.options[i].value;
        return true;
      }
    }
    return false;
  }
  /* v1.8.8 — sesudah suara mengisi, turunkan keyboard: pengguna mengetuk
     kolom dulu (keyboard naik menutupi layar); sesudah terisi, keyboard
     harus turun supaya hasil + tombol berikut (mis. Simpan) kelihatan.
     Berlaku untuk semua kolom target suara. */
  function suaraTurunkanKeyboard() {
    try {
      var aktif = document.activeElement;
      if (aktif && aktif.blur) aktif.blur();
    } catch (e) {}
  }
  function onSuaraHasil(json) {
    var d = null;
    try { d = JSON.parse(json); } catch (e) { suaraSelesai(); return; }
    suaraSelesai();
    if (!d || !d.teks) return;
    var teks = String(d.teks).trim();
    if (!teks) return;
    var terisi = false;
    if (d.target === "cari") {
      var c = el("cari-kasir");
      c.value = teks; gridCari = teks; renderGridKasir();
      terisi = true;
    } else if (d.target === "nama") {
      el("f-nama").value = teks;
      terisi = true;
    } else if (d.target === "kasbon") {
      el("kb-nama").value = teks;
      terisi = true;
    } else if (d.target === "kategori") {
      el("f-kategori").value = teks;
      terisi = true;
    } else if (d.target === "kasbon-ket") {
      el("kb-ket").value = teks;
      terisi = true;
    } else if (d.target === "promo") {
      /* v2.0.2 — kode promo dari suara: normalisasi (huruf besar,
         tanpa spasi) lalu terapkan seperti ketik manual. */
      var kp = el("kode-promo");
      kp.value = L.normalisasiKodePromo(teks);
      terapkanKodePromo(false);
      renderKeranjang();
      terisi = true;
    } else if (d.target === "barcode") {
      el("f-barcode").value = L.digitDariUcapan(teks);
      terisi = true;
    } else if (d.target === "satuan") {
      if (!pilihSatuanDariUcapan(teks)) toast("Satuan tidak dikenal — coba lagi");
      else terisi = true;
    } else if (d.target === "bayar" || d.target === "harga" || d.target === "hpp") {
      var angka = L.angkaDariUcapan(teks);
      if (angka === null) { toast("Tidak terdengar angka — coba lagi"); return; }
      var kolom = el(d.target === "bayar" ? "bayar" : (d.target === "harga" ? "f-harga" : "f-hpp"));
      /* v1.8.8 — desimal tampil koma Indonesia ("20,5"), bukan "20.5". */
      kolom.value = formatUangDesimal(angka);
      if (d.target === "bayar") renderKeranjang();
      terisi = true;
    } else if (d.target === "stok" || d.target === "minstok" || d.target === "kasbon-jumlah") {
      var teksAngka = teks;
      /* v1.8.8 — satuan di ujung ucapan jumlah ("nol koma lima kilo"):
         kupas kata satuannya dulu, isi f-satuan sesudah angka berhasil. */
      var satuanUjung = null;
      if (d.target === "stok") satuanUjung = satuanAkhirUcapan(teks);
      if (satuanUjung) teksAngka = satuanUjung.teks;
      var angkaStok = L.angkaDariUcapan(teksAngka);
      if (angkaStok === null) { toast("Tidak terdengar angka — coba lagi"); return; }
      if (satuanUjung) { var pilihSatuan = el("f-satuan"); if (pilihSatuan) pilihSatuan.value = satuanUjung.satuan; }
      /* v1.8.8 — kolom stok (input type=number) tampil bertitik ("20.5"). */
      el(d.target === "stok" ? "f-stok" : (d.target === "minstok" ? "f-minstok" : "kb-jumlah")).value = String(angkaStok);
      terisi = true;
    }
    if (terisi) suaraTurunkanKeyboard();
  }
  function onSuaraGalat(json) {
    var d = null;
    try { d = JSON.parse(json); } catch (e) {}
    suaraSelesai();
    var alasan = (d && d.alasan) || "gagal";
    if (alasan === "tanpa-internet") toast("Suara butuh internet, periksa jaringan dulu");
    else if (alasan === "tidak-terdengar") toast("Suara tidak terdengar — coba lagi");
    else if (alasan === "tanpa-izin") toast("Izin mikrofon ditolak — suara tidak bisa dipakai");
    else if (alasan === "tidak-tersedia") toast("Pengenalan suara tidak tersedia di HP ini");
    else if (alasan === "sibuk") toast("Pengenalan suara sibuk — coba lagi");
    else if (alasan === "mikrofon") toast("Mikrofon bermasalah — coba lagi");
    else if (alasan === "server") toast("Server suara bermasalah — coba lagi");
    else if (alasan === "dialog-tidak-tersedia") toast("Dialog suara Google tidak tersedia di HP ini");
    else if (alasan === "terlalu-sering") toast("Terlalu sering — coba lagi sebentar");
    else if (alasan === "bahasa-tidak-tersedia") toast("Suara Indonesia belum tersedia di HP ini");
    else if (alasan === "batal") { /* pengguna membatalkan — diam */ }
    else if (alasan.indexOf("gagal:") === 0) toast("Suara gagal — coba lagi (kode " + alasan.slice(6) + ")");
    else toast("Suara gagal — coba lagi");
  }
  root.onSuaraHasil = onSuaraHasil;
  root.onSuaraGalat = onSuaraGalat;
  root.cetakStrukTerakhir = cetakStrukTerakhir;
  root.cariPrinter = cariPrinter;
  root.hubungkanPrinter = hubungkanPrinter;
  root.lupakanPrinter = lupakanPrinter;
  root.cetakTesPrinter = cetakTesPrinter;
  root.muatPrinter = muatPrinter;
  root.perbaruiStatusPrinter = perbaruiStatusPrinter;
  root.renderDaftarPrinter = renderDaftarPrinter;
  root.printerAda = printerAda;

  /* ---------- laporan ---------- */
  /* v1.8.3 — keadaan tampilan Laporan: tanggal yang detailnya sedang
     terbuka (null = tidak ada), dan tampilan metode yang sedang dibuka
     ({tanggal, metode} atau null). */
  var rekapTerbuka = null;
  var metodeLihat = null;

  /* v1.8.3 — isi detail satu tanggal: ringkasan hari + Tunai/QRIS yang
     bisa diketuk + produk terjual hari itu (digabung per nama). */
  function htmlDetailHari(r) {
    var met = L.ringkasanMetode(txns, r.tanggal);
    var hari = txns.filter(function (t) { return t.tanggal === r.tanggal; });
    var produkHari = L.produkTerlaris(hari, 999);
    var s = '<div class="rekap-detail">';
    s += '<div class="ringkas"><span>Omset</span><b>' + L.rupiah(r.omset) + "</b></div>";
    if (r.labaAda) s += '<div class="ringkas"><span>Laba</span><b>' + L.rupiah(r.laba) + "</b></div>";
    s += '<div class="ringkas"><span>Transaksi</span><b>' + r.jumlah + " transaksi</b></div>";
    s += '<button type="button" class="baris-metode" data-metode="tunai" data-tanggal="' + esc(r.tanggal) + '"><span>💵 Tunai • ' + met.tunaiJumlah + ' transaksi</span><b>' + L.rupiah(met.tunaiOmset) + "</b></button>";
    s += '<button type="button" class="baris-metode" data-metode="qris" data-tanggal="' + esc(r.tanggal) + '"><span>📱 QRIS • ' + met.qrisJumlah + ' transaksi</span><b>' + L.rupiah(met.qrisOmset) + "</b></button>";
    s += '<button type="button" class="baris-metode" data-metode="transfer" data-tanggal="' + esc(r.tanggal) + '"><span>🏦 Transfer Bank • ' + met.transferJumlah + ' transaksi</span><b>' + L.rupiah(met.transferOmset) + "</b></button>";
    s += '<div class="grid-judul" style="margin:10px 2px 4px">Produk terjual hari itu</div>';
    s += produkHari.length
      ? produkHari.map(function (p) {
          return '<div class="baris-rekap"><span>' + esc(p.nama) + "</span><b>" + L.formatQty(p.qty) + " terjual • " + L.rupiah(p.total) + "</b></div>";
        }).join("")
      : '<p class="kosong">Belum ada yang terjual.</p>';
    s += "</div>";
    return s;
  }

  /* v1.8.3 — pasang ketukan sesudah #lap-rekap dirender ulang (innerHTML
     membuat ulang tombol, jadi kabel dipasang tiap render). */
  function pasangKlikRekap(wadah) {
    var tombol = wadah.querySelectorAll(".baris-rekap-tombol");
    for (var i = 0; i < tombol.length; i++) {
      tombol[i].addEventListener("click", function () {
        var tgl = this.getAttribute("data-tanggal");
        rekapTerbuka = (rekapTerbuka === tgl) ? null : tgl;
        renderLaporan();
      });
    }
    var metode = wadah.querySelectorAll(".baris-metode");
    for (var j = 0; j < metode.length; j++) {
      metode[j].addEventListener("click", function () {
        tampilkanDetailMetode(this.getAttribute("data-tanggal"), this.getAttribute("data-metode"));
      });
    }
  }

  /* v1.8.3 — tampilan Tunai/QRIS satu hari: ganti isi tab Laporan
     dengan daftar transaksi metode itu (bukan tab baru). */
  function tampilkanDetailMetode(tanggal, metode) {
    metodeLihat = { tanggal: tanggal, metode: metode === "qris" ? "qris" : metode === "transfer" ? "transfer" : "tunai" };
    renderDetailMetode();
    var utama = el("lap-utama"), detail = el("lap-metode-detail");
    if (utama) utama.style.display = "none";
    if (detail) detail.style.display = "block";
  }
  function tutupDetailMetode() {
    metodeLihat = null;
    var utama = el("lap-utama"), detail = el("lap-metode-detail");
    if (utama) utama.style.display = "";
    if (detail) detail.style.display = "none";
  }
  function renderDetailMetode() {
    if (!metodeLihat) return;
    var daftar = L.transaksiMetode(txns, metodeLihat.tanggal, metodeLihat.metode);
    var total = 0;
    daftar.forEach(function (t) { total += L.angka(t.total); });
    var label = metodeLihat.metode === "qris" ? "📱 QRIS" : metodeLihat.metode === "transfer" ? "🏦 Transfer Bank" : "💵 Tunai";
    var judul = el("metode-judul");
    if (judul) judul.textContent = label + " — " + L.formatTanggalRapi(metodeLihat.tanggal);
    var ringkas = el("metode-ringkas");
    if (ringkas) ringkas.textContent = daftar.length + " transaksi • " + L.rupiah(total);
    var wadah = el("metode-daftar");
    if (wadah) {
      wadah.innerHTML = daftar.length
        ? daftar.map(function (t) {
            var item = (t.items || []).map(function (it) {
              return esc(it.nama) + " ×" + L.formatQty(it.qty);
            }).join(", ");
            return '<div class="baris-rekap"><span>' + esc(L.jamTransaksi(t)) + " • " + (item || "—") + "</span><b>" + L.rupiah(t.total) + "</b></div>";
          }).join("")
        : '<p class="kosong">Belum ada transaksi.</p>';
    }
  }

  /* v1.8.3 — hapus semua data uji coba (Pengaturan): tanya dulu, lalu
     kosongkan produk + transaksi + kasbon + terhapus. Lisensi, QRIS,
     printer, ukuran huruf TIDAK disentuh. */
  function hapusSemuaData() {
    dialogTanya("Hapus semua produk, transaksi, dan kasbon?").then(function (ya) {
      if (!ya) return;
      L.hapusDataUji(localStorage);
      products = []; txns = []; kasbon = []; terhapus = []; cart = [];
      rekapTerbuka = null; tutupDetailMetode();
      riwayatBatas = RIWAYAT_TAMPIL_AWAL;
      renderKasir(); renderProduk(); renderRiwayat(); renderLaporan(); renderKasbon();
      toast("Data dihapus");
    });
  }

  function renderLaporan() {
    var hariIni = L.ringkasan(txns, L.tanggalHariIni());
    var semua = { omset: 0, laba: 0, jumlah: txns.length, labaAda: false };
    txns.forEach(function (t) {
      semua.omset += L.angka(t.total); semua.laba += L.angka(t.laba);
      if (t.labaAda) semua.labaAda = true;
    });
    el("lap-omset").textContent = L.rupiah(hariIni.omset);
    el("lap-laba").textContent = hariIni.labaAda ? L.rupiah(hariIni.laba) : "—";
    el("lap-jumlah").textContent = hariIni.jumlah + " transaksi";
    /* v1.7.7 — omset hari ini dipisah Tunai vs QRIS. */
    var met = L.ringkasanMetode(txns, L.tanggalHariIni());
    var elMet = el("lap-metode");
    if (elMet) elMet.textContent = "💵 Tunai " + L.rupiah(met.tunaiOmset) + " • 📱 QRIS " + L.rupiah(met.qrisOmset) + " • 🏦 Transfer " + L.rupiah(met.transferOmset);
    el("lap-omset-semua").textContent = L.rupiah(semua.omset);
    el("lap-laba-semua").textContent = semua.labaAda ? L.rupiah(semua.laba) : "—";
    el("lap-jumlah-semua").textContent = semua.jumlah + " transaksi";
    var menipis = products.filter(function (p) { return L.stokMenipis(p); });
    el("lap-stok-menipis").textContent = menipis.length
      ? menipis.map(function (p) { return p.nama + " (" + L.formatQty(p.stok) + " " + L.satuanLabel(p) + ")"; }).join(", ")
      : "Tidak ada";
    /* v1.5 — Produk Terlaris top 5 (sepanjang waktu; kalau baru 2 yang
       pernah terjual, tampilkan 2 saja) + Rekap Harian. */
    var terlaris = L.produkTerlaris(txns);
    var wadahT = el("lap-terlaris");
    if (wadahT) {
      wadahT.innerHTML = terlaris.length
        ? terlaris.map(function (t, i) {
            return '<div class="baris-rekap"><span>' + (i + 1) + ". " + esc(t.nama) + "</span><b>"
              + L.formatQty(t.qty) + " terjual • " + L.rupiah(t.total) + "</b></div>";
          }).join("")
        : '<p class="kosong">Belum ada yang terjual.</p>';
    }
    var rekap = L.rekapHarian(txns);
    var wadahR = el("lap-rekap");
    if (wadahR) {
      /* v1.8.3 — baris tanggal bisa diketuk: detail hari itu terbuka
         tepat di bawah barisnya; satu tanggal terbuka dalam satu waktu;
         ketuk lagi menutup. Tanggal tampil rapi ("26 Nov 2026"). */
      if (!rekap.length) {
        wadahR.innerHTML = '<p class="kosong">Belum ada transaksi.</p>';
      } else {
        wadahR.innerHTML = rekap.map(function (r) {
          var buka = rekapTerbuka === r.tanggal;
          var baris = '<button type="button" class="baris-rekap baris-rekap-tombol' + (buka ? " terbuka" : "")
            + '" data-tanggal="' + esc(r.tanggal) + '"><span>📅 ' + esc(L.formatTanggalRapi(r.tanggal)) + " • " + r.jumlah + ' transaksi</span><b>'
            + L.rupiah(r.omset) + (r.labaAda ? " • Laba " + L.rupiah(r.laba) : "") + "</b><span>" + (buka ? "⌄" : "›") + "</span></button>";
          if (buka) baris += htmlDetailHari(r);
          return baris;
        }).join("");
        pasangKlikRekap(wadahR);
      }
    }
    if (metodeLihat) renderDetailMetode();
  }

  /* ---------- mulai ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    muat();
    muatLisensi();
    terapkanLisensi();
    /* v1.4 — printer Bluetooth */
    muatPrinter();
    perbaruiStatusPrinter();
    /* v1.7.7 — gambar QRIS warung */
    muatQris();
    tampilkanPratinjauQris();
    /* v2.0.5 — rekening bank warung (Transfer Bank) */
    muatRekening();
    tampilkanRekening();
    /* v1.9.3 — nama + logo warung + kontrol mic */
    muatWarung();
    muatMic();
    terapkanWarung();
    terapkanMic();
    ["kasir", "produk", "riwayat", "laporan", "kasbon"].forEach(function (t) {
      el("nav-" + t).addEventListener("click", function () { pindahTab(t); });
      /* v2.0.9 — rel menu desktop (>= 900px) memanggil pindahTab yang
         sama seperti nav bawah. */
      var r = el("rel-" + t);
      if (r) r.addEventListener("click", function () { pindahTab(t); });
    });
    el("btn-pengaturan").addEventListener("click", function () { pindahTab("pengaturan"); });
    /* v2.0.9 — rel Pengaturan, seperti roda gigi di kepala. */
    var rp = el("rel-pengaturan");
    if (rp) rp.addEventListener("click", function () { pindahTab("pengaturan"); });
    /* v2.0.0 — cari produk kini di tab Kasir (grid satu layar). */
    el("cari-kasir").addEventListener("input", function () {
      gridCari = this.value;
      renderGridKasir();
    });
    /* v1.8.6 — SATU mic mengambang (ganti 4 tombol mic tetap v1.8.5).
       v2.0.0 — ketuk memicu suara; seret memindahkan mic (klik
       sesudah seret diabaikan supaya suara tidak ikut jalan). */
    el("mic-mengambang").addEventListener("click", function () { if (!micAbaikanKlik) mulaiSuara(); });
    el("mic-mengambang").addEventListener("pointerdown", micMulaiSeret);
    el("mic-mengambang").addEventListener("pointermove", micGerakSeret);
    el("mic-mengambang").addEventListener("pointerup", micAkhirSeret);
    el("mic-mengambang").addEventListener("pointercancel", function () { micSeret = null; });
    /* v2.0.0 — sesudah gulir berhenti, pastikan mic tidak menutupi
       baris Total (mic fixed, baris Total bergerak saat digulir). */
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("scroll", micHindariTotalTertunda, { capture: true, passive: true });
    }
    /* v2.0.3 — bar bayar nempel: ukur nav + pasang tepi bawah bar (sekali
       saat mulai; resize/keyboard memanggilnya lagi, lihat di bawah). */
    aturBarBayar();
    /* v2.0.0 — ketuk kartu animasi sukses = tutup lebih cepat
       (latar overlay tidak menangkap ketuk; kasir bisa langsung
       jualan lagi tanpa menunggu 1 detik). */
    el("anim-sukses-kartu").addEventListener("click", sembunyiAnimSukses);
    /* v1.8.8 — KETUK-SATU-KALI: catat kolom suara terakhir yang diketuk
       + klik sebagai jaring pengaman; focusin tetap cadangan.
       Hanya kolom di SUARA_KOLOM_KE_TARGET yang dicatat — mengetuk
       kolom lain (mis. Diskon, yang dikecualikan dari suara) tidak
       mengubah target mic.
       v2.0.0 — KETUK SAJA: fokus + catat target baru terjadi di
       pointerup BILA itu ketuk (lihat ketukKolomAkhir); pointerdown
       hanya mencatat awal gestur, supaya gulir tidak membuka kolom. */
    /* v2.0.4 — umpan tekan untuk SEMUA tombol (didaftarkan SEBELUM
       ketukKolomAwal supaya di harness uji DOM — yang menyimpan satu
       pendengar per tipe — ketukKolomAwal tetap yang terakhir dan uji
       suara lama tidak berubah; di browser sungguhan keduanya jalan). */
    document.addEventListener("pointerdown", tekanDokumenAwal, true);
    document.addEventListener("pointerup", tekanAkhir, true);
    document.addEventListener("pointercancel", tekanAkhir, true);
    document.addEventListener("pointerdown", ketukKolomAwal, true);
    document.addEventListener("pointermove", ketukKolomGerak, true);
    document.addEventListener("pointerup", ketukKolomAkhir, true);
    document.addEventListener("pointercancel", function () { ketukKolomTunda = null; }, true);
    document.addEventListener("click", suaraCatatDariKetuk);
    document.addEventListener("focusin", function (e) {
      var id = e && e.target && e.target.id;
      suaraCatatKolom(id);
      /* v1.9.0 — ketuk-gulir: badan ditandai keyboard-buka (tombol
         nempel jadi statis — CSS). v1.9.1: mic selalu tampil
         transparan, tidak lagi disembunyikan. v1.9.2: gulir kolom
         yang difokuskan TIDAK lagi langsung + tengah — digulir
         SEKALI, tertunda 300 ms, nearest (lihat
         gulirKolomKeTampilan). Berlaku untuk SEMUA kolom ketik,
         bukan hanya target suara (mis. Kode Promo, wa-nomor). */
      if (e && e.target) tandaiKeyboardBuka(e.target);
    });
    document.addEventListener("focusout", function () {
      tandaiKeyboardTutup();
    });
    /* v1.9.2 — keyboard naik/turun mengubah tinggi viewport
       (adjustResize): gulir ulang kolom aktif sesudah viewport
       stabil, lewat debounce yang sama (bukan gulir baru). Dijaga
       typeof supaya aman bila window tanpa addEventListener
       (harness uji DOM lama). */
    if (typeof window !== "undefined" && window.addEventListener) {
      window.addEventListener("resize", function () {
        /* v2.0.3 — viewport berubah (keyboard naik/turun): bar bayar ikut
           naik ke atas keyboard + ukur ulang nav. */
        aturBarBayar();
        var aktif = document.activeElement;
        if (!aktif) return;
        /* v2.0.2 — kolom bayar/promo: gulir Total ikut kelihatan,
           bukan hanya kolomnya (gulirBayarKeTampilan). */
        if (aktif.id === "bayar" || aktif.id === "kode-promo") gulirBayarKeTampilan();
        else if (kolomBisaDiketik(aktif)) gulirKolomKeTampilan(aktif);
      });
    }
    el("btn-scan").addEventListener("click", function () { bukaScan("kasir"); });
    el("btn-tutup-scan").addEventListener("click", tutupScan);
    /* v1.7.7 — tombol lampu flash di modal scan */
    el("btn-flash").addEventListener("click", toggleFlash);
    /* v1.7.7 — pilihan pembayaran Tunai / QRIS di kasir.
       v2.0.5 — ditambah Transfer Bank (tiga pilihan, sama besar). */
    el("btn-metode-tunai").addEventListener("click", function () { pilihMetode("tunai"); });
    el("btn-metode-qris").addEventListener("click", function () { pilihMetode("qris"); });
    el("btn-metode-transfer").addEventListener("click", function () { pilihMetode("transfer"); });
    /* v1.7.7 — gambar QRIS warung (Pengaturan > Pembayaran QRIS) */
    el("qris-file").addEventListener("change", function () { bacaQris(this.files && this.files[0]); this.value = ""; });
    el("btn-hapus-qris").addEventListener("click", hapusQris);
    /* v2.0.5 — rekening bank warung (Pengaturan > Rekening Bank) */
    el("btn-simpan-rekening").addEventListener("click", simpanRekeningDariForm);
    el("btn-hapus-rekening").addEventListener("click", hapusRekening);
    /* v1.7.8 — potong gambar persegi (crop) */
    el("crop-viewport").addEventListener("pointerdown", cropMulaiSeret);
    el("crop-viewport").addEventListener("pointermove", cropGerakSeret);
    el("crop-viewport").addEventListener("pointerup", cropAkhirSeret);
    el("crop-viewport").addEventListener("pointercancel", cropAkhirSeret);
    el("btn-crop-kecil").addEventListener("click", function () { cropZoom(0.8); });
    el("btn-crop-besar").addEventListener("click", function () { cropZoom(1.25); });
    el("btn-crop-potong").addEventListener("click", terapkanCrop);
    el("btn-crop-batal").addEventListener("click", tutupCrop);
    /* v1.7.8 — QRIS layar penuh */
    el("qris-gambar-kasir").addEventListener("click", bukaQrisFullscreen);
    el("btn-qris-full-simpan").addEventListener("click", function () { tutupQrisFullscreen(); simpanTransaksi(); });
    el("btn-qris-full-tutup").addEventListener("click", tutupQrisFullscreen);
    /* v1.4-test2 — tombol dialog konfirmasi keluar */
    el("dlg-ya").addEventListener("click", function () { dlgKlik(true); });
    el("dlg-batal").addEventListener("click", function () { dlgKlik(false); });
    el("btn-scan-barcode").addEventListener("click", function () { bukaScan("produk"); });
    el("btn-tambah-barcode").addEventListener("click", function () {
      tambahBarcodeForm(el("f-barcode").value);
    });
    el("btn-sambung-baru").addEventListener("click", sambungProdukBaru);
    el("btn-sambung-batal").addEventListener("click", tutupPanelSambung);
    el("btn-kirim-wa").addEventListener("click", kirimStrukWa);
    /* v1.4 — cetak struk sesudah bayar (Bluetooth bila ada, bila tidak dialog print sistem) */
    el("btn-cetak-struk").addEventListener("click", cetakStrukTerakhir);
    /* v2.0.2 — keluar struk: tombol Tutup di bawah panel lewat
       tutupStruk() yang sama. v2.0.8 — tombol ✕ di kepala panel
       DIHAPUS. v2.0.9 — tombol kembali + pindah tab TIDAK lagi
       menutup struk (hanya Cetak sesudah print + Tutup). */
    el("btn-tutup-struk").addEventListener("click", tutupStruk);
    el("bayar").addEventListener("input", function () { formatInputUang(this); renderKeranjang(); });
    /* v2.0.2 — kolom Kode Promo di keranjang: cocok = potongan langsung
       diterapkan (Total berkurang saat mengetik); tidak cocok = toast
       "Kode promo tidak dikenal" saat kolom ditinggalkan (change),
       supaya tidak berisik tiap ketikan. Nilai ditampilkan
       ternormalisasi (huruf besar, tanpa spasi). */
    el("kode-promo").addEventListener("input", function () {
      terapkanKodePromo(false);
      renderKeranjang();
    });
    el("kode-promo").addEventListener("change", function () {
      this.value = L.normalisasiKodePromo(this.value);
      terapkanKodePromo(true);
      renderKeranjang();
    });
    /* v1.6 — format ribuan di form produk (harga + modal) */
    el("f-harga").addEventListener("input", function () { formatInputUang(this); });
    el("f-hpp").addEventListener("input", function () { formatInputUang(this); });
    /* v2.0.2 — keyboard tidak menutupi kolom + Total + Kembalian:
       sesudah fokus ke kolom bayar/promo, gulir kartu keranjang
       supaya baris Total utuh kelihatan (gulirBayarKeTampilan,
       debounce 300 ms; resize/keyboard naik memanggilnya juga). */
    ["bayar", "kode-promo"].forEach(function (id) {
      el(id).addEventListener("focus", function () { gulirBayarKeTampilan(); });
    });
    el("btn-simpan").addEventListener("click", simpanTransaksi);
    /* v2.0.4 — tombol bar "Bayar" membuka halaman transaksi; tombol
       "‹ Produk" di halaman transaksi kembali ke layar produk. */
    el("btn-buka-transaksi").addEventListener("click", bukaTransaksi);
    el("btn-kembali-produk").addEventListener("click", tutupTransaksi);
    el("btn-bersihkan").addEventListener("click", function () {
      cart = [];
      var kp = el("kode-promo");
      if (kp) kp.value = "";
      promoAktif = null;
      el("bayar").value = ""; renderKeranjang(); renderGridKasir();   /* v2.0.4 — bersihkan ikut menghilangkan stepper di tile */
      /* v1.7.7 — keranjang dibersihkan = transaksi baru = kembali ke Tunai. */
      resetMetode();
    });
    el("btn-jml-masuk").addEventListener("click", masukkanJumlah);
    el("btn-jml-batal").addEventListener("click", tutupPanelJumlah);
    el("btn-simpan-produk").addEventListener("click", simpanProdukForm);
    el("btn-batal-edit").addEventListener("click", function () { editId = null; isiForm(null); });
    /* v1.4 — foto produk */
    /* v1.8.4 — tombol Pilih Foto memicu input file yang disembunyikan. */
    el("btn-pilih-foto").addEventListener("click", function () { el("f-foto").click(); });
    el("f-foto").addEventListener("change", function () {
      formFotoNama = (this.files && this.files[0]) ? this.files[0].name : null;
      bacaFoto(this.files && this.files[0]);
    });
    el("btn-hapus-foto").addEventListener("click", function () {
      formFoto = null;
      formFotoNama = null; /* v1.8.4 */
      el("f-foto").value = "";
      tampilkanPratinjauFoto();
    });
    /* v1.4 — kode barcode internal (KSR-0001, ...) */
    el("btn-buat-kode-internal").addEventListener("click", function () {
      tambahBarcodeForm(L.buatKodeInternal(products));
      toast("Kode internal ditambahkan");
    });
    /* v1.4 — cetak label barcode */
    el("btn-jalankan-cetak").addEventListener("click", jalankanCetak);
    el("btn-tutup-cetak").addEventListener("click", function () { el("cetak-modal").style.display = "none"; });
    /* v1.4 — kunci lisensi */
    el("btn-aktifkan-kode").addEventListener("click", aktifkanKode);
    el("kunci-kode").addEventListener("keydown", function (e) { if (e.key === "Enter") aktifkanKode(); });
    /* v1.8.1 — pindah ke perangkat ini (layar kunci) */
    el("btn-pindah-tampil").addEventListener("click", function () { tampilkanPindah(el("btn-pindah-tampil"), el("pindah-bungkus"), el("kunci-pindah-email")); });
    el("btn-pindah-perangkat").addEventListener("click", pindahPerangkatKunci);
    el("kunci-pindah-email").addEventListener("keydown", function (e) { if (e.key === "Enter") pindahPerangkatKunci(); });
    /* v1.8.0 — lupa kode: kirim ulang kode ke email pembeli */
    el("btn-lupa-kode").addEventListener("click", tampilkanLupaKode);
    el("btn-kirim-ulang").addEventListener("click", kirimUlangKode);
    el("kunci-lupa-email").addEventListener("keydown", function (e) { if (e.key === "Enter") kirimUlangKode(); });
    /* v1.7.3 — masukkan kode dari kartu Lisensi di Pengaturan (URL
       database hardcode; kolom URL dihapus atas perintah ARIFIN). */
    el("btn-aktifkan-kode-pengaturan").addEventListener("click", aktifkanKodePengaturan);
    el("lisensi-kode").addEventListener("keydown", function (e) { if (e.key === "Enter") aktifkanKodePengaturan(); });
    /* v1.8.1 — pindah ke perangkat ini (kartu Lisensi) */
    el("btn-pindah-tampil-pengaturan").addEventListener("click", function () { tampilkanPindah(el("btn-pindah-tampil-pengaturan"), el("lisensi-pindah-bungkus"), el("lisensi-pindah-email")); });
    el("btn-pindah-perangkat-pengaturan").addEventListener("click", pindahPerangkatPengaturan);
    el("lisensi-pindah-email").addEventListener("keydown", function (e) { if (e.key === "Enter") pindahPerangkatPengaturan(); });
    /* v1.8.0 — keluar dari perangkat ini (hanya bila berlisensi kode) */
    el("btn-keluar-perangkat").addEventListener("click", tampilkanModalKeluar);
    el("btn-keluar-ya").addEventListener("click", jalankanKeluar);
    el("btn-keluar-batal").addEventListener("click", tutupModalKeluar);
    /* v1.7.3 — spanduk masa percobaan bisa diketuk: buka Pengaturan,
       halaman detail Lisensi, fokus ke kolom masukkan kode.
       (v2.0.2 — Pengaturan gaya WhatsApp: kartu Lisensi kini di dalam
       detail, jadi dibuka lewat bukaPengaturanDetail.) */
    el("trial-banner").addEventListener("click", function () {
      pindahTab("pengaturan");
      bukaPengaturanDetail("lisensi");
      var kode = el("lisensi-kode");
      if (kode && kode.focus) kode.focus();
    });
    /* v2.0.2 — Pengaturan gaya WhatsApp: baris menu -> halaman detailnya;
       tombol "‹ Pengaturan" di tiap detail -> kembali ke daftar. */
    PENGATURAN_DETAIL.forEach(function (n) {
      var baris = el("pengaturan-baris-" + n);
      if (baris) baris.addEventListener("click", function () { bukaPengaturanDetail(n); });
      var kembali = el("pengaturan-kembali-" + n);
      if (kembali) kembali.addEventListener("click", tutupPengaturanDetail);
    });
    /* v1.4 — printer Bluetooth (Pengaturan > Printer) */
    el("btn-cari-printer").addEventListener("click", cariPrinter);
    el("btn-cetak-tes").addEventListener("click", cetakTesPrinter);
    el("btn-lupakan-printer").addEventListener("click", lupakanPrinter);
    /* v1.5 — layar sambutan (trial mulai hanya sesudah tombol diketuk) */
    el("btn-sambutan-trial").addEventListener("click", mulaiTrial);
    el("btn-sambutan-kode").addEventListener("click", function () { tampilkanLayarKunci(true); });
    /* v1.9.0 — langganan bulanan: pilihan ketiga di layar sambutan. */
    el("btn-sambutan-langganan").addEventListener("click", function () { bukaTautanLuar(tautanLangganan()); });
    el("btn-kunci-kembali").addEventListener("click", function () { sembunyikanLayarKunci(); terapkanLisensi(); });
    /* v1.5 — cadangan data + ekspor rekap CSV (Pengaturan > Cadangan Data) */
    el("btn-backup-buat").addEventListener("click", buatCadangan);
    el("btn-ekspor-csv").addEventListener("click", eksporRekapCsv);
    el("btn-backup-pulihkan").addEventListener("click", function () { el("file-pulihkan").click(); });
    /* v1.7 — hapus transaksi (modal 3 pilihan) + ingat cadangan 30 hari */
    el("btn-hapus-simpan").addEventListener("click", function () {
      var i = hapusIdx; tutupModalHapus();
      if (i == null) return;
      buatCadangan();   /* cadangan dibuat SEBELUM dihapus, jadi berisi transaksi itu */
      lakukanHapus(i);
    });
    el("btn-hapus-ya").addEventListener("click", function () {
      var i = hapusIdx; tutupModalHapus();
      if (i == null) return;
      lakukanHapus(i);
    });
    el("btn-hapus-batal").addEventListener("click", tutupModalHapus);
    el("btn-cadangan-ya").addEventListener("click", function () { tutupModalCadangan(); buatCadangan(); });
    el("btn-cadangan-nanti").addEventListener("click", tutupModalCadangan);
    /* v1.7.4 — pemberitahuan update (dialog "Ada versi baru") */
    el("btn-update-unduh").addEventListener("click", function () { var t = updateTautan; tutupDialogUpdate(); if (t) bukaTautanLuar(t); });
    el("btn-update-nanti").addEventListener("click", tutupDialogUpdate);
    /* v1.8.3 — tampilan Tunai/QRIS: tombol kembali + hapus semua data */
    el("btn-metode-kembali").addEventListener("click", tutupDetailMetode);
    el("btn-hapus-data").addEventListener("click", hapusSemuaData);
    /* v1.7.5 — pilihan cetak eksplisit (PDF vs Printer Bluetooth) */
    el("btn-cetak-pilih-pdf").addEventListener("click", cetakPilihPdf);
    el("btn-cetak-pilih-bt").addEventListener("click", cetakPilihBluetooth);
    el("btn-cetak-pilih-batal").addEventListener("click", tutupDialogPilihCetak);
    el("btn-riwayat-lebih").addEventListener("click", function () {
      riwayatBatas += RIWAYAT_TAMBAH;
      renderRiwayat();
    });
    perbaruiTeksCadanganTerakhir();
    el("file-pulihkan").addEventListener("change", function () {
      pulihkanDariBerkas(this.files && this.files[0]);
      this.value = "";
    });
    /* v1.5 — kasbon */
    el("btn-tambah-kasbon").addEventListener("click", tambahKasbonForm);
    /* ukuran huruf: terapkan pilihan tersimpan, lalu dengarkan perubahan */
    var hurufTersimpan = "normal";
    try { hurufTersimpan = localStorage.getItem(KEY_HURUF) || "normal"; } catch (e) {}
    terapkanHuruf(hurufTersimpan);
    var radios = document.querySelectorAll('input[name="huruf"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener("change", function () { terapkanHuruf(this.value); });
    }
    /* v2.0.2 — ukuran kolom produk: terapkan pilihan tersimpan
       (bawaan Sedang sejak v2.0.4), lalu dengarkan perubahan (langsung berlaku). */
    var ukuranTersimpan = "sedang";
    try { ukuranTersimpan = localStorage.getItem(KEY_UKURAN_KOLOM) || "sedang"; } catch (e) {}
    terapkanUkuranKolom(ukuranTersimpan);
    var radioKolom = document.querySelectorAll('input[name="ukuran-kolom"]');
    for (var i = 0; i < radioKolom.length; i++) {
      radioKolom[i].addEventListener("change", function () { terapkanUkuranKolom(this.value); });
    }
    /* v2.0.2 — Pengaturan gaya WhatsApp: mulai dari daftar menu
       (bukan detail); menormalkan tampilan walau HTML berubah. */
    tutupPengaturanDetail();
    /* v2.0.2 — kode promo: muat daftar tersimpan + tampilkan di
       Pengaturan; tambah kode baru dari form. */
    muatPromo();
    renderPromo();
    el("promo-diskon-baru").addEventListener("input", function () { formatInputUang(this); });
    el("btn-promo-tambah").addEventListener("click", function () {
      var kodeInp = el("promo-kode-baru");
      var diskonInp = el("promo-diskon-baru");
      var hasil = L.tambahPromo(daftarPromo, kodeInp ? kodeInp.value : "", diskonInp ? L.bacaUang(diskonInp.value) : 0);
      if (!hasil.ok) { toast(hasil.pesan); return; }
      daftarPromo = hasil.daftar;
      simpanPromo();
      renderPromo();
      if (kodeInp) kodeInp.value = "";
      if (diskonInp) diskonInp.value = "";
      toast(hasil.pesan);
    });
    /* v1.9.3 — nama warung: ketik langsung tersimpan + tampil di header */
    el("warung-nama").addEventListener("input", function () {
      warungNama = this.value;
      simpanWarung();
      terapkanWarung();
    });
    el("btn-ganti-logo").addEventListener("click", function () { el("logo-file").click(); });
    el("logo-file").addEventListener("change", function () {
      bacaLogo(this.files && this.files[0]);
      this.value = "";
    });
    el("btn-hapus-logo").addEventListener("click", hapusLogo);
    /* v1.9.3 — kontrol mic: tampil/sembunyi + transparansi */
    el("mic-tampil").addEventListener("change", function () {
      micTampil = !!this.checked;
      simpanMic();
      terapkanMic();
    });
    el("mic-opacity").addEventListener("change", function () {
      if (MIC_OPACITY_KELAS[this.value]) micOpacity = this.value;
      simpanMic();
      terapkanMic();
    });
    /* haptic: getar halus tiap ketukan tombol (bukan tiap render) */
    document.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("button")) getar();
    });
    isiForm(null);
    renderKasir();
    pindahTab("kasir");
    /* v1.9.0 — ambil tautan listing langganan dari /versi (sekali per buka aplikasi). */
    muatTautanLangganan();
  });

})(typeof window !== "undefined" ? window : this);
