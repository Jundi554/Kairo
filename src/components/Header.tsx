import { useState, useEffect } from 'react';
import { Clock, Sun, MapPin, Bell, Shield, LogOut } from 'lucide-react';
import { UserProfile } from '../types';
import ProfileModal from './ProfileModal';

interface HeaderProps {
  userName?: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onToggleAdmin?: () => void;
  onLogout?: () => void;
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
}

export default function Header({ 
  userName = 'Ahmad', 
  activeTab, 
  setActiveTab, 
  onToggleAdmin,
  onLogout,
  userProfile,
  onUpdateProfile
}: HeaderProps) {
  const [cairoTime, setCairoTime] = useState('');
  const [jakartaTime, setJakartaTime] = useState('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    const updateClocks = () => {
      const now = new Date();
      
      // Cairo Time (UTC +3)
      const cairoStr = now.toLocaleTimeString('id-ID', {
        timeZone: 'Africa/Cairo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setCairoTime(cairoStr);

      // Jakarta Time (UTC +7)
      const jakartaStr = now.toLocaleTimeString('id-ID', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setJakartaTime(jakartaStr);
    };

    updateClocks();
    const interval = setInterval(updateClocks, 1000);
    return () => clearInterval(interval);
  }, []);

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setActiveTab('beranda')}
            className="flex items-center space-x-2 md:space-x-3 cursor-pointer group"
            id="header-brand"
          >
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-2 md:p-2.5 rounded-lg md:rounded-xl shadow-lg shadow-emerald-500/10 group-hover:scale-105 transition-transform duration-200">
              <span className="font-bold text-slate-950 font-mono text-base md:text-lg">KC</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Kairo Connect
              </h1>
              <p className="text-[8px] md:text-[10px] text-slate-400 tracking-wider uppercase font-semibold">
                Indonesian Student Hub
              </p>
            </div>
          </div>

          {/* Clock Widget Panel */}
          <div className="hidden md:flex items-center space-x-6 text-xs text-slate-300">
            <div className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>Kairo:</span>
              <span className="font-mono text-emerald-300 font-semibold">{cairoTime || '--:--'}</span>
            </div>
            <div className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60 flex items-center space-x-2">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>Jakarta:</span>
              <span className="font-mono text-teal-300 font-semibold">{jakartaTime || '--:--'}</span>
            </div>
            <div className="bg-amber-500/10 text-amber-300 px-3 py-1.5 rounded-lg border border-amber-500/20 flex items-center space-x-2">
              <Sun className="w-3.5 h-3.5" />
              <span>Cairo: 38°C ☀️ Sunny</span>
            </div>
          </div>

          {/* User Profile Info */}
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-semibold text-slate-100 flex items-center justify-end space-x-1">
                <span>Halo, {userName}</span>
                <span className="wave">👋</span>
              </div>
              <div className="text-[11px] text-slate-400 flex items-center space-x-1 justify-end">
                <MapPin className="w-3 h-3 text-emerald-400 inline" />
                <span>Cairo, Egypt</span>
              </div>
            </div>
            
            <div className="relative">
              <button 
                className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors duration-150 border border-slate-700/50"
                id="header-notif-btn"
                onClick={() => alert('Fitur Notifikasi: Belum ada pengumuman baru untuk Anda.')}
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-slate-900"></span>
              </button>
            </div>

            {onToggleAdmin && (
              <button
                onClick={onToggleAdmin}
                className="flex items-center space-x-1.5 px-3 py-2 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 hover:border-blue-500/50 text-blue-400 hover:text-blue-300 rounded-xl text-xs font-bold transition-all"
                id="header-admin-portal-btn"
              >
                <Shield className="w-4 h-4 text-blue-500" />
                <span className="hidden sm:inline">Admin Portal</span>
              </button>
            )}

            {onLogout && (
              <button 
                onClick={() => setShowLogoutConfirm(true)}
                className="p-2 text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 rounded-xl transition-colors duration-150 border border-rose-500/30"
                id="header-logout-btn"
                title="Keluar Akun"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}

            <button 
              onClick={() => setIsProfileModalOpen(true)}
              className="relative group transition-transform active:scale-95"
              id="header-profile-btn"
            >
              <img 
                src={userProfile.avatar} 
                alt={`Avatar ${userProfile.name}`} 
                className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl border border-emerald-500 object-cover shadow-lg shadow-emerald-500/10 group-hover:border-emerald-400 transition-colors"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
            </button>
          </div>

        </div>
      </div>

      <ProfileModal 
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={userProfile}
        onUpdateProfile={onUpdateProfile}
        onLogout={onLogout}
      />

      {/* Logout Confirmation Dialog */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowLogoutConfirm(false)}
          />
          <div className="relative bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-2xl max-w-sm w-full animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-500/20">
              <LogOut className="w-8 h-8 text-rose-500" />
            </div>
            <h3 className="text-xl font-bold text-center text-white mb-2">Konfirmasi Keluar</h3>
            <p className="text-center text-slate-400 text-sm mb-6">
              Apakah Anda yakin ingin mengakhiri sesi ini?
            </p>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-3 bg-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-700 transition-colors"
              >
                Batal
              </button>
              <button 
                onClick={() => {
                  setShowLogoutConfirm(false);
                  onLogout?.();
                }}
                className="flex-1 py-3 bg-rose-500 text-white font-bold rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/20"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Clock & Location Bar */}
      <div className="md:hidden flex justify-between items-center px-4 py-2 bg-slate-950 border-t border-slate-800 text-[11px] text-slate-400">
        <div className="flex items-center space-x-2">
          <Clock className="w-3 h-3 text-emerald-400" />
          <span>Kairo: <strong className="font-mono text-emerald-300">{cairoTime ? cairoTime.substring(0, 5) : '--:--'}</strong></span>
          <span className="text-slate-600">|</span>
          <span>Jkt: <strong className="font-mono text-teal-300">{jakartaTime ? jakartaTime.substring(0, 5) : '--:--'}</strong></span>
        </div>
        <div className="flex items-center space-x-1 text-amber-300">
          <Sun className="w-3 h-3" />
          <span>Cairo 38°C ☀️</span>
        </div>
      </div>
    </header>
  );
}
