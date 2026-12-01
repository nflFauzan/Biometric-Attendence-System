# Pertanyaan Terbuka

Dokumen ini berisi pertanyaan yang masih membutuhkan konfirmasi sebelum kebutuhan produk, aturan bisnis, arsitektur hardware, dan implementasi sistem difinalisasi.

**Aturan pengelolaan:**

- Jangan mengisi jawaban berdasarkan asumsi developer.
- Setelah pertanyaan dijawab, pindahkan keputusan ke dokumen terkait dan perbarui `keputusan.md` jika jawabannya menetapkan atau mengubah keputusan.
- Hapus pertanyaan dari daftar terbuka hanya setelah jawabannya dikonfirmasi.
- Pertanyaan yang menghalangi akurasi payroll atau integrasi hardware harus diselesaikan sebelum modul terkait dinyatakan siap produksi.

## 1. Aturan Kerja dan Absensi

### Q-001. Kalender hari kerja

- Apakah hari kerja resmi perusahaan adalah Senin–Sabtu?
- Apakah hari Minggu merupakan hari libur rutin?
- Apakah ada perbedaan kalender kerja antara supir, kenek, dan karyawan lainnya?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Staf Senin–Sabtu (hadir penuh September = 26 hari, Minggu ditandai merah). Supir dan kenek memakai 7 kolom hari Sabtu–Jumat, dan sebagian masuk hari Minggu. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** penentuan hari kerja, kehadiran, upah harian, dan lembur.

### Q-002. Jam istirahat

**Sebagian dijawab client 2026-10-23 (K-110):** istirahat 12.00–13.00 dan dikurangkan dari jam kerja, sehingga 08.00–17.00 menjadi 8 jam. Masuk 09.00 terhitung 7 jam. **Masih terbuka:** perlakuan istirahat saat bekerja di hari libur.

- Jam berapa waktu istirahat dimulai dan berakhir?
- Apakah waktu istirahat selalu sama atau dapat berubah?
- Apakah durasi istirahat dikurangi dari durasi kerja dan perhitungan lembur?
- Bagaimana perlakuan istirahat jika karyawan bekerja di hari libur?

**Dampak:** perhitungan durasi kerja dan lembur.

### Q-003. Toleransi keterlambatan dan pulang lebih awal

- Berapa menit toleransi keterlambatan?
- Apakah keterlambatan dihitung per menit, dibulatkan, atau menggunakan rentang tertentu?
- Apakah pulang lebih awal memiliki toleransi?
- Apakah keterlambatan atau pulang lebih awal langsung mengurangi upah, atau hanya menjadi informasi untuk verifikasi?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Staf rata-rata scan masuk sekitar 07:30 dan tidak ada kolom terlambat di laporan mana pun, jadi keterlambatan tampaknya tidak memotong gaji. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** status kehadiran dan perhitungan penghasilan.

### Q-004. Scan tidak lengkap atau tidak normal

- Bagaimana jika karyawan lupa scan masuk atau scan pulang?
- Bagaimana jika karyawan melakukan beberapa scan dalam satu hari?
- Bagaimana jika urutan scan tidak normal?
- Siapa yang berwenang memperbaiki absensi dan apakah diperlukan persetujuan?
- Apakah koreksi harus disertai bukti atau alasan tertentu?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Satu scan saja (21:27) membuat hari itu awalnya dianggap tidak masuk, lalu dikoreksi tangan menjadi hadir oleh penyusun rekap. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** validitas absensi dan akurasi payroll.

### Q-005. Hari libur dan kerja di luar jadwal

- Apakah bekerja pada hari Minggu atau hari libur nasional dihitung sebagai lembur?
- Apakah tarif lembur berbeda pada hari libur?
- Apakah ada jadwal kerja khusus yang berbeda dari jadwal normal pukul 08.00–17.00?
- Apakah aturan lembur setelah pukul 17.00 berlaku untuk semua kategori karyawan?

**Catatan:** batas awal lembur setelah pukul 17.00 sudah disepakati. Pertanyaan ini hanya mengenai pengecualian dan perlakuan khusus.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Supir yang masuk hari Minggu dibayar upah harian biasa dan lemburnya memakai tarif per jam yang sama; tidak terlihat tarif khusus. Perlakuan hari libur nasional belum terlihat. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** perhitungan lembur dan tarif yang berlaku.

## 2. Penggajian dan Potongan

### Q-006. Batas periode penggajian

- Periode mingguan supir/kenek dimulai dan berakhir pada hari apa?
- Periode bulanan dimulai dan berakhir pada tanggal berapa?
- Bagaimana menangani hari terakhir periode yang jatuh pada hari libur?
- Kapan batas waktu data absensi, lembur, bonus, dan piutang harus masuk agar dihitung dalam periode tersebut?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Mingguan Sabtu–Jumat dengan nomor "Minggu ke-N" (judul "26 Sep–03 Okt" mencakup 8 tanggal untuk 7 kolom); bulanan mengikuti bulan kalender dan dana diajukan tanggal 1 bulan berikutnya. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** penentuan data yang masuk ke setiap payroll.

### Q-007. Aturan upah harian dan gaji pokok

- Untuk karyawan bulanan, bagaimana upah harian dihitung dan dalam kondisi apa upah tersebut dibayarkan?
- Apakah upah harian diberikan berdasarkan kehadiran aktual, jenis tugas, atau ketentuan lain?
- Bagaimana hubungan antara gaji pokok, upah harian, dan jumlah hari hadir?
- Apakah ada batas minimum atau maksimum hari yang diperhitungkan dalam satu periode?

