import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ChevronLeft, ChevronRight, User, Users, Settings, Shield, 
  Package, Wallet, HelpCircle, Info, LogOut, CheckCircle, Copy, 
  Share2, QrCode, Smartphone, Globe, Bell, Volume2, HardDrive, 
  Moon, Sun, Lock, Key, CreditCard, Receipt, FileText, Bug, 
  AlertTriangle, Fingerprint, ToggleLeft, ToggleRight, Camera,
  MapPin, Calendar, Mail, Phone, Eye, Trash2, DownloadCloud,
  Check, PlayCircle, ShieldCheck, MessageCircle, RefreshCcw
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onUpdateProfile: (updatedProfile: UserProfile) => void;
  onLogout?: () => void;
}

// Reusable Setting Item
const SettingItem = ({ 
  icon, title, value, onClick, hasToggle, isToggled, onToggle, isDestructive 
}: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between p-4 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-800/50 last:border-0 relative overflow-hidden group`}
  >
    <div className="absolute inset-0 bg-[#4EC9C3]/10 opacity-0 group-active:opacity-100 transition-opacity rounded-xl"></div>
    <div className="flex items-center gap-3 relative z-10">
      <div className={`p-2 rounded-full ${isDestructive ? 'bg-red-100 text-red-500 dark:bg-red-500/10' : 'bg-orange-50 text-orange-500 dark:bg-orange-500/10'}`}>
        {icon}
      </div>
      <span className={`text-sm font-medium ${isDestructive ? 'text-red-500' : 'text-slate-700 dark:text-slate-200'}`}>
        {title}
      </span>
    </div>
    <div className="flex items-center gap-2 relative z-10">
      {value && <span className="text-slate-400 text-xs max-w-[120px] truncate">{value}</span>}
      {hasToggle ? (
        <div onClick={(e) => { e.stopPropagation(); onToggle?.(); }}>
          {isToggled ? <ToggleRight className="w-6 h-6 text-[#4EC9C3]" /> : <ToggleLeft className="w-6 h-6 text-slate-400" />}
        </div>
      ) : (
        <ChevronRight className="w-4 h-4 text-slate-400" />
      )}
    </div>
  </button>
);

export default function ProfileModal({ isOpen, onClose, profile, onUpdateProfile, onLogout }: ProfileModalProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  // App Settings States
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibEnabled, setVibEnabled] = useState(true);
  const [dataSaver, setDataSaver] = useState(false);
  const [offlineMode, setOfflineMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  // Security States
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);

  // Profile Edit States
  const [editedName, setEditedName] = useState(profile.name);
  const [editedUsername, setEditedUsername] = useState('@jundish');
  const [editedEmail, setEditedEmail] = useState(profile.email);
  const [editedPhone, setEditedPhone] = useState(profile.whatsappNumber);
  const [editedLocation, setEditedLocation] = useState(profile.location);
  const [editedBio, setEditedBio] = useState(profile.bio);

  useEffect(() => {
    if (profile) {
      setEditedName(profile.name || '');
      setEditedEmail(profile.email || '');
      setEditedPhone(profile.whatsappNumber || '');
      setEditedLocation(profile.location || '');
      setEditedBio(profile.bio || '');
    }
  }, [profile]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    setIsDarkMode(newTheme === 'dark');
  };

  const handleSaveProfile = () => {
    onUpdateProfile({
      ...profile,
      name: editedName,
      email: editedEmail,
      whatsappNumber: editedPhone,
      location: editedLocation,
      bio: editedBio
    });
    setActiveMenu(null);
  };

  if (!isOpen) return null;

  const renderSubMenuHeader = (title: string) => (
    <div className="flex items-center gap-4 p-4 bg-[#4EC9C3] text-white shadow-md z-20 sticky top-0">
      <button onClick={() => setActiveMenu(null)} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <h2 className="font-bold text-lg">{title}</h2>
    </div>
  );

  const renderProfilData = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      <div className="flex items-center justify-between p-4 bg-[#4EC9C3] text-white shadow-md z-20 sticky top-0">
        <div className="flex items-center gap-4">
          <button onClick={() => setActiveMenu(null)} className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="font-bold text-lg">Profil & Data</h2>
        </div>
        <button 
          onClick={handleSaveProfile}
          className="px-4 py-2 bg-white text-[#4EC9C3] font-bold rounded-xl text-sm shadow-sm"
        >
          Simpan
        </button>
      </div>

      <div className="p-4 space-y-6">
        <div className="flex justify-center py-4">
          <div className="relative">
            <img src={profile.avatar} className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-800 object-cover shadow-lg" />
            <button className="absolute bottom-0 right-0 p-2 bg-[#4EC9C3] rounded-full text-white shadow-md border-2 border-white dark:border-slate-800">
              <Camera className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Nama Lengkap</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={editedName} 
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Username</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">@</span>
                <input 
                  type="text" 
                  value={editedUsername.replace('@', '')} 
                  onChange={(e) => setEditedUsername('@' + e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Bio</label>
              <textarea 
                value={editedBio} 
                onChange={(e) => setEditedBio(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors min-h-[100px] resize-none"
                placeholder="Tuliskan bio singkat kamu..."
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="email" 
                  value={editedEmail} 
                  readOnly
                  className="w-full pl-11 pr-4 py-3 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-500 dark:text-slate-400 focus:outline-none cursor-not-allowed transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Nomor Telepon</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="tel" 
                  value={editedPhone} 
                  onChange={(e) => setEditedPhone(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Kota & Lokasi</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  value={editedLocation} 
                  onChange={(e) => setEditedLocation(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Negara</label>
              <div className="relative">
                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors appearance-none"
                  defaultValue="Indonesia"
                >
                  <option value="Indonesia">Indonesia</option>
                  <option value="Mesir">Mesir</option>
                  <option value="Malaysia">Malaysia</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Tanggal Lahir</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="date" 
                  defaultValue="1999-08-12"
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Jenis Kelamin</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#4EC9C3] transition-colors appearance-none"
                  defaultValue="Laki-laki"
                >
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAjakTeman = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Ajak Teman')}
      <div className="p-4 space-y-4">
        <div className="bg-gradient-to-br from-[#4EC9C3] to-teal-600 rounded-3xl p-6 text-white shadow-lg text-center">
          <h3 className="text-lg font-bold mb-2">Dapatkan Bonus Rp 50.000!</h3>
          <p className="text-white/80 text-sm mb-6">Ajak teman kamu menggunakan Cairro Connect.</p>
          <div className="bg-white/20 rounded-2xl p-4 flex items-center justify-between backdrop-blur-sm border border-white/30">
            <span className="font-mono font-bold text-xl tracking-widest">CAIRRO24X</span>
            <button className="p-2 bg-white text-[#4EC9C3] rounded-xl hover:bg-slate-100 transition-colors">
              <Copy className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <button className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-2">
            <div className="p-3 bg-orange-50 dark:bg-orange-500/10 text-orange-500 rounded-full"><Share2 className="w-6 h-6" /></div>
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Bagikan</span>
          </button>
          <button className="bg-white dark:bg-slate-900 p-4 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center gap-2">
            <div className="p-3 bg-orange-50 dark:bg-orange-500/10 text-orange-500 rounded-full"><QrCode className="w-6 h-6" /></div>
            <span className="text-sm font-bold text-slate-700 dark:text-slate-200">QR Code</span>
          </button>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden mt-4">
          <SettingItem icon={<Users className="w-4 h-4" />} title="Riwayat Undangan" value="3 Berhasil" />
          <SettingItem icon={<Wallet className="w-4 h-4" />} title="Bonus Referral" value="Rp 150.000" />
        </div>
      </div>
    </div>
  );

  const renderPengaturan = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Pengaturan Aplikasi')}
      <div className="p-4 space-y-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Moon className="w-4 h-4" />} title="Dark Mode" hasToggle isToggled={isDarkMode} onToggle={toggleTheme} />
          <SettingItem icon={<Globe className="w-4 h-4" />} title="Bahasa" value="Indonesia" />
          <SettingItem icon={<FileText className="w-4 h-4" />} title="Ukuran Huruf" value="Sedang" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Bell className="w-4 h-4" />} title="Notifikasi" hasToggle isToggled={notifEnabled} onToggle={() => setNotifEnabled(!notifEnabled)} />
          <SettingItem icon={<Volume2 className="w-4 h-4" />} title="Suara" hasToggle isToggled={soundEnabled} onToggle={() => setSoundEnabled(!soundEnabled)} />
          <SettingItem icon={<Smartphone className="w-4 h-4" />} title="Getaran" hasToggle isToggled={vibEnabled} onToggle={() => setVibEnabled(!vibEnabled)} />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<HardDrive className="w-4 h-4" />} title="Mode Hemat Data" hasToggle isToggled={dataSaver} onToggle={() => setDataSaver(!dataSaver)} />
          <SettingItem icon={<Globe className="w-4 h-4" />} title="Mode Offline" hasToggle isToggled={offlineMode} onToggle={() => setOfflineMode(!offlineMode)} />
          <SettingItem icon={<CheckCircle className="w-4 h-4" />} title="Sinkronisasi Otomatis" hasToggle isToggled={autoSync} onToggle={() => setAutoSync(!autoSync)} />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Trash2 className="w-4 h-4" />} title="Hapus Cache" value="45 MB" />
          <SettingItem icon={<HardDrive className="w-4 h-4" />} title="Penyimpanan" value="1.2 GB Digunakan" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Info className="w-4 h-4" />} title="Versi Aplikasi" value="v2.4.1 (Stable)" />
          <SettingItem icon={<RefreshCcw className="w-4 h-4" />} title="Cek Pembaruan" value="Up to date" />
        </div>
      </div>
    </div>
  );

  const renderKeamanan = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Keamanan Akun')}
      <div className="p-4 space-y-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Lock className="w-4 h-4" />} title="Ganti Password" />
          <SettingItem icon={<Mail className="w-4 h-4" />} title="Ganti Email" value={profile.email} />
          <SettingItem icon={<Phone className="w-4 h-4" />} title="Ganti Nomor Telepon" value={profile.whatsappNumber} />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Globe className="w-4 h-4" />} title="Google Account" value="Terhubung" />
          <SettingItem icon={<Smartphone className="w-4 h-4" />} title="Apple ID" value="Hubungkan" />
          <SettingItem icon={<Users className="w-4 h-4" />} title="Facebook" value="Hubungkan" />
          <SettingItem icon={<Globe className="w-4 h-4" />} title="Microsoft Account" value="Hubungkan" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Key className="w-4 h-4" />} title="Login dengan OTP" hasToggle isToggled={true} onToggle={() => {}} />
          <SettingItem icon={<Fingerprint className="w-4 h-4" />} title="Fingerprint Login" hasToggle isToggled={biometricEnabled} onToggle={() => setBiometricEnabled(!biometricEnabled)} />
          <SettingItem icon={<Eye className="w-4 h-4" />} title="Face ID Login" hasToggle isToggled={faceIdEnabled} onToggle={() => setFaceIdEnabled(!faceIdEnabled)} />
          <SettingItem icon={<ShieldCheck className="w-4 h-4" />} title="Passkey" value="Aktif" />
          <SettingItem icon={<Shield className="w-4 h-4" />} title="Two-Factor Authentication (2FA)" hasToggle isToggled={twoFAEnabled} onToggle={() => setTwoFAEnabled(!twoFAEnabled)} />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Calendar className="w-4 h-4" />} title="Riwayat Login" />
          <SettingItem icon={<Smartphone className="w-4 h-4" />} title="Perangkat yang Login" value="2 Perangkat" />
          <SettingItem icon={<LogOut className="w-4 h-4" />} title="Logout dari Perangkat Lain" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<DownloadCloud className="w-4 h-4" />} title="Download Data Pribadi" />
          <SettingItem icon={<Trash2 className="w-4 h-4" />} title="Hapus Akun" isDestructive />
        </div>
      </div>
    </div>
  );

  const renderPengiriman = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Pengiriman Saya')}
      <div className="p-4 space-y-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Package className="w-4 h-4" />} title="Tracking Aktif" value="1 Paket" />
          <SettingItem icon={<Calendar className="w-4 h-4" />} title="Riwayat Pengiriman" />
          <SettingItem icon={<CheckCircle className="w-4 h-4" />} title="Pesanan Selesai" value="12 Pesanan" />
          <SettingItem icon={<X className="w-4 h-4" />} title="Pesanan Dibatalkan" value="0" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<FileText className="w-4 h-4" />} title="Invoice" />
          <SettingItem icon={<Receipt className="w-4 h-4" />} title="Bukti Pembayaran" />
        </div>
      </div>
    </div>
  );

  const renderDompet = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Dompet')}
      <div className="p-4 space-y-4">
        <div className="bg-gradient-to-br from-[#4EC9C3] to-teal-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Wallet className="w-24 h-24" />
          </div>
          <p className="text-white/80 text-sm font-medium mb-1 relative z-10">Total Saldo</p>
          <h3 className="text-3xl font-bold mb-4 relative z-10">Rp 1.250.000</h3>
          <div className="flex gap-3 relative z-10">
            <button className="flex-1 py-2 bg-white text-[#4EC9C3] font-bold rounded-xl text-sm">Top Up</button>
            <button className="flex-1 py-2 bg-[#4EC9C3] text-white border border-white/30 font-bold rounded-xl text-sm">Tarik</button>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Calendar className="w-4 h-4" />} title="Riwayat Transaksi" />
          <SettingItem icon={<CreditCard className="w-4 h-4" />} title="Rekening Bank" value="BCA **** 1234" />
          <SettingItem icon={<Smartphone className="w-4 h-4" />} title="E-Wallet Terhubung" value="Gopay, OVO" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<CreditCard className="w-4 h-4" />} title="Voucher" value="2 Tersedia" />
          <SettingItem icon={<Package className="w-4 h-4" />} title="Promo Spesial" />
        </div>
      </div>
    </div>
  );

  const renderBantuan = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Bantuan & Informasi')}
      <div className="p-4 space-y-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<HelpCircle className="w-4 h-4" />} title="FAQ (Pertanyaan Umum)" />
          <SettingItem icon={<MessageCircle className="w-4 h-4" />} title="Chat Customer Service" />
          <SettingItem icon={<Phone className="w-4 h-4" />} title="WhatsApp Admin" />
          <SettingItem icon={<Mail className="w-4 h-4" />} title="Email Support" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<FileText className="w-4 h-4" />} title="Panduan Penggunaan" />
          <SettingItem icon={<PlayCircle className="w-4 h-4" />} title="Video Tutorial" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Bug className="w-4 h-4" />} title="Laporkan Bug" />
          <SettingItem icon={<Mail className="w-4 h-4" />} title="Kirim Saran" />
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Shield className="w-4 h-4" />} title="Kebijakan Privasi" />
          <SettingItem icon={<FileText className="w-4 h-4" />} title="Syarat & Ketentuan" />
          <SettingItem icon={<Info className="w-4 h-4" />} title="Tentang Aplikasi" />
        </div>
      </div>
    </div>
  );

  const renderTentang = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {renderSubMenuHeader('Tentang Cairro Connect')}
      <div className="p-4 flex flex-col items-center py-12">
        <div className="w-24 h-24 bg-gradient-to-tr from-[#4EC9C3] to-teal-400 rounded-3xl shadow-2xl shadow-[#4EC9C3]/20 flex items-center justify-center mb-6">
          <ShieldCheck className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-1">Cairro Connect</h2>
        <p className="text-slate-500 dark:text-slate-400 font-medium mb-8">Versi 2.4.1 (Build 8901)</p>
        
        <div className="w-full bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Globe className="w-4 h-4" />} title="Website Resmi" value="cairroconnect.com" />
          <SettingItem icon={<Users className="w-4 h-4" />} title="Media Sosial" value="@cairroconnect" />
          <SettingItem icon={<FileText className="w-4 h-4" />} title="Lisensi Open Source" />
          <SettingItem icon={<Info className="w-4 h-4" />} title="Copyright" value="© 2026 PPI Mesir" />
        </div>
      </div>
    </div>
  );

  // Main menu renderer
  const renderMainMenu = () => (
    <div className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 pb-8">
      {/* Header */}
      <div className="relative h-64 bg-[#4EC9C3] overflow-hidden rounded-b-[40px] shadow-sm">
        {/* Abstract circles */}
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute top-20 -left-10 w-40 h-40 bg-orange-400/20 rounded-full blur-xl"></div>
        
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <button onClick={onClose} className="p-2 bg-black/10 hover:bg-black/20 rounded-full text-white backdrop-blur-sm transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-white font-bold text-lg tracking-wide">Profil & Pengaturan</h1>
          <div className="w-10"></div> {/* Spacer */}
        </div>

        <div className="absolute bottom-8 left-6 flex items-center gap-5 z-10">
           <div className="relative">
             <img src={profile.avatar} className="w-20 h-20 rounded-full border-4 border-white object-cover shadow-lg" />
             <div className="absolute bottom-0 right-0 bg-orange-500 rounded-full p-1 border-2 border-white shadow-sm">
               <CheckCircle className="w-3 h-3 text-white" />
             </div>
           </div>
           <div>
             <h2 className="text-white font-bold text-2xl tracking-tight">{profile.name}</h2>
             <div className="flex flex-col items-start gap-1.5 mt-1">
               <span className="text-white/90 text-xs font-medium flex items-center gap-1">
                 <ShieldCheck className="w-3.5 h-3.5" /> Terverifikasi
               </span>
               <div className="px-2.5 py-0.5 bg-orange-500 rounded-full text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                 Gold Member
               </div>
             </div>
           </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="p-4 space-y-4 -mt-4 relative z-20">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<User className="w-5 h-5" />} title="Profil & Data" onClick={() => setActiveMenu('profil')} />
          <SettingItem icon={<Users className="w-5 h-5" />} title="Ajak Teman" onClick={() => setActiveMenu('referral')} />
        </div>
        
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Settings className="w-5 h-5" />} title="Pengaturan Aplikasi" onClick={() => setActiveMenu('pengaturan')} />
          <SettingItem icon={<Shield className="w-5 h-5" />} title="Keamanan Akun" onClick={() => setActiveMenu('keamanan')} />
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<Package className="w-5 h-5" />} title="Pengiriman Saya" onClick={() => setActiveMenu('pengiriman')} />
          <SettingItem icon={<Wallet className="w-5 h-5" />} title="Dompet" onClick={() => setActiveMenu('dompet')} />
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <SettingItem icon={<HelpCircle className="w-5 h-5" />} title="Bantuan & Informasi" onClick={() => setActiveMenu('bantuan')} />
          <SettingItem icon={<Info className="w-5 h-5" />} title="Tentang Cairro Connect" onClick={() => setActiveMenu('tentang')} />
        </div>

        {/* Logout Button */}
        <button 
          onClick={() => setShowLogoutDialog(true)}
          className="w-full mt-4 p-4 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors group"
        >
          <LogOut className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
          <span className="font-bold text-red-500">Keluar Akun</span>
        </button>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      <div className={`fixed inset-0 z-[100] ${theme === 'dark' ? 'dark' : ''}`}>
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-900/40 dark:bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        
        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:max-w-md h-[95vh] md:h-[85vh] bg-slate-50 dark:bg-slate-950 rounded-t-[40px] md:rounded-[40px] overflow-hidden flex flex-col shadow-2xl border-t md:border border-white/20 dark:border-slate-800"
        >
          {activeMenu === 'profil' && renderProfilData()}
          {activeMenu === 'referral' && renderAjakTeman()}
          {activeMenu === 'pengaturan' && renderPengaturan()}
          {activeMenu === 'keamanan' && renderKeamanan()}
          {activeMenu === 'pengiriman' && renderPengiriman()}
          {activeMenu === 'dompet' && renderDompet()}
          {activeMenu === 'bantuan' && renderBantuan()}
          {activeMenu === 'tentang' && renderTentang()}
          {!activeMenu && renderMainMenu()}
        </motion.div>

        {/* Logout Dialog */}
        <AnimatePresence>
          {showLogoutDialog && (
            <div className="absolute inset-0 z-[110] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={() => setShowLogoutDialog(false)}
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl max-w-sm w-full border border-slate-100 dark:border-slate-800"
              >
                <div className="w-16 h-16 bg-red-100 dark:bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <LogOut className="w-8 h-8 text-red-500" />
                </div>
                <h3 className="text-xl font-bold text-center text-slate-800 dark:text-white mb-2">Keluar Akun</h3>
                <p className="text-center text-slate-500 dark:text-slate-400 text-sm mb-6">
                  Apakah Anda yakin ingin keluar dari aplikasi Cairro Connect?
                </p>
                <div className="flex gap-3">
                  <button 
                    onClick={() => setShowLogoutDialog(false)}
                    className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                  >
                    Batal
                  </button>
                  <button 
                    onClick={() => {
                      setShowLogoutDialog(false);
                      onLogout?.();
                      onClose();
                    }}
                    className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
                  >
                    Keluar
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
}

