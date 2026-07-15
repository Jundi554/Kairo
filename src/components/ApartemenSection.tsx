import React, { useState, useEffect } from 'react';
import { Apartemen, UserProfile } from '../types';
import { 
  Home, 
  MapPin, 
  DollarSign, 
  Tv, 
  Wifi, 
  Wind, 
  DoorClosed, 
  Plus, 
  X, 
  Search,
  ExternalLink,
  Phone,
  User,
  Info
} from 'lucide-react';

interface ApartemenSectionProps {
  apartementList: Apartemen[];
  onAddApartemen: (newApt: Apartemen) => void;
  userProfile?: UserProfile;
}

export default function ApartemenSection({ apartementList, onAddApartemen, userProfile }: ApartemenSectionProps) {
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'Dekat Al Azhar' | 'Dekat Nasr City' | 'Dekat Madinat Nasr' | 'Dekat Metro'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAC, setFilterAC] = useState(false);
  const [filterWiFi, setFilterWiFi] = useState(false);
  const [filterFurnished, setFilterFurnished] = useState(false);

  // Form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [region, setRegion] = useState<Apartemen['region']>('Dekat Al Azhar');
  const [price, setPrice] = useState('');
  const [roomsCount, setRoomsCount] = useState('');
  const [hasAC, setHasAC] = useState(false);
  const [hasWiFi, setHasWiFi] = useState(false);
  const [isFurnished, setIsFurnished] = useState(true);
  const [imageUrl, setImageUrl] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [description, setDescription] = useState('');

  // Prefill details from authenticated user profile
  useEffect(() => {
    if (isModalOpen && userProfile) {
      if (!ownerName) setOwnerName(userProfile.name || '');
      if (!contactNumber) setContactNumber(userProfile.whatsappNumber || '');
    }
  }, [isModalOpen, userProfile]);

  const handleCreateApartemen = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !roomsCount || !ownerName || !contactNumber) {
      alert('Mohon isi field wajib!');
      return;
    }

    const defaultImages = [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500'
    ];
    const finalImage = imageUrl || defaultImages[Math.floor(Math.random() * defaultImages.length)];

    const newApt: Apartemen = {
      id: `apt-${Date.now()}`,
      title,
      region,
      price: parseFloat(price),
      roomsCount: parseInt(roomsCount) || 2,
      hasAC,
      hasWiFi,
      isFurnished,
      imageUrl: finalImage,
      googleMapsUrl: `https://maps.google.com/?q=${encodeURIComponent(region + ' Cairo')}`,
      contactNumber,
      description: description || 'Apartemen sewa bersih dan siap huni oleh mahasiswa Indonesia.',
      ownerName
    };

    onAddApartemen(newApt);
    setIsModalOpen(false);

    // Reset Form
    setTitle('');
    setRegion('Dekat Al Azhar');
    setPrice('');
    setRoomsCount('');
    setHasAC(false);
    setHasWiFi(false);
    setIsFurnished(true);
    setImageUrl('');
    setOwnerName('');
    setContactNumber('');
    setDescription('');
  };

  const filteredList = apartementList.filter(apt => {
    // Search matching
    const matchesSearch = apt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          apt.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Region matching
    const matchesRegion = selectedRegion === 'All' || apt.region === selectedRegion;

    // Amenities matching
    const matchesAC = !filterAC || apt.hasAC;
    const matchesWiFi = !filterWiFi || apt.hasWiFi;
    const matchesFurnished = !filterFurnished || apt.isFurnished;

    return matchesSearch && matchesRegion && matchesAC && matchesWiFi && matchesFurnished;
  });

  return (
    <div className="space-y-6">
      
      {/* Title & Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <Home className="w-7 h-7 text-indigo-400" />
            <span>Cari Apartemen & Flat</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Daftar flat disewakan (syukkoh) untuk mahasiswa Indonesia di berbagai lokasi Kairo</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-tambah-apartemen"
        >
          <Plus className="w-4 h-4" />
          <span>Pasang Iklan Flat</span>
        </button>
      </div>

      {/* Info Banner */}
      <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl flex items-start space-x-3 text-xs text-slate-400">
        <Info className="w-4.5 h-4.5 text-indigo-400 flex-shrink-0 mt-0.5" />
        <div>
          <p>
            <strong className="text-slate-300 font-semibold">Tips Sewa Flat di Kairo:</strong> Sangat disarankan untuk mengecek kondisi keran air, aliran listrik, ketersediaan tangki air (tasyrib), dan keamanan lingkungan bersama dengan Bawab (penjaga gedung) atau pemilik asli sebelum menyerahkan uang jaminan (ta&apos;min).
          </p>
        </div>
      </div>

      {/* Filter and Search Layout */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-4">
        
        {/* Region Selectors */}
        <div>
          <label className="block text-slate-500 text-xs font-semibold mb-2 uppercase tracking-wider">Lokasi Strategis</label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'All', label: 'Semua Kawasan' },
              { id: 'Dekat Al Azhar', label: 'Dekat Kampus Al Azhar' },
              { id: 'Dekat Nasr City', label: 'Dekat Nasr City' },
              { id: 'Dekat Madinat Nasr', label: 'Dekat Madinat Nasr' },
              { id: 'Dekat Metro', label: 'Dekat Stasiun Metro' }
            ].map((reg) => (
              <button
                key={reg.id}
                onClick={() => setSelectedRegion(reg.id as any)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  selectedRegion === reg.id
                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
                }`}
                id={`filter-region-${reg.id.replace(/\s+/g, '-')}`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar + Amenity Toggles */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between pt-2 border-t border-slate-850/60">
          
          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Cari kata kunci flat (AC, kasur, dsb)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-indigo-500/50 placeholder-slate-650"
            />
          </div>

          {/* Amenities Toggles */}
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-400 w-full md:w-auto">
            <label className="flex items-center space-x-2 cursor-pointer hover:text-slate-200">
              <input
                type="checkbox"
                checked={filterAC}
                onChange={(e) => setFilterAC(e.target.checked)}
                className="rounded border-slate-800 text-indigo-500 focus:ring-indigo-500 bg-slate-950"
              />
              <span className="flex items-center"><Wind className="w-3.5 h-3.5 mr-1" /> Harus ada AC</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer hover:text-slate-200">
              <input
                type="checkbox"
                checked={filterWiFi}
                onChange={(e) => setFilterWiFi(e.target.checked)}
                className="rounded border-slate-800 text-indigo-500 focus:ring-indigo-500 bg-slate-950"
              />
              <span className="flex items-center"><Wifi className="w-3.5 h-3.5 mr-1" /> Harus ada WiFi</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer hover:text-slate-200">
              <input
                type="checkbox"
                checked={filterFurnished}
                onChange={(e) => setFilterFurnished(e.target.checked)}
                className="rounded border-slate-800 text-indigo-500 focus:ring-indigo-500 bg-slate-950"
              />
              <span className="flex items-center"><Tv className="w-3.5 h-3.5 mr-1" /> Harus Furnished (Lengkap)</span>
            </label>
          </div>

        </div>

      </div>

      {/* Listings Grid */}
      {filteredList.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
          <Home className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-slate-300 font-bold">Kamar / Flat Tidak Ditemukan</h4>
          <p className="text-slate-500 text-xs mt-1">Coba kurangi filter penelusuran atau cari di kawasan lain.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredList.map((apt) => (
            <div 
              key={apt.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-750 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
              id={`apt-card-${apt.id}`}
            >
              {/* Cover Image */}
              <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
                <img 
                  src={apt.imageUrl} 
                  alt={apt.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 font-extrabold text-sm px-3 py-1 rounded-lg border border-emerald-500/20 font-mono">
                  {apt.price.toLocaleString('id-ID')} EGP / bln
                </span>
                <span className="absolute top-3 right-3 bg-indigo-600 text-white font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
                  {apt.region}
                </span>
              </div>

              {/* Main Info */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-200 text-sm line-clamp-1 mb-2 hover:text-white transition-colors">
                    {apt.title}
                  </h4>
                  
                  {/* Specs Pill Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="flex items-center text-[10px] bg-slate-950 border border-slate-800 text-slate-400 px-2 py-1 rounded-md">
                      <DoorClosed className="w-3 h-3 text-slate-500 mr-1" /> {apt.roomsCount} Kamar
                    </span>
                    {apt.hasAC && (
                      <span className="flex items-center text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-1 rounded-md font-semibold">
                        <Wind className="w-3 h-3 mr-1" /> AC
                      </span>
                    )}
                    {apt.hasWiFi && (
                      <span className="flex items-center text-[10px] bg-teal-500/10 border border-teal-500/20 text-teal-400 px-2 py-1 rounded-md font-semibold">
                        <Wifi className="w-3 h-3 mr-1" /> WiFi
                      </span>
                    )}
                    {apt.isFurnished && (
                      <span className="flex items-center text-[10px] bg-purple-500/10 border border-purple-500/20 text-purple-400 px-2 py-1 rounded-md font-semibold">
                        <Tv className="w-3 h-3 mr-1" /> Furnished
                      </span>
                    )}
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 mb-4 italic">
                    &ldquo;{apt.description}&rdquo;
                  </p>
                </div>

                {/* Owner details & Contact */}
                <div className="space-y-3 pt-3 border-t border-slate-850">
                  <div className="flex justify-between items-center text-[11px] text-slate-500">
                    <span className="flex items-center"><User className="w-3.5 h-3.5 mr-1" /> Bawab/Owner: <strong>{apt.ownerName}</strong></span>
                  </div>

                  <div className="flex gap-2 text-xs font-semibold">
                    <a 
                      href={apt.googleMapsUrl} 
                      target="_blank" 
                      rel="noreferrer noopener"
                      className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-center border border-slate-700/60 flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Rute Maps</span>
                    </a>
                    <a 
                      href={`https://wa.me/${apt.contactNumber.replace(/[^0-9]/g, '')}`} 
                      target="_blank" 
                      rel="noreferrer noopener"
                      className="flex-1 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 hover:text-indigo-300 border border-indigo-500/20 rounded-xl text-center flex items-center justify-center space-x-1.5 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Hubungi Pemilik</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD APARTMENT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Home className="w-5 h-5 text-indigo-400" />
                <span>Pasang Iklan Flat Baru</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateApartemen} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Judul Iklan Apartemen *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kamar Kosong Syariah Putra dekat Al-Azhar"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kawasan Lokasi *</label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Dekat Al Azhar">Dekat Al Azhar</option>
                    <option value="Dekat Nasr City">Dekat Nasr City</option>
                    <option value="Dekat Madinat Nasr">Dekat Madinat Nasr</option>
                    <option value="Dekat Metro">Dekat Metro</option>
                    <option value="Hay Asher">Hay Asher</option>
                    <option value="Darasah">Darasah</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Harga Sewa Bulanan (EGP) *</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 3500"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Jumlah Kamar Tidur *</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 3"
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Kontak Pemilik/Bawab *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Amr Hosny"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Nomor WhatsApp Kontak Pemilik *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: +201011223344"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Amenities Checkboxes */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex justify-between">
                <label className="flex items-center space-x-1.5 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasAC}
                    onChange={(e) => setHasAC(e.target.checked)}
                    className="rounded border-slate-800 text-indigo-500"
                  />
                  <span>Ada AC</span>
                </label>
                <label className="flex items-center space-x-1.5 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasWiFi}
                    onChange={(e) => setHasWiFi(e.target.checked)}
                    className="rounded border-slate-800 text-indigo-500"
                  />
                  <span>Ada WiFi</span>
                </label>
                <label className="flex items-center space-x-1.5 text-xs text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFurnished}
                    onChange={(e) => setIsFurnished(e.target.checked)}
                    className="rounded border-slate-800 text-indigo-500"
                  />
                  <span>Lengkap Perabot (Furnished)</span>
                </label>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Link Foto Apartemen (Opsional)</label>
                <input
                  type="url"
                  placeholder="Link URL foto apartemen (kosongkan untuk foto bawaan)"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Deskripsi Tambahan *</label>
                <textarea
                  required
                  placeholder="Detail apartemen: dekat masjid, ada air hangat, mesin cuci, kulkas baru, dll."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Publikasikan Iklan Apartemen
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
