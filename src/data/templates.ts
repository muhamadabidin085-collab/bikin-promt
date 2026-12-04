import type { PromptBlueprint, PromptConfig, StarterTemplate } from '../types/prompt';

export const PLATFORM_OPTIONS = [
  'Web App',
  'Mobile / PWA',
  'Dashboard Admin',
  'Landing Page',
];

export const TECH_STACK_OPTIONS = [
  'HTML, CSS & JavaScript (Vanilla)',
  'React + Tailwind CSS',
  'Next.js Full-Stack',
  'Bebas / Saran AI',
];

export const DATABASE_OPTIONS = [
  'Supabase',
  'Firebase Firestore',
  'Penyimpanan Lokal (Browser)',
  'Bebas / Saran AI',
];

export const DEPLOY_OPTIONS = [
  'GitHub Pages / GitHub',
  'Vercel',
  'Cloud Run',
  'Bebas / Saran AI',
];

export const DESIGN_STYLE_OPTIONS = [
  'Minimalis Terang',
  'Modern Gelap',
  'Profesional Korporat',
  'Hangat & Ramah',
];

export const FEATURE_OPTIONS = [
  'Login & Role Pengguna',
  'Absensi / Presensi',
  'Booking / Antrean Online',
  'Perhitungan Komisi & Gaji',
  'Laporan & Rekap Harian',
  'Promosi & Kode Voucher',
  'Ekspor PDF / CSV',
  'Mode Gelap & Terang',
];

export const BARBER_DEFAULT_CONFIG: PromptConfig = {
  idea: `Buat aplikasi manajemen Barbershop terpadu untuk Pelanggan dan Karyawan (Barber & Admin).
Tujuan utama:
1. Mempermudah pelanggan melihat informasi layanan, daftar harga, profil barber, jam buka, promo aktif, dan melakukan booking / ambil antrean online.
2. Mempermudah karyawan melakukan absensi harian (masuk/pulang), mencatat laporan transaksi layanan, mengelola program promosi/referral, serta menghitung sistem gaji otomatis (gaji pokok + komisi per potong + bonus target).
3. Meningkatkan kinerja karyawan dan memaksimalkan hasil usaha lewat dashboard target harian/bulanan, statistik jumlah pelanggan per barber, dan evaluasi performa.`,
  platform: 'Web App',
  techStack: 'HTML, CSS & JavaScript (Vanilla)',
  database: 'Supabase',
  deployTarget: 'GitHub Pages / GitHub',
  designStyle: 'Profesional Korporat',
  outputLanguage: 'id',
  selectedFeatures: [
    'Login & Role Pengguna',
    'Absensi / Presensi',
    'Booking / Antrean Online',
    'Perhitungan Komisi & Gaji',
    'Laporan & Rekap Harian',
    'Promosi & Kode Voucher',
  ],
  complexity: 'complete',
  deepThinking: true,
};

