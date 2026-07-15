import React, { useState, useEffect } from 'react';
import { Bagasi, CargoOrder } from '../../types';
import { 
  Users, 
  Luggage, 
  Package, 
  Home, 
  UserCheck, 
  GraduationCap, 
  ShoppingCart, 
  Calendar, 
  BookOpen, 
  DollarSign, 
  Award, 
  Send, 
  AlertTriangle, 
  BarChart3, 
  Settings, 
  LogOut,
  Search,
  Filter,
  ArrowUpDown,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Shield,
  Lock,
  Smartphone,
  Eye,
  Image,
  AlertOctagon,
  Activity,
  Heart,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Upload
} from 'lucide-react';

// Subcomponents imports
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import AdminDashboardHome from './AdminDashboardHome';
import AdminKeuangan from './AdminKeuangan';
import AdminBroadcast from './AdminBroadcast';
import AdminPengaturan from './AdminPengaturan';

// Types definition for our internal Admin dashboard
interface AdminUser {
  id: string;
  avatar: string;
  name: string;
  email: string;
  phone: string;
  status: 'Aktif' | 'Suspend' | 'Pending';
  role: 'Super Admin' | 'Admin' | 'Customer Service' | 'Mahasiswa';
  joinedDate: string;
}

interface AdminBagasi {
  id: string;
  name: string;
  route: string;
  pricePerKg: number;
  departureDate: string;
  capacity: number;
  remaining: number;
  rating: number;
  ordersCount: number;
  status: 'Disetujui' | 'Tertunda' | 'Ditolak' | 'Suspend';
  verified: boolean;
}

interface AdminApartemen {
  id: string;
  image: string;
  title: string;
  location: string;
  price: number;
  owner: string;
  status: 'Tersedia' | 'Disewa' | 'Tertunda' | 'Ditolak';
  rating: number;
  featured: boolean;
}

interface AdminRoommate {
  id: string;
  name: string;
  location: string;
  price: number;
  gender: 'Laki-laki' | 'Perempuan';
  status: 'Aktif' | 'Tutup';
  datePosted: string;
}

interface AdminMarketplace {
  id: string;
  image: string;
  title: string;
  category: string;
  price: number;
  seller: string;
  status: 'Aktif' | 'Terjual' | 'Tertunda';
}

interface AdminTutor {
  id: string;
  name: string;
  subject: string;
  rate: number;
  rating: number;
  bookings: number;
  status: 'Aktif' | 'Nonaktif';
}

interface AdminEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  participants: number;
  status: 'Mendatang' | 'Selesai' | 'Batal';
}

interface AdminCargo {
  id: string;
  sender: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  recipientAddress: string;
  status: 'Diproses' | 'Di Gudang Jakarta' | 'Di Gudang Kairo' | 'Dalam Perjalanan' | 'Tiba di Kairo' | 'Tiba di Jakarta' | 'Selesai';
  cost: number;
  provider: string;
  date: string;
  origin: string;
  destination: string;
  domesticLogistics?: string;
  deliveryMethod?: string;
  route: string;
  itemImage?: string;
  receivedImage?: string;
}

interface AdminPremium {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: 'Aktif' | 'Kedaluwarsa';
  paymentStatus: 'Lunas' | 'Tertunda';
}

interface AdminReport {
  id: string;
  reporter: string;
  reported: string;
  category: string;
  evidence: string;
  status: 'Tertunda' | 'Selesai' | 'Ditolak';
  date: string;
}

interface AuditLog {
  id: string;
  time: string;
  actor: string;
  action: string;
  details: string;
}

interface AdminConsoleProps {
  onBackToStudent: () => void;
  bagasiList?: Bagasi[];
  setBagasiList?: React.Dispatch<React.SetStateAction<Bagasi[]>>;
  onAddDeletedNotice?: (senderName: string, reason: string) => void;
  cargoOrders: CargoOrder[];
  setCargoOrders: React.Dispatch<React.SetStateAction<CargoOrder[]>>;
}

