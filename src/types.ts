export interface UserProfile {
  id: string;
  name: string;
  username?: string;
  email: string;
  avatar: string;
  whatsappNumber: string;
  country?: string;
  bio: string;
  joinDate: string;
  location: string;
  role?: 'admin' | 'user' | 'mitra' | 'kurir';
  stats: {
    totalBagasi: number;
    totalCargo: number;
    rating: number;
  };
}

export interface AuthMethodToggle {
  id: string;
  name: string;
  provider: 'google' | 'apple' | 'facebook' | 'microsoft' | 'email' | 'phone' | 'passkey';
  isEnabled: boolean;
  icon?: any;
}

export interface LoginLog {
  id: string;
  userId: string;
  userName: string;
  method: string;
  device: string;
  location: string;
  timestamp: string;
  status: 'success' | 'failed';
}

export interface Bagasi {
  id: string;
  senderName: string;
  avatarUrl: string;
  departureDate: string;
  origin: string;
  destination: string;
  pricePerKg: number; // in IDR or EGP
  currency: 'IDR' | 'EGP';
  capacityKg: number;
  remainingKg: number;
  whatsappNumber: string;
  rating: number;
  reviewsCount: number;
  description: string;
  reviews: {
    reviewerName: string;
    rating: number;
    comment: string;
    date: string;
  }[];
  status?: 'Disetujui' | 'Tertunda' | 'Ditolak' | 'Suspend';
  dropOffLocation?: string;
  pickUpLocation?: string;
  eta?: string;
  verified?: boolean;
  isUserPost?: boolean;
}

export interface CargoOrder {
  id: string;
  senderName: string;
  whatsappNumber: string;
  recipientName: string;
  recipientAddress: string;
  recipientWhatsappNumber: string;
  domesticLogistics?: string;
  deliveryMethod?: 'Ambil di Gudang' | 'Kurir Domestik';
  itemImageUrl?: string;
  receivedImageUrl?: string;
  category: 'Dokumen' | 'Makanan' | 'Pakaian' | 'Elektronik' | 'Cargo Laut' | 'Cargo Udara';
  weightKg: number;
  origin: string;
  destination: string;
  trackingNumber: string;
  status: 'Diproses' | 'Di Gudang Jakarta' | 'Di Gudang Kairo' | 'Dalam Perjalanan' | 'Tiba di Kairo' | 'Tiba di Jakarta' | 'Selesai';
  estimatedArrival: string;
  dropOffLocation?: string;
  pickUpLocation?: string;
  history: {
    date: string;
    status: string;
    note: string;
  }[];
}

export interface Apartemen {
  id: string;
  title: string;
  region: 'Dekat Al Azhar' | 'Dekat Nasr City' | 'Dekat Madinat Nasr' | 'Dekat Metro' | 'Hay Asher' | 'Darasah';
  price: number; // in EGP
  roomsCount: number;
  hasAC: boolean;
  hasWiFi: boolean;
  isFurnished: boolean;
  imageUrl: string;
  googleMapsUrl: string;
  contactNumber: string;
  description: string;
  ownerName: string;
}

export interface RoommatePosting {
  id: string;
  title: string;
  location: string;
  price: number; // in EGP
  requiredCount: number;
  currentCount: number;
  gender: 'Putra' | 'Putri';
  description: string;
  contactNumber: string;
  createdAt: string;
  posterName: string;
}

export interface Tutor {
  id: string;
  name: string;
  subject: 'Bahasa Arab' | 'Nahwu' | 'Sharaf' | 'Inggris' | 'Matematika' | 'Ushul Fiqh' | 'Tafsir';
  rating: number;
  reviewsCount: number;
  pricePerHour: number; // in EGP
  currency: 'EGP';
  avatarUrl: string;
  bio: string;
  contactNumber: string;
  schedule: string[];
}

export interface JobPosting {
  id: string;
  title: string;
  companyName: string;
  category: 'Translator' | 'Desain' | 'Admin' | 'Les Privat' | 'Freelance' | 'Online';
  salary: string;
  location: string;
  description: string;
  requirements: string[];
  contactNumber: string;
  postedAt: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  category: 'Laptop' | 'HP' | 'Sepeda' | 'Meja Belajar' | 'Buku Kuliah' | 'Printer' | 'Rice Cooker' | 'Kulkas' | 'Kasur' | 'Lainnya';
  price: number; // in EGP
  condition: 'Baru' | 'Sangat Baik' | 'Baik' | 'Layak Pakai';
  imageUrl: string;
  sellerName: string;
  contactNumber: string;
  description: string;
  createdAt: string;
}

export interface StudentEvent {
  id: string;
  title: string;
  category: 'Kajian' | 'Turnamen Futsal' | 'Seminar' | 'Buka Bersama' | 'Workshop' | 'Lainnya';
  date: string;
  time: string;
  location: string;
  organizer: string;
  price: number; // 0 for free, in EGP
  registeredCount: number;
  maxCapacity?: number;
  imageUrl: string;
  description: string;
  isRegistered?: boolean;
}

export interface KampusInfo {
  id: string;
  title: string;
  category: 'Akademik' | 'Ujian' | 'Pengumuman' | 'Pembayaran' | 'Libur';
  date: string;
  content: string;
  important: boolean;
}

export interface NomorPenting {
  id: string;
  name: string;
  category: 'KBRI' | 'PPI' | 'Rumah Sakit' | 'Darurat' | 'Lainnya';
  phone: string;
  location?: string;
  mapsUrl?: string;
  description?: string;
}

export interface ForumReply {
  id: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  createdAt: string;
  isVerified?: boolean; // e.g. PPI committee or experienced senior
}

export interface ForumQuestion {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorAvatar?: string;
  category: string;
  createdAt: string;
  replies: ForumReply[];
  tags: string[];
  views: number;
}

export interface WalletTransaction {
  id: string;
  title: string;
  amount: number; // in EGP or IDR
  currency: 'EGP' | 'IDR';
  type: 'Pengeluaran' | 'Pemasukan';
  category: 'Sewa Apartemen' | 'Bagasi' | 'Titipan' | 'Iuran Acara' | 'Lainnya';
  date: string;
  recordedBy: string;
  notes?: string;
}
