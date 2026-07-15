import React, { useState } from 'react';
import { 
  Send, 
  Mail, 
  Bell, 
  Megaphone, 
  Users, 
  Smile, 
  Calendar, 
  Clock, 
  CheckCircle, 
  Sparkles 
} from 'lucide-react';

interface AdminBroadcastProps {
  darkMode: boolean;
}

export default function AdminBroadcast({ darkMode }: AdminBroadcastProps) {
  const [target, setTarget] = useState('semua');
  const [type, setType] = useState('notif');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const emojiList = ['👋', '😊', '💡', '📢', '🔥', '🎉', '🎁', '📦', '🧳', '✈️', '🕌', '📚', '🇪🇬', '🚨', '🎓'];

  const handleAddEmoji = (emoji: string) => {
    setMessage(prev => prev + emoji);
  };

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) {
      alert('Judul dan pesan tidak boleh kosong!');
      return;
    }

    setIsSending(true);

    // Simulate sending broadcast delay
    setTimeout(() => {
      setIsSending(false);
      const targetLabels: { [key: string]: string } = {
        semua: 'Semua Pengguna (2,410)',
        mahasiswa: 'Mahasiswa & Pelajar (1,840)',
        bagasi: 'Penyedia Bagasi (48)',
        tutor: 'Tutors Al-Azhar (32)',
        marketplace: 'Penjual Marketplace (156)',
        apartemen: 'Pemilik Apartemen (74)'
      };

      const typeLabels: { [key: string]: string } = {
        notif: 'Notifikasi Aplikasi',
        email: 'Email Terjadwal',
        announcement: 'Pengumuman Banner Beranda'
      };

      const scheduledStr = scheduleDate ? ` dijadwalkan pada ${scheduleDate} ${scheduleTime || '09:00'}` : ' berhasil dikirim sekarang';
      
      setSuccessMsg(`Broadcast "${title}" kepada ${targetLabels[target]} melalui ${typeLabels[type]}${scheduledStr}!`);
      
      // Reset form
      setTitle('');
      setMessage('');
      setScheduleDate('');
      setScheduleTime('');
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Pusat Broadcast &amp; Pengumuman
        </h2>
        <p className="text-xs text-slate-400 mt-1">Kirim pesan massal, email marketing, atau notifikasi push secara real-time atau dijadwalkan.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Form Panel */}
        <form onSubmit={handleBroadcast} className={`p-6 rounded-2xl border lg:col-span-2 space-y-5 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          
          {/* Target Penerima & Tipe Broadcast */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
                Target Penerima
              </label>
              <div className="relative">
                <select
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="semua">Semua Pengguna Kairo Connect (2,410)</option>
                  <option value="mahasiswa">Khusus Mahasiswa &amp; Pelajar (1,840)</option>
                  <option value="bagasi">Khusus Penyedia Jasa Bagasi (48)</option>
                  <option value="tutor">Khusus Tutor &amp; Pengajar Privat (32)</option>
                  <option value="marketplace">Khusus Penjual/Merchant (156)</option>
                  <option value="apartemen">Khusus Pemilik &amp; Broker Apartemen (74)</option>
                </select>
                <Users className="w-4 h-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
                Saluran Broadcast
              </label>
              <div className="relative">
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="notif">Notifikasi Push Aplikasi (Real-Time)</option>
                  <option value="email">Email Blast (Newsletter)</option>
                  <option value="announcement">Pengumuman (Banner Atas Beranda)</option>
                </select>
                <Megaphone className="w-4 h-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Judul Pengumuman */}
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
              Judul Pengumuman
            </label>
            <input
              type="text"
              placeholder="Contoh: [PENGUMUMAN] Pemeliharaan Server Bulanan Kairo Connect"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
              required
            />
          </div>

          {/* Konten Isi Pesan */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wide">
                Isi Pesan Broadcast
              </label>
              <span className="text-[10px] text-slate-500">Mendukung emoji &amp; tautan markdown</span>
            </div>
            <textarea
              rows={6}
              placeholder="Tulis pesan Anda di sini. Bismillah, kepada seluruh rekan-rekan mahasiswa..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
              required
            />

            {/* Quick Emoji Keyboard */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5 p-2 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
              <span className="text-[10px] text-slate-500 font-bold mr-1.5 flex items-center">
                <Smile className="w-3.5 h-3.5 mr-1" /> Quick Emoji:
              </span>
              {emojiList.map((emoji, idx) => (
                <button
                  type="button"
                  key={`${emoji}-${idx}`}
                  onClick={() => handleAddEmoji(emoji)}
                  className="p-1 hover:scale-125 transition text-sm"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Penjadwalan Tanggal & Waktu (Optional) */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700/60 rounded-xl">
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="w-4 h-4 text-blue-500" />
              <h4 className="text-xs font-bold">Atur Jadwal Kirim (Opsional)</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Tanggal Kirim</label>
                <input
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className={`w-full px-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                  }`}
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1.5 font-bold uppercase">Jam Kirim</label>
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className={`w-full px-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-white border-slate-200'
                  }`}
                />
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2.5">
              *Kosongkan tanggal jika ingin menyebarkan pesan ini langsung detik ini juga.
            </p>
          </div>

          {/* Success Notification Alert */}
          {successMsg && (
            <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs flex items-start space-x-2.5 animate-pulse">
              <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Berhasil!</span> {successMsg}
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            type="submit"
            disabled={isSending}
            className={`w-full py-3 rounded-xl font-bold text-xs text-white transition duration-200 flex items-center justify-center space-x-2 shadow-lg ${
              isSending 
                ? 'bg-blue-600/50 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.99] shadow-blue-500/20'
            }`}
          >
            {isSending ? (
              <>
                <Clock className="w-4 h-4 animate-spin" />
                <span>Memproses Pengiriman...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>{scheduleDate ? 'Jadwalkan Pengumuman' : 'Kirim Broadcast Sekarang'}</span>
              </>
            )}
          </button>

        </form>

        {/* Right Info Sidebar (Live Preview Card) */}
        <div className="space-y-6">
          <div className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center">
              <Sparkles className="w-4 h-4 text-blue-500 mr-2" /> Live Preview Tampilan
            </h3>

            {/* Simulated Smartphone IFrame Mock */}
            <div className={`rounded-3xl border p-4 shadow-xl max-w-sm mx-auto ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              {/* Speaker Bar */}
              <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-slate-900 rounded-full"></span>
              </div>

              {/* Notification Banner Container */}
              <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                  <div className="flex items-center space-x-1.5">
                    <div className="bg-blue-600 text-white p-1 rounded-md text-[9px] font-bold">KC</div>
                    <span className="text-[10px] font-bold text-slate-200">Kairo Connect</span>
                  </div>
                  <span className="text-[9px] text-slate-500">Sekarang</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-blue-400 truncate">
                    {title || 'Judul pengumuman akan tampil di sini'}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-1 whitespace-pre-wrap leading-relaxed break-words">
                    {message || 'Isi pesan pengumuman akan disimulasikan di kartu pratinjau ini saat Anda mengetik...'}
                  </p>
                </div>
              </div>

              <div className="text-center text-[10px] text-slate-500 mt-4">
                Penerima: <strong className="text-blue-500 uppercase">{target}</strong>
              </div>
            </div>
          </div>

          {/* Analytics Info */}
          <div className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Statistik Broadcast</h3>
            <ul className="space-y-3.5 text-xs">
              <li className="flex justify-between">
                <span className="text-slate-400">Quota Email Bulanan:</span>
                <span className="font-bold">48,200 / 50,000 (Sisa 1,800)</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Push Delivery Rate:</span>
                <span className="font-bold text-emerald-500">99.85%</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Rerata Click-Through:</span>
                <span className="font-bold text-blue-500">22.4%</span>
              </li>
              <li className="flex justify-between">
                <span className="text-slate-400">Email Server Status:</span>
                <span className="inline-flex items-center space-x-1 font-bold text-emerald-500">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  <span>Normal</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