**Catatan:** gaji pokok dan upah harian sudah disepakati sebagai komponen terpisah untuk karyawan bulanan. Formula lengkapnya masih perlu dikonfirmasi.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Gaji pokok staf dibayar penuh walau hadir 21 atau 23 dari 26 hari; ketidakhadiran hanya mengurangi Onsite (hari hadir × 40.000). Supir dan kenek tidak punya gaji pokok; upah harian berbeda per orang (60.000–125.000). Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** formula gaji dan pencegahan pembayaran ganda.

### Q-008. Pembulatan dan presisi

- Apakah nominal rupiah dibulatkan ke rupiah penuh atau mengikuti aturan lain?
- Bagaimana durasi lembur dihitung: per menit, per interval tertentu, atau dibulatkan?
- Jika hasil perhitungan mengandung pecahan rupiah, kapan pembulatan dilakukan?
- Apakah nominal dibulatkan pada setiap komponen atau hanya pada total akhir?

**Contoh:** apabila perhitungan lembur menghasilkan Rp9.333,33, berapa nominal yang harus ditampilkan dan dibayarkan?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Jam lembur dalam satuan 0,5 jam dan semua nominal rupiah bulat, tetapi cara membulatkan dari jam scan tidak konsisten (Q-040). Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** konsistensi hasil payroll dan rekonsiliasi laporan.

### Q-009. Tarif lembur

- Berapa tarif lembur yang berlaku untuk setiap jenis karyawan?
- Apakah tarif berbeda untuk supir, kenek, dan karyawan lainnya?
- Apakah ada tarif khusus untuk hari libur atau jenis pekerjaan tertentu?
- Apakah lembur dihitung berdasarkan durasi aktual atau terdapat aturan minimum durasi?
- Siapa yang berwenang menetapkan dan mengubah tarif tersebut?

**Catatan:** batas mulai lembur setelah pukul 17.00 sudah disepakati. Tarif dan pengecualiannya belum seluruhnya dikonfirmasi.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Tarif flat per jam ditetapkan per orang (14.000 atau 10.000), tanpa pengali hari Minggu. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** perhitungan nominal lembur.

### Q-010. BPJS, pajak, dan potongan lainnya

- Apakah BPJS Kesehatan dan BPJS Ketenagakerjaan termasuk dalam ruang lingkup versi pertama?
- Jika ya, komponen dan tarif apa yang digunakan, serta siapa yang menanggung masing-masing komponen?
- Apakah PPh 21 perlu dihitung otomatis?
- Apakah terdapat potongan tetap atau potongan lain yang perlu dicatat?
- Apakah potongan tersebut mengurangi penghasilan bruto atau dihitung melalui mekanisme lain?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Tidak ada kolom BPJS maupun PPh di dokumen mana pun. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** gaji bersih dan kelengkapan perhitungan payroll.

### Q-011. Piutang atau kasbon

- Apakah pelunasan piutang harus sekaligus atau dapat dicicil?
- Siapa yang menentukan nominal potongan setiap periode?
- Apakah terdapat batas maksimum potongan terhadap penghasilan karyawan?
- Apakah transaksi piutang memerlukan persetujuan Owner atau HR/Finance?
- Bagaimana menangani pembatalan transaksi atau koreksi potongan yang sudah masuk ke payroll final?

**Catatan:** pencatatan piutang menggunakan ledger transaksi sudah disepakati. Kebijakan pembayaran dan pemotongannya masih perlu dikonfirmasi.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Dipotong dengan cicilan bernominal bulat (50.000–500.000) yang ditentukan per periode. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** saldo piutang dan nominal gaji bersih.

### Q-012. Bonus

- Apakah bonus berlaku untuk seluruh kategori karyawan atau hanya karyawan tertentu?
- Apakah bonus dapat diberikan beberapa kali dalam satu periode?
- Apakah bonus harus ditetapkan sebelum payroll dihitung atau dapat ditambahkan saat review?
- Apakah perubahan bonus memerlukan alasan atau persetujuan tambahan?

**Catatan:** bonus merupakan komponen terpisah dan nominalnya ditentukan Owner. Formula bonus otomatis tidak termasuk rancangan awal.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Laporan mingguan supir/kenek memiliki kolom Insentif yang masih kosong. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** pengelolaan komponen bonus dan proses finalisasi payroll.

### Q-013. Izin, sakit, dan cuti

**Sebagian dijawab sementara 2026-10-13 oleh pengguna (Fase 4):** jenis izin diatur Owner sebagai master data (K-070), pengajuan hari penuh (K-071), tanpa kuota dulu (K-072), karyawan mengajukan sendiri dan Owner/HR bisa mencatat atas nama karyawan, persetujuan oleh Owner/HR (K-073), wajib surat diatur per jenis (K-077). **Masih terbuka:** daftar jenis dan kuota yang sebenarnya, jenis mana yang wajib surat, dampak tiap jenis ke upah harian/gaji (kolom "dibayar" sudah ada, belum dipakai), izin per jam, dan kebijakan izin mendadak/mangkir.

- Apa saja jenis izin, sakit, dan cuti yang perlu tersedia?
- Apakah masing-masing jenis memiliki kuota atau batas tertentu?
- Siapa yang berhak menyetujui pengajuan?
- Apakah diperlukan dokumen pendukung?
- Bagaimana masing-masing jenis ketidakhadiran memengaruhi upah harian dan gaji pokok?
- Apakah terdapat kebijakan khusus untuk izin mendadak atau ketidakhadiran tanpa pemberitahuan?

