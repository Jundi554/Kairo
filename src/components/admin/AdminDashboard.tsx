import React, { useState } from 'react';
import { Users, Activity, ToggleLeft, ToggleRight, Settings, ShieldAlert, LogOut, Home } from 'lucide-react';
import { AuthMethodToggle, LoginLog, UserProfile } from '../../types';

interface AdminDashboardProps {
  authMethods: AuthMethodToggle[];
  onToggleMethod: (id: string) => void;
  onLogout: () => void;
  onGoToUserPortal?: () => void;
}

// Mock Data
const mockUsers: Partial<UserProfile>[] = [
  { id: '1', name: 'Ahmad Fauzi', email: 'ahmad@example.com', role: 'user', joinDate: '2023-01-15' },
  { id: '2', name: 'Budi Santoso', email: 'budi@example.com', role: 'mitra', joinDate: '2023-03-22' },
  { id: '3', name: 'Admin Kairo', email: 'admin@kairo.com', role: 'admin', joinDate: '2022-11-01' },
];

const mockLogs: LoginLog[] = [
  { id: 'l1', userId: '1', userName: 'Ahmad Fauzi', method: 'Google', device: 'iPhone 13 - iOS 16', location: 'Cairo, EG', timestamp: 'Hari ini, 08:30', status: 'success' },
  { id: 'l2', userId: '2', userName: 'Budi Santoso', method: 'Email', device: 'Chrome - Windows', location: 'Jakarta, ID', timestamp: 'Hari ini, 07:15', status: 'success' },
  { id: 'l3', userId: 'unkn', userName: 'Unknown', method: 'Email', device: 'Unknown', location: 'Moscow, RU', timestamp: 'Kemarin, 22:10', status: 'failed' },
];

export default function AdminDashboard({ authMethods, onToggleMethod, onLogout, onGoToUserPortal }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'auth_settings' | 'logs'>('overview');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {/* Admin Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
              <ShieldAlert className="w-5 h-5 text-emerald-400" />
            </div>
            <h1 className="text-lg font-bold text-white">Admin Control Center</h1>
          </div>
          <div className="flex items-center space-x-4">
            {onGoToUserPortal && (
              <button 
                onClick={onGoToUserPortal}
                className="text-slate-300 hover:text-emerald-400 flex items-center space-x-2 text-sm font-semibold py-1.5 px-3 bg-slate-800 border border-slate-700 hover:border-emerald-500/30 rounded-xl transition-all"
              >
                <Home className="w-4 h-4" />
                <span>Buka Portal Utama</span>
              </button>
            )}
            <button onClick={onLogout} className="text-slate-400 hover:text-red-400 flex items-center space-x-2 text-sm font-semibold transition-colors">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Nav */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <nav className="flex flex-col space-y-1">
            <button onClick={() => setActiveTab('overview')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'overview' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-900'}`}>
              <Activity className="w-5 h-5" />
              <span className="font-semibold text-sm">Ringkasan</span>
            </button>
            <button onClick={() => setActiveTab('users')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'users' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-900'}`}>
              <Users className="w-5 h-5" />
              <span className="font-semibold text-sm">Kelola Pengguna</span>
            </button>
            <button onClick={() => setActiveTab('auth_settings')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'auth_settings' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-900'}`}>
              <Settings className="w-5 h-5" />
              <span className="font-semibold text-sm">Metode Login (SSO)</span>
            </button>
            <button onClick={() => setActiveTab('logs')} className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'logs' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:bg-slate-900'}`}>
              <ShieldAlert className="w-5 h-5" />
              <span className="font-semibold text-sm">Log Aktivitas</span>
            </button>
            
            {onGoToUserPortal && (
              <div className="pt-4 mt-4 border-t border-slate-800/60">
                <button 
                  onClick={onGoToUserPortal}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/5 border border-transparent hover:border-emerald-500/10 transition-all"
                >
                  <Home className="w-5 h-5" />
                  <span className="font-semibold text-sm">Buka Portal Utama</span>
                </button>
              </div>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-white">Ringkasan Sistem</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                  <p className="text-slate-500 text-xs font-semibold uppercase mb-2">Total Pengguna</p>
                  <p className="text-3xl font-bold text-white">1,248</p>
                  <p className="text-emerald-400 text-xs mt-2">+12 hari ini</p>
                </div>
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                  <p className="text-slate-500 text-xs font-semibold uppercase mb-2">Pengguna Aktif (Bulanan)</p>
                  <p className="text-3xl font-bold text-white">892</p>
                  <p className="text-emerald-400 text-xs mt-2">71% engagement</p>
                </div>
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                  <p className="text-slate-500 text-xs font-semibold uppercase mb-2">Peringatan Keamanan</p>
                  <p className="text-3xl font-bold text-rose-400">3</p>
                  <p className="text-slate-400 text-xs mt-2">Percobaan login gagal</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'auth_settings' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Manajemen Metode Login</h2>
                <p className="text-slate-400 text-sm">Aktifkan atau nonaktifkan metode autentikasi secara real-time tanpa perlu mengubah kode aplikasi.</p>
              </div>
              
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                {authMethods.map((method, idx) => (
                  <div key={method.id} className={`p-4 sm:p-6 flex items-center justify-between ${idx !== authMethods.length - 1 ? 'border-b border-slate-800' : ''}`}>
                    <div>
                      <h4 className="text-base font-bold text-white">{method.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">Provider: {method.provider.toUpperCase()}</p>
                    </div>
                    <button 
                      onClick={() => onToggleMethod(method.id)}
                      className="focus:outline-none"
                    >
                      {method.isEnabled ? (
                        <ToggleRight className="w-10 h-10 text-emerald-400 transition-colors" />
                      ) : (
                        <ToggleLeft className="w-10 h-10 text-slate-600 transition-colors" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-4">Kelola Pengguna</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-400">
                  <thead className="bg-slate-800/50 text-xs uppercase font-semibold text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Nama</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Bergabung</th>
                      <th className="px-6 py-4">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {mockUsers.map(user => (
                      <tr key={user.id} className="hover:bg-slate-800/30">
                        <td className="px-6 py-4 font-medium text-slate-200">{user.name}</td>
                        <td className="px-6 py-4">{user.email}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                            user.role === 'admin' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                            user.role === 'mitra' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 
                            'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">{user.joinDate}</td>
                        <td className="px-6 py-4">
                          <button className="text-emerald-400 hover:text-emerald-300 text-xs font-semibold mr-3">Edit</button>
                          <button className="text-rose-400 hover:text-rose-300 text-xs font-semibold">Suspend</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-bold text-white mb-4">Log Aktivitas Keamanan</h2>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-400">
                  <thead className="bg-slate-800/50 text-xs uppercase font-semibold text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Waktu</th>
                      <th className="px-6 py-4">Pengguna</th>
                      <th className="px-6 py-4">Metode & Perangkat</th>
                      <th className="px-6 py-4">Lokasi</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {mockLogs.map(log => (
                      <tr key={log.id} className="hover:bg-slate-800/30">
                        <td className="px-6 py-4 whitespace-nowrap">{log.timestamp}</td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-200">{log.userName}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">ID: {log.userId}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div>{log.method}</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">{log.device}</div>
                        </td>
                        <td className="px-6 py-4">{log.location}</td>
                        <td className="px-6 py-4">
                          {log.status === 'success' ? (
                            <span className="text-emerald-400 flex items-center text-xs font-semibold"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></div> Berhasil</span>
                          ) : (
                            <span className="text-rose-400 flex items-center text-xs font-semibold"><div className="w-1.5 h-1.5 rounded-full bg-rose-400 mr-2"></div> Gagal</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
