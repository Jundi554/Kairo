import { useState } from 'react';
import { NomorPenting } from '../types';
import { 
  PhoneCall, 
  Search, 
  MapPin, 
  Phone, 
  ShieldAlert, 
  ExternalLink,
  Plus,
  Info
} from 'lucide-react';

interface NomorPentingSectionProps {
  nomorPentingList: NomorPenting[];
}

export default function NomorPentingSection({ nomorPentingList }: NomorPentingSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | NomorPenting['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNomor = nomorPentingList.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (cat: NomorPenting['category']) => {
    switch (cat) {
      case 'KBRI': return '🏛️';
      case 'PPI': return '👥';
      case 'Rumah Sakit': return '🏥';
      case 'Darurat': return '🚨';
      default: return '☎️';
    }
  };

  const getCategoryColor = (cat: NomorPenting['category']) => {
    switch (cat) {
      case 'KBRI': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'PPI': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Rumah Sakit': return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      case 'Darurat': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      default: return 'bg-slate-950 text-slate-400 border border-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
          <PhoneCall className="w-7 h-7 text-red-400" />
          <span>Nomor Penting & Kontak Darurat</span>
        </h2>
        <p className="text-slate-400 text-xs mt-1">Daftar kontak instansi penting, KBRI, rumah sakit rujukan, dan hotline perlindungan mahasiswa di Kairo</p>
      </div>

      {/* Safety Notice Banner */}
      <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-4 rounded-xl flex items-start space-x-3 text-xs">
        <ShieldAlert className="w-5 h-5 flex-shrink-0 text-red-400 mt-0.5" />
        <div>
          <strong className="font-semibold text-red-200">Protokol Keamanan Mahasiswa:</strong>
          <p className="mt-1 leading-relaxed text-red-300/90">
            Apabila Anda mengalami tindak kriminal, penahanan imigrasi tanpa alasan jelas, atau musibah kecelakaan berat, harap segera hubungi <strong>Hotline Perlindungan WNI KBRI Cairo (24 Jam)</strong>. PPI Mesir juga menyediakan tim pendamping hukum mahasiswa aktif.
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Category Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Kontak' },
            { id: 'KBRI', label: '🏛️ KBRI Cairo' },
            { id: 'PPI', label: '👥 PPI Mesir' },
            { id: 'Rumah Sakit', label: '🏥 Rumah Sakit' },
            { id: 'Darurat', label: '🚨 Darurat' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedCategory === cat.id 
                  ? 'bg-slate-800 text-red-400 shadow-sm border border-slate-750' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id={`filter-nomor-${cat.id}`}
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
            placeholder="Cari KBRI, ambulans, sekretariat..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-red-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* Grid of Contacts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNomor.map((nomor) => (
          <div
            key={nomor.id}
            className={`bg-slate-900 border border-slate-800 hover:border-slate-750 p-5 rounded-2xl flex flex-col justify-between shadow-sm transition-all ${
              nomor.category === 'Darurat' ? 'border-red-500/20 bg-gradient-to-tr from-slate-900 to-red-950/5' : ''
            }`}
            id={`contact-card-${nomor.id}`}
          >
            <div>
              {/* Header category badge */}
              <div className="flex justify-between items-center mb-3">
                <span className="text-xl">{getCategoryIcon(nomor.category)}</span>
                <span className={`text-[10px] px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${getCategoryColor(nomor.category)}`}>
                  {nomor.category}
                </span>
              </div>

              {/* Contact Name */}
              <h3 className="font-extrabold text-slate-200 text-sm mb-1.5 hover:text-white transition-colors">
                {nomor.name}
              </h3>

              {/* Description */}
              {nomor.description && (
                <p className="text-slate-400 text-xs mb-4">
                  {nomor.description}
                </p>
              )}

              {/* Location details */}
              {nomor.location && (
                <div className="flex items-center text-[11px] text-slate-500 mb-4">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  <span>{nomor.location}</span>
                </div>
              )}
            </div>

            {/* Action buttons footer */}
            <div className="pt-4 border-t border-slate-850 flex gap-2">
              {nomor.mapsUrl && (
                <a
                  href={nomor.mapsUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex-1 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700/60 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Navigasi Lokasi</span>
                </a>
              )}
              <a
                href={`tel:${nomor.phone}`}
                className="flex-1 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Panggil Sekarang</span>
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
