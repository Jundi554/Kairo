import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  Sun, 
  Moon, 
  User, 
  CheckCircle, 
  Package, 
  AlertTriangle, 
  CreditCard,
  X
} from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'user' | 'order' | 'payment' | 'report' | 'event';
  read: boolean;
}

interface AdminHeaderProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  adminName: string;
  adminRole: string;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  onSearchChange?: (val: string) => void;
}

export default function AdminHeader({
  darkMode,
  setDarkMode,
  adminName,
  adminRole,
  notifications,
  setNotifications,
  onSearchChange
}: AdminHeaderProps) {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleClearNotif = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchChange) onSearchChange(searchValue);
  };

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <User className="w-4 h-4 text-blue-500" />;
      case 'order':
        return <Package className="w-4 h-4 text-emerald-500" />;
      case 'payment':
        return <CreditCard className="w-4 h-4 text-amber-500" />;
      case 'report':
        return <AlertTriangle className="w-4 h-4 text-rose-500" />;
      default:
        return <Bell className="w-4 h-4 text-purple-500" />;
    }
  };

  return (
    <header className={`h-20 border-b flex items-center justify-between px-6 sticky top-0 z-30 transition-colors duration-150 ${
      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
    }`}>
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:block">
        <div className="relative">
          <input
            type="text"
            placeholder="Cari transaksi, pengguna, apartemen..."
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              if (onSearchChange) onSearchChange(e.target.value);
            }}
            className={`w-full pl-10 pr-4 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-150 ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400' 
                : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
            }`}
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
        </div>
      </form>

      {/* Action Controls */}
      <div className="flex items-center space-x-4 ml-auto">
        {/* Theme Switcher Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2.5 rounded-xl border hover:scale-105 transition-all duration-150 ${
            darkMode 
              ? 'bg-slate-800 border-slate-700 text-amber-400 hover:text-amber-300' 
              : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-blue-600'
          }`}
          title={darkMode ? "Ganti ke Light Mode" : "Ganti ke Dark Mode"}
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications Center with real-time dropdown panel */}
        <div className="relative">
          <button
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
            className={`p-2.5 rounded-xl border hover:scale-105 transition-all duration-150 relative ${
              darkMode 
                ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white' 
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-blue-600'
            }`}
            id="admin-notif-bell"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-slate-900 animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifDropdown && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowNotifDropdown(false)}
              />
              <div className={`absolute right-0 mt-3 w-80 rounded-2xl border shadow-2xl z-50 overflow-hidden transform origin-top-right transition-all duration-150 ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
              }`}>
                <div className={`p-4 border-b flex justify-between items-center ${
                  darkMode ? 'border-slate-700 bg-slate-800/80' : 'border-slate-100 bg-slate-50/80'
                }`}>
                  <h3 className="font-bold text-sm">Notifikasi Masuk</h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-xs text-blue-500 hover:text-blue-400 font-semibold"
                    >
                      Tandai semua dibaca
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-slate-400 text-xs">
                      Tidak ada notifikasi baru.
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors flex items-start space-x-3 relative group cursor-pointer ${
                          !notif.read ? (darkMode ? 'bg-blue-900/10' : 'bg-blue-50/40') : ''
                        }`}
                      >
                        <div className={`p-2 rounded-lg flex-shrink-0 mt-0.5 ${
                          darkMode ? 'bg-slate-700' : 'bg-slate-100'
                        }`}>
                          {getNotifIcon(notif.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold truncate pr-4">{notif.title}</h4>
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{notif.description}</p>
                          <span className="text-[9px] text-slate-500 mt-1 block">{notif.time}</span>
                        </div>
                        <button
                          onClick={(e) => handleClearNotif(notif.id, e)}
                          className="absolute right-2 top-2 p-1 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-slate-600 dark:hover:text-white"
                          title="Hapus"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Separator Line */}
        <span className={`w-[1px] h-6 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

        {/* Admin profile button info */}
        <div className="flex items-center space-x-3 pl-1">
          <img
            src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150"
            alt="Admin Avatar"
            className="w-10 h-10 rounded-xl border-2 border-blue-500 object-cover"
          />
          <div className="hidden sm:block text-left leading-none">
            <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{adminName}</h4>
            <span className="text-[10px] text-blue-500 font-bold uppercase tracking-wider">{adminRole}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
