import React, { useState } from 'react';
import { 
  DollarSign, 
  Download, 
  Calendar, 
  Filter, 
  CreditCard, 
  TrendingUp, 
  ArrowUpRight, 
  FileText,
  CheckCircle,
  Clock,
  Coins
} from 'lucide-react';

interface AdminKeuanganProps {
  darkMode: boolean;
}

export default function AdminKeuangan({ darkMode }: AdminKeuanganProps) {
  const [dateFrom, setDateFrom] = useState('2026-07-01');
  const [dateTo, setDateTo] = useState('2026-07-31');
  const [statusFilter, setStatusFilter] = useState('Semua');

  // Dummy payments history list
  const initialPayments = [
    { id: 'TX-901', date: '2026-07-09', type: 'Komisi Bagasi', amount: 450000, desc: 'Bagi hasil bagasi Ustadz Rizky - 5kg', status: 'Selesai' },
    { id: 'TX-902', date: '2026-07-09', type: 'Komisi Tutor', amount: 120000, desc: 'Biaya admin booking tutor Nahwu - Ahmad Fauzi', status: 'Selesai' },
    { id: 'TX-903', date: '2026-07-08', type: 'Premium Listing', amount: 150000, desc: 'Sponsor listing apartemen Nasr City 30 hari', status: 'Selesai' },
    { id: 'TX-904', date: '2026-07-08', type: 'Komisi Marketplace', amount: 25000, desc: 'Bagi komisi penjualan Rice Cooker Bekas', status: 'Selesai' },
    { id: 'TX-905', date: '2026-07-07', type: 'Pendapatan Iklan', amount: 500000, desc: 'Banner promo katering mahasiswa di Beranda 1 Bulan', status: 'Selesai' },
    { id: 'TX-906', date: '2026-07-06', type: 'Komisi Apartemen', amount: 300000, desc: 'Uang booking komisi perantara sewa - Hay El-Asher', status: 'Selesai' },
    { id: 'TX-907', date: '2026-07-05', type: 'Komisi Bagasi', amount: 200000, desc: 'Komisi titipan bagasi Surabaya-Cairo - Fahmi', status: 'Selesai' },
    { id: 'TX-908', date: '2026-07-04', type: 'Premium Listing', amount: 150000, desc: 'Sponsor listing katering kurma premium', status: 'Selesai' },
    { id: 'TX-909', date: '2026-07-03', type: 'Komisi Tutor', amount: 80000, desc: 'Komisi privat bahasa Arab Al-Azhar', status: 'Pending' },
  ];

  const handleExport = (format: 'pdf' | 'excel' | 'csv') => {
    alert(`Mengekspor data keuangan dalam format ${format.toUpperCase()}...\nLaporan keuangan tanggal ${dateFrom} s/d ${dateTo} berhasil diekspor.`);
  };

  const filteredPayments = initialPayments.filter(tx => {
    const matchesStatus = statusFilter === 'Semua' || tx.status === statusFilter;
    const matchesDate = tx.date >= dateFrom && tx.date <= dateTo;
    return matchesStatus && matchesDate;
  });

  const getFormatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(amount);
  };

  const financeMetrics = [
    { title: 'Pendapatan Hari Ini', value: 570000, change: '+18.2%', isPositive: true },
    { title: 'Pendapatan Minggu Ini', value: 2450000, change: '+12.4%', isPositive: true },
    { title: 'Pendapatan Bulan Ini', value: 9800000, change: '+8.7%', isPositive: true },
    { title: 'Pendapatan Tahun Ini', value: 84300000, change: '+25.4%', isPositive: true },
    { title: 'Komisi Jasa Bagasi', value: 3100000, change: '+14.2%', isPositive: true },
    { title: 'Komisi Tutor Privat', value: 1450000, change: '+5.1%', isPositive: true },
    { title: 'Komisi Marketplace', value: 680000, change: '+19.8%', isPositive: true },
    { title: 'Komisi Sewa Apartemen', value: 2400000, change: '+9.3%', isPositive: true },
    { title: 'Pendapatan Premium', value: 1200000, change: '+11.5%', isPositive: true },
    { title: 'Pendapatan Iklan Banner', value: 1000000, change: '+20.0%', isPositive: true }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title */}
      <div>
        <h2 className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Keuangan &amp; Akuntansi
        </h2>
        <p className="text-xs text-slate-400 mt-1">Kelola bagi hasil komisi, sponsor premium, iklan banner, dan ekspor laporan.</p>
      </div>

      {/* Finance Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {financeMetrics.map((metric, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border transition-all hover:shadow-md ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-tight truncate mr-2">
                {metric.title}
              </span>
              <span className="p-1 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/10">
                <DollarSign className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="mt-2.5">
              <h3 className={`text-base font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {getFormatCurrency(metric.value)}
              </h3>
              <span className="text-[9px] font-semibold text-emerald-500 mt-0.5 flex items-center">
                <ArrowUpRight className="w-3 h-3 mr-0.5" />
                {metric.change} dari periode lalu
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Date Filter & Export Toolbelt */}
      <div className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-semibold text-slate-400">Periode:</span>
          </div>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          />
          <span className="text-slate-500 text-xs">s/d</span>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          />

          <div className="flex items-center space-x-2 ml-2">
            <Filter className="w-4 h-4 text-blue-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}
            >
              <option value="Semua">Semua Status</option>
              <option value="Selesai">Selesai</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Ekspor:</span>
          <button
            onClick={() => handleExport('csv')}
            className="flex items-center space-x-1.5 bg-slate-800 text-slate-200 hover:text-white px-3 py-1.5 rounded-xl border border-slate-700 hover:border-slate-600 transition text-xs font-bold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
          <button
            onClick={() => handleExport('excel')}
            className="flex items-center space-x-1.5 bg-slate-800 text-slate-200 hover:text-white px-3 py-1.5 rounded-xl border border-slate-700 hover:border-slate-600 transition text-xs font-bold"
          >
            <FileText className="w-3.5 h-3.5 text-emerald-500" />
            <span>EXCEL</span>
          </button>
          <button
            onClick={() => handleExport('pdf')}
            className="flex items-center space-x-1.5 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-xl transition text-xs font-bold shadow-md shadow-rose-500/10"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      {/* Payment History Table */}
      <div className={`rounded-2xl border overflow-hidden ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h4 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Riwayat Pembayaran &amp; Komisi Masuk ({filteredPayments.length})
          </h4>
          <span className="text-[11px] text-slate-400 font-medium">Real-time update</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead className={`border-b ${
              darkMode ? 'bg-slate-800/50 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500'
            }`}>
              <tr>
                <th className="p-4 font-bold">ID Transaksi</th>
                <th className="p-4 font-bold">Tanggal</th>
                <th className="p-4 font-bold">Jenis Transaksi</th>
                <th className="p-4 font-bold">Deskripsi</th>
                <th className="p-4 font-bold">Jumlah</th>
                <th className="p-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-slate-800/60' : 'divide-slate-100'}`}>
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    Tidak ada riwayat transaksi pada rentang filter ini.
                  </td>
                </tr>
              ) : (
                filteredPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="p-4 font-mono font-bold text-blue-500">{p.id}</td>
                    <td className="p-4 text-slate-400">{p.date}</td>
                    <td className="p-4 font-semibold">{p.type}</td>
                    <td className="p-4 text-slate-400 truncate max-w-xs">{p.desc}</td>
                    <td className="p-4 font-extrabold text-emerald-500">{getFormatCurrency(p.amount)}</td>
                    <td className="p-4">
                      {p.status === 'Selesai' ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-[10px] border border-emerald-500/10">
                          <CheckCircle className="w-3 h-3" />
                          <span>Selesai</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500 font-bold text-[10px] border border-amber-500/10 animate-pulse">
                          <Clock className="w-3 h-3" />
                          <span>Pending</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
