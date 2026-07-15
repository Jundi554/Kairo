import React, { useState, useEffect } from 'react';
import { RoommatePosting, UserProfile } from '../types';
import { 
  Users, 
  MapPin, 
  DollarSign, 
  UserPlus, 
  Phone, 
  Plus, 
  X, 
  Calendar,
  Sparkles,
  Search
} from 'lucide-react';

interface RoommateSectionProps {
  roommateList: RoommatePosting[];
  onAddRoommate: (newRoommate: RoommatePosting) => void;
  userProfile?: UserProfile;
}

export default function RoommateSection({ roommateList, onAddRoommate, userProfile }: RoommateSectionProps) {
  const [selectedGender, setSelectedGender] = useState<'All' | 'Putra' | 'Putri'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [requiredCount, setRequiredCount] = useState('1');
  const [currentCount, setCurrentCount] = useState('2');
  const [gender, setGender] = useState<'Putra' | 'Putri'>('Putra');
  const [description, setDescription] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [posterName, setPosterName] = useState('');

  // Prefill details from authenticated user profile
  useEffect(() => {
    if (isModalOpen && userProfile) {
      if (!posterName) setPosterName(userProfile.name || '');
      if (!contactNumber) setContactNumber(userProfile.whatsappNumber || '');
    }
  }, [isModalOpen, userProfile]);

  const handleCreateRoommate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !price || !posterName || !contactNumber) {
      alert('Mohon isi semua data wajib!');
      return;
    }

    const newPost: RoommatePosting = {
      id: `roommate-${Date.now()}`,
      title,
      location,
      price: parseFloat(price),
      requiredCount: parseInt(requiredCount) || 1,
      currentCount: parseInt(currentCount) || 2,
      gender,
      description,
      contactNumber,
      createdAt: new Date().toISOString().split('T')[0],
      posterName
    };

    onAddRoommate(newPost);
    setIsModalOpen(false);

    // Reset Form
    setTitle('');
    setLocation('');
    setPrice('');
    setRequiredCount('1');
    setCurrentCount('2');
    setGender('Putra');
    setDescription('');
    setContactNumber('');
    setPosterName('');
  };

  const filteredList = roommateList.filter(item => {
    const matchesGender = selectedGender === 'All' || item.gender === selectedGender;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.posterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesGender && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <Users className="w-7 h-7 text-pink-400" />
            <span>Cari Roommate (Teman Sekamar)</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Gabung sewa flat bersama teman seagama dan sebangsa untuk menekan biaya hidup Kairo</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl shadow-lg shadow-pink-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-tambah-roommate"
        >
          <Plus className="w-4 h-4" />
          <span>Pasang Iklan Roommate</span>
        </button>
      </div>

      {/* Segmented Control Gender & Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Gender Filter */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Gender' },
            { id: 'Putra', label: 'Khusus Putra ♂' },
            { id: 'Putri', label: 'Khusus Putri ♀' }
          ].map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGender(g.id as any)}
              className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedGender === g.id 
                  ? 'bg-slate-800 text-pink-400 shadow-sm border border-slate-750' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id={`filter-gender-${g.id}`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Cari lokasi, patokan, nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-pink-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* Grid List */}
      {filteredList.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
          <Users className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-slate-300 font-bold">Postingan Tidak Ditemukan</h4>
          <p className="text-slate-500 text-xs mt-1">Coba sesuaikan filter pencarian gender atau kata kunci Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredList.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-5 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-colors"
              id={`roommate-card-${item.id}`}
            >
              <div>
                {/* Header: Gender Badge & Price */}
                <div className="flex justify-between items-center mb-3">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    item.gender === 'Putra' 
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                      : 'bg-pink-500/10 text-pink-400 border border-pink-500/20'
                  }`}>
                    {item.gender === 'Putra' ? '♂ Putra' : '♀ Putri'}
                  </span>
                  <span className="text-emerald-400 font-extrabold text-sm font-mono">
                    {item.price.toLocaleString('id-ID')} EGP / bln
                  </span>
                </div>

                {/* Posting Title */}
                <h3 className="text-slate-200 font-extrabold text-sm mb-2 line-clamp-1 hover:text-white transition-colors">
                  {item.title}
                </h3>

                {/* Location MapPin */}
                <p className="text-slate-400 text-xs flex items-center mb-4">
                  <MapPin className="w-3.5 h-3.5 text-slate-500 mr-1" />
                  {item.location}
                </p>

                {/* Quota Indicators */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex justify-between text-xs text-slate-400 mb-4">
                  <span>Isi Saat Ini: <strong className="text-slate-200">{item.currentCount} orang</strong></span>
                  <span className="text-slate-600">|</span>
                  <span>Butuh: <strong className="text-pink-400">{item.requiredCount} orang lagi</strong></span>
                </div>

                {/* Desc Text */}
                <p className="text-slate-400 text-xs italic leading-relaxed line-clamp-3 mb-4 bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                  &ldquo;{item.description}&rdquo;
                </p>
              </div>

              {/* Poster Profile Info & Contact */}
              <div className="pt-3 border-t border-slate-850 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500">Diposting oleh:</p>
                  <p className="text-xs font-bold text-slate-300">{item.posterName}</p>
                </div>
                
                <a
                  href={`https://wa.me/${item.contactNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="px-3.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Hubungi WA</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD ROOMMATE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Users className="w-5 h-5 text-pink-400" />
                <span>Pasang Iklan Cari Roommate</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRoommate} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Pengiklan *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Zaki Mubarok"
                    value={posterName}
                    onChange={(e) => setPosterName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-pink-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kategori Gender *</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Putra">Mahasiswa Putra</option>
                    <option value="Putri">Mahasiswi Putri</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Judul Postingan *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Butuh 1 Roommate Putra Flat Hay Asher"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2">
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Lokasi Flat *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Hay Asher, dekat Masjid Bilal"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Uang Sewa (EGP) *</label>
                  <input
                    type="number"
                    required
                    placeholder="EGP / orang"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kapasitas Penghuni Saat Ini *</label>
                  <input
                    type="number"
                    required
                    value={currentCount}
                    onChange={(e) => setCurrentCount(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Jumlah Roommate Dibutuhkan *</label>
                  <input
                    type="number"
                    required
                    value={requiredCount}
                    onChange={(e) => setRequiredCount(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">WhatsApp Kontak *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: +201022334455"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Deskripsi Tambahan / Aturan Flat *</label>
                <textarea
                  required
                  placeholder="Ceritakan keadaan flat Anda, apakah rajin, rajin ibadah, tidak merokok, patungan WiFi, gas, bawab dsb."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-pink-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Posting Cari Roommate
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
