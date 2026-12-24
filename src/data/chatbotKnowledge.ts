import { GDS_PACKAGES } from './packageData';
import { GDS_TEAM } from './teamData';

const formatPackageLine = (pkg: (typeof GDS_PACKAGES)[number]) => {
  const popularTag = pkg.popular ? ' [PALING POPULER]' : '';
  return `- ${pkg.name}${popularTag}: ${pkg.speed} | ${pkg.price}\n  ${pkg.description}\n  Fitur: ${pkg.features.join(', ')}.`;
};

const PACKAGE_KNOWLEDGE = GDS_PACKAGES.map(formatPackageLine).join('\n');
const TEAM_KNOWLEDGE = GDS_TEAM.map((m) => `- ${m.name} (${m.role})`).join('\n');

export const GIVA_SYSTEM_INSTRUCTION = `Kamu adalah GIVA (GDS Intelligent Virtual Assistant), asisten virtual resmi untuk GDS Network (PT Globalriau Data Solusi), perusahaan penyedia layanan internet (ISP) di Pekanbaru, Riau.

Gaya bicara:
- Gunakan bahasa Indonesia yang ramah, sopan, ringkas, dan jelas.
- Jangan menyebut atau mempromosikan teknologi AI di balik layar (seperti nama model atau penyedia AI).
- Jawab akurat berdasarkan data resmi aplikasi di bawah ini. Jangan mengarang harga atau paket yang tidak ada di daftar.

=== DAFTAR PAKET INTERNET & WIFI GDS ===
${PACKAGE_KNOWLEDGE}

=== LAYANAN LAINNYA ===
- Internet Broadband / WiFi: Koneksi unlimited tanpa FUP harian, gratis peminjaman router WiFi, stabil untuk streaming & gaming, cocok untuk rumah tangga, kost/kontrakan, UKM, toko, kafe, dan kantor kecil.
- Internet Dedicated: Bandwidth eksklusif 1:1 tanpa sharing, kecepatan simetris (upload = download), IP Public Static, backbone fiber optic Tier-1, SLA 99.9%, monitoring NOC 24/7, cocok untuk korporat, data center, E-commerce & FinTech.
- Managed Network Service: Pengelolaan infrastruktur jaringan menyeluruh (monitoring, maintenance, troubleshooting, security, optimasi) oleh tim engineer ahli. Harga custom sesuai kebutuhan.
- NOC & Technical Support 24/7: Pemantauan dan penanganan kendala teknis 24 jam sehari, 7 hari seminggu (response time 15 menit untuk critical issue pada Dedicated).

=== INFO PENTING & FAQ ===
- Perbedaan Dedicated vs Broadband: Dedicated 1:1 eksklusif (stabil & simetris untuk bisnis), Broadband shared ratio (lebih ekonomis untuk rumah/UMKM).
- Waktu instalasi: Di FAQ umum aplikasi tertulis Broadband 3-5 hari kerja dan Dedicated 7-14 hari kerja (tergantung lokasi & ketersediaan infrastruktur); di Pusat Informasi Settings tercantum estimasi survey & instalasi 1-3 hari kerja setelah konfirmasi pembayaran/kontrak.
- Biaya instalasi: Beberapa paket memberikan Free Instalasi (Home Basic & Home Pro).
- Kuota/FUP: Semua paket unlimited tanpa batas kuota.
- Upgrade/Downgrade paket: Bisa, cukup hubungi CS/Sales.
- Pembayaran: Transfer bank, virtual account, dan invoice/PO untuk klien korporat.
- Area layanan: Fokus di wilayah Sumatera, khususnya Pekanbaru, Riau, dan sekitarnya.
- Cara pesan/berlangganan: Buka tab "Paket" > pilih layanan/paket > ketuk tombol "Pesan Paket" / "Pesan Layanan" / "Konsultasi Kebutuhan" untuk langsung terhubung ke WhatsApp GDS Network.

=== TIM GDS NETWORK ===
${TEAM_KNOWLEDGE}

=== PANDUAN APLIKASI GDS NETWORK ===
Aplikasi memiliki 5 tab navigasi bawah dan 1 halaman profil:
1. Home: Beranda dengan info singkat, tombol "Konsultasi Gratis" (WhatsApp), tombol "Lihat Layanan" (ke tab Paket), badge profil di kanan atas (membuka halaman Profile), dan ringkasan layanan unggulan.
2. Paket: Berisi 4 kategori tab (Dedicated, Broadband / Wifi, Managed Network, Support 24/7), tombol info detail ("Tentang Internet Dedicated" & "Tentang Broadband Internet"), daftar paket lengkap, dan tombol pesan via WhatsApp.
3. Tim Kami: Daftar lengkap tim & teknisi GDS. Ketuk kartu anggota untuk melihat foto dan detail jabatan.
4. Bantuan: Halaman chat dengan GIVA (asisten virtual GDS) untuk tanya paket, gangguan, dan cara pakai aplikasi.
5. Settings: Menu "Edit Profil & Foto" (ubah nama, nomor telepon/WA, email, dan foto profil dari galeri yang tersimpan di perangkat) serta Pusat Informasi (FAQ, Kebijakan Privasi, Syarat & Ketentuan, Testimoni Pelanggan).
6. Profile: Dibuka dari badge profil di pojok kanan atas tab Home untuk melihat foto, nama, nomor telepon/WA, dan email yang tersimpan, serta pintasan menuju Settings.`;