**Penyetuju dijawab client 2026-10-23 (K-109) dan diimplementasikan 2026-10-24 (K-113 sampai K-117):** jenis yang ditandai Owner (Cuti dan Sakit) butuh persetujuan HR/Finance lalu Owner; jenis lain satu persetujuan. Pertanyaan "Siapa yang berhak menyetujui pengajuan?" dan "Apakah diperlukan dokumen pendukung?" (diatur per jenis, K-077) sudah terjawab. Bentuk surat dirancang Claude dan diganti bila client mengirim templat.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Ketidakhadiran hanya ditandai sel merah, tanpa pembeda izin, sakit, atau alpa. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** status kehadiran dan komponen penggajian.

## 3. Finalisasi dan Koreksi Payroll

### Q-014. Otorisasi pembukaan kembali periode final

- Siapa yang boleh membuka kembali payroll yang sudah final: Owner saja atau HR/Finance dengan izin tertentu?
- Apakah pembukaan kembali memerlukan alasan wajib?
- Apakah diperlukan persetujuan Owner sebelum periode dibuka?
- Setelah koreksi dilakukan, siapa yang berwenang memfinalisasi ulang?

**Sebagian dijawab client 2026-10-23 (K-111):** hanya Owner yang mengubah, memfinalkan, dan membuka kembali payroll; HR/Finance hanya melihat dan mereview. Alasan wajib dan persetujuan tambahan masih terbuka.

**Catatan:** pembukaan kembali payroll sudah disepakati sebagai fitur yang diperbolehkan. Tarif historis dan snapshot perhitungan harus tetap terjaga.

**Dampak:** otorisasi, audit, dan pengendalian perubahan payroll.

### Q-015. Prosedur koreksi setelah payroll final

- Jenis data apa yang boleh dikoreksi setelah finalisasi?
- Apakah perubahan harus dihitung ulang seluruhnya atau hanya pada komponen yang terdampak?
- Apakah hasil lama dan hasil baru harus ditampilkan berdampingan?
- Jika gaji sudah dibayarkan, bagaimana selisih hasil koreksi dicatat dan diselesaikan?
- Apakah koreksi menghasilkan penyesuaian pada periode berikutnya atau pembayaran/pengembalian terpisah?

**Dampak:** konsistensi histori penggajian dan penanganan selisih pembayaran.

## 4. Pengguna dan Hak Akses

### Q-016. Hak akses karyawan

**Sebagian dijawab 2026-10-13:** karyawan mengajukan izin/cuti sendiri lewat aplikasi dan melihat status pengajuannya (K-073). Melihat riwayat absensi, slip gaji, dan saldo piutang sendiri masih terbuka.

**Riwayat absensi dijawab 2026-10-14:** karyawan melihat absensinya sendiri dan rekan kerja lewat halaman Rekan Kerja (K-083).

**Diubah 2026-10-25 (K-127):** karyawan hanya melihat absensinya sendiri lewat halaman Absensi Saya; daftar rekan kerja dihapus. Slip gaji dan saldo piutang masih terbuka.

- Apakah karyawan boleh melihat riwayat absensi miliknya sendiri?
- Apakah karyawan boleh melihat slip gaji dan rincian komponen penghasilan?
- Apakah karyawan dapat melihat saldo piutang miliknya?
- Apakah karyawan dapat mengajukan izin, cuti, atau koreksi absensi melalui aplikasi?

**Dampak:** ruang lingkup fitur karyawan dan perlindungan data.

### Q-017. Role khusus dan akses per cabang

- Apakah tiga template peran awal—Owner, HR/Finance, dan Karyawan—sudah cukup?
- Apakah Owner perlu dapat membuat role khusus dan mengatur izin setiap fitur?
- Apakah pengguna HR/Finance hanya boleh mengakses cabang tertentu?
- Apakah ada kebutuhan role tambahan, misalnya supervisor atau approver lembur?

**Catatan:** tiga role dasar telah disepakati. Kebutuhan role khusus dan pembatasan akses per cabang belum menjadi keputusan final.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Laporan disiapkan Manager Accounting & Finance lalu disahkan Director atau Direktur Operasional. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** desain permission dan struktur otorisasi backend.

## 5. Hardware dan Integrasi Perangkat

### Q-018. Spesifikasi perangkat fingerprint

- Mikrokontroler dan sensor sidik jari apa yang digunakan?
- Siapa yang bertanggung jawab atas firmware dan perakitan perangkat?
- Apakah tersedia spesifikasi protokol komunikasi dan format data scan?
- Bagaimana perangkat mengidentifikasi karyawan yang berhasil melakukan pemindaian?

**Dijawab sebagian 2026-10-18:**
- Alat rakitan memakai ESP32 DevKit, sensor R307 (menggantikan R503, K-107, meeting 2026-10-23), TFT 2,4" non-touch, RTC DS3231, microSD, dan buzzer (spec pendaftaran sidik jari §1).
- Protokolnya `/device/v1`, dengan mesin yang menghubungi server (K-087, [`protokol-alat-rakitan.md`](./protokol-alat-rakitan.md)).
- Karyawan dikenali lewat satu PIN per karyawan (K-056).
- Masih terbuka: siapa yang menulis dan menyimpan firmware (Q-034).

**Dampak:** desain API, protokol komunikasi, dan integrasi backend.

