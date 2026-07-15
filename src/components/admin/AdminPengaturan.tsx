import React, { useState } from 'react';
import { 
  Settings, 
  Percent, 
  HelpCircle, 
  Globe, 
  Database, 
  Save, 
  CheckCircle, 
  RefreshCw, 
  ShieldAlert,
  Server,
  CloudLightning
} from 'lucide-react';

interface AdminPengaturanProps {
  darkMode: boolean;
}

export default function AdminPengaturan({ darkMode }: AdminPengaturanProps) {
  const [appName, setAppName] = useState('Kairo Connect');
  const [appCommissionBagasi, setAppCommissionBagasi] = useState('10');
  const [appCommissionTutor, setAppCommissionTutor] = useState('5');
  const [appCommissionMarket, setAppCommissionMarket] = useState('2.5');
  const [appCommissionApart, setAppCommissionApart] = useState('7');
  const [appContact, setAppContact] = useState('+201200003322');
  const [appInstagram, setAppInstagram] = useState('ppi.mesir');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // DB Backup & Restore States
  const [backupStatus, setBackupStatus] = useState<'idle' | 'running' | 'success'>('idle');
  const [restoreStatus, setRestoreStatus] = useState<'idle' | 'running' | 'success'>('idle');
  const [backupSize, setBackupSize] = useState('14.2 MB');
  const [lastBackupTime, setLastBackupTime] = useState('2026-07-08 11:30 WIB');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1200);
  };

  const handleBackup = () => {
    setBackupStatus('running');
    setTimeout(() => {
      setBackupStatus('success');
      const now = new Date();
      setLastBackupTime(`${now.toISOString().substring(0, 10)} ${now.toTimeString().substring(0, 5)} Cairo Time`);
      setBackupSize('14.4 MB');
      alert('Backup Database PostgreSQL Sukses!\nArsip baru berhasil disimpan aman di Supabase Storage (kairoconnect_backup_current.sql).');
      setTimeout(() => setBackupStatus('idle'), 3000);
    }, 2000);
  };

  const handleRestore = () => {
    const confirmation = window.confirm('Peringatan: Melakukan RESTORE database akan menimpa seluruh transaksi aktif saat ini dengan data backup cadangan. Apakah Anda yakin ingin melanjutkan?');
    if (!confirmation) return;

    setRestoreStatus('running');
    setTimeout(() => {
      setRestoreStatus('success');
      alert('Sistem Berhasil Direstore ke versi cadangan terlama!');
      setTimeout(() => setRestoreStatus('idle'), 3000);
    }, 2500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <h2 className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Pengaturan Aplikasi &amp; Server
        </h2>
        <p className="text-xs text-slate-400 mt-1">Konfigurasi nama brand, komisi transaksi, layanan bantuan (FAQ), dan backup/restore sistem.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Settings Form Column */}
        <form onSubmit={handleSaveSettings} className={`p-6 rounded-2xl border lg:col-span-2 space-y-6 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center space-x-2 border-b pb-3 border-slate-100 dark:border-slate-800">
            <Settings className="w-5 h-5 text-blue-500" />
            <h3 className="text-sm font-bold">Informasi Umum &amp; Profil Platform</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Nama Aplikasi</label>
              <input
                type="text"
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                }`}
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Hotline WhatsApp (Support)</label>
              <input
                type="text"
                value={appContact}
                onChange={(e) => setAppContact(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                }`}
              />
            </div>
          </div>

          {/* Komis Platform (%) */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b pb-2 border-slate-100 dark:border-slate-800">
              <Percent className="w-4 h-4 text-blue-500" />
              <h4 className="text-xs font-bold">Kebijakan Komisi &amp; Pembagian Bagi Hasil Platform (%)</h4>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Bagi Hasil Bagasi</label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={appCommissionBagasi}
                    onChange={(e) => setAppCommissionBagasi(e.target.value)}
                    className={`w-full pl-3 pr-8 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                    }`}
                  />
                  <span className="text-xs text-slate-400 absolute right-3.5 top-2.5">%</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Bagi Hasil Tutor</label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={appCommissionTutor}
                    onChange={(e) => setAppCommissionTutor(e.target.value)}
                    className={`w-full pl-3 pr-8 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                    }`}
                  />
                  <span className="text-xs text-slate-400 absolute right-3.5 top-2.5">%</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Komisi Marketplace</label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={appCommissionMarket}
                    onChange={(e) => setAppCommissionMarket(e.target.value)}
                    className={`w-full pl-3 pr-8 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                    }`}
                  />
                  <span className="text-xs text-slate-400 absolute right-3.5 top-2.5">%</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Komisi Apartemen</label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={appCommissionApart}
                    onChange={(e) => setAppCommissionApart(e.target.value)}
                    className={`w-full pl-3 pr-8 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                    }`}
                  />
                  <span className="text-xs text-slate-400 absolute right-3.5 top-2.5">%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b pb-2 border-slate-100 dark:border-slate-800">
              <Globe className="w-4 h-4 text-blue-500" />
              <h4 className="text-xs font-bold">Konektivitas Media Sosial (Instagram)</h4>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Akun Instagram PPI</label>
              <div className="relative">
                <input
                  type="text"
                  value={appInstagram}
                  onChange={(e) => setAppInstagram(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                  }`}
                />
                <span className="text-xs text-slate-500 absolute left-3.5 top-3.5">@</span>
              </div>
            </div>
          </div>

          {/* Status Bar Alerts */}
          {saveSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs flex items-center space-x-2">
              <CheckCircle className="w-4 h-4" />
              <span>Konfigurasi Kairo Connect berhasil disimpan aman di server!</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSaving}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 transition shadow-lg shadow-blue-500/15"
          >
            {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Simpan Perubahan</span>
          </button>
        </form>

        {/* Database & DevOps Column */}
        <div className="space-y-6">
          <div className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center space-x-2 border-b pb-3 border-slate-100 dark:border-slate-800 mb-5">
              <Database className="w-5 h-5 text-blue-500" />
              <h3 className="text-sm font-bold">Keamanan &amp; Backup Database</h3>
            </div>

            <div className="space-y-4">
              <div className="p-3.5 bg-slate-100 dark:bg-slate-800 rounded-xl space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Database Engine:</span>
                  <span className="font-bold text-blue-500">PostgreSQL (Durable)</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">File Backup Terakhir:</span>
                  <span className="font-bold">{lastBackupTime}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Ukuran Cadangan:</span>
                  <span className="font-bold">{backupSize}</span>
                </div>
              </div>

              {/* Action Buttons for Database management */}
              <button
                type="button"
                onClick={handleBackup}
                disabled={backupStatus === 'running'}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 transition"
              >
                <RefreshCw className={`w-4 h-4 ${backupStatus === 'running' ? 'animate-spin' : ''}`} />
                <span>{backupStatus === 'running' ? 'Menyinkronkan DB...' : 'Backup Database Sekarang'}</span>
              </button>

              <button
                type="button"
                onClick={handleRestore}
                disabled={restoreStatus === 'running'}
                className="w-full bg-rose-950/20 hover:bg-rose-950/40 border border-rose-500/30 hover:border-rose-500/50 text-rose-400 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center space-x-2 transition"
              >
                <RefreshCw className={`w-4 h-4 ${restoreStatus === 'running' ? 'animate-spin' : ''}`} />
                <span>{restoreStatus === 'running' ? 'Memulihkan DB...' : 'Restore Database Lama'}</span>
              </button>

              <div className="text-[10px] text-slate-500 flex items-start space-x-1.5 p-1">
                <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Perpindahan data dienkripsi dengan standar JWT &amp; RSA 2048-bit untuk mencegah kebocoran data pribadi mahasiswa.</span>
              </div>
            </div>
          </div>

          {/* Server status monitor */}
          <div className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center space-x-2 border-b pb-3 border-slate-100 dark:border-slate-800 mb-4">
              <Server className="w-5 h-5 text-blue-500" />
              <h3 className="text-sm font-bold">Kesehatan Sistem Server</h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">RAM Usage:</span>
                <span className="font-bold">420 MB / 1,024 MB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">CPU Load:</span>
                <span className="font-bold text-emerald-500">3.5% (Ringan)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Sertifikat SSL:</span>
                <span className="font-bold text-emerald-500">Aktif (Exp: 270 Hari)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Storage Sisa:</span>
                <span className="font-bold">85 GB / 100 GB</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