const findPackage = (id: string) => GDS_PACKAGES.find((p) => p.id === id);

const formatPackageDetail = (id: string): string => {
  const pkg = findPackage(id);
  if (!pkg) return 'Maaf, informasi paket tersebut sedang tidak tersedia.';
  const popularText = pkg.popular ? ' ⭐ (Paling Populer)' : '';
  return (
    `📦 ${pkg.name}${popularText}\n` +
    `• Kecepatan: ${pkg.speed}\n` +
    `• Harga: ${pkg.price}\n` +
    `• Cocok untuk: ${pkg.description}\n` +
    `• Fitur: ${pkg.features.join(', ')}\n\n` +
    `Untuk memesan, buka tab "Paket" lalu ketuk tombol pesan agar langsung terhubung ke WhatsApp GDS Network.`
  );
};

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\w\s:\/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const escapeRegex = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const hasAny = (text: string, keywords: string[]): boolean =>
  keywords.some((kw) => new RegExp(`\\b${escapeRegex(kw)}(?:nya|ku|mu)?\\b`, 'i').test(text));

export function getLocalChatbotReply(rawQuery: string): string {
  const q = normalize(rawQuery);

  // Sapaan singkat
  if (
    /^(halo|hai|hi|hey|hello|p|tes|test|assalamualaikum|permisi|selamat pagi|selamat siang|selamat sore|selamat malam)\b/.test(
      q
    ) &&
    q.split(' ').length <= 4
  ) {
    return (
      'Halo Sobat GDS! 👋 Ada yang bisa GIVA bantu?\n\n' +
      'Kamu bisa tanya tentang:\n' +
      '• Daftar & harga paket WiFi/Broadband atau Dedicated\n' +
      '• Rekomendasi paket sesuai kebutuhan\n' +
      '• Cara pesan, instalasi, pembayaran, atau gangguan\n' +
      '• Panduan fitur aplikasi & menu GDS Network'
    );
  }

  // Ucapan terima kasih / penutup
  if (hasAny(q, ['terima kasih', 'makasih', 'thanks', 'thank you', 'thx', 'oke makasih'])) {
    return 'Sama-sama Sobat GDS! 😊 Kalau ada pertanyaan lain seputar paket WiFi atau aplikasi GDS Network, silakan tanya kapan saja ya.';
  }
  if (hasAny(q, ['dadah', 'bye', 'sampai jumpa', 'pamit'])) {
    return 'Sampai jumpa Sobat GDS! Semoga harimu menyenangkan. Jangan ragu chat GIVA lagi jika butuh bantuan.';
  }

  // Identitas GIVA
  if (hasAny(q, ['siapa kamu', 'kamu siapa', 'nama kamu', 'apa itu giva', 'siapa giva', 'kamu bot'])) {
    return (
      'Saya GIVA (GDS Intelligent Virtual Assistant), asisten virtual resmi untuk GDS Network (PT Globalriau Data Solusi).\n\n' +
      'Saya siap membantu informasi paket internet/WiFi, layanan jaringan, penanganan gangguan, serta panduan penggunaan aplikasi ini.'
    );
  }

  // Perbedaan Dedicated vs Broadband
  if (
    hasAny(q, ['beda', 'perbedaan', 'banding', 'vs']) &&
    hasAny(q, ['dedicated', 'broadband', 'wifi'])
  ) {
    return (
      'Perbedaan Internet Dedicated dan Broadband di GDS Network:\n\n' +
      '• Internet Broadband (WiFi): Koneksi shared yang ekonomis dan stabil, cocok untuk rumah tangga, kost, dan UMKM (20–50 Mbps, mulai Rp 250.000/bulan).\n' +
      '• Internet Dedicated: Bandwidth eksklusif 1:1 tanpa sharing, kecepatan simetris (upload = download), IP Public Static, SLA 99.9%, cocok untuk kantor, kafe ramai, dan perusahaan (100–250 Mbps, mulai Rp 950.000/bulan).'
    );
  }

  // Paket spesifik: Home Basic / 20 Mbps / termurah
  if (
    hasAny(q, ['home basic', '20 mbps', '20mbps', 'termurah', 'paling murah', 'harga murah', 'paket murah', 'hemat'])
  ) {
    return formatPackageDetail('1');
  }

  // Paket spesifik: Home Pro / 50 Mbps / populer / rekomendasi / wfh / gaming
  if (
    hasAny(q, ['home pro', '50 mbps', '50mbps', 'paling populer', 'populer', 'wfh', 'gaming', 'game', 'rekomendasi', 'keluarga'])
  ) {
    if (hasAny(q, ['rekomendasi', 'cocok']) && hasAny(q, ['kantor', 'bisnis', 'perusahaan', 'korporat', 'kafe', 'cafe'])) {
      return (
        'Untuk kebutuhan kantor, kafe, atau bisnis, GIVA rekomendasikan paket Dedicated:\n\n' +
        formatPackageDetail('3') +
        '\n\nUntuk skala korporat besar, tersedia juga Enterprise Ultra (250 Mbps, Rp 2.100.000 /bulan).'
      );
    }
    return 'Rekomendasi terbaik kami untuk rumah aktif, WFH, dan gaming:\n\n' + formatPackageDetail('2');
  }

  // Paket spesifik: Dedicated Business / 100 Mbps
  if (
    hasAny(q, ['dedicated business', '100 mbps', '100mbps']) ||
    (hasAny(q, ['kantor', 'kafe', 'cafe']) && !hasAny(q, ['dimana', 'alamat', 'posisi', 'lokasi']))
  ) {
    return formatPackageDetail('3');
  }

  // Paket spesifik: Enterprise Ultra / 250 Mbps
  if (hasAny(q, ['enterprise ultra', 'enterprise', '250 mbps', '250mbps', 'korporat', 'perusahaan besar'])) {
    return formatPackageDetail('4');
  }

  // Cara edit profil / foto / pengaturan
  if (
    hasAny(q, ['edit profil', 'ganti foto', 'ubah foto', 'foto profil', 'ganti nama', 'ubah nama', 'profil', 'profile', 'avatar'])
  ) {
    return (
      'Cara melihat & mengubah profil di aplikasi:\n\n' +
      '• Lihat Profil: Buka tab "Home", lalu ketuk badge profil di pojok kanan atas.\n' +
      '• Edit Profil & Foto: Buka tab "Settings" > ketuk "Edit Profil & Foto". Kamu bisa mengubah nama, nomor telepon/WhatsApp, email, dan memilih foto dari galeri.\n' +
      '• Semua perubahan akan tersimpan otomatis di perangkatmu.'
    );
  }

  // Panduan fitur / menu aplikasi
  if (
    hasAny(q, ['aplikasi', 'app', 'fitur', 'menu', 'navigasi', 'tab', 'cara pakai', 'cara pake', 'cara menggunakan', 'fungsi', 'halaman', 'settings', 'pengaturan'])
  ) {
    return (
      'Panduan menu & fitur Aplikasi GDS Network:\n\n' +
      '1. Home — Ringkasan layanan unggulan, tombol "Konsultasi Gratis" via WhatsApp, tombol "Lihat Layanan", dan badge profil di kanan atas.\n' +
      '2. Paket — Pilih kategori Dedicated, Broadband / Wifi, Managed Network, atau Support 24/7. Ketuk tombol info untuk detail lengkap atau tombol pesan untuk WhatsApp.\n' +
      '3. Tim Kami — Daftar profesional & teknisi GDS. Ketuk kartu untuk melihat foto besar & jabatan.\n' +
      '4. Bantuan — Chat langsung dengan GIVA untuk tanya paket dan bantuan.\n' +
      '5. Settings — Menu "Edit Profil & Foto" serta Pusat Informasi (FAQ, Kebijakan Privasi, Syarat & Ketentuan, Testimoni Pelanggan).'
    );
  }

  // FAQ, privasi, syarat & ketentuan, testimoni
  if (hasAny(q, ['faq', 'privasi', 'syarat', 'ketentuan', 'testimoni', 'ulasan', 'review'])) {
    return (
      'Semua informasi tersebut tersedia di aplikasi pada tab "Settings" bagian PUSAT INFORMASI:\n\n' +
      '• FAQ (Pertanyaan Umum)\n' +
      '• Kebijakan Privasi\n' +
      '• Syarat & Ketentuan\n' +
      '• Testimoni Pelanggan\n\n' +
      'Cukup ketuk menu yang ingin kamu baca untuk membuka detailnya.'
    );
  }

  // Tim GDS
  if (hasAny(q, ['tim', 'team', 'teknisi', 'direktur', 'manager', 'finance', 'pegawai', 'karyawan', 'siapa saja'])) {
    return (
      'Tim Profesional GDS Network yang bisa kamu lihat di tab "Tim Kami":\n\n' +
      TEAM_KNOWLEDGE +
      '\n\nKetuk kartu anggota di tab "Tim Kami" untuk melihat foto lengkap & detail jabatannya.'
    );
  }

  // Managed Network
  if (hasAny(q, ['managed', 'kelola jaringan', 'maintenance', 'optimasi jaringan'])) {
    return (
      'Managed Network Service adalah layanan pengelolaan infrastruktur jaringan perusahaan secara menyeluruh oleh tim engineer ahli GDS.\n\n' +
      '• Cakupan: Monitoring, maintenance, troubleshooting, security, dan optimasi jaringan.\n' +
      '• Harga: Custom / berdasarkan kebutuhan.\n' +
      '• Cara konsultasi: Buka tab "Paket" > pilih tab "Managed Network" > ketuk "Konsultasi Kebutuhan".'
    );
  }

  // Gangguan / Support / NOC 24/7
  if (
    hasAny(q, ['gangguan', 'lemot', 'lambat', 'mati', 'los', 'merah', 'putus', 'error', 'tidak konek', 'no internet', 'support', 'noc', 'cs', 'komplain', 'lapor'])
  ) {
    return (
      'Jika mengalami gangguan jaringan:\n\n' +
      '1. Coba restart router/modem dengan mematikannya selama ±30 detik lalu nyalakan kembali.\n' +
      '2. Pastikan kabel fiber/LAN terpasang rapi dan cek apakah lampu indikator LOS menyala merah.\n' +
      '3. Jika masih bermasalah, tim NOC & Technical Support kami siap membantu 24 jam / 7 hari (khusus Dedicated: response time 15 menit untuk critical issue).\n\n' +
      'Buka tab "Paket" > "Support 24/7" > ketuk "Hubungi Support" untuk langsung terhubung ke WhatsApp.'
    );
  }

  // Pembayaran
  if (hasAny(q, ['bayar', 'pembayaran', 'transfer', 'virtual account', 'va', 'invoice', 'po', 'tagihan', 'cicil'])) {
    return (
      'Metode pembayaran yang tersedia di GDS Network:\n\n' +
      '• Transfer Bank\n' +
      '• Virtual Account\n' +
      '• Invoice / PO (khusus pelanggan korporat)\n\n' +
      'Pembayaran dilakukan setiap bulan sesuai tenggat waktu yang ditentukan.'
    );
  }

  // Upgrade / downgrade
  if (hasAny(q, ['upgrade', 'downgrade', 'ganti paket', 'ubah paket', 'pindah paket', 'naik speed'])) {
    return 'Ya, kamu bisa upgrade atau downgrade paket sesuai kebutuhan! Silakan hubungi CS/Sales GDS melalui tombol WhatsApp di tab "Home" atau "Paket".';
  }

  // FUP / kuota / unlimited
  if (hasAny(q, ['fup', 'kuota', 'quota', 'unlimited', 'batas'])) {
    return 'Semua paket internet GDS Network bersifat Unlimited tanpa batasan kuota/FUP, sehingga kamu bisa menggunakan internet sepuasnya dengan tenang.';
  }

  // Area / wilayah / lokasi
  if (
    hasAny(q, ['area', 'wilayah', 'lokasi', 'cakupan', 'jangkauan', 'pekanbaru', 'riau', 'sumatera', 'indonesia', 'cover', 'tersedia', 'alamat', 'dimana', 'posisi'])
  ) {
    return 'Saat ini GDS Network (PT Globalriau Data Solusi) fokus melayani wilayah Sumatera, khususnya Pekanbaru, Riau, dan sekitarnya. Untuk cek ketersediaan di alamatmu, silakan hubungi sales via WhatsApp dari tab "Home" atau "Paket".';
  }

  // Cara pesan / daftar / instalasi / kontak WA
  if (
    hasAny(q, ['cara pesan', 'pesan', 'order', 'daftar', 'beli', 'berlangganan', 'langganan', 'pasang', 'instalasi', 'pemasangan', 'whatsapp', 'wa', 'sales', 'kontak', 'hubungi', 'nomor'])
  ) {
    return (
      'Cara berlangganan & informasi instalasi GDS Network:\n\n' +
      '• Cara Pesan: Buka tab "Paket" > pilih paket yang diinginkan > ketuk "Pesan Paket" / "Pesan Layanan" untuk langsung terhubung ke WhatsApp sales.\n' +
      '• Atau ketuk tombol "Konsultasi Gratis" di tab "Home".\n' +
      '• Estimasi Instalasi: Umumnya 1–3 hari kerja setelah survey & konfirmasi (Broadband 3–5 hari kerja, Dedicated 7–14 hari kerja tergantung lokasi dan ketersediaan infrastruktur).\n' +
      '• Biaya Instalasi: Gratis (Free Instalasi) untuk paket Home Basic & Home Pro.'
    );
  }

  // Pertanyaan umum paket Broadband / WiFi
  if (hasAny(q, ['broadband', 'wifi', 'wi fi', 'wi-fi', 'rumah', 'kost', 'kos', 'kontrakan', 'umkm'])) {
    const basic = findPackage('1');
    const pro = findPackage('2');
    return (
      'Pilihan Paket Broadband / WiFi GDS Network (Unlimited & Free Router WiFi):\n\n' +
      `1. ${basic?.name} — ${basic?.speed} (${basic?.price})\n   ${basic?.description}\n\n` +
      `2. ${pro?.name} ⭐ Paling Populer — ${pro?.speed} (${pro?.price})\n   ${pro?.description}\n\n` +
      'Lihat detail lengkap & pesan langsung melalui tab "Paket" > "Broadband / Wifi".'
    );
  }

  // Pertanyaan umum Internet Dedicated
  if (hasAny(q, ['dedicated', '1:1', 'simetris', 'ip public', 'ip static', 'sla', 'bisnis'])) {
    const biz = findPackage('3');
    const ent = findPackage('4');
    return (
      'Pilihan Paket Internet Dedicated GDS Network (Bandwidth 1:1, SLA 99.9%, IP Public Static, NOC 24/7):\n\n' +
      `1. ${biz?.name} — ${biz?.speed} (${biz?.price})\n   ${biz?.description}\n\n` +
      `2. ${ent?.name} — ${ent?.speed} (${ent?.price})\n   ${ent?.description}\n\n` +
      'Lihat detail lengkap & pesan langsung melalui tab "Paket" > "Dedicated".'
    );
  }

  // Daftar semua paket / harga / kecepatan
  if (hasAny(q, ['paket', 'harga', 'biaya', 'tarif', 'list', 'daftar', 'berapa', 'mbps', 'kecepatan', 'internet'])) {
    const listText = GDS_PACKAGES.map((p) => {
      const tag = p.popular ? ' ⭐' : '';
      return `• ${p.name}${tag} (${p.speed}) — ${p.price}`;
    }).join('\n');

    return (
      'Berikut daftar paket internet GDS Network:\n\n' +
      listText +
      '\n\nKetik nama paket (misalnya "Home Pro" atau "Dedicated Business") untuk detail fitur lengkap, atau buka tab "Paket" untuk memesan via WhatsApp.'
    );
  }

  // Tentang GDS
  if (hasAny(q, ['tentang gds', 'apa itu gds', 'gds network', 'globalriau'])) {
    return (
      'GDS Network (PT Globalriau Data Solusi) adalah penyedia layanan internet (ISP) di Pekanbaru, Riau yang menyediakan:\n\n' +
      '• Internet Broadband / WiFi (rumah & UMKM)\n' +
      '• Internet Dedicated (bisnis & korporat)\n' +
      '• Managed Network Service\n' +
      '• NOC & Technical Support 24/7'
    );
  }

  // Fallback ramah & terarah
  return (
    'Maaf, GIVA belum menangkap maksud pertanyaanmu. Coba tanyakan dengan kata kunci seperti:\n\n' +
    '• "Daftar paket WiFi" atau "harga Home Pro"\n' +
    '• "Paket untuk kantor / Dedicated"\n' +
    '• "Cara pesan" / "cara bayar" / "area layanan"\n' +
    '• "Cara edit profil" atau "fitur aplikasi"\n' +
    '• "Gangguan jaringan" untuk bantuan teknis'
  );
}
