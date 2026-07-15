import { useState } from 'react';
import { KampusInfo } from '../types';
import { 
  Megaphone, 
  Calendar, 
  AlertTriangle, 
  Search, 
  Award, 
  BellRing,
  BookOpen,
  Info
} from 'lucide-react';

interface KampusSectionProps {
  kampusInfoList: KampusInfo[];
}

export default function KampusSection({ kampusInfoList }: KampusSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | KampusInfo['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInfo = kampusInfoList.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.content.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (cat: KampusInfo['category']) => {
    switch (cat) {
      case 'Akademik': return 'bg-blue-500/10 text-blue-400 border border-blue-500/25';
      case 'Ujian': return 'bg-red-500/10 text-red-400 border border-red-500/25';
      case 'Pengumuman': return 'bg-orange-500/10 text-orange-400 border border-orange-500/25';
      case 'Pembayaran': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25';
      case 'Libur': return 'bg-amber-500/10 text-amber-400 border border-amber-500/25';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
          <Megaphone className="w-7 h-7 text-orange-400" />
          <span>Informasi Kampus Al-Azhar</span>
        </h2>
        <p className="text-slate-400 text-xs mt-1">Papan pengumuman akademik, jadwal kuliah, ujian termin, pembayaran iuran, dan libur resmi</p>
      </div>

      {/* Al Azhar Academic Timeline Quick Guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl">
        <div className="flex items-start space-x-3 text-xs">
          <div className="p-2 bg-slate-950 rounded-lg border border-slate-850">
            <BookOpen className="w-5 h-5 text-orange-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-200">Termin I (Ganjil)</h4>
            <p className="text-slate-400 mt-1">Perkuliahan dimulai Oktober, ujian termin diadakan Januari.</p>
          </div>
        </div>
        <div className="flex items-start space-x-3 text-xs">
          <div className="p-2 bg-slate-950 rounded-lg border border-slate-850">
            <Award className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-200">Termin II (Genap)</h4>
            <p className="text-slate-400 mt-1">Perkuliahan dimulai Maret, ujian termin utama diadakan Mei - Juni.</p>
          </div>
        </div>
        <div className="flex items-start space-x-3 text-xs">
          <div className="p-2 bg-slate-950 rounded-lg border border-slate-850">
            <Calendar className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h4 className="font-bold text-slate-200">Ujian Susulan (Tasfiyah)</h4>
            <p className="text-slate-400 mt-1">Diselenggarakan Agustus bagi mahasiswa yang membawa mata kuliah mengulang.</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Info' },
            { id: 'Akademik', label: 'Akademik' },
            { id: 'Ujian', label: 'Ujian' },
            { id: 'Pengumuman', label: 'Pengumuman' },
            { id: 'Pembayaran', label: 'Pembayaran' },
            { id: 'Libur', label: 'Libur' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-orange-500/10 text-orange-400 border border-orange-500/30'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
              }`}
              id={`filter-kampus-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Cari pengumuman, ujian, libur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-orange-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* Main Board feed */}
      <div className="space-y-4">
        {filteredInfo.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
            <Megaphone className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h4 className="text-slate-300 font-bold">Pengumuman Tidak Ditemukan</h4>
            <p className="text-slate-500 text-xs mt-1">Belum ada pengumuman kampus baru untuk kata kunci ini.</p>
          </div>
        ) : (
          filteredInfo.map((info) => (
            <div 
              key={info.id}
              className={`bg-slate-900 border rounded-2xl p-5 shadow-sm transition-all relative overflow-hidden ${
                info.important 
                  ? 'border-amber-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/10' 
                  : 'border-slate-800'
              }`}
              id={`kampus-info-${info.id}`}
            >
              {/* Important top strip indicator */}
              {info.important && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500"></div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center space-x-2">
                  <span className={`text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${getCategoryColor(info.category)}`}>
                    {info.category}
                  </span>
                  {info.important && (
                    <span className="flex items-center text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/25 px-2 py-0.5 rounded-md font-bold">
                      <AlertTriangle className="w-3 h-3 mr-1 text-amber-400" /> PENTING / SEGERA
                    </span>
                  )}
                </div>
                <span className="text-[10px] text-slate-500 font-mono flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  Diperbarui: {new Date(info.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>

              <h3 className="font-extrabold text-slate-200 text-sm mb-2 hover:text-white transition-colors">
                {info.title}
              </h3>
              
              <p className="text-slate-400 text-xs leading-relaxed">
                {info.content}
              </p>

              {/* Verified badge */}
              <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-[10px] text-slate-500">
                <span>Sumber: Administrasi Universitas Al-Azhar, Kairo</span>
                <span className="text-emerald-500 font-semibold flex items-center">
                  <BellRing className="w-3 h-3 mr-1 text-emerald-400" /> Dikonfirmasi PPI Mesir
                </span>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