export default function AdminConsole({ onBackToStudent, bagasiList, setBagasiList, onAddDeletedNotice, cargoOrders, setCargoOrders }: AdminConsoleProps) {
  // Login State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin');
  const [twoFACode, setTwoFACode] = useState('');
  const [selectedRole, setSelectedRole] = useState<'Super Admin' | 'Admin' | 'Customer Service'>('Super Admin');
  const [loginError, setLoginError] = useState('');

  // UI State
  const [darkMode, setDarkMode] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [globalSearch, setGlobalSearch] = useState('');
  const [cargoSearch, setCargoSearch] = useState('');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Modals / Form states
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [deleteBagasiId, setDeleteBagasiId] = useState<string | null>(null);
  const [deleteReasonText, setDeleteReasonText] = useState<string>("Melanggar ketentuan batas wajar tarif / kontak tidak aktif");

  // User form states
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Mahasiswa' as AdminUser['role'],
    status: 'Aktif' as AdminUser['status']
  });

  // Seed / Mock states for all tables
  const [users, setUsers] = useState<AdminUser[]>([
    { id: 'USR-001', name: 'Ahmad Fauzi', email: 'ahmadfauzi@gmail.com', phone: '+201099887766', status: 'Aktif', role: 'Mahasiswa', joinedDate: '2026-06-01' },
    { id: 'USR-002', name: 'Laila Syarifah', email: 'lailasyarifah@gmail.com', phone: '+201122334455', status: 'Aktif', role: 'Mahasiswa', joinedDate: '2026-06-05' },
    { id: 'USR-003', name: 'Ustadz Rizky Ananda', email: 'rizkyananda@azhar.edu', phone: '+201012345678', status: 'Aktif', role: 'Admin', joinedDate: '2026-05-15' },
    { id: 'USR-004', name: 'Fahmi Abdurrahman', email: 'fahmiabdur@gmail.com', phone: '+201287654321', status: 'Aktif', role: 'Mahasiswa', joinedDate: '2026-05-20' },
    { id: 'USR-005', name: 'Zainuddin Al-Fatih', email: 'zainuddinfatih@gmail.com', phone: '+201145678901', status: 'Suspend', role: 'Mahasiswa', joinedDate: '2026-06-12' },
    { id: 'USR-006', name: 'Nadia Az-Zahra', email: 'nadiaazahra@gmail.com', phone: '+201276543210', status: 'Pending', role: 'Mahasiswa', joinedDate: '2026-07-02' },
    { id: 'USR-007', name: 'Hasan Basri', email: 'hasanbasri@outlook.com', phone: '+201599881122', status: 'Aktif', role: 'Customer Service', joinedDate: '2026-04-10' },
    { id: 'USR-008', name: 'Fathimah Az-Zahra', email: 'fathimah@gmail.com', phone: '+201088775544', status: 'Aktif', role: 'Mahasiswa', joinedDate: '2026-07-05' }
  ]);

  const [bagasi, setBagasi] = useState<AdminBagasi[]>([
    { id: 'BAG-001', name: 'Ustadz Rizky Ananda', route: 'Jakarta ➔ Cairo', pricePerKg: 95000, departureDate: '2026-07-20', capacity: 30, remaining: 18, rating: 4.9, ordersCount: 15, status: 'Disetujui', verified: true },
    { id: 'BAG-002', name: 'Fahmi Abdurrahman', route: 'Surabaya ➔ Cairo', pricePerKg: 100000, departureDate: '2026-07-28', capacity: 25, remaining: 12, rating: 4.8, ordersCount: 8, status: 'Disetujui', verified: true },
    { id: 'BAG-003', name: 'Nadia Az-Zahra', route: 'Cairo ➔ Jakarta', pricePerKg: 120, departureDate: '2026-08-05', capacity: 40, remaining: 35, rating: 5.0, ordersCount: 4, status: 'Disetujui', verified: false },
    { id: 'BAG-004', name: 'Muhammad Ali', route: 'Solo ➔ Cairo', pricePerKg: 90000, departureDate: '2026-07-15', capacity: 30, remaining: 5, rating: 4.5, ordersCount: 19, status: 'Tertunda', verified: false },
    { id: 'BAG-005', name: 'Syarifah Aminah', route: 'Jakarta ➔ Cairo', pricePerKg: 95000, departureDate: '2026-07-25', capacity: 20, remaining: 20, rating: 0, ordersCount: 0, status: 'Tertunda', verified: false }
  ]);

  useEffect(() => {
    if (bagasiList) {
      const mapped: AdminBagasi[] = bagasiList.map(b => {
        const route = `${b.origin} ➔ ${b.destination}`;
        return {
          id: b.id,
          name: b.senderName,
          route,
          pricePerKg: b.pricePerKg,
          departureDate: b.departureDate,
          capacity: b.capacityKg,
          remaining: b.remainingKg,
          rating: b.rating,
          ordersCount: b.reviewsCount,
          status: b.status || 'Disetujui',
          verified: b.verified || false
        };
      });
      setBagasi(mapped);
    }
  }, [bagasiList]);

  const [apartemens, setApartemens] = useState<AdminApartemen[]>([
    { id: 'APT-001', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=150', title: 'Apartemen Hay Asher Modern', location: 'Hay Asher, Samping Masjid', price: 3500, owner: 'Ustadz Rizky Ananda', status: 'Tersedia', rating: 4.8, featured: true },
    { id: 'APT-002', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=150', title: 'Flat Mahasiswa Murah', location: 'Tahrir, Dekat Metro', price: 2200, owner: 'Syarif Abdullah', status: 'Tersedia', rating: 4.3, featured: false },
    { id: 'APT-003', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=150', title: 'Premium Flat Nasr City', location: 'Nasr City, Dekat Mall', price: 4800, owner: 'Ahmad Fauzi', status: 'Disewa', rating: 4.9, featured: true },
    { id: 'APT-004', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=150', title: 'Flat Darasah Putri', location: 'Darasah, Dekat Al-Azhar', price: 2800, owner: 'Fatimah Mansur', status: 'Tertunda', rating: 0, featured: false }
  ]);

  const [roommates, setRoommates] = useState<AdminRoommate[]>([
    { id: 'RM-001', name: 'Zulfikar Ahmad', location: 'Hay Asher, Nasr City', price: 800, gender: 'Laki-laki', status: 'Aktif', datePosted: '2026-07-05' },
    { id: 'RM-002', name: 'Aisyah Humaira', location: 'Darasah, Kairo', price: 1000, gender: 'Perempuan', status: 'Aktif', datePosted: '2026-07-08' },
    { id: 'RM-003', name: 'Budi Santoso', location: 'Abbaseya, Dekat Kampus', price: 750, gender: 'Laki-laki', status: 'Tutup', datePosted: '2026-06-28' }
  ]);

  const [marketplace, setMarketplace] = useState<AdminMarketplace[]>([
    { id: 'MK-001', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150', title: 'Rice Cooker Cosmos 1.8L', category: 'Elektronik', price: 450, seller: 'Ahmad Fauzi', status: 'Aktif' },
    { id: 'MK-002', image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=150', title: 'Kamus Arab-Indonesia Al-Munawwir', category: 'Buku & Kuliah', price: 250, seller: 'Laila Syarifah', status: 'Aktif' },
    { id: 'MK-003', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150', title: 'Headphone SONY Noise Cancelling', category: 'Elektronik', price: 1200, seller: 'Fahmi Abdurrahman', status: 'Terjual' },
    { id: 'MK-004', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150', title: 'Sepatu Olahraga Adidas', category: 'Fashion & Sepatu', price: 650, seller: 'Zainuddin Al-Fatih', status: 'Tertunda' }
  ]);

  const [tutors, setTutors] = useState<AdminTutor[]>([
    { id: 'TUT-001', name: 'Ustadz Ahmad Mudarris, Lc.', subject: 'Shorof & Nahwu Al-Azhar', rate: 120, rating: 4.9, bookings: 42, status: 'Aktif' },
    { id: 'TUT-002', name: 'Dr. Syihabuddin Malik', subject: 'Kajian Tafsir Jalalain', rate: 150, rating: 5.0, bookings: 28, status: 'Aktif' },
    { id: 'TUT-003', name: 'Hasan Jamil, M.A.', subject: 'Bahasa Arab Fushah & Amiyah', rate: 100, rating: 4.7, bookings: 31, status: 'Aktif' }
  ]);

  const [events, setEvents] = useState<AdminEvent[]>([
    { id: 'EV-001', title: 'Seminar Kebangsaan PPI Mesir 2026', date: '2026-07-15', location: 'Aula KPMI, Nasr City', participants: 250, status: 'Mendatang' },
    { id: 'EV-002', title: 'Pelatihan Desain Grafis Mahasiswa', date: '2026-07-22', location: 'Sekretariat PPI, Darasah', participants: 45, status: 'Mendatang' },
    { id: 'EV-003', title: 'Silaturahmi Akbar Musim Panas', date: '2026-06-25', location: 'Taman Al-Azhar, Kairo', participants: 500, status: 'Selesai' }
  ]);

  const [cargoOrdersList, setCargoOrdersList] = useState<AdminCargo[]>(cargoOrders.map(o => ({
    id: o.id,
    sender: o.senderName,
    senderPhone: o.whatsappNumber,
    receiverName: o.recipientName,
    receiverPhone: o.recipientWhatsappNumber,
    recipientAddress: o.recipientAddress,
    status: o.status as any,
    cost: o.weightKg * 95000,
    provider: o.domesticLogistics || 'Kairo Connect Cargo',
    date: o.history[0]?.date.split(' ')[0] || '',
    origin: o.origin,
    destination: o.destination,
    domesticLogistics: o.domesticLogistics,
    deliveryMethod: o.deliveryMethod,
    route: `${o.origin.includes('Kairo') ? 'Kairo' : 'Jakarta'} - ${o.destination.includes('Jakarta') ? 'Jakarta' : 'Kairo'}`,
    itemImage: o.itemImageUrl,
    receivedImage: o.receivedImageUrl
  })));

  useEffect(() => {
    setCargoOrdersList(cargoOrders.map(o => ({
      id: o.id,
      sender: o.senderName,
      senderPhone: o.whatsappNumber,
      receiverName: o.recipientName,
      receiverPhone: o.recipientWhatsappNumber,
      recipientAddress: o.recipientAddress,
      status: o.status as any,
      cost: o.weightKg * 95000,
      provider: o.domesticLogistics || 'Kairo Connect Cargo',
      date: o.history[0]?.date.split(' ')[0] || '',
      origin: o.origin,
      destination: o.destination,
      domesticLogistics: o.domesticLogistics,
      deliveryMethod: o.deliveryMethod,
      route: `${o.origin.includes('Kairo') ? 'Kairo' : 'Jakarta'} - ${o.destination.includes('Jakarta') ? 'Jakarta' : 'Kairo'}`,
      itemImage: o.itemImageUrl,
      receivedImage: o.receivedImageUrl
    })));
  }, [cargoOrders]);

  const [premiumListings, setPremiumListings] = useState<AdminPremium[]>([
    { id: 'PRM-001', name: 'Apartemen Hay Asher Modern', startDate: '2026-07-01', endDate: '2026-07-31', status: 'Aktif', paymentStatus: 'Lunas' },
    { id: 'PRM-002', name: 'Sponsorship Jasa Bagasi Rizky', startDate: '2026-07-05', endDate: '2026-08-05', status: 'Aktif', paymentStatus: 'Lunas' },
    { id: 'PRM-003', name: 'Flat Tahrir Murah - Promo', startDate: '2026-06-01', endDate: '2026-07-01', status: 'Kedaluwarsa', paymentStatus: 'Lunas' }
  ]);

  const [reports, setReports] = useState<AdminReport[]>([
    { id: 'REP-001', reporter: 'Aisyah Putri', reported: 'Zainuddin Al-Fatih', category: 'Spam Marketplace', evidence: 'Posting barang palsu berulang kali', status: 'Tertunda', date: '2026-07-07' },
    { id: 'REP-002', reporter: 'Budi Santoso', reported: 'Apartemen Hay Asher Putri', category: 'Deskripsi Palsu', evidence: 'Foto apartemen tidak sesuai dengan kondisi aslinya', status: 'Selesai', date: '2026-06-30' }
  ]);

  const [campusInfo, setCampusInfo] = useState([
    { id: 'CMP-001', title: 'Jadwal Pendaftaran Kuliah Universitas Al-Azhar 2026/2027', category: 'Akademik', author: 'Humas PPI Mesir', date: '2026-07-01', status: 'Diterbitkan' },
    { id: 'CMP-002', title: 'Syarat Pengajuan Muadalah Ijazah Kemenag RI', category: 'Dokumen', author: 'Ustadz Rizky Ananda', date: '2026-06-24', status: 'Diterbitkan' },
    { id: 'CMP-003', title: 'Beasiswa Pendidikan Musim Panas di Kairo', category: 'Beasiswa', author: 'Depdikbud PPI', date: '2026-07-05', status: 'Draf' }
  ]);

  // Real-time Audit Logs & Activity Tracker
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: 'LOG-301', time: '2026-07-09 01:45', actor: 'Ahmad (Super Admin)', action: 'Status Verifikasi', details: 'Verifikasi bagasi Rizky Ananda disetujui' },
    { id: 'LOG-302', time: '2026-07-09 00:10', actor: 'Hasan (CS)', action: 'Laporan Selesai', details: 'Menyelesaikan laporan pelanggaran marketplace #REP-002' },
    { id: 'LOG-303', time: '2026-07-08 18:30', actor: 'Ahmad (Super Admin)', action: 'Akun Suspend', details: 'Melakukan suspend pada akun Zainuddin Al-Fatih' }
  ]);

  // Real-time Notifications state
  const [notifications, setNotifications] = useState([
    { id: 'nt-1', title: 'Pengguna Baru Terdaftar', description: 'Fathimah Az-Zahra baru saja mendaftar ke Kairo Connect.', time: '10 menit yang lalu', type: 'user' as const, read: false },
    { id: 'nt-2', title: 'Pengiriman Cargo Baru', description: 'Laila Syarifah membuat pesanan pengiriman dokumen baru.', time: '1 jam yang lalu', type: 'order' as const, read: false },
    { id: 'nt-3', title: 'Pembayaran Premium Masuk', description: 'Pembayaran sponsorship apartemen PRM-001 berhasil diverifikasi.', time: '2 jam yang lalu', type: 'payment' as const, read: true },
    { id: 'nt-4', title: 'Laporan Pelanggaran Baru', description: 'Aisyah Putri melaporkan pengguna Zainuddin Al-Fatih.', time: '1 hari yang lalu', type: 'report' as const, read: false }
  ]);

  // Handle Logins & Security Check with 2FA
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setLoginError('Username dan Password wajib diisi.');
      return;
    }

    if (username.toLowerCase() === 'admin' && password === 'admin') {
      if (twoFACode && twoFACode !== '123456') {
        setLoginError('Kode 2FA salah! Masukkan kode 123456 untuk simulasi demo.');
        return;
      }
      setIsLoggedIn(true);
      setLoginError('');
      addAuditLog('Login Sistem', `Berhasil masuk sebagai ${selectedRole}`);
    } else {
      setLoginError('Kredensial salah! Gunakan: admin / admin (2FA Opsional: 123456).');
    }
  };

  // Helper to add log entries
  const addAuditLog = (action: string, details: string) => {
    const now = new Date();
    const timeStr = `${now.toISOString().substring(0, 10)} ${now.toTimeString().substring(0, 5)}`;
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      time: timeStr,
      actor: `${username} (${selectedRole})`,
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Sorting helper
  const [sortField, setSortField] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const handleSort = (field: string) => {
    const order = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortOrder(order);
  };

  // Generic Search / Filter helper
  function filterBySearch<T>(list: T[], searchField: keyof T): T[] {
    if (!globalSearch) return list;
    return list.filter(item => {
      const val = item[searchField];
      return val && val.toString().toLowerCase().includes(globalSearch.toLowerCase());
    });
  }

  // Table management handlers with full CRUD capabilities
  const handleUserSuspend = (id: string, currentStatus: string) => {
    const targetStatus = currentStatus === 'Suspend' ? 'Aktif' : 'Suspend';
    setUsers(users.map(u => u.id === id ? { ...u, status: targetStatus } : u));
    addAuditLog('Status Akun', `Mengubah status pengguna ${id} menjadi ${targetStatus}`);
  };

  const handleUserVerify = (id: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: 'Aktif' } : u));
    addAuditLog('Verifikasi Akun', `Menyetujui verifikasi akun pengguna ${id}`);
  };

  const handleUserDelete = (id: string) => {
    if (window.confirm('Yakin ingin menghapus pengguna ini secara permanen dari database?')) {
      setUsers(users.filter(u => u.id !== id));
      addAuditLog('Hapus Akun', `Menghapus akun pengguna ${id} secara permanen`);
    }
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `USR-0${users.length + 1}`;
    const newUser: AdminUser = {
      id: newId,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      name: userForm.name,
      email: userForm.email,
      phone: userForm.phone,
      role: userForm.role,
      status: userForm.status,
      joinedDate: new Date().toISOString().substring(0, 10)
    };

    setUsers([newUser, ...users]);
    setShowAddUserModal(false);
    setUserForm({ name: '', email: '', phone: '', role: 'Mahasiswa', status: 'Aktif' });
    addAuditLog('Tambah Akun', `Menambahkan pengguna baru ${userForm.name} (${newId})`);
  };

  // Bagasi Management Handlers
  const handleBagasiStatus = (id: string, status: AdminBagasi['status']) => {
    setBagasi(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    if (setBagasiList) {
      setBagasiList(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    }
    addAuditLog('Status Bagasi', `Mengubah status listing bagasi ${id} menjadi ${status}`);
  };

  const handleBagasiVerify = (id: string) => {
    setBagasi(prev => prev.map(b => b.id === id ? { ...b, verified: !b.verified } : b));
    if (setBagasiList) {
      setBagasiList(prev => prev.map(b => b.id === id ? { ...b, verified: !b.verified } : b));
    }
    addAuditLog('Verifikasi Bagasi', `Mengubah status lencana verifikasi bagasi ${id}`);
  };

  const handleBagasiDelete = (id: string) => {
    setDeleteBagasiId(id);
    setDeleteReasonText("Melanggar ketentuan batas wajar tarif / kontak tidak aktif");
  };

  const confirmBagasiDelete = () => {
    if (!deleteBagasiId) return;
    const itemToDelete = bagasiList?.find(b => b.id === deleteBagasiId);
    const senderName = itemToDelete ? itemToDelete.senderName : 'Penyedia Bagasi';
    const finalReason = deleteReasonText.trim() || "Melanggar ketentuan kebijakan Kairo Connect";

    setBagasi(prev => prev.filter(b => b.id !== deleteBagasiId));
    if (setBagasiList) {
      setBagasiList(prev => prev.filter(b => b.id !== deleteBagasiId));
    }

    if (onAddDeletedNotice) {
      onAddDeletedNotice(senderName, finalReason);
    }

    addAuditLog('Hapus Bagasi', `Menghapus listing bagasi ${deleteBagasiId} - Alasan: ${finalReason}`);
    setDeleteBagasiId(null);
  };

  // Apartemen Management Handlers
  const handleApartemenStatus = (id: string, status: AdminApartemen['status']) => {
    setApartemens(apartemens.map(a => a.id === id ? { ...a, status } : a));
    addAuditLog('Status Apartemen', `Mengubah status listing apartemen ${id} menjadi ${status}`);
  };

  const handleApartemenFeatured = (id: string) => {
    setApartemens(apartemens.map(a => a.id === id ? { ...a, featured: !a.featured } : a));
    addAuditLog('Featured Apartemen', `Mengubah status rekomendasi unggulan apartemen ${id}`);
  };

  const handleApartemenDelete = (id: string) => {
    if (window.confirm('Hapus listing properti apartemen ini?')) {
      setApartemens(apartemens.filter(a => a.id !== id));
      addAuditLog('Hapus Apartemen', `Menghapus listing apartemen ${id}`);
    }
  };

  // Roommate Management Handlers
  const handleRoommateToggle = (id: string) => {
    setRoommates(roommates.map(r => {
      if (r.id === id) {
        const nextStatus = r.status === 'Aktif' ? 'Tutup' : 'Aktif';
        return { ...r, status: nextStatus };
      }
      return r;
    }));
    addAuditLog('Status Roommate', `Mengubah status roommate ${id}`);
  };

  // Marketplace Handlers
  const handleMarketStatus = (id: string, status: AdminMarketplace['status']) => {
    setMarketplace(marketplace.map(m => m.id === id ? { ...m, status } : m));
    addAuditLog('Status Marketplace', `Mengubah status barang marketplace ${id} menjadi ${status}`);
  };

  const handleMarketDelete = (id: string) => {
    if (window.confirm('Hapus item marketplace ini?')) {
      setMarketplace(marketplace.filter(m => m.id !== id));
      addAuditLog('Hapus Item Marketplace', `Menghapus item marketplace ${id}`);
    }
  };

  // Tutor Handlers
  const handleTutorToggle = (id: string) => {
    setTutors(tutors.map(t => {
      if (t.id === id) {
        const next = t.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
        return { ...t, status: next };
      }
      return t;
    }));
    addAuditLog('Status Tutor', `Mengubah status tutor ${id}`);
  };

  // Event Handlers
  const handleEventStatus = (id: string, status: AdminEvent['status']) => {
    setEvents(events.map(e => e.id === id ? { ...e, status } : e));
    addAuditLog('Status Event', `Mengubah status event ${id} menjadi ${status}`);
  };

  // Cargo Handlers
  const handleCargoStatus = (id: string, status: AdminCargo['status']) => {
    // Update local display
    setCargoOrdersList(cargoOrdersList.map(c => c.id === id ? { ...c, status } : c));
    
    // Update main App state
    setCargoOrders(prev => prev.map(c => c.id === id ? { ...c, status: status } : c));
    
    addAuditLog('Status Cargo', `Mengubah status pengiriman kargo ${id} menjadi ${status}`);
  };

  const handleUploadReceivedPhoto = (id: string) => {
    // Simulating photo upload by setting a placeholder image
    const mockImageUrl = "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?q=80&w=800&auto=format&fit=crop";
    
    // Update local display
    setCargoOrdersList(prev => prev.map(c => c.id === id ? { ...c, receivedImage: mockImageUrl } : c));
    
    // Update main App state
    setCargoOrders(prev => prev.map(c => c.id === id ? { ...c, receivedImageUrl: mockImageUrl } : c));
    
    addAuditLog('Upload Foto', `Menambahkan foto penerimaan untuk kargo ${id}`);
  };

  const handleSendWhatsApp = (c: AdminCargo) => {
    if (!c.receivedImage) return;
    
    const message = `Halo Kak ${c.sender},\n\nBarang kargo Anda dengan No. Order *${c.id}* sudah kami terima di gudang Kairo Connect.\n\nBerikut foto barang yang kami terima: ${c.receivedImage}\n\nBarang akan segera kami proses untuk pengantaran ke tujuan. Terima kasih!`;
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${c.senderPhone.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    window.open(waUrl, '_blank');
    addAuditLog('WhatsApp Notification', `Mengirim foto penerimaan kargo ${c.id} ke WhatsApp pengirim`);
  };

  // Report Handlers
  const handleReportAction = (id: string, status: AdminReport['status']) => {
    setReports(reports.map(r => r.id === id ? { ...r, status } : r));
    addAuditLog('Penyelesaian Laporan', `Mengubah status laporan ${id} menjadi ${status}`);
  };

  // Premium Listing Handlers
  const handlePremiumStatus = (id: string, status: AdminPremium['status']) => {
    setPremiumListings(premiumListings.map(p => p.id === id ? { ...p, status } : p));
    addAuditLog('Status Premium', `Mengubah status listing premium ${id} menjadi ${status}`);
  };

  // Campus Info Handlers
  const handleCampusStatus = (id: string, status: 'Diterbitkan' | 'Draf') => {
    setCampusInfo(campusInfo.map(c => c.id === id ? { ...c, status } : c));
    addAuditLog('Status Informasi Kampus', `Mengubah status info kampus ${id} menjadi ${status}`);
  };

  // Dynamic Content Render Engine
  const renderContent = () => {
    const isCS = selectedRole === 'Customer Service';
    const isAdmin = selectedRole === 'Admin' || selectedRole === 'Super Admin';

    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <AdminDashboardHome darkMode={darkMode} cargoOrders={cargoOrders} />
            
            {/* Real-time Audit & Activity Log */}
            <div className={`p-5 rounded-2xl border ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center justify-between border-b pb-3 border-slate-100 dark:border-slate-800 mb-4">
                <div className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-blue-500 animate-pulse" />
                  <h3 className="text-sm font-bold">Log Aktivitas Admin &amp; Keamanan Terkini</h3>
                </div>
                <span className="text-[10px] bg-blue-500/10 text-blue-400 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Audit Trail
                </span>
              </div>
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-2 scrollbar-thin">
                {auditLogs.map((log) => (
                  <div key={log.id} className="text-xs flex items-start justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/50 hover:border-slate-700/50 transition">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-[10px] text-blue-500 font-bold">{log.id}</span>
                        <span className="font-bold">{log.actor}</span>
                        <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-md font-bold">
                          {log.action}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px]">{log.details}</p>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'pengguna':
        const filteredUsers = filterBySearch<AdminUser>(users, 'name');
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold">Manajemen Pengguna ({filteredUsers.length})</h3>
                <p className="text-xs text-slate-400">Verifikasi, suspensi, dan tambah-edit user.</p>
              </div>
              <button
                onClick={() => setShowAddUserModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded-xl text-xs flex items-center space-x-1.5 transition shadow-lg shadow-blue-500/10"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Pengguna</span>
              </button>
            </div>

            {/* Table wrapper */}
            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Foto</th>
                      <th className="p-4 font-bold">Nama</th>
                      <th className="p-4 font-bold">Email</th>
                      <th className="p-4 font-bold">WhatsApp</th>
                      <th className="p-4 font-bold">Role</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold">Tanggal Daftar</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4">
                          <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                        </td>
                        <td className="p-4 font-bold">{u.name}</td>
                        <td className="p-4 text-slate-400">{u.email}</td>
                        <td className="p-4 font-mono">{u.phone}</td>
                        <td className="p-4 font-semibold">{u.role}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                            u.status === 'Aktif' 
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10' 
                              : u.status === 'Suspend' 
                              ? 'bg-rose-500/10 text-rose-500 border-rose-500/10' 
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="p-4 text-slate-400">{u.joinedDate}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-center space-x-1">
                            <button
                              onClick={() => handleUserSuspend(u.id, u.status)}
                              className={`p-1.5 rounded-lg border text-[10px] font-bold ${
                                u.status === 'Suspend'
                                  ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                                  : 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                              }`}
                              title={u.status === 'Suspend' ? 'Aktifkan' : 'Suspend'}
                            >
                              {u.status === 'Suspend' ? 'Aktifkan' : 'Suspend'}
                            </button>
                            {u.status === 'Pending' && (
                              <button
                                onClick={() => handleUserVerify(u.id)}
                                className="p-1.5 rounded-lg border bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px] font-bold"
                                title="Verifikasi"
                              >
                                Verifikasi
                              </button>
                            )}
                            <button
                              onClick={() => handleUserDelete(u.id)}
                              className="p-1.5 rounded-lg border bg-slate-800 border-slate-700 text-red-500 hover:text-red-400"
                              title="Hapus"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'bagasi':
        const filteredBagasi = filterBySearch<AdminBagasi>(bagasi, 'name');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Penyedia Bagasi ({filteredBagasi.length})</h3>
              <p className="text-xs text-slate-400">Persetujuan lisensi rute penerbangan, rating, dan sisa berat kapasitas.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Penyedia</th>
                      <th className="p-4 font-bold">Rute</th>
                      <th className="p-4 font-bold">Harga/kg</th>
                      <th className="p-4 font-bold">Keberangkatan</th>
                      <th className="p-4 font-bold">Sisa Kapasitas</th>
                      <th className="p-4 font-bold">Rating</th>
                      <th className="p-4 font-bold">Total Order</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredBagasi.map(b => (
                      <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <span className="font-bold">{b.name}</span>
                            {b.verified && (
                              <span className="bg-blue-500/10 text-blue-500 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                                Verified
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-4 font-semibold text-slate-300">{b.route}</td>
                        <td className="p-4 font-bold text-emerald-500">
                          {b.pricePerKg.toLocaleString('id-ID')} {b.route.includes('Cairo') && !b.route.startsWith('Cairo') ? 'IDR' : 'EGP'}
                        </td>
                        <td className="p-4 text-slate-400">{b.departureDate}</td>
                        <td className="p-4 font-bold">{b.remaining} / {b.capacity} kg</td>
                        <td className="p-4 text-amber-500 font-bold">⭐ {b.rating > 0 ? b.rating : 'Baru'}</td>
                        <td className="p-4 font-mono">{b.ordersCount}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            b.status === 'Disetujui'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : b.status === 'Tertunda'
                              ? 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                              : 'bg-rose-500/10 text-rose-500 border-rose-500/10'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center space-x-1">
                            {b.status === 'Tertunda' && (
                              <>
                                <button
                                  onClick={() => handleBagasiStatus(b.id, 'Disetujui')}
                                  className="p-1 px-2 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold"
                                >
                                  Setujui
                                </button>
                                <button
                                  onClick={() => handleBagasiStatus(b.id, 'Ditolak')}
                                  className="p-1 px-2 rounded-lg bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-bold"
                                >
                                  Tolak
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => handleBagasiVerify(b.id)}
                              className="p-1 px-2 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/20 text-[10px] font-bold"
                            >
                              Lencana
                            </button>
                            <button
                              onClick={() => handleBagasiDelete(b.id)}
                              className="p-1 rounded-lg border bg-slate-800 border-slate-700 text-red-500"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'pengiriman':
        const filteredCargo = cargoOrdersList.filter(c => c.sender.toLowerCase().includes(cargoSearch.toLowerCase()));
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold">Kirim Barang ({filteredCargo.length})</h3>
                <p className="text-xs text-slate-400">Lacak order kiriman cargo mahasiswa dari Jakarta ke Kairo atau sebaliknya.</p>
              </div>
              <input
                type="text"
                placeholder="Cari pengirim..."
                value={cargoSearch}
                onChange={(e) => setCargoSearch(e.target.value)}
                className={`p-2 border rounded text-xs ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'}`}
              />
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">No. Order</th>
                      <th className="p-4 font-bold">Rute</th>
                      <th className="p-4 font-bold">Pengirim</th>
                      <th className="p-4 font-bold">Telp Pengirim</th>
                      <th className="p-4 font-bold">Penerima</th>
                      <th className="p-4 font-bold">Telp Penerima</th>
                      <th className="p-4 font-bold">Alamat Penerima</th>
                      <th className="p-4 font-bold">Biaya</th>
                      <th className="p-4 font-bold">Provider</th>
                      <th className="p-4 font-bold">Tanggal</th>
                      <th className="p-4 font-bold">Foto Diterima</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Ganti Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredCargo.map(c => (
                      <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-mono font-bold text-blue-500">{c.id}</td>
                        <td className="p-4 text-slate-500 font-medium">{c.route}</td>
                        <td className="p-4 font-bold">{c.sender}</td>
                        <td className="p-4 text-slate-400 font-mono text-[10px]">{c.senderPhone}</td>
                        <td className="p-4 text-slate-400">{c.receiverName}</td>
                        <td className="p-4 text-slate-400 font-mono text-[10px]">{c.receiverPhone}</td>
                        <td className="p-4 text-slate-400">{c.recipientAddress}</td>
                        <td className="p-4 font-bold text-emerald-500">IDR {c.cost.toLocaleString('id-ID')}</td>
                        <td className="p-4 text-slate-400 text-[10px]">{c.domesticLogistics || '-'}</td>
                        <td className="p-4 text-slate-400">{c.date}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            {c.receivedImage ? (
                              <>
                                <button
                                  onClick={() => setSelectedPhoto(c.receivedImage!)}
                                  className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg hover:bg-blue-500/20 transition-colors"
                                  title="Lihat Foto"
                                >
                                  <Image size={14} />
                                </button>
                                <button
                                  onClick={() => handleSendWhatsApp(c)}
                                  className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500/20 transition-colors"
                                  title="Kirim ke WhatsApp"
                                >
                                  <Smartphone size={14} />
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => handleUploadReceivedPhoto(c.id)}
                                className="p-1.5 bg-slate-800 border border-slate-700 text-slate-400 rounded-lg hover:bg-slate-700 hover:text-slate-200 transition-colors flex items-center gap-1.5"
                                title="Upload Foto"
                              >
                                <Upload size={12} />
                                <span className="text-[9px] font-bold">Upload</span>
                              </button>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            c.status === 'Selesai'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : 'bg-blue-500/10 text-blue-500 border-blue-500/10'
                          }`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <select
                            value={c.status}
                            onChange={(e) => handleCargoStatus(c.id, e.target.value as any)}
                            className="bg-slate-800 border border-slate-700 text-[10px] font-bold rounded-lg px-2 py-1 text-slate-200"
                          >
                            <option value="Diproses">Diproses</option>
                            {c.route.includes('Jakarta - Kairo') ? (
                              <>
                                <option value="Di Gudang Jakarta">Di Gudang Jakarta</option>
                                <option value="Dalam Perjalanan">Dalam Perjalanan</option>
                                <option value="Tiba di Kairo">Tiba di Kairo</option>
                              </>
                            ) : (
                              <>
                                <option value="Di Gudang Kairo">Di Gudang Kairo</option>
                                <option value="Dalam Perjalanan">Dalam Perjalanan</option>
                                <option value="Tiba di Jakarta">Tiba di Jakarta</option>
                              </>
                            )}
                            <option value="Selesai">Selesai</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'apartemen':
        const filteredApts = filterBySearch<AdminApartemen>(apartemens, 'title');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Sewa Apartemen ({filteredApts.length})</h3>
              <p className="text-xs text-slate-400">Kelola listings apartemen mahasiswa, rekomendasikan ke unggulan (Featured).</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Foto</th>
                      <th className="p-4 font-bold">Nama Properti</th>
                      <th className="p-4 font-bold">Lokasi</th>
                      <th className="p-4 font-bold">Harga Sewa</th>
                      <th className="p-4 font-bold">Pemilik / Broker</th>
                      <th className="p-4 font-bold">Rating</th>
                      <th className="p-4 font-bold">Featured</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredApts.map(a => (
                      <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4">
                          <img src={a.image} alt={a.title} className="w-12 h-8 rounded-lg object-cover border border-slate-700" />
                        </td>
                        <td className="p-4 font-bold">{a.title}</td>
                        <td className="p-4 text-slate-400">{a.location}</td>
                        <td className="p-4 font-bold text-emerald-500">EGP {a.price.toLocaleString('id-ID')} / bulan</td>
                        <td className="p-4 font-semibold">{a.owner}</td>
                        <td className="p-4 text-amber-500 font-bold">⭐ {a.rating > 0 ? a.rating : 'Baru'}</td>
                        <td className="p-4">
                          <button
                            onClick={() => handleApartemenFeatured(a.id)}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              a.featured 
                                ? 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                                : 'bg-slate-800 text-slate-500 border-slate-700'
                            }`}
                          >
                            {a.featured ? 'Featured ⭐' : 'Biasa'}
                          </button>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            a.status === 'Tersedia'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : a.status === 'Disewa'
                              ? 'bg-blue-500/10 text-blue-500 border-blue-500/10'
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                          }`}>
                            {a.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center space-x-1">
                            {a.status === 'Tertunda' && (
                              <button
                                onClick={() => handleApartemenStatus(a.id, 'Tersedia')}
                                className="p-1 px-2 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => handleApartemenDelete(a.id)}
                              className="p-1 rounded-lg border bg-slate-800 border-slate-700 text-red-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'roommate':
        const filteredRoom = filterBySearch<AdminRoommate>(roommates, 'name');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Roommate Cari Teman Se-Flat ({filteredRoom.length})</h3>
              <p className="text-xs text-slate-400">Persetujuan postingan roommate dan penyelarasan gender.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Nama</th>
                      <th className="p-4 font-bold">Lokasi Apartemen</th>
                      <th className="p-4 font-bold">Bagi Sewa</th>
                      <th className="p-4 font-bold">Gender Teman</th>
                      <th className="p-4 font-bold">Tanggal Posting</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredRoom.map(r => (
                      <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-bold">{r.name}</td>
                        <td className="p-4 text-slate-400">{r.location}</td>
                        <td className="p-4 font-bold text-emerald-500">EGP {r.price.toLocaleString('id-ID')} / bulan</td>
                        <td className="p-4 font-semibold">{r.gender}</td>
                        <td className="p-4 text-slate-400">{r.datePosted}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            r.status === 'Aktif'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : 'bg-slate-800 text-slate-500 border-slate-700'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleRoommateToggle(r.id)}
                            className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-2.5 py-1 rounded-lg"
                          >
                            Tutup / Buka
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'tutor':
        const filteredTutors = filterBySearch<AdminTutor>(tutors, 'name');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Tutor Privat Al-Azhar ({filteredTutors.length})</h3>
              <p className="text-xs text-slate-400">Verifikasi pengajar kitab, Nahwu, Shorof, dan Tahfidz.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Nama Tutor</th>
                      <th className="p-4 font-bold">Bidang / Subjek</th>
                      <th className="p-4 font-bold">Tarif Kelas</th>
                      <th className="p-4 font-bold">Rating</th>
                      <th className="p-4 font-bold">Jumlah Booking</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredTutors.map(t => (
                      <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-bold">{t.name}</td>
                        <td className="p-4 text-slate-400 font-medium">{t.subject}</td>
                        <td className="p-4 font-bold text-emerald-500">EGP {t.rate} / sesi</td>
                        <td className="p-4 text-amber-500 font-bold">⭐ {t.rating}</td>
                        <td className="p-4 font-mono">{t.bookings} bookings</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            t.status === 'Aktif'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : 'bg-rose-500/10 text-rose-500 border-rose-500/10'
                          }`}>
                            {t.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleTutorToggle(t.id)}
                            className={`text-xs px-2.5 py-1 rounded-lg border font-bold ${
                              t.status === 'Aktif'
                                ? 'bg-rose-500/10 text-rose-500 border-rose-500/20'
                                : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                            }`}
                          >
                            {t.status === 'Aktif' ? 'Suspend' : 'Aktifkan'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'marketplace':
        const filteredMarket = filterBySearch<AdminMarketplace>(marketplace, 'title');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Marketplace Barang Bekas ({filteredMarket.length})</h3>
              <p className="text-xs text-slate-400">Moderasi penayangan barang bekas pakai milik mahasiswa.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Foto</th>
                      <th className="p-4 font-bold">Nama Barang</th>
                      <th className="p-4 font-bold">Kategori</th>
                      <th className="p-4 font-bold">Harga</th>
                      <th className="p-4 font-bold">Penjual</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredMarket.map(m => (
                      <tr key={m.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4">
                          <img src={m.image} alt={m.title} className="w-10 h-10 rounded-lg object-cover border border-slate-700" />
                        </td>
                        <td className="p-4 font-bold">{m.title}</td>
                        <td className="p-4 text-slate-400">{m.category}</td>
                        <td className="p-4 font-bold text-emerald-500">EGP {m.price}</td>
                        <td className="p-4 font-semibold">{m.seller}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            m.status === 'Aktif'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : m.status === 'Terjual'
                              ? 'bg-blue-500/10 text-blue-500 border-blue-500/10'
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                          }`}>
                            {m.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center space-x-1">
                            {m.status === 'Tertunda' && (
                              <button
                                onClick={() => handleMarketStatus(m.id, 'Aktif')}
                                className="p-1 px-2 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => handleMarketDelete(m.id)}
                              className="p-1 rounded-lg border bg-slate-800 border-slate-700 text-red-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'event':
        const filteredEvents = filterBySearch<AdminEvent>(events, 'title');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Event &amp; Kegiatan Organisasi ({filteredEvents.length})</h3>
              <p className="text-xs text-slate-400">Pendaftaran kegiatan PPI Mesir dan pendaftaran seminar.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Nama Event</th>
                      <th className="p-4 font-bold">Tanggal</th>
                      <th className="p-4 font-bold">Lokasi</th>
                      <th className="p-4 font-bold">Jumlah Pendaftar</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Ubah Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredEvents.map(ev => (
                      <tr key={ev.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-bold">{ev.title}</td>
                        <td className="p-4 text-slate-400">{ev.date}</td>
                        <td className="p-4 text-slate-400 truncate max-w-xs">{ev.location}</td>
                        <td className="p-4 font-mono font-bold text-blue-500">{ev.participants} Mahasiswa</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            ev.status === 'Mendatang'
                              ? 'bg-blue-500/10 text-blue-500 border-blue-500/10'
                              : ev.status === 'Selesai'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : 'bg-rose-500/10 text-rose-500 border-rose-500/10'
                          }`}>
                            {ev.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <select
                            value={ev.status}
                            onChange={(e) => handleEventStatus(ev.id, e.target.value as any)}
                            className="bg-slate-800 border border-slate-700 text-[10px] font-bold rounded-lg px-2.5 py-1 text-slate-200"
                          >
                            <option value="Mendatang">Mendatang</option>
                            <option value="Selesai">Selesai</option>
                            <option value="Batal">Batal</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'kampus':
        const filteredCampus = filterBySearch<any>(campusInfo, 'title');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Informasi Kampus &amp; Kajian Kitab ({filteredCampus.length})</h3>
              <p className="text-xs text-slate-400">Pengelolaan info beasiswa, muadalah, dan jadwal akademik Al-Azhar Kairo.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Judul Artikel</th>
                      <th className="p-4 font-bold">Kategori</th>
                      <th className="p-4 font-bold">Penulis</th>
                      <th className="p-4 font-bold">Tanggal Dibuat</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredCampus.map(c => (
                      <tr key={c.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-bold truncate max-w-sm">{c.title}</td>
                        <td className="p-4 text-slate-400">{c.category}</td>
                        <td className="p-4 font-semibold">{c.author}</td>
                        <td className="p-4 text-slate-400">{c.date}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            c.status === 'Diterbitkan'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : 'bg-slate-800 text-slate-500 border-slate-700'
                          }`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleCampusStatus(c.id, c.status === 'Diterbitkan' ? 'Draf' : 'Diterbitkan')}
                            className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-2.5 py-1 rounded-lg"
                          >
                            {c.status === 'Diterbitkan' ? 'Tarik Draf' : 'Terbitkan'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'premium':
        const filteredPrem = filterBySearch<AdminPremium>(premiumListings, 'name');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Premium Listing ({filteredPrem.length})</h3>
              <p className="text-xs text-slate-400">Verifikasi status sponsor penayangan iklan premium bagasi dan apartemen.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Properti / Jasa Jual</th>
                      <th className="p-4 font-bold">Tanggal Aktif</th>
                      <th className="p-4 font-bold">Tanggal Berakhir</th>
                      <th className="p-4 font-bold">Status Sponsor</th>
                      <th className="p-4 font-bold">Status Pembayaran</th>
                      <th className="p-4 font-bold text-center">Ganti Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredPrem.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-bold">{p.name}</td>
                        <td className="p-4 text-slate-400">{p.startDate}</td>
                        <td className="p-4 text-slate-400">{p.endDate}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            p.status === 'Aktif'
                              ? 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                              : 'bg-slate-800 text-slate-500 border-slate-700'
                          }`}>
                            {p.status}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-emerald-500">{p.paymentStatus}</td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handlePremiumStatus(p.id, p.status === 'Aktif' ? 'Kedaluwarsa' : 'Aktif')}
                            className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 px-2.5 py-1 rounded-lg"
                          >
                            Matikan / Aktifkan
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'laporan':
        const filteredRep = filterBySearch<AdminReport>(reports, 'reporter');
        return (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold">Laporan Penggarisan / Pelanggaran ({filteredRep.length})</h3>
              <p className="text-xs text-slate-400">Moderasi laporan keluhan transaksi palsu atau penipuan.</p>
            </div>

            <div className={`rounded-2xl border overflow-hidden ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className={`border-b ${darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                    <tr>
                      <th className="p-4 font-bold">Pelapor</th>
                      <th className="p-4 font-bold">Terlapor</th>
                      <th className="p-4 font-bold">Kategori</th>
                      <th className="p-4 font-bold">Bukti Keterangan</th>
                      <th className="p-4 font-bold">Tanggal Laporan</th>
                      <th className="p-4 font-bold">Status</th>
                      <th className="p-4 font-bold text-center">Aksi Laporan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
                    {filteredRep.map(r => (
                      <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/10 transition-colors">
                        <td className="p-4 font-bold">{r.reporter}</td>
                        <td className="p-4 font-semibold text-rose-500">{r.reported}</td>
                        <td className="p-4 font-medium">{r.category}</td>
                        <td className="p-4 text-slate-400 truncate max-w-xs">{r.evidence}</td>
                        <td className="p-4 text-slate-400">{r.date}</td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            r.status === 'Selesai'
                              ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/10'
                              : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center space-x-1">
                            {r.status === 'Tertunda' && (
                              <>
                                <button
                                  onClick={() => handleReportAction(r.id, 'Selesai')}
                                  className="text-[10px] bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-1 rounded-lg font-bold"
                                >
                                  Selesaikan
                                </button>
                                <button
                                  onClick={() => handleReportAction(r.id, 'Ditolak')}
                                  className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-1 rounded-lg font-bold"
                                >
                                  Tolak
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'keuangan':
        return <AdminKeuangan darkMode={darkMode} />;

      case 'broadcast':
        return <AdminBroadcast darkMode={darkMode} />;

      case 'pengaturan':
        return <AdminPengaturan darkMode={darkMode} />;

      case 'statistik':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold">Statistik &amp; Metrik Pertumbuhan Aplikasi</h3>
              <p className="text-xs text-slate-400">Analisis data transaksi bulanan terlaris di seluruh Kairo Connect.</p>
            </div>
            
            {/* Displaying detailed statistical metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Penyedia Bagasi Aktif</span>
                <span className="text-xl font-extrabold block text-blue-500">Ustadz Rizky Ananda</span>
                <span className="text-[10px] text-slate-500 block mt-1">15 kali mengangkut titipan bagasi</span>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Tutor Paling Laris</span>
                <span className="text-xl font-extrabold block text-purple-500">Ustadz Ahmad Mudarris</span>
                <span className="text-[10px] text-slate-500 block mt-1">42 Sesi Privat dalam 1 Bulan</span>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Apartemen Terpopuler</span>
                <span className="text-xl font-extrabold block text-amber-500">Hay Asher Modern Flat</span>
                <span className="text-[10px] text-slate-500 block mt-1">420 total views &amp; sewa cepat</span>
              </div>
              <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                <span className="text-[10px] text-slate-400 font-bold uppercase block mb-1">Marketplace Paling Laris</span>
                <span className="text-xl font-extrabold block text-emerald-500">Cosmos Rice Cooker</span>
                <span className="text-[10px] text-slate-500 block mt-1">Selesai terjual dalam 2 jam</span>
              </div>
            </div>

            <AdminDashboardHome darkMode={darkMode} cargoOrders={cargoOrders} />
          </div>
        );

      default:
        return <AdminDashboardHome darkMode={darkMode} cargoOrders={cargoOrders} />;
    }
  };

  // Login view rendering if not authenticated
  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex flex-col justify-center items-center px-4 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
      }`}>
        <div className="absolute top-4 right-4">
          <button
            onClick={onBackToStudent}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition border border-dashed border-blue-500/40 text-blue-500 hover:bg-blue-500/10"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Portal Siswa</span>
          </button>
        </div>

        {/* Brand Banner */}
        <div className="text-center mb-6">
          <div className="bg-blue-600 text-white p-3.5 rounded-2xl inline-block shadow-xl shadow-blue-500/20 mb-3 animate-bounce">
            <span className="font-extrabold text-2xl tracking-wider font-mono">KC</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
            Kairo Connect Admin Console
          </h1>
          <p className={`text-xs mt-1 font-semibold ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Portal Manajemen &amp; Keamanan Aplikasi Utama
          </p>
        </div>

        {/* Login form Card layout */}
        <div className={`w-full max-w-md p-8 rounded-2xl border shadow-2xl transition-all duration-150 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center space-x-2.5 mb-6 border-b pb-4 border-slate-100 dark:border-slate-800/80">
            <Shield className="w-5 h-5 text-blue-500" />
            <h2 className="text-sm font-extrabold uppercase tracking-wide">Autentikasi Administrator</h2>
          </div>

          {loginError && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs flex items-center space-x-2 mb-4 animate-pulse">
              <AlertOctagon className="w-4 h-4 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase tracking-wider">Username Admin</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Masukkan admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                  }`}
                  required
                />
                <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                  }`}
                  required
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Simulated 2FA field */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">Kode 2FA (Dua-Faktor)</label>
                <span className="text-[9px] text-blue-500 font-bold">Kode Demo: 123456</span>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Masukkan kode 2FA (opsional)"
                  value={twoFACode}
                  onChange={(e) => setTwoFACode(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-500' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                  }`}
                />
                <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              </div>
            </div>

            {/* Role selection for RBAC testing */}
            <div>
              <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase tracking-wider">Pilih Role Pengujian (RBAC)</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Super Admin', 'Admin', 'Customer Service'] as const).map(role => (
                  <button
                    type="button"
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`p-2 rounded-xl text-[10px] font-bold border transition ${
                      selectedRole === role
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/10'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-400 border-slate-700'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center space-x-2 transition shadow-lg shadow-blue-500/20 active:scale-[0.99]"
            >
              <Lock className="w-4 h-4" />
              <span>Masuk Aman</span>
            </button>
          </form>
        </div>

        {/* Footer info links */}
        <p className="text-[10px] text-slate-500 mt-6 text-center max-w-xs">
          Dilindungi oleh enkripsi SSL modern. Semua tindakan diaudit dalam trail audit sistem.
        </p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex font-sans ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        onLogout={() => {
          setIsLoggedIn(false);
          addAuditLog('Logout Sistem', 'Keluar dari sesi administrator');
        }}
        pendingCounts={{
          bagasi: bagasiList.filter(b => b.status === 'Tertunda').length,
          apartemen: 1, // Mock for now or real if data available
          marketplace: marketplace.filter(m => m.status === 'Tertunda').length
        }}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Navigation */}
        <AdminHeader
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          adminName="Ahmad Fauzi"
          adminRole={selectedRole}
          notifications={notifications}
          setNotifications={setNotifications}
          onSearchChange={(val) => setGlobalSearch(val)}
        />

        {/* Workspace content space */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto space-y-6">
          
          {/* Back to student site shortcut indicator */}
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] bg-blue-500/10 text-blue-400 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                {activeSection.replace('_', ' ')}
              </span>
              <span className="text-slate-500">/</span>
              <span className="text-xs text-slate-400 capitalize">Kairo Connect Control Center</span>
            </div>
            
            <button
              onClick={onBackToStudent}
              className="flex items-center space-x-1 px-3 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg text-xs font-bold transition"
            >
              <span>Kembali ke Portal Siswa</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Render Active Menu */}
          {renderContent()}

        </main>
      </div>

      {/* User Addition Modal Dialog */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddUserModal(false)} />
          <div className={`w-full max-w-md p-6 rounded-2xl border shadow-2xl relative z-10 transition-all ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-4 border-b pb-3 border-slate-800">
              <h3 className="text-sm font-bold flex items-center space-x-1.5">
                <Users className="w-4 h-4 text-blue-500" />
                <span>Tambah Pengguna Baru</span>
              </h3>
              <button onClick={() => setShowAddUserModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Nama Lengkap</label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs focus:outline-none text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Alamat Email</label>
                <input
                  type="email"
                  value={userForm.email}
                  onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs focus:outline-none text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">No. WhatsApp</label>
                <input
                  type="text"
                  value={userForm.phone}
                  onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs focus:outline-none text-white"
                  placeholder="+2010..."
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1 font-bold uppercase">Role Akses</label>
                <select
                  value={userForm.role}
                  onChange={(e) => setUserForm({ ...userForm, role: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs focus:outline-none text-white"
                >
                  <option value="Mahasiswa">Mahasiswa</option>
                  <option value="Customer Service">Customer Service</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl text-xs transition"
              >
                Simpan &amp; Daftarkan Pengguna
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADMIN BAGASI DELETE REASON MODAL */}
      {deleteBagasiId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteBagasiId(null)} />
          <div className={`w-full max-w-md p-6 rounded-2xl border shadow-2xl relative z-10 transition-all ${
            darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-4 border-b pb-3 border-slate-800">
              <h3 className="text-sm font-bold flex items-center space-x-1.5 text-rose-500">
                <AlertTriangle className="w-4 h-4" />
                <span>Konfirmasi Penghapusan Bagasi (Kebijakan)</span>
              </h3>
              <button onClick={() => setDeleteBagasiId(null)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-400">
                Apakah Anda yakin ingin menghapus postingan bagasi dari <strong>{bagasiList?.find(b => b.id === deleteBagasiId)?.senderName || 'Penyedia Bagasi'}</strong> demi kebijakan keselamatan &amp; keadilan harga Kairo Connect?
              </p>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Alasan Penghapusan (Untuk Notifikasi Pengguna)</label>
                <textarea
                  value={deleteReasonText}
                  onChange={(e) => setDeleteReasonText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs focus:outline-none text-white focus:border-rose-500"
                  rows={3}
                  required
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteBagasiId(null)}
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={confirmBagasiDelete}
                  className="flex-1 py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl text-xs transition"
                >
                  Hapus &amp; Kirim Notifikasi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Item Photo Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={() => setSelectedPhoto(null)}>
          <div className="relative max-w-4xl w-full h-auto max-h-[90vh] flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>
            <img 
              src={selectedPhoto} 
              alt="Item Photo" 
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/10">
              <p className="text-white text-sm font-medium">Foto Barang Kargo</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