### Q-019. Penyimpanan dan pencocokan sidik jari

- Apakah template sidik jari disimpan dan dicocokkan di sensor/perangkat atau dikirim ke server?
- Apakah pendaftaran sidik jari dilakukan langsung pada mesin atau dipicu melalui aplikasi web?
- Apakah karyawan harus didaftarkan di setiap mesin cabang?
- Bagaimana proses penonaktifan karyawan dan penghapusan identitas biometrik dari perangkat?
- Bagaimana jika perangkat diganti atau mengalami kerusakan?

**Dijawab sebagian 2026-10-18:**
- Pendaftaran dipicu dari web, dengan persetujuan karyawan yang tercatat sekali (K-091, K-094, K-100).
- Template dicocokkan di sensor dan tidak disimpan server.
- X401 tetap didaftarkan langsung di mesin.
- Penghapusan saat karyawan nonaktif atau keluar: **dijawab 2026-10-18** (K-102). Sidik jari dihapus dari semua alat rakitan saat dinonaktifkan atau setelah tanggal keluar lewat; X401 dihapus langsung di mesin.
- Masih terbuka:
  - apakah sidik jari disalin antar mesin atau didaftar ulang di setiap mesin (bergantung Q-035, Rencana 4);
  - penanganan mesin yang rusak atau diganti.

**Dampak:** arsitektur enrollment, privasi biometrik, dan pengelolaan karyawan.

### Q-020. Offline mode, waktu, dan pengiriman ulang

- Apakah perangkat dapat menyimpan scan ketika internet terputus?
- Berapa kapasitas penyimpanan offline dan berapa lama data dapat ditahan?
- Apakah perangkat memiliki RTC dan bagaimana jamnya disinkronkan?
- Bagaimana perangkat mengirim ulang data yang belum diterima server?
- Apakah setiap scan memiliki ID unik yang tetap sama saat dikirim ulang?
- Bagaimana sistem menangani waktu perangkat yang tidak akurat?

**Dampak:** integritas data, deteksi duplikasi, dan sinkronisasi absensi.

### Q-021. Koneksi antar-cabang dan server

- Apakah setiap cabang memiliki koneksi internet yang stabil?
- Apakah perangkat akan mengirim data melalui Wi-Fi ke server publik atau server lokal?
- Di mana backend dan database akan di-host?
- Apakah perusahaan sudah memiliki domain, server, atau anggaran hosting?
- Siapa yang bertanggung jawab atas pemeliharaan server dan pemantauan perangkat?

**Dampak:** deployment, keamanan komunikasi, dan operasional sistem.

### Q-022. Identitas cabang dan zona waktu

- Apakah setiap karyawan hanya boleh absen pada cabang penempatannya?
- Jika karyawan boleh absen di cabang lain, apakah perlu persetujuan atau alasan?
- Apakah semua cabang menggunakan zona waktu WIB?
- Bagaimana sistem menangani perangkat yang jamnya berbeda dari waktu server?

**Dijawab sebagian 2026-10-20:** cabang yang boleh dipakai diatur per karyawan di web oleh Owner atau HR/Finance. Sidik jari hanya didaftarkan di mesin cabang yang diizinkan; scan dari cabang lain disimpan tetapi tidak masuk rekap sampai ditinjau (K-103). Cara peninjauan scan yang tertahan sudah terjawab di K-106 (halaman Scan Tertahan, keputusan diterima atau diabaikan dengan alasan wajib, tidak berlaku surut). Masih terbuka: zona waktu tiap cabang.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Nama cabang Takka 1, Takka 2, dan Takka Cilong; upah dibagi dan dana diajukan per toko (Q-038). Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** validasi lokasi absensi, rekap cabang, dan akurasi waktu.

## 6. Keamanan dan Perlindungan Data

### Q-023. Kebijakan data biometrik

- Bagaimana perusahaan akan memberi informasi dan memperoleh dasar pemrosesan data biometrik karyawan sesuai ketentuan perlindungan data yang berlaku?
- Data apa yang disimpan: template biometrik, ID pada sensor, atau hanya hasil pencocokan?
- Siapa yang boleh mengakses informasi pemetaan biometrik?
- Berapa lama data disimpan?
- Bagaimana data biometrik dihapus ketika karyawan berhenti atau tidak lagi memerlukan akses?
- Apakah diperlukan prosedur khusus ketika perangkat hilang, rusak, atau diganti?

**Dampak:** keamanan, privasi, retensi, dan tata kelola data biometrik.

### Q-046. Kebijakan keamanan akun (IS-06)

Requirement v0.6 (NFR-SEC-004) menyerahkan nilai rinci kebijakan kata sandi, batas percobaan masuk, dan sesi ke tahap desain. Nilai sementara yang sudah dipakai:

- sesi berakhir setelah 8 jam tidak aktif (K-014);
- 5 kali gagal login berturut-turut → dikunci 15 menit (K-138);
- akun login otomatis ikut nonaktif dan ikut aktif bersama data karyawannya (K-137).

Yang perlu dipastikan dengan client: apakah nilai ini cukup, dan apakah perlu aturan kata sandi minimal (panjang, kombinasi).

**Dampak:** keamanan akun dan kenyamanan login karyawan.

## 7. Branding dan Antarmuka

### Q-024. Aset brand

- Apakah klien dapat memberikan logo dalam format vektor, misalnya SVG, termasuk versi untuk latar gelap?
- Apakah tersedia panduan brand resmi selain website Takka Steel?
- Apakah ada warna, font, atau aturan visual yang wajib dipertahankan?

