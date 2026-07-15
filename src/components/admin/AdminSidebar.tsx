import React from 'react';
import { 
  LayoutDashboard, 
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
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface AdminSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  onLogout: () => void;
  pendingCounts?: {
    bagasi?: number;
    apartemen?: number;
    marketplace?: number;
  };
}

export default function AdminSidebar({
  activeSection,
  setActiveSection,
  isCollapsed,
  setIsCollapsed,
  onLogout,
  pendingCounts
}: AdminSidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pengguna', label: 'Pengguna', icon: Users },
    { id: 'bagasi', label: 'Penyedia Bagasi', icon: Luggage, badge: pendingCounts?.bagasi },
    { id: 'pengiriman', label: 'Pengiriman Barang', icon: Package },
    { id: 'apartemen', label: 'Apartemen', icon: Home, badge: pendingCounts?.apartemen },
    { id: 'roommate', label: 'Roommate', icon: UserCheck },
    { id: 'tutor', label: 'Tutor', icon: GraduationCap },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart, badge: pendingCounts?.marketplace },
    { id: 'event', label: 'Event', icon: Calendar },
    { id: 'kampus', label: 'Informasi Campus', icon: BookOpen },
    { id: 'keuangan', label: 'Keuangan', icon: DollarSign },
    { id: 'premium', label: 'Premium Listing', icon: Award },
    { id: 'broadcast', label: 'Broadcast', icon: Send },
    { id: 'laporan', label: 'Laporan Pengguna', icon: AlertTriangle },
    { id: 'statistik', label: 'Statistik', icon: BarChart3 },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <aside 
      className={`bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col transition-all duration-300 h-screen sticky top-0 z-40 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
      id="admin-sidebar"
    >
      {/* Sidebar Header Logo */}
      <div className="h-20 flex items-center justify-between px-4 border-b border-slate-800/80">
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="bg-blue-600 text-white p-2.5 rounded-xl flex-shrink-0 shadow-lg shadow-blue-500/20">
            <span className="font-extrabold text-sm tracking-wider font-mono">KC</span>
          </div>
          {!isCollapsed && (
            <div className="animate-fade-in">
              <h2 className="font-bold text-white leading-none tracking-tight">Kairo Connect</h2>
              <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-wider">Control Center</span>
            </div>
          )}
        </div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation menu list */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10'
                  : 'hover:bg-slate-800 hover:text-white text-slate-400'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <div className="flex items-center space-x-3 truncate">
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </div>
              {!isCollapsed && item.badge && item.badge > 0 && (
                <span className={`px-1.5 py-0.5 rounded-lg text-[10px] font-bold ${
                  isActive ? 'bg-white text-blue-600' : 'bg-blue-500 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
              {isCollapsed && item.badge && item.badge > 0 && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border border-slate-900" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer Logout */}
      <div className="p-4 border-t border-slate-800/80">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-150"
          title={isCollapsed ? "Keluar" : undefined}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!isCollapsed && <span>Keluar</span>}
        </button>
      </div>
    </aside>
  );
}
