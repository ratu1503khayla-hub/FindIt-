export type ItemType = 'hilang' | 'ditemukan';

export type ItemStatus = 'Belum ditemukan' | 'Menunggu pemilik' | 'Sudah kembali' | 'Menunggu verifikasi';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
  phone: string;
  returnedItemsCount: number;
}

export interface ReportItem {
  id: string;
  type: ItemType;
  title: string;
  category: string;
  categoryOther?: string;
  description: string;
  location: string;
  date: string; // YYYY-MM-DD
  images: string[];
  reporterName: string;
  whatsappNumber: string;
  status: ItemStatus;
  userId: string;
  isVerified: boolean;
  createdAt: string;
  qrCode: string;
  views: number;
  handoverDate?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'match' | 'contact' | 'status' | 'admin';
  itemId?: string;
  timestamp: string;
  isRead: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: string;
}

export interface AbuseReport {
  id: string;
  itemId: string;
  itemTitle: string;
  reason: string;
  reporterEmail: string;
  status: 'pending' | 'resolved';
  createdAt: string;
}

export type ScreenView = 
  | 'splash'
  | 'login'
  | 'register'
  | 'home'
  | 'search'
  | 'detail'
  | 'add_lost'
  | 'add_found'
  | 'profile'
  | 'history'
  | 'settings'
  | 'admin'
  | 'notifications';

export const DEFAULT_CATEGORIES = [
  'HP',
  'Laptop',
  'Dompet',
  'Tas',
  'Kunci',
  'Helm',
  'Jaket',
  'Buku',
  'Kartu Identitas',
  'Aksesori',
  'Lainnya',
];