**Status (2026-11-20): SELESAI.** Berkas arsip resmi `Logo Takka Steel.zip` telah disediakan oleh klien. Varian RGB resmi (mark 1:1 dan horizontal lockup untuk latar terang maupun gelap) telah dipangkas (*tight cropped*), dioptimasi, dan diintegrasikan ke `frontend/public/brand/`, menggantikan tanda sementara di `Brand.tsx` dan `feedback.tsx`.

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Kop laporan memakai tulisan "TAKKA STEEL" dengan garis biru. Lihat [dokumen-as-is.md](dokumen-as-is.md).

### Q-025. Nama aplikasi dan mode tampilan

- Nama aplikasi apa yang ditampilkan pada header dan judul tab browser?
- Apakah mode gelap harus tersedia pada versi pertama?

**Referensi:** `design-system.md`.

## 7a. Pengaturan Aturan (ditemukan saat Fase 2, 2026-10-12)

### Q-026. Koreksi aturan berlaku surut

- Versi aturan saat ini tidak boleh berlaku surut dan terkunci setelah tanggal berlakunya tiba (K-050).
- Jika Owner salah memasukkan aturan yang sudah berlaku (mis. jam masuk salah ketik), bagaimana prosedur koreksinya?
- Siapa yang boleh melakukan koreksi berlaku surut, apakah butuh alasan atau persetujuan, dan bagaimana dampaknya terhadap rekap dan payroll yang belum/sudah final?

**Dampak:** keterlacakan aturan dan payroll yang dibuka kembali (K-033, K-034).

### Q-027. Hari libur khusus cabang

- Apakah ada hari libur yang hanya berlaku di cabang tertentu (mis. libur daerah)?
- Saat ini satu kalender libur berlaku untuk semua cabang (K-051).

**Dampak:** penentuan hari kerja per cabang.

### Q-028. Lembur yang dimulai setelah jam pulang normal

- Batas mulai lembur dan jam pulang normal diatur sebagai dua parameter terpisah. Jika keduanya berbeda (mis. jam pulang 16.00, lembur mulai 17.00), bagaimana status waktu antara 16.00–17.00?
- Saat ini waktu tersebut tidak dihitung sebagai jam normal maupun kandidat lembur.

**Dampak:** durasi kerja dan lembur bila jadwal kategori berbeda dari 08.00–17.00.

## 7b. Mesin Uji X401 (ditemukan 2026-10-12)

### Q-029. Kemampuan nyata mesin Solution X401

- Apakah firmware X401 yang dipinjam memiliki menu ADMS/Cloud Server?
- Apa format persis request yang dikirim (path, parameter, format baris scan, format tanggal)?
- Seberapa sering mesin mengirim heartbeat, dan apakah mesin mengirim ulang scan bila server membalas gagal?
- Apakah mesin mengirim secret/kredensial selain nomor seri, dan apakah mendukung HTTPS?

Cara menjawab: [`panduan-mesin-x401.md`](./panduan-mesin-x401.md) Tahap 1 dan 3, hasil dicatat di §7 panduan.

**Dampak:** adapter ZK-Push, simulator, dan uji Fase 3 (K-054, K-055).

### Q-030. Protokol alat rakitan

- Apakah alat rakitan akan meniru protokol ZK-Push (server tidak perlu diubah sama sekali), atau memakai kontrak sendiri yang mendukung ID unik per scan, kredensial rahasia per mesin, dan TLS?

**Dampak:** jumlah adapter yang dipelihara dan tingkat keamanan di produksi. Perlu dijawab sebelum firmware alat rakitan ditulis.

### Q-031. Pemetaan karyawan ke PIN mesin

**Dijawab sementara 2026-10-12 oleh pengguna:** satu PIN per karyawan untuk semua mesin (K-056); scan PIN tak dikenal disimpan dengan penanda dan dihubungkan saat PIN diisi (K-065, K-068). Siapa yang mendaftarkan sidik jari di mesin klien masih perlu dikonfirmasi.

- Apakah satu karyawan memakai PIN yang sama di semua mesin cabang, atau PIN per mesin?
- Siapa yang mendaftarkan sidik jari dan PIN di mesin, dan bagaimana sinkronisasinya dengan data karyawan di web?
- Bagaimana menangani scan dari PIN yang belum dipetakan ke karyawan?

**Indikasi dokumen AS-IS (2026-10-22, belum dikonfirmasi):** Mesin lama memakai ID 3 digit (001, 002, …) dan mencatat Dept. Lihat [dokumen-as-is.md](dokumen-as-is.md).

**Dampak:** schema karyawan/mesin di Fase 3 dan proses enrollment (terkait Q-019).

### Q-032. Riwayat scan lama saat mesin pertama kali tersambung

**Dijawab 2026-10-12 oleh pengguna:** scan sebelum "Terima scan sejak" mesin dibalas OK tetapi tidak disimpan (K-057).

- Uji 2026-10-12 menunjukkan X401 langsung mengirim **seluruh riwayat** (16.951 log sejak 2020) begitu ADMS diarahkan ke server.
- Apakah server menyimpan semua riwayat itu sebagai scan asli, atau hanya scan sejak tanggal mesin didaftarkan di web (sisanya tetap di-ACK agar mesin berhenti mengirim, tetapi ditandai/diabaikan)?
- Bagaimana dengan scan dari PIN yang tidak dipetakan ke karyawan (Q-031)?

**Dampak:** isi tabel scan, rekap, dan privasi data orang di luar proyek. Untuk mesin uji milik dosen, riwayat lama **bukan data proyek** dan sebaiknya tidak disimpan.

### Q-033. Batas waktu pengajuan izin untuk tanggal yang sudah lewat

Saat ini pengajuan untuk tanggal lampau diizinkan tanpa batas hari (K-080), karena sakit sering baru dilaporkan setelahnya.

- Berapa hari setelah kejadian izin/sakit masih boleh diajukan?
- Apakah pengajuan untuk tanggal di periode payroll yang sudah final ditolak, atau masuk prosedur koreksi/buka-kembali (Q-014, Q-015)?
- Apakah pembatalan izin yang sudah disetujui juga dibatasi waktunya?

**Dampak:** validasi pengajuan di Fase 4 dan penguncian periode di Fase 5.

### Q-034. Lokasi dan pengerjaan firmware

Siapa yang menulis firmware ESP32, dan apakah disimpan di repo ini (misalnya `firmware/`) atau repo terpisah? Sementara ini repo ini hanya menyediakan kontrak protokol dan simulator.

### Q-035. Hasil uji kelayakan R307

Sensor diganti dari R503 ke R307 (K-107, 2026-10-23). Apakah sensor bisa mengirim dan menerima template, berapa kapasitas varian yang dibeli, apakah pencarian 1:N dan password modul berfungsi? Menentukan apakah penyalinan template (K-089) dijalankan atau diganti dengan pendaftaran ulang per mesin.

### Q-036. Hasil uji kelayakan OTA

Berapa ukuran flash ESP32 DevKit yang dipakai, apakah dua partisi firmware muat, dan apakah rollback otomatis berfungsi? Menentukan apakah K-097 dijalankan.

### Q-037. Ukuran layar mesin rakitan

Berapa ukuran dan resolusi layar alat rakitan, dan font apa yang dipakai firmware? Batas panjang judul layar (32 karakter) dan pesan sapaan (64 karakter) di pengaturan ringan masih sementara (K-104). Batas yang benar adalah jumlah karakter yang muat tanpa terpotong di layar itu.

**Dampak:** validasi `headerText`/`greeting` di server (`DeviceSettingsDtos`) dan form "Tampilan & suara" di halaman Mesin.

## 7c. Dokumen AS-IS (ditemukan 2026-10-22)

Pertanyaan berikut muncul dari analisis [dokumen-as-is.md](dokumen-as-is.md). Daftar konfirmasi untuk client ada di bagian 5 dokumen tersebut.

### Q-038. Dasar pembagian upah per toko

Rekap mingguan supir/kenek dibagi per toko (Takka 1, Takka 2, Takka Cilong), dan pengajuan dana gaji dibuat per toko. Pembagian itu berdasarkan apa: cabang penempatan, cabang tempat scan, atau penugasan lain? Apakah satu karyawan bisa dibebankan ke lebih dari satu toko dalam satu periode?

**Dampak:** laporan per cabang, pengajuan dana per toko, dan hubungan dengan cabang absen per karyawan (K-103).

### Q-039. Sumber lembur supir dan kenek

Lembur supir di rekap kadang tidak sama dengan scan pulang (misalnya 8 jam, padahal scan menunjukkan 5,5 jam). Lembur juga dicatat di Form Lemburan berisi jam keluar, kegiatan, dan tanda tangan. Apa sumber resminya: scan, form, atau scan yang boleh disesuaikan berdasarkan form? Siapa yang mengesahkan?

**Dampak:** input lembur manual dengan keterangan kegiatan, verifikasi lembur (aturan-bisnis §5.3), dan laporan lembur.

### Q-040. Aturan pembulatan jam lembur

Dari scan pulang dikurangi 17:00: 3 j 28 m menjadi 3,5; 3 j 11 m menjadi 3,5; 1 j 3 m menjadi 1; 1 j 33 m menjadi 1,5. Pola ini tidak cocok dengan pembulatan ke atas ataupun ke bawah per 0,5 jam. Aturan pastinya apa (misalnya ada toleransi menit)?

**Dampak:** perhitungan jam lembur otomatis (Q-008).

### Q-041. Jumlah karyawan sebenarnya

K-103 menyebut 25 karyawan, tetapi dokumen AS-IS memuat sekitar 32 orang (18 supir/kenek dan 14 staf). Berapa jumlah yang benar, dan apakah semuanya akan memakai mesin?

**Dampak:** kapasitas sidik jari per mesin dan data awal.

**Dijawab 2026-10-26:** data karyawan dari client berisi 28 orang (Takka 1: 4, Takka 2: 18, Takka Cilong: 6; 13 Office, 8 Supir, 7 Kenek), dan semuanya dibuatkan akun (K-131, K-133; dimasukkan lewat form, impor K-130 dibatalkan).

### Q-042. Departemen dan nama panggilan

Laporan mesin lama mencatat Dept (OPS, PRC, FIN, MAR, SHIP), dan pengajuan dana memakai nama panggilan. Apakah keduanya perlu disimpan sebagai data karyawan dan ditampilkan di laporan?

**Dampak:** schema karyawan dan kolom laporan.

**Sebagian dijawab 2026-10-26:** template data client memakai Unit Office/Supir/Kenek, yang dipetakan ke kategori karyawan tanpa kolom departemen baru (dipilih di form karyawan). Nama panggilan menjadi bagian depan username (`balqis@takka.id`, K-131). Kode departemen mesin lama (OPS, PRC, FIN, MAR, SHIP) di laporan masih terbuka.

