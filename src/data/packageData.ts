export interface InternetPackage {
  id: string;
  name: string;
  speed: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const GDS_PACKAGES: InternetPackage[] = [
  {
    id: '1',
    name: 'Home Basic',
    speed: '20 Mbps',
    price: 'Rp 250.000 /bulan',
    description: 'Cocok untuk penggunaan rumah tangga standar, streaming HD, dan browsing lancar.',
    features: ['Unlimited Quota FUP', 'Free Instalasi', 'Support 24/7', 'Ideal untuk 3-5 perangkat'],
  },
  {
    id: '2',
    name: 'Home Pro',
    speed: '50 Mbps',
    price: 'Rp 400.000 /bulan',
    description: 'Pilihan terbaik untuk keluarga aktif, gaming online, dan kerja dari rumah (WFH).',
    features: ['Unlimited Quota FUP', 'Free Instalasi & Router', 'Prioritas Support', 'Ideal untuk 6-10 perangkat'],
    popular: true,
  },
  {
    id: '3',
    name: 'Dedicated Business',
    speed: '100 Mbps',
    price: 'Rp 950.000 /bulan',
    description: 'Solusi optimal untuk kantor, kafe, dan bisnis yang membutuhkan kestabilan tinggi.',
    features: ['Dedicated Bandwidth 1:1', 'IP Public Static', 'SLA 99%', 'Support Teknis Prioritas Utama'],
  },
  {
    id: '4',
    name: 'Enterprise Ultra',
    speed: '250 Mbps',
    price: 'Rp 2.100.000 /bulan',
    description: 'Koneksi kelas korporat untuk perusahaan skala besar dengan trafik data sangat tinggi.',
    features: ['Bandwidth Simetris Full', 'Multiple IP Public', 'Dedicated Account Manager', 'Garansi Perbaikan 2 Jam'],
  },
];