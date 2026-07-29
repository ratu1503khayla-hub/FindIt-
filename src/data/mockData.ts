import { ReportItem, User, NotificationItem, ActivityLog } from '../types';

export const INITIAL_USER: User = {
  id: 'usr_1',
  name: 'Ahmad Rizky',
  email: 'ahmad.rizky@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
  role: 'user',
  phone: '6281234567890',
  returnedItemsCount: 3,
};

export const ADMIN_USER: User = {
  id: 'usr_admin',
  name: 'Admin Lost & Found',
  email: 'admin@lostfound.id',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250',
  role: 'admin',
  phone: '628111222333',
  returnedItemsCount: 15,
};

export const INITIAL_ITEMS: ReportItem[] = [
  {
    id: 'item_1',
    type: 'hilang',
    title: 'Dompet Kulit Cokelat',
    category: 'Dompet',
    description: 'Dompet kulit warna cokelat tua merk Braun Buffel. Berisi KTP an Ahmad Rizky, kartu ATM Mandiri, dan beberapa uang tunai. Hilang di sekitar Food Court Mall Grand Indonesia.',
    location: 'Food Court Grand Indonesia, Jakarta Pusat',
    date: '2026-07-28',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600'
    ],
    reporterName: 'Ahmad Rizky',
    whatsappNumber: '6281234567890',
    status: 'Belum ditemukan',
    userId: 'usr_1',
    isVerified: true,
    createdAt: '2026-07-28T10:30:00Z',
    qrCode: 'LF-QR-ITEM-1-8932',
    views: 142,
  },
  {
    id: 'item_2',
    type: 'ditemukan',
    title: 'iPhone 13 Pro Warna Blue',
    category: 'HP',
    description: 'Ditemukan HP iPhone 13 Pro warna Sierra Blue dengan casing transparan motif bunga. Layar ada sedikit goresan di sudut kiri atas. Ditemukan di meja Perpustakaan Kampus B.',
    location: 'Perpustakaan Lt. 2 Kampus B UI, Depok',
    date: '2026-07-29',
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=600'
    ],
    reporterName: 'Siti Rahma',
    whatsappNumber: '6285711223344',
    status: 'Menunggu pemilik',
    userId: 'usr_2',
    isVerified: true,
    createdAt: '2026-07-29T08:15:00Z',
    qrCode: 'LF-QR-ITEM-2-7712',
    views: 89,
  },
  {
    id: 'item_3',
    type: 'hilang',
    title: 'Gantungan Kunci Mobil Honda',
    category: 'Kunci',
    description: 'Gantungan kunci remote mobil Honda Jazz dengan gantungan akrilik karakter anime. Terjatuh saat jalan kaki dari halte stasiun ke kantor.',
    location: 'Sekitar Stasiun Sudirman, Jakarta Pusat',
    date: '2026-07-27',
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=600'
    ],
    reporterName: 'Budi Santoso',
    whatsappNumber: '6281987654321',
    status: 'Belum ditemukan',
    userId: 'usr_3',
    isVerified: true,
    createdAt: '2026-07-27T14:20:00Z',
    qrCode: 'LF-QR-ITEM-3-4410',
    views: 65,
  },
  {
    id: 'item_4',
    type: 'ditemukan',
    title: 'Helm KYT Full Face Hitam Doff',
    category: 'Helm',
    description: 'Helm KYT full face warna hitam doff ukuran L tertinggal di area parkir motor B1 mall Senayan City. Kondisi busa masih bersih.',
    location: 'Parkiran Motor B1 Senayan City, Jakarta Selatan',
    date: '2026-07-26',
    images: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=600'
    ],
    reporterName: 'Deni Setiawan',
    whatsappNumber: '6281399887766',
    status: 'Sudah kembali',
    userId: 'usr_4',
    isVerified: true,
    createdAt: '2026-07-26T16:00:00Z',
    qrCode: 'LF-QR-ITEM-4-1029',
    views: 210,
    handoverDate: '2026-07-27',
  },
  {
    id: 'item_5',
    type: 'hilang',
    title: 'Laptop Macbook Air M1 Silver',
    category: 'Laptop',
    description: 'Tas laptop sleeve hitam berisi Macbook Air M1 Silver. Ada stiker logo React dan GitHub di bagian cover atas. Tertinggal di kafe Starbucks Tebet.',
    location: 'Starbucks Tebet Raya, Jakarta Selatan',
    date: '2026-07-28',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600'
    ],
    reporterName: 'Ahmad Rizky',
    whatsappNumber: '6281234567890',
    status: 'Belum ditemukan',
    userId: 'usr_1',
    isVerified: true,
    createdAt: '2026-07-28T19:45:00Z',
    qrCode: 'LF-QR-ITEM-5-9981',
    views: 310,
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Kategori & Lokasi Mirip!',
    message: 'Ada barang ditemukan kategori HP di Depok yang mungkin cocok dengan laporan Anda.',
    type: 'match',
    itemId: 'item_2',
    timestamp: '10 menit yang lalu',
    isRead: false,
  },
  {
    id: 'notif_2',
    title: 'Pengguna Menghubungi Anda',
    message: 'Siti Rahma melihat laporan dompet Anda dan ingin melakukan konfirmasi.',
    type: 'contact',
    itemId: 'item_1',
    timestamp: '2 jam yang lalu',
    isRead: false,
  },
  {
    id: 'notif_3',
    title: 'Status Laporan Diperbarui',
    message: 'Laporan Helm KYT Anda telah ditandai sebagai "Sudah Kembali". Terima kasih telah menggunakan Lost & Found!',
    type: 'status',
    itemId: 'item_4',
    timestamp: '1 hari yang lalu',
    isRead: true,
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log_1',
    userId: 'usr_1',
    userName: 'Ahmad Rizky',
    action: 'Membuat laporan barang hilang: Dompet Kulit Cokelat',
    timestamp: '2026-07-28 10:30',
  },
  {
    id: 'log_2',
    userId: 'usr_2',
    userName: 'Siti Rahma',
    action: 'Membuat laporan barang ditemukan: iPhone 13 Pro',
    timestamp: '2026-07-29 08:15',
  },
  {
    id: 'log_3',
    userId: 'usr_4',
    userName: 'Deni Setiawan',
    action: 'Menandai barang "Helm KYT" sebagai Sudah Kembali via QR Code',
    timestamp: '2026-07-27 17:00',
  }
];