### Q-043. Metode bayar dan biaya transfer

Supir dan kenek dibayar tunai, staf ditransfer, dan admin bank 2.500 per orang ditanggung perusahaan. Apakah metode bayar perlu disimpan per karyawan, dan apakah admin bank perlu dihitung di sistem (misalnya untuk pengajuan dana)?

**Dampak:** laporan pengajuan dana per toko dan rekap pembayaran.

### Q-044. Karyawan bulanan tanpa gaji pokok

Beberapa baris di lembar gaji staf tampak memiliki Wages 140.000–180.000 per hari tanpa gaji pokok. Apakah ada staf bulanan yang dibayar harian murni? Foto miring, sehingga barisnya tidak bisa dipastikan.

**Dampak:** kategori penggajian (aturan-bisnis §6.1).

## 7d. Meeting client (ditemukan 2026-10-23)

### Q-045. Pemasangan alat di satu cabang dulu

Alat rakitan dipasang di satu cabang dulu, dan dua cabang lain belum memakai sistem (K-112). Cabang mana yang dipasang lebih dulu? Apakah karyawan di dua cabang lain sudah dibuatkan akun dan boleh mengajukan izin lewat web sebelum alatnya terpasang? Bagaimana rekap mereka ditandai agar tidak terbaca "Tidak hadir"?

**Dampak:** data awal karyawan, rekap dan laporan per cabang, serta urutan uji Fase 7.

**Sebagian dijawab 2026-10-26:** semua karyawan di ketiga cabang dibuatkan akun web (K-133). Cabang yang dipasang lebih dulu dan penanda rekap untuk cabang tanpa alat masih terbuka.

## 7e. Daftar Perlu Ditinjau dan Validasi Lembur (ditemukan 2026-10-30)

### Q-047. Karyawan yang belum pulang hari ini di daftar Perlu Ditinjau

Selama jam kerja, karyawan yang sudah scan masuk tetapi belum scan pulang hari ini muncul di daftar Perlu Ditinjau dengan alasan "Tidak lengkap", karena rentang bawaan halaman berakhir hari ini (K-139). Padahal hari mereka belum selesai, sehingga daftar terisi baris yang belum perlu ditindaklanjuti.

Pilihan yang perlu diputuskan:

- baris hari ini yang alasannya hanya "Tidak lengkap" tidak ditampilkan;
- tanggal akhir bawaan diubah menjadi kemarin;
- baris hari ini tetap tampil tetapi diberi label "Belum pulang", bukan "Tidak lengkap".

Sementara belum diputuskan, perilaku tidak diubah: baris hari ini tetap tampil sebagai "Tidak lengkap".

**Dampak:** kegunaan daftar Perlu Ditinjau bagi HR selama jam kerja (FR-REV-001).

### Q-048. Menolak kandidat lembur di bawah 1 menit

Validasi lembur memakai satuan menit penuh: isian sama dengan menit penuh kandidat (floor kandidat/60) berarti setuju seluruhnya dan kandidat disimpan apa adanya (K-140). Untuk kandidat di bawah 60 detik, menit penuhnya 0, sehingga isian 0 menit dibaca sebagai setuju seluruhnya, bukan ditolak; catatan "ditolak" yang diketik ikut diabaikan. Akibatnya kandidat di bawah 1 menit tidak bisa ditolak. Kalkulator juga tidak punya batas minimal lembur (K-026), jadi kandidat beberapa detik tetap muncul. Terkait pembulatan dan presisi lembur (Q-008, Q-040).

Pilihan yang perlu diputuskan:

- batas minimal lembur di Pengaturan Aturan, sehingga kandidat di bawah batas tidak muncul sama sekali;
- untuk kandidat di bawah 60 detik, isian 0 menit disertai catatan dibaca sebagai penolakan;
- tanda "tolak" yang eksplisit pada validasi, terpisah dari jumlah menit.

Sementara belum diputuskan, aturan tidak diubah. Halaman Validasi Lembur menampilkan kandidat seperti ini sebagai "< 1 menit" dengan keterangan bahwa kandidat di bawah 1 menit hanya bisa disetujui seluruhnya.

**Dampak:** lembur yang sah untuk laporan dan payroll (FR-REV-003).

## 7f. Laporan Absensi dan Ekspor Excel/PDF (ditemukan 2026-10-30)

### Q-049. Definisi counting days dan counting hours (FR-RPT-005)

Spesifikasi HLX-TKS-ATT-REQ-001 v0.6 §6.6 (FR-RPT-005) mewajibkan kolom minimum laporan mencakup *counting days* dan *counting hours*, namun definisinya belum ditetapkan oleh client.

Pilihan yang diusulkan dan sementara diterapkan (K-141):
- **counting days:** jumlah hari berstatus `LENGKAP`. Hari `TIDAK_LENGKAP` baru dihitung bila sudah dikoreksi; hari `IZIN` tidak dihitung tetapi disediakan kolom terpisah ("Izin"); hari `TIDAK_HADIR` tidak dihitung.
- **counting hours:** akumulasi `regularWorkSeconds` (jam kerja normal setelah dipotong istirahat). Lembur tervalidasi ditampilkan di kolom tersendiri dan tidak digabung ke counting hours.