export const BARBER_INITIAL_BLUEPRINT: PromptBlueprint = {
  appTitle: 'BarberFlow — Sistem Pelanggan, Absensi & Komisi Barbershop',
  summary:
    'Aplikasi web statis (HTML, CSS, JS) terhubung Supabase dan siap deploy di GitHub Pages untuk melayani booking pelanggan, absensi karyawan, laporan omzet, promosi, perhitungan gaji otomatis, dan pemantauan kinerja barber.',
  masterPrompt: `# PROMPT PEMBUATAN APLIKASI BARBERSHOP TERPADU

## 1. Ringkasan & Tujuan Aplikasi
Bangun aplikasi web manajemen Barbershop yang responsif (nyaman di HP maupun desktop) untuk menghubungkan dua sisi operasional dalam satu sistem:
- **Sisi Pelanggan**: Mempermudah pelanggan melihat katalog layanan & harga, profil barber beserta jadwal tersedia, promo aktif, serta melakukan booking jadwal / ambil nomor antrean secara online tanpa harus menunggu lama di tempat.
- **Sisi Karyawan (Barber & Owner/Admin)**: Mempermudah absensi harian, pencatatan transaksi layanan, pengelolaan promosi/voucher, perhitungan gaji otomatis (gaji pokok + komisi layanan + bonus target), serta pemantauan KPI kinerja agar omzet dan produktivitas meningkat.

## 2. Stack Teknologi, Database & Target Deploy
- **Frontend**: Murni **HTML5, CSS3, dan Vanilla JavaScript (ES Modules)** tanpa build step rumit agar ringan dan langsung berjalan di hosting statis.
- **Database & Auth**: **Supabase** (menggunakan \`@supabase/supabase-js\` via CDN ESM), mencakup Supabase Auth untuk login Karyawan/Admin dan Supabase PostgreSQL untuk seluruh data operasional.
- **Target Deploy**: **GitHub Pages** (struktur folder rapi dengan \`index.html\` di root, path aset relatif \`./css/...\`, \`./js/...\`, dan file \`config.js\` untuk URL & Anon Key Supabase yang aman untuk client-side dengan Row Level Security).

## 3. Target Pengguna & Hak Akses (Role)
1. **Pelanggan (Tanpa wajib login untuk melihat info)**: Bisa melihat layanan, harga, promo, ketersediaan barber, mengajukan booking dengan nama & nomor WhatsApp, serta mengecek status antrean lewat kode booking.
2. **Karyawan / Barber (Login Supabase Auth)**: Bisa melakukan absen masuk & pulang, melihat jadwal booking miliknya, mencatat layanan selesai (checklist pelanggan datang), melihat rekap komisi pribadi, dan memantau progres target bulanannya.
3. **Owner / Admin (Login Supabase Auth)**: Memiliki seluruh akses laporan semua barber, mengatur daftar layanan & harga, mengelola promo/voucher, menyetujui/mengoreksi absensi, mengonfigurasi persentase komisi & gaji pokok, serta melihat peringkat kinerja seluruh tim.

## 4. Struktur Halaman & Navigasi
Gunakan struktur navigasi yang bersih dan jelas antara Portal Pelanggan dan Portal Karyawan/Admin:
- **\`index.html\` (Beranda Pelanggan & Booking)**:
  - Bagian informasi barbershop (jam operasional, alamat, status buka/tutup).
  - Katalog layanan potong rambut, jenggot, hair treatment lengkap dengan durasi (menit) dan harga Rupiah.
  - Daftar Barber aktif (foto, spesialisasi, jadwal shift hari ini, jumlah antrean saat ini).
  - Banner/daftar Promosi & Kode Voucher aktif (misal: diskon pelajar, paket hemat, kode referral barber).
  - Formulir Booking Cepat: pilih Layanan -> pilih Barber -> pilih Tanggal & Jam tersedia -> masukkan Nama, No. WhatsApp, dan Kode Promo (opsional) -> sistem validasi bentrok jadwal -> tampilkan Kartu Kode Booking yang bisa dicek statusnya.
- **\`login.html\` (Portal Masuk Karyawan & Owner)**:
  - Form login email & password terhubung Supabase Auth dengan redirect otomatis sesuai role (\`barber\` atau \`admin\`).
- **\`dashboard.html\` (Workspace Karyawan & Admin dengan Sidebar)**:
  - **Ringkasan Kinerja**: Total omzet hari ini/bulan ini, jumlah pelanggan dilayani, progres bar pencapaian target bulanan per barber, dan peringkat/statistik layanan terlaris.
  - **Absensi Harian**: Tombol 1-klik "Absen Masuk" dan "Absen Pulang" dengan stempel waktu server, status kehadiran (Hadir, Terlambat, Izin), dan tabel riwayat absensi bulanan.
  - **Transaksi & Laporan Layanan**: Catat transaksi selesai (walk-in maupun dari booking), otomatis menghitung harga setelah diskon promo, metode bayar (Tunai / QRIS / Transfer), serta filter laporan berdasarkan rentang tanggal & nama barber + tombol **Ekspor CSV**.
  - **Promosi & Referral**: Buat/nonaktifkan kode promo, atur potongan (% atau nominal), masa berlaku, serta lacak berapa kali kode promo milik barber dipakai pelanggan.
  - **Sistem Gaji & Komisi**: Kalkulator otomatis periode gajian (misal tanggal 1–31):
    \`Total Gaji = Gaji Pokok + (Total Omzet Layanan x % Komisi Barber) + Bonus Pencapaian Target - Potongan/Kasbon\`
    Lengkap dengan tombol cetak/unduh slip gaji sederhana.

## 5. Skema Database Supabase (PostgreSQL SQL)
Buatkan file \`schema.sql\` siap tempel ke Supabase SQL Editor dengan tabel berikut:
1. \`profiles\`: \`id\` (uuid PK ref auth.users), \`full_name\`, \`role\` ('admin' | 'barber'), \`base_salary\` (numeric), \`commission_rate\` (numeric, misal 0.40 untuk 40%), \`monthly_target\` (numeric), \`specialty\`, \`is_active\` (boolean).
2. \`services\`: \`id\` (uuid PK), \`name\`, \`category\`, \`duration_minutes\` (int), \`price\` (numeric), \`is_active\` (boolean).
3. \`promotions\`: \`id\` (uuid PK), \`code\` (text unique), \`title\`, \`discount_type\` ('percent' | 'fixed'), \`discount_value\` (numeric), \`barber_id\` (uuid nullable ref profiles), \`valid_until\` (date), \`usage_count\` (int), \`is_active\` (boolean).
4. \`bookings\`: \`id\` (uuid PK), \`booking_code\` (text unique), \`customer_name\`, \`customer_phone\`, \`service_id\` (ref services), \`barber_id\` (ref profiles), \`booking_date\` (date), \`booking_time\` (time), \`promo_code\` (text nullable), \`status\` ('pending' | 'confirmed' | 'completed' | 'cancelled'), \`created_at\`.
5. \`attendances\`: \`id\` (uuid PK), \`barber_id\` (ref profiles), \`work_date\` (date), \`clock_in\` (timestamptz), \`clock_out\` (timestamptz), \`status\` ('hadir' | 'terlambat' | 'izin'), \`notes\`.
6. \`transactions\`: \`id\` (uuid PK), \`booking_id\` (uuid nullable ref bookings), \`barber_id\` (ref profiles), \`service_id\` (ref services), \`customer_name\`, \`gross_amount\` (numeric), \`discount_amount\` (numeric), \`net_amount\` (numeric), \`commission_amount\` (numeric), \`payment_method\` ('tunai' | 'qris' | 'transfer'), \`transacted_at\` (timestamptz).
7. \`payroll_adjustments\`: \`id\` (uuid PK), \`barber_id\` (ref profiles), \`period_month\` (text YYYY-MM), \`bonus_amount\` (numeric), \`deduction_amount\` (numeric), \`notes\`.

Terapkan **Row Level Security (RLS)**:
- Publik (\`anon\`) boleh membaca \`services\`, \`promotions\` (yang aktif), \`profiles\` (kolom publik non-gaji saja lewat view \`public_barbers\`), dan membuat baris baru pada \`bookings\` serta mengecek \`bookings\` berdasarkan \`booking_code\`.
- Karyawan (\`authenticated\`) hanya boleh membaca/menambah absensi dan transaksi miliknya sendiri, sedangkan \`admin\` boleh membaca dan mengelola seluruh data termasuk \`base_salary\` dan \`payroll_adjustments\`.

## 6. Aturan Desain UI/UX & Kualitas Kode
- Gunakan desain bersih dan modern bernuansa barbershop profesional (latar terang bersih dengan aksen gelap slate/charcoal dan warna aksi kontras tinggi), tipografi rapi (Plus Jakarta Sans & DM Sans via Google Fonts), serta angka harga dan laporan menggunakan \`font-variant-numeric: tabular-nums\`.
- Pastikan seluruh halaman memiliki **Empty State** (pesan jelas jika belum ada transaksi/absensi), **Loading State** saat mengambil data dari Supabase, dan **Error Handling** yang ramah jika koneksi gagal atau jadwal booking bentrok.
- Pisahkan kode JavaScript secara modular: \`js/supabaseClient.js\`, \`js/customer.js\`, \`js/auth.js\`, \`js/attendance.js\`, \`js/transactions.js\`, \`js/payroll.js\`, dan \`js/promotions.js\`.
- Sertakan file \`README.md\` berisi panduan singkat langkah setup tabel SQL di Supabase, mengisi \`SUPABASE_URL\` & \`SUPABASE_ANON_KEY\`, serta cara push ke GitHub dan mengaktifkan GitHub Pages.`,
  targetUsers: [
    'Pelanggan Barbershop (cari info layanan, promo, dan booking antrean)',
    'Karyawan / Barber (absensi harian, catat transaksi, pantau komisi & target)',
    'Owner / Admin (kelola layanan, promo, laporan omzet, sistem gaji & evaluasi kinerja)',
  ],
  coreFeatures: [
    {
      name: 'Portal Informasi & Booking Pelanggan',
      description:
        'Menampilkan layanan, harga, daftar barber aktif, promo berlaku, form booking bebas bentrok jadwal, serta cek status antrean dengan kode booking.',
    },
    {
      name: 'Absensi Harian Karyawan',
      description:
        'Tombol Absen Masuk dan Absen Pulang dengan pencatatan jam otomatis ke Supabase, status kehadiran, dan rekap bulanan.',
    },
    {
      name: 'Laporan Transaksi & Ekspor CSV',
      description:
        'Pencatatan layanan selesai (walk-in & booking), hitung diskon promo otomatis, filter per barber/tanggal, dan unduh laporan CSV.',
    },
    {
      name: 'Manajemen Promosi & Referral Barber',
      description:
        'Buat kode voucher potongan persen/nominal, atur tanggal kadaluarsa, dan lacak jumlah pemakaian promo untuk mendorong kunjungan.',
    },
    {
      name: 'Sistem Gaji & Komisi Otomatis',
      description:
        'Menghitung Gaji Pokok + Komisi % per transaksi + Bonus Target - Potongan berdasarkan data transaksi aktual di Supabase.',
    },
    {
      name: 'Dashboard Kinerja & Target Tim',
      description:
        'Menampilkan progres target bulanan tiap barber, total pelanggan terlayani, rata-rata nilai transaksi, dan layanan paling laris.',
    },
  ],
  pages: [
    {
      name: 'index.html — Beranda Pelanggan & Booking',
      purpose: 'Pusat informasi layanan, tarif, profil barber, promo aktif, dan formulir pemesanan jadwal.',
    },
    {
      name: 'login.html — Masuk Karyawan & Admin',
      purpose: 'Autentikasi aman menggunakan Supabase Auth untuk memisahkan akses barber dan owner.',
    },
    {
      name: 'dashboard.html — Workspace Operasional & Kinerja',
      purpose: 'Panel terpusat untuk absensi, input transaksi, kelola promo, laporan omzet, hitung gaji, dan statistik kinerja.',
    },
  ],
  dataEntities: [
    'profiles (data barber, gaji pokok, persentase komisi, target bulanan)',
    'services (daftar layanan potong/treatment, durasi, harga)',
    'promotions (kode voucher, tipe diskon, masa berlaku, jumlah pemakaian)',
    'bookings (kode booking, data pelanggan, pilihan barber & jam, status)',
    'attendances (tanggal kerja, jam masuk, jam pulang, status hadir)',
    'transactions (layanan, harga kotor, diskon, bersih, komisi barber, metode bayar)',
    'payroll_adjustments (bonus tambahan, kasbon/potongan per periode)',
  ],
  refinementSuggestions: [
    'Tambahkan fitur notifikasi WhatsApp otomatis (link wa.me terisi pesan) saat pelanggan selesai booking',
    'Tambahkan sistem rating & ulasan pelanggan setelah transaksi selesai untuk evaluasi kinerja barber',
    'Tambahkan fitur cetak struk transaksi dan slip gaji format siap print / PDF',
  ],
};

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'barbershop-supabase',
    title: 'Manajemen Barbershop (Pelanggan & Karyawan)',
    category: 'Jasa & UMKM',
    summary:
      'Booking pelanggan, absensi karyawan, laporan omzet, promosi, sistem gaji & komisi dengan HTML/JS/CSS, Supabase, dan GitHub Pages.',
    config: BARBER_DEFAULT_CONFIG,
    initialBlueprint: BARBER_INITIAL_BLUEPRINT,
  },
  {
    id: 'kasir-umkm',
    title: 'Kasir & Stok Toko Sembako / UMKM',
    category: 'Ritel & Kasir',
    summary:
      'Pencatatan penjualan harian, peringatan stok menipis, hitung laba rugi otomatis, dan riwayat hutang pelanggan.',
    config: {
      idea: 'Saya ingin membuat aplikasi kasir sederhana untuk toko kelontong/UMKM. Bisa catat barang keluar masuk, scan/cari nama barang cepat, hitung kembalian, pantau stok hampir habis, dan lihat laporan keuntungan harian maupun bulanan.',
      platform: 'Web App',
      techStack: 'HTML, CSS & JavaScript (Vanilla)',
      database: 'Supabase',
      deployTarget: 'GitHub Pages / GitHub',
      designStyle: 'Minimalis Terang',
      outputLanguage: 'id',
      selectedFeatures: ['Laporan & Rekap Harian', 'Ekspor PDF / CSV', 'Login & Role Pengguna'],
      complexity: 'standard',
      deepThinking: true,
    },
  },
  {
    id: 'booking-klinik',
    title: 'Pendaftaran & Antrean Klinik / Praktik Mandiri',
    category: 'Kesehatan & Layanan',
    summary:
      'Pasien daftar jadwal kunjungan dari HP, admin panggil antrean real-time, dan riwayat kunjungan pasien tersimpan rapi.',
    config: {
      idea: 'Buat sistem antrean dan pendaftaran pasien untuk klinik kecil atau praktik bidan/dokter. Pasien bisa daftar dari rumah, lihat nomor antrean yang sedang dipanggil, dan admin bisa kelola jadwal dokter serta rekap kunjungan harian.',
      platform: 'Mobile / PWA',
      techStack: 'React + Tailwind CSS',
      database: 'Supabase',
      deployTarget: 'Vercel',
      designStyle: 'Minimalis Terang',
      outputLanguage: 'id',
      selectedFeatures: ['Booking / Antrean Online', 'Login & Role Pengguna', 'Laporan & Rekap Harian'],
      complexity: 'standard',
      deepThinking: true,
    },
  },
  {
    id: 'keuangan-pribadi',
    title: 'Pencatat Keuangan & Anggaran Bulanan',
    category: 'Keuangan Pribadi',
    summary:
      'Catat pemasukan dan pengeluaran harian, atur batas budget per kategori, dan pantau target tabungan dengan grafik jelas.',
    config: {
      idea: 'Aplikasi catat keuangan pribadi yang simpel untuk anak kos atau keluarga muda. Bisa catat pemasukan, pengeluaran per kategori (makan, transport, tagihan), atur batas anggaran bulanan, dan lihat sisa uang aman sampai akhir bulan.',
      platform: 'Mobile / PWA',
      techStack: 'React + Tailwind CSS',
      database: 'Penyimpanan Lokal (Browser)',
      deployTarget: 'GitHub Pages / GitHub',
      designStyle: 'Hangat & Ramah',
      outputLanguage: 'id',
      selectedFeatures: ['Ekspor PDF / CSV', 'Mode Gelap & Terang'],
      complexity: 'simple',
      deepThinking: true,
    },
  },
];
