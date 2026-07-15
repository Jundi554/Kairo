import React, { useState } from 'react';
import { WalletTransaction } from '../types';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  X, 
  Search, 
  Coins, 
  DollarSign, 
  User, 
  Info,
  Calendar,
  Sparkles
} from 'lucide-react';

interface DompetSectionProps {
  transactionList: WalletTransaction[];
  onAddTransaction: (newTx: WalletTransaction) => void;
}

export default function DompetSection({ transactionList, onAddTransaction }: DompetSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<'EGP' | 'IDR'>('EGP');
  const [type, setType] = useState<'Pengeluaran' | 'Pemasukan'>('Pengeluaran');
  const [category, setCategory] = useState<WalletTransaction['category']>('Sewa Apartemen');
  const [recordedBy, setRecordedBy] = useState('');
  const [notes, setNotes] = useState('');

  const handleCreateTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount || !recordedBy) {
      alert('Mohon isi nama pencatat, judul, dan jumlah transaksi!');
      return;
    }

    const newTx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      title,
      amount: parseFloat(amount),
      currency,
      type,
      category,
      date: new Date().toISOString().split('T')[0],
      recordedBy,
      notes
    };

    onAddTransaction(newTx);
    setIsModalOpen(false);

    // Reset Form
    setTitle('');
    setAmount('');
    setCurrency('EGP');
    setType('Pengeluaran');
    setCategory('Sewa Apartemen');
    setRecordedBy('');
    setNotes('');
  };

  // Calculate live balances
  const getTotals = () => {
    let totalInEgp = 0;
    let totalOutEgp = 0;
    let totalInIdr = 0;
    let totalOutIdr = 0;

    transactionList.forEach((tx) => {
      if (tx.currency === 'EGP') {
        if (tx.type === 'Pemasukan') totalInEgp += tx.amount;
        else totalOutEgp += tx.amount;
      } else {
        if (tx.type === 'Pemasukan') totalInIdr += tx.amount;
        else totalOutIdr += tx.amount;
      }
    });

    return {
      egpBalance: totalInEgp - totalOutEgp,
      idrBalance: totalInIdr - totalOutIdr,
      totalInEgp,
      totalOutEgp,
      totalInIdr,
      totalOutIdr
    };
  };

  const totals = getTotals();

  const filteredTxs = transactionList.filter(tx => {
    const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;
    const matchesSearch = 
      tx.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.recordedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.notes && tx.notes.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <Wallet className="w-7 h-7 text-cyan-400" />
            <span>Dompet Catatan & Iuran Mahasiswa</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Pencatat transaksi mandiri untuk patungan sewa flat, iuran kegiatan PPI, serta titip-beli antar pelajar</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-cyan-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-tambah-tx"
        >
          <Plus className="w-4 h-4" />
          <span>Catat Transaksi Baru</span>
        </button>
      </div>

      {/* Info Notice Banner */}
      <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 p-4 rounded-xl flex items-start space-x-3 text-xs">
        <Info className="w-5 h-5 flex-shrink-0 mt-0.5 text-cyan-400" />
        <div>
          <strong className="font-semibold text-cyan-200">Asisten Pembukuan Sederhana:</strong>
          <p className="mt-1 leading-relaxed text-cyan-300/90">
            Fitur ini bukan merupakan dompet digital keuangan resmi (e-wallet transfer bank), melainkan sebuah <strong>buku pencatat kas (ledger) bersama</strong> guna memudahkan mahasiswa merapikan utang piutang patungan sewa flat, kas paguyuban, dan biaya pembelian bagasi agar transparan.
          </p>
        </div>
      </div>

      {/* Balances Board Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* EGP Balance Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-16 h-16 bg-cyan-500/5 rounded-full blur-xl"></div>
          
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Saldo Kas Patungan (Mesir)</p>
              <h3 className="text-2xl font-black text-slate-100 font-mono mt-1.5">
                {totals.egpBalance >= 0 ? '+' : ''}{totals.egpBalance.toLocaleString('id-ID')} EGP
              </h3>
            </div>
            <span className="p-2.5 bg-slate-950 text-emerald-400 border border-slate-850 rounded-xl font-mono text-xs font-bold">
              EGP
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-slate-850/60 text-xs">
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-semibold block">Total Pemasukan</span>
              <span className="font-bold text-emerald-400 flex items-center mt-1">
                <ArrowDownLeft className="w-3.5 h-3.5 mr-1" /> {totals.totalInEgp.toLocaleString()} EGP
              </span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-semibold block">Total Pengeluaran</span>
              <span className="font-bold text-red-400 flex items-center mt-1">
                <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> {totals.totalOutEgp.toLocaleString()} EGP
              </span>
            </div>
          </div>
        </div>

        {/* IDR Balance Card */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl relative overflow-hidden shadow">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl"></div>
          
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Saldo Kas Patungan (Indonesia)</p>
              <h3 className="text-2xl font-black text-slate-100 font-mono mt-1.5">
                {totals.idrBalance >= 0 ? '+' : ''}Rp {totals.idrBalance.toLocaleString('id-ID')}
              </h3>
            </div>
            <span className="p-2.5 bg-slate-950 text-teal-400 border border-slate-850 rounded-xl font-mono text-xs font-bold">
              IDR
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-slate-850/60 text-xs">
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-semibold block">Total Pemasukan</span>
              <span className="font-bold text-emerald-400 flex items-center mt-1">
                <ArrowDownLeft className="w-3.5 h-3.5 mr-1" /> Rp {totals.totalInIdr.toLocaleString()}
              </span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-semibold block">Total Pengeluaran</span>
              <span className="font-bold text-red-400 flex items-center mt-1">
                <ArrowUpRight className="w-3.5 h-3.5 mr-1" /> Rp {totals.totalOutIdr.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Search and Category Filters */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Category Filters */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Kategori' },
            { id: 'Sewa Apartemen', label: 'Apartemen 🏠' },
            { id: 'Bagasi', label: 'Bagasi 🧳' },
            { id: 'Titipan', label: 'Titip Barang 📦' },
            { id: 'Iuran Acara', label: 'Iuran Acara 📅' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-1 md:flex-none px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedCategory === cat.id 
                  ? 'bg-slate-800 text-cyan-400 border border-slate-750' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id={`filter-wallet-${cat.id.replace(/\s+/g, '-')}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Cari transaksi, sewa bawab, kas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-cyan-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* Transaction Log Table / List */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow">
        <div className="px-6 py-4 border-b border-slate-850 bg-slate-950 flex justify-between items-center">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Riwayat Pencatatan Keuangan</h3>
          <span className="text-[10px] text-slate-550 font-semibold">{filteredTxs.length} transaksi tercatat</span>
        </div>

        <div className="divide-y divide-slate-850 overflow-x-auto">
          {filteredTxs.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">
              <Coins className="w-10 h-10 text-slate-750 mx-auto mb-2" />
              <p>Belum ada catatan iuran / pengeluaran dalam kategori ini.</p>
            </div>
          ) : (
            filteredTxs.map((tx) => {
              const isIncome = tx.type === 'Pemasukan';
              const amtFormatted = tx.currency === 'IDR'
                ? `Rp ${tx.amount.toLocaleString('id-ID')}`
                : `${tx.amount.toLocaleString()} EGP`;

              return (
                <div key={tx.id} className="p-4 flex items-center justify-between text-xs hover:bg-slate-850/20 transition-colors" id={`tx-row-${tx.id}`}>
                  
                  {/* Left info: Icon and title */}
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <div className={`p-2.5 rounded-xl border flex-shrink-0 ${
                      isIncome 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {isIncome ? <ArrowDownLeft className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-200 truncate pr-4">{tx.title}</h4>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[10px] text-slate-500">
                        <span className="font-semibold bg-slate-950 border border-slate-850 px-1.5 py-0.5 rounded text-slate-400">{tx.category}</span>
                        <span>•</span>
                        <span className="flex items-center"><User className="w-3 h-3 mr-0.5" /> {tx.recordedBy}</span>
                        <span>•</span>
                        <span className="flex items-center"><Calendar className="w-3 h-3 mr-0.5" /> {tx.date}</span>
                      </div>
                      {tx.notes && (
                        <p className="text-[10px] text-slate-400 italic mt-1.5 block bg-slate-950 px-2 py-1 rounded border border-slate-900 leading-normal">
                          💡 Catatan: &ldquo;{tx.notes}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right info: Amount & Currency */}
                  <div className="text-right ml-4 flex-shrink-0">
                    <span className={`font-mono font-extrabold text-sm ${isIncome ? 'text-emerald-400' : 'text-red-400'}`}>
                      {isIncome ? '+' : '-'}{amtFormatted}
                    </span>
                    <span className="text-[9px] text-slate-500 block font-bold tracking-wider mt-0.5 uppercase">
                      {tx.currency}
                    </span>
                  </div>

                </div>
              );
            })
          )}
        </div>
      </div>

      {/* CREATE TRANSACTION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Coins className="w-5 h-5 text-cyan-400" />
                <span>Catat Transaksi Kas Baru</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTx} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Pencatat *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Zaki Mubarok"
                    value={recordedBy}
                    onChange={(e) => setRecordedBy(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Jenis Transaksi *</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-850 text-xs text-center font-bold">
                    <button
                      type="button"
                      onClick={() => setType('Pengeluaran')}
                      className={`py-1 rounded ${type === 'Pengeluaran' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-slate-500'}`}
                    >
                      Pengeluaran
                    </button>
                    <button
                      type="button"
                      onClick={() => setType('Pemasukan')}
                      className={`py-1 rounded ${type === 'Pemasukan' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'text-slate-500'}`}
                    >
                      Pemasukan
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Judul Transaksi *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bayar Iuran Apartemen Sektor 6"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nominal Jumlah Uang *</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 1200"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Mata Uang *</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="EGP">EGP</option>
                    <option value="IDR">IDR (Rupiah)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Kategori Transaksi *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                >
                  <option value="Sewa Apartemen">Patungan Apartemen / Bawab</option>
                  <option value="Bagasi">Titipan Bagasi / Jasa Kurir</option>
                  <option value="Titipan">Pembelian Titip Barang / Kurma</option>
                  <option value="Iuran Acara">Iuran Kegiatan PPI / Paguyuban</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Catatan Tambahan (Opsional)</label>
                <textarea
                  placeholder="Contoh: Sudah dititipkan tunai ke Lukman Hakim."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Simpan Catatan Transaksi
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