Perlu konfirmasi client:
- Apakah hari cuti/izin berbayar (mis. cuti tahunan atau izin sakit dengan surat) dihitung ke dalam counting days untuk keperluan kehadiran atau perhitungan upah tertentu?
- Apakah counting hours memiliki toleransi atau pembulatan sebelum masuk penggajian?

**Dampak:** keakuratan angka rekapitulasi kehadiran dan integrasi ke perhitungan payroll Fase 5.

### Q-050. Format dan tata letak persis file Excel AS-IS client (K-105)

Format laporan ekspor Excel dan PDF saat ini (`rekap-absensi`, `rekap-lembur`, `detail-absensi`) disusun berdasarkan dokumen scan/foto AS-IS (AS-1, AS-2, AS-4, AS-5, AS-6). File berkas asli (.xlsx) dari client belum diterima, sehingga formula sel, penamaan sheet, dan tata letak kolom persisnya masih merupakan pendekatan rekayasa ulang (K-105, K-141).

Perlu konfirmasi/penyerahan dari client:
- File template Excel (.xlsx) asli yang selama ini digunakan oleh HR/Finance client.

**Dampak:** kesesuaian visual 100% dengan proses pelaporan internal client saat masa transisi ke sistem baru.

### Q-051. Rumus Total Wages staf tanpa gaji pokok (memperluas Q-044)

Tiga baris AS-5 tanpa gaji pokok tidak cocok dengan `Hari × Wages`: 26 × 140.000 tertulis 3.500.000, 26 × 180.000 tertulis 4.500.000, dan 26 × 160.000 tertulis 4.000.000. Ketiganya sama dengan 25 × Wages, atau mungkin gaji tetap bulanan. Satu baris juga memuat piutang 500.000 yang tampaknya tidak mengurangi total. Sistem sementara memakai `Hari × Wages` dan tidak menebak rumus lain.

**Dampak:** nominal gaji baris tersebut berbeda dari dokumen client sampai dijawab.

### Q-052. Periode dan nomor minggu di AS-1

Foto AS-1 mencetak periode "26 September - 03 Oktober 2026" (8 hari, Sabtu sampai Sabtu), tetapi kolom harinya hanya 7 (Sabtu–Jumat). Apakah 3 Oktober adalah tanggal bayar, atau salah ketik dari 2 Oktober? Bagaimana menentukan "Minggu ke-1"? Sistem sementara mencetak tanggal awal dan akhir rentang yang dipilih, membuat satu kolom per tanggal, dan menghitung minggu dari tanggal terakhir: `(tanggal − 1) / 7 + 1`.

**Dampak:** rentang Sabtu–Jumat 26 Sep–2 Okt tercetak "02 OKTOBER", berbeda satu hari dari foto. Rentang sampai 3 Okt tercetak sama, tetapi kolom harinya menjadi 8.

## 8. Prioritas Penyelesaian

Urutan berikut merupakan rekomendasi prioritas untuk menutup pertanyaan, bukan keputusan bisnis baru.

| Prioritas | ID | Alasan |
|---|---|---|
| P0 — Sebelum formula payroll dikunci | Q-002, Q-005, Q-006, Q-007, Q-008, Q-009, Q-010, Q-011, Q-013 (sisa), Q-014, Q-015, Q-033, Q-038, Q-039, Q-040, Q-043, Q-044, Q-048, Q-049, Q-051 | Menentukan akurasi nominal, periode, dan prosedur koreksi payroll. |
| P0 — Sebelum Fase 3 (uji X401) | Q-029 (sebagian terjawab 2026-10-12), Q-031, Q-032 | Menentukan format adapter ZK-Push dan pemetaan PIN karyawan. |
| P0 — Sebelum integrasi hardware | Q-018, Q-019, Q-020, Q-021, Q-022, Q-030, Q-034, Q-035, Q-036, Q-037 | Menentukan protokol, keamanan, sinkronisasi, dan keandalan data scan. |
| P1 — Sebelum fitur absensi dan izin difinalisasi | Q-001, Q-003, Q-004, Q-016, Q-017, Q-026, Q-027, Q-028, Q-041, Q-042, Q-045, Q-046, Q-047, Q-050 | Menentukan perilaku absensi, proses koreksi, dan hak akses. |
| P1 — Sebelum rilis produksi | Q-023 | Menentukan tata kelola data biometrik dan kontrol aksesnya. |
| P2 — Sebelum UI final | Q-024, Q-025 | Menyelesaikan identitas visual dan nama aplikasi. |

## 9. Prosedur Menutup Pertanyaan

Ketika klien telah menjawab suatu pertanyaan:

1. Catat jawaban dan tanggal konfirmasi.
2. Tentukan apakah jawaban tersebut merupakan keputusan final atau masih berupa usulan.
3. Perbarui `keputusan.md` apabila jawaban menetapkan atau mengubah keputusan.
4. Perbarui `PRD.md` dan dokumen terkait sesuai dampaknya.
5. Perbarui `aturan-bisnis.md` untuk formula dan aturan operasional.
6. Perbarui `alur.md` jika alur proses berubah.
7. Perbarui `arsitektur.md` jika jawaban memengaruhi desain teknis atau hardware.
8. Hapus pertanyaan dari daftar terbuka hanya setelah jawaban tercatat pada dokumen yang tepat.

Jangan menutup pertanyaan hanya karena implementasi sudah dibuat. Pertanyaan baru dianggap selesai ketika kebutuhan telah dikonfirmasi dan dampaknya terhadap dokumen serta pengujian sudah ditangani.
