import React, { useState, useEffect } from 'react';
import { Bagasi, UserProfile } from '../types';
import { 
  Luggage, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Scale, 
  MessageCircle, 
  Star, 
  Plus, 
  X, 
  Search,
  Users,
  CheckCircle2,
  Info,
  Clock,
  Edit2,
  Trash2,
  AlertTriangle
} from 'lucide-react';

interface BagasiSectionProps {
  bagasiList: Bagasi[];
  onAddBagasi: (newBagasi: Bagasi) => void;
  onEditBagasi?: (updatedBagasi: Bagasi) => void;
  onDeleteBagasi?: (id: string) => void;
  userProfile: UserProfile;
}

export default function BagasiSection({ 
  bagasiList, 
  onAddBagasi, 
  onEditBagasi, 
  onDeleteBagasi,
  userProfile
}: BagasiSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDirection, setFilterDirection] = useState<'All' | 'ID-EG' | 'EG-ID'>('All');
  const [activeSubTab, setActiveSubTab] = useState<'approved' | 'pending' | 'my_posts'>('approved');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBagasi, setSelectedBagasi] = useState<Bagasi | null>(null);

  // Form states for adding bagasi
  const [senderName, setSenderName] = useState(userProfile.name);
  const [origin, setOrigin] = useState('Jakarta (CGK)');
  const [destination, setDestination] = useState('Cairo (CAI)');
  const [departureDate, setDepartureDate] = useState('');
  const [pricePerKg, setPricePerKg] = useState('');
  const [capacityKg, setCapacityKg] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [description, setDescription] = useState('');
  const [dropOffLocation, setDropOffLocation] = useState('Nasr City Hub (Hay Asher)');
  const [pickUpLocation, setPickUpLocation] = useState('Jakarta Hub (Bandara Mas)');

  const [eta, setEta] = useState('');

  // Calculate ETA for the form
  const getBagasiETA = (depDate: string) => {
    if (!depDate) return 'Pilih tanggal berangkat';
    const date = new Date(depDate);
    const arrivalDate = new Date(date);
    arrivalDate.setDate(date.getDate() + 4); 
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    return arrivalDate.toLocaleDateString('id-ID', options);
  };

  // Update ETA when departure date changes if ETA is empty
  useEffect(() => {
    if (departureDate && !eta) {
      setEta(getBagasiETA(departureDate));
    }
  }, [departureDate]);

  // Edit modal and form states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingBagasi, setEditingBagasi] = useState<Bagasi | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [editSenderName, setEditSenderName] = useState('');
  const [editOrigin, setEditOrigin] = useState('');
  const [editDestination, setEditDestination] = useState('');
  const [editDepartureDate, setEditDepartureDate] = useState('');
  const [editPricePerKg, setEditPricePerKg] = useState('');
  const [editCapacityKg, setEditCapacityKg] = useState('');
  const [editWhatsappNumber, setEditWhatsappNumber] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editDropOffLocation, setEditDropOffLocation] = useState('');
  const [editPickUpLocation, setEditPickUpLocation] = useState('');
  const [editEta, setEditEta] = useState('');

  const handleOpenEditModal = (item: Bagasi) => {
    setEditingBagasi(item);
    setEditSenderName(item.senderName);
    setEditOrigin(item.origin);
    setEditDestination(item.destination);
    setEditDepartureDate(item.departureDate);
    setEditPricePerKg(item.pricePerKg.toString());
    setEditCapacityKg(item.capacityKg.toString());
    setEditWhatsappNumber(item.whatsappNumber);
    setEditDescription(item.description);
    setEditDropOffLocation(item.dropOffLocation || '');
    setEditPickUpLocation(item.pickUpLocation || '');
    setEditEta(item.eta || '');
    setIsEditModalOpen(true);
  };

  const handleUpdateBagasi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBagasi) return;

    if (!editSenderName || !editDepartureDate || !editPricePerKg || !editCapacityKg || !editWhatsappNumber) {
      alert('Mohon isi semua field wajib!');
      return;
    }

    const price = parseFloat(editPricePerKg);
    const capacity = parseFloat(editCapacityKg);
    const isEgToId = editOrigin.toLowerCase().includes('cairo') || editOrigin.toLowerCase().includes('cai');

    const updated: Bagasi = {
      ...editingBagasi,
      senderName: editSenderName,
      origin: editOrigin,
      destination: editDestination,
      departureDate: editDepartureDate,
      pricePerKg: price,
      currency: isEgToId ? 'EGP' : 'IDR',
      capacityKg: capacity,
      remainingKg: Math.max(0, capacity - (editingBagasi.capacityKg - editingBagasi.remainingKg)),
      whatsappNumber: editWhatsappNumber,
      description: editDescription,
      dropOffLocation: editDropOffLocation,
      pickUpLocation: editPickUpLocation,
      eta: editEta
    };

    if (onEditBagasi) {
      onEditBagasi(updated);
    }
    setIsEditModalOpen(false);
    setEditingBagasi(null);
  };

  const handleCreateBagasi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !departureDate || !pricePerKg || !capacityKg || !whatsappNumber) {
      alert('Mohon isi semua field wajib!');
      return;
    }

    const price = parseFloat(pricePerKg);
    const capacity = parseFloat(capacityKg);

    const isEgToId = origin.toLowerCase().includes('cairo') || origin.toLowerCase().includes('cai');

    const newPost: Bagasi = {
      id: `bagasi-${Date.now()}`,
      senderName,
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?w=150`,
      departureDate,
      origin,
      destination,
      pricePerKg: price,
      currency: isEgToId ? 'EGP' : 'IDR',
      capacityKg: capacity,
      remainingKg: capacity,
      whatsappNumber,
      rating: 5.0,
      reviewsCount: 0,
      description: description || 'Bismillah, membuka titipan bagasi amanah.',
      dropOffLocation,
      pickUpLocation,
      eta: eta || getBagasiETA(departureDate),
      reviews: [],
      isUserPost: true,
      status: 'Tertunda',
      verified: false
    };

    onAddBagasi(newPost);
    setIsModalOpen(false);
    
    // Reset states
    setSenderName(userProfile.name);
    setOrigin('Jakarta (CGK)');
    setDestination('Cairo (CAI)');
    setDepartureDate('');
    setPricePerKg('');
    setCapacityKg('');
    setWhatsappNumber('');
    setDescription('');
  };

  const filteredList = bagasiList.filter(item => {
    // Tab filtering
    const isUserPost = item.isUserPost || item.senderName === userProfile.name;
    
    if (activeSubTab === 'approved') {
      const isApproved = !item.status || item.status === 'Disetujui';
      if (!isApproved) return false;
    } else if (activeSubTab === 'pending') {
      if (!isUserPost || item.status !== 'Tertunda') return false;
    } else {
      // My Posts tab (Approved/Ditolak/Suspend)
      if (!isUserPost) return false;
    }

    // Search Term
    const matchesSearch = 
      item.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.destination.toLowerCase().includes(searchTerm.toLowerCase());

    // Direction Filter
    if (filterDirection === 'ID-EG') {
      const isIdEg = item.origin.toLowerCase().includes('cgk') || item.origin.toLowerCase().includes('jakarta') || item.origin.toLowerCase().includes('surabaya');
      return matchesSearch && isIdEg;
    }
    if (filterDirection === 'EG-ID') {
      const isEgId = item.origin.toLowerCase().includes('cai') || item.origin.toLowerCase().includes('cairo');
      return matchesSearch && isEgId;
    }

    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <Luggage className="w-7 h-7 text-emerald-400" />
            <span>Bagasi Titipan Mahasiswa</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Marketplace bagasi titipan amanah sesama mahasiswa Indonesia di Kairo</p>
        </div>
      </div>

      {/* Create Post Box (Facebook Style) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex items-center space-x-4 shadow-sm">
        <img 
          src={userProfile.avatar} 
          alt={userProfile.name} 
          className="w-10 h-10 rounded-full border border-slate-800 object-cover flex-shrink-0"
        />
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex-1 bg-slate-950 hover:bg-slate-850 border border-slate-800 text-slate-500 text-sm py-2.5 px-6 rounded-full text-left transition-colors"
        >
          Punya slot bagasi kosong? Posting di sini...
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center space-x-1 border-b border-slate-800 pb-px overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveSubTab('approved')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeSubTab === 'approved'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Beranda Feed
        </button>
        <button
          onClick={() => setActiveSubTab('pending')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap flex items-center space-x-2 ${
            activeSubTab === 'pending'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          <span>Menunggu Persetujuan</span>
          {bagasiList.filter(b => (b.isUserPost || b.senderName === userProfile.name) && b.status === 'Tertunda').length > 0 && (
            <span className="bg-amber-500 text-slate-950 text-[10px] px-1.5 py-0.5 rounded-full">
              {bagasiList.filter(b => (b.isUserPost || b.senderName === userProfile.name) && b.status === 'Tertunda').length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveSubTab('my_posts')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all whitespace-nowrap ${
            activeSubTab === 'my_posts'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-500 hover:text-slate-300'
          }`}
        >
          Postingan Saya
        </button>
      </div>

      {/* Safety Notice Banner */}
      <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 p-4 rounded-xl flex items-start space-x-3 text-xs">
        <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="font-semibold text-amber-200">Perhatian Keselamatan Titipan Bagasi:</strong>
          <ul className="list-disc pl-4 mt-1 space-y-1 text-amber-300/90">
            <li>Dilarang menitipkan barang-barang terlarang seperti rokok berlebih, narkoba, cairan kimia, obat tanpa resep, atau barang ilegal Mesir/RI.</li>
            <li>Pemilik bagasi berhak memeriksa isi paket titipan sebelum dimasukkan ke dalam koper demi keamanan penerbangan.</li>
            <li>Lakukan timbang ulang bersama di sekretariat PPI atau apartemen guna menghindari selisih berat di bandara.</li>
          </ul>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 p-3 md:p-4 rounded-xl md:rounded-2xl flex flex-col md:flex-row gap-3 md:gap-4 justify-between items-center">
        
        {/* Direction Segmented Control */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua' },
            { id: 'ID-EG', label: 'Indo ➔ 🇪🇬' },
            { id: 'EG-ID', label: '🇪🇬 ➔ Indo' }
          ].map((dir) => (
            <button
              key={dir.id}
              onClick={() => setFilterDirection(dir.id as any)}
              className={`flex-1 md:flex-none px-3 md:px-4 py-1.5 text-[10px] md:text-xs font-semibold rounded-lg transition-colors ${
                filterDirection === dir.id 
                  ? 'bg-slate-800 text-emerald-400 shadow-sm border border-slate-700/60' 
                  : 'text-slate-500 hover:text-slate-200'
              }`}
              id={`filter-bagasi-${dir.id}`}
            >
              {dir.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Cari rute, kota, atau nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-4 py-1.5 bg-slate-950 text-slate-200 text-[11px] md:text-xs rounded-lg md:rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
          />
        </div>
      </div>

      {/* Listings Grid */}
      {filteredList.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
          <Luggage className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-slate-300 font-bold">Rute Bagasi Tidak Ditemukan</h4>
          <p className="text-slate-500 text-xs mt-1">Belum ada mahasiswa yang memposting rute ini. Coba ganti filter rute Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredList.map((item) => {
            const isEgToId = item.origin.toLowerCase().includes('cairo') || item.origin.toLowerCase().includes('cai');
            const priceFormatted = item.currency === 'IDR'
              ? `Rp ${item.pricePerKg.toLocaleString('id-ID')}`
              : `${item.pricePerKg} EGP`;

            const progressPercent = Math.max(0, Math.min(100, (item.remainingKg / item.capacityKg) * 100));

            return (
              <div 
                key={item.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-5 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-150"
                id={`bagasi-card-${item.id}`}
              >
                <div>
                  {/* Flight Route Header */}
                  <div className="flex justify-between items-center border-b border-slate-800/80 pb-2 md:pb-3 mb-3 md:mb-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-[10px] md:text-xs bg-slate-850 px-2 md:px-2.5 py-0.5 md:py-1 rounded-lg font-bold text-slate-300 border border-slate-800 font-mono">
                        {item.origin}
                      </span>
                      <span className="text-slate-600 font-bold text-[10px] md:text-xs">➔</span>
                      <span className="text-[10px] md:text-xs bg-slate-850 px-2 md:px-2.5 py-0.5 md:py-1 rounded-lg font-bold text-emerald-400 border border-slate-800/60 font-mono">
                        {item.destination}
                      </span>
                    </div>
                    <div className="flex items-center text-amber-400 space-x-0.5">
                      <Star className="w-3 md:w-3.5 h-3 md:h-3.5 fill-current" />
                      <span className="text-[10px] md:text-xs font-bold">{item.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  {/* Status & Edit Panel for User Postings */}
                  {(item.isUserPost || item.senderName === userProfile.name) && (
                    <div className="flex justify-between items-center bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800/80 mb-4">
                      <div className="flex items-center space-x-1.5">
                        <div className={`w-2.5 h-2.5 rounded-full ${
                          item.status === 'Disetujui' || !item.status
                            ? 'bg-emerald-500 animate-pulse'
                            : item.status === 'Tertunda'
                            ? 'bg-amber-500 animate-pulse'
                            : item.status === 'Ditolak'
                            ? 'bg-red-500'
                            : 'bg-slate-500'
                        }`} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'Disetujui' || !item.status
                            ? 'text-emerald-400'
                            : item.status === 'Tertunda'
                            ? 'text-amber-400'
                            : item.status === 'Ditolak'
                            ? 'text-red-400'
                            : 'text-slate-400'
                        }`}>
                          {item.status === 'Disetujui' || !item.status
                            ? 'Aktif'
                            : item.status === 'Tertunda'
                            ? 'Pending Admin'
                            : item.status === 'Ditolak'
                            ? 'Ditolak'
                            : 'Suspend'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleOpenEditModal(item)}
                          className="flex items-center space-x-1 px-2.5 py-1 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 border border-blue-500/30 hover:border-blue-500/50 rounded-lg text-[10px] font-bold transition-all"
                          id={`edit-bagasi-btn-${item.id}`}
                        >
                          <Edit2 className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                        {onDeleteBagasi && (
                          <button
                            onClick={() => setDeleteTargetId(item.id)}
                            className="flex items-center space-x-1 px-2.5 py-1 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/50 rounded-lg text-[10px] font-bold transition-all"
                            id={`delete-bagasi-btn-${item.id}`}
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Hapus</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Poster info */}
                  <div className="flex items-center space-x-3 mb-4">
                    <img 
                      src={item.avatarUrl} 
                      alt={item.senderName} 
                      className="w-10 h-10 rounded-xl object-cover border border-slate-800"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-1">
                        <span>{item.senderName}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      </h4>
                      <p className="text-[10px] text-slate-500 font-mono">Penyedia Terverifikasi</p>
                    </div>
                  </div>

                  {/* Flight Specifications */}
                  <div className="space-y-2 text-xs text-slate-400 mb-4 bg-slate-950 p-3 rounded-xl border border-slate-800/40">
                    <div className="flex justify-between">
                      <span className="flex items-center text-slate-500">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-slate-600" /> Keberangkatan
                      </span>
                      <span className="font-semibold text-slate-300">
                        {new Date(item.departureDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center text-slate-500">
                        <DollarSign className="w-3.5 h-3.5 mr-1 text-slate-600" /> Ongkos Jasa
                      </span>
                      <span className="font-extrabold text-emerald-400">
                        {priceFormatted} / Kg
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="flex items-center text-slate-500">
                        <Scale className="w-3.5 h-3.5 mr-1 text-slate-600" /> Sisa Kapasitas
                      </span>
                      <span className={`font-extrabold ${item.remainingKg > 5 ? 'text-teal-400' : 'text-amber-400'}`}>
                        {item.remainingKg} Kg / {item.capacityKg} Kg
                      </span>
                    </div>
                  </div>

                  {/* Logistics & ETA Section */}
                  <div className="grid grid-cols-1 gap-3 mb-4 p-3 bg-slate-950/50 rounded-xl border border-slate-800/50">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-3.5 h-3.5 text-blue-400 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Drop-off / Pengumpulan</p>
                        <p className="text-[11px] text-slate-200 font-medium">{item.dropOffLocation || 'Menunggu Konfirmasi'}</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Pick-up / Pengambilan</p>
                        <p className="text-[11px] text-slate-200 font-medium">{item.pickUpLocation || 'Menunggu Konfirmasi'}</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-slate-800/50 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Estimasi Tiba:</span>
                      </div>
                      <span className="text-[11px] font-mono font-bold text-amber-400">
                        {item.eta || 'Terjadwal'}
                      </span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                      <span>Sisa kuota bagasi</span>
                      <span>{Math.round(progressPercent)}% Kosong</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                      <div 
                        className={`h-full rounded-full ${
                          progressPercent > 50 
                            ? 'bg-emerald-500' 
                            : progressPercent > 20 
                            ? 'bg-amber-500' 
                            : 'bg-red-500'
                        }`}
                        style={{ width: `${progressPercent}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Description note */}
                  <p className="text-slate-400 text-xs italic line-clamp-2 mb-4 bg-slate-950 p-2.5 rounded-lg border border-slate-900">
                    &ldquo;{item.description}&rdquo;
                  </p>
                </div>

                {/* Card Action Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedBagasi(item)}
                    className="flex-1 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold border border-slate-700/60 transition-colors"
                  >
                    Ulasan ({item.reviewsCount})
                  </button>
                  <a
                    href={`https://wa.me/${item.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="referrer noopener"
                    className="flex-1 px-3 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>Chat WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ADD BAGASI MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Luggage className="w-5 h-5 text-emerald-400" />
                <span>Buka Penawaran Jasa Bagasi</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateBagasi} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Penyedia Bagasi *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Muhammad Farhan, Lc."
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kota Asal (Airport) *</label>
                  <select
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Jakarta (CGK)">Jakarta (CGK)</option>
                    <option value="Cairo (CAI)">Cairo (CAI)</option>
                    <option value="Surabaya (SUB)">Surabaya (SUB)</option>
                    <option value="Medan (KNO)">Medan (KNO)</option>
                    <option value="Yogyakarta (YIA)">Yogyakarta (YIA)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kota Tujuan (Airport) *</label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Cairo (CAI)">Cairo (CAI)</option>
                    <option value="Jakarta (CGK)">Jakarta (CGK)</option>
                    <option value="Surabaya (SUB)">Surabaya (SUB)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Tanggal Keberangkatan *</label>
                  <input
                    type="date"
                    required
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nomor WhatsApp (Aktif) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: +201099887766"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Harga Per Kg *</label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 95000"
                      value={pricePerKg}
                      onChange={(e) => setPricePerKg(e.target.value)}
                      className="w-full pl-3 pr-12 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] text-slate-500 font-mono font-bold">
                      {origin.includes('Cairo') || origin.includes('CAI') ? 'EGP' : 'IDR'}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kapasitas Maksimal (Kg) *</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 20"
                    value={capacityKg}
                    onChange={(e) => setCapacityKg(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Keterangan / Aturan Titipan</label>
                <textarea
                  placeholder="Sebutkan barang apa saja yang diterima (makanan kering, dokumen, dll) atau aturan khusus Anda."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Titik Pengumpulan (Drop-off)</label>
                  <input
                    type="text"
                    placeholder="Masukkan lokasi pengumpulan"
                    value={dropOffLocation}
                    onChange={(e) => setDropOffLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Titik Pengambilan (Pick-up)</label>
                  <input
                    type="text"
                    placeholder="Masukkan lokasi pengambilan"
                    value={pickUpLocation}
                    onChange={(e) => setPickUpLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estimasi Tiba (Tanggal)</span>
                  </div>
                  {!eta && (
                    <span className="text-[9px] text-slate-500">Auto: {getBagasiETA(departureDate)}</span>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="Contoh: 25 Juli 2026"
                  value={eta}
                  onChange={(e) => setEta(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Posting Penawaran Bagasi
              </button>
            </form>
          </div>
        </div>
      )}

      {/* REVIEW LIST POPUP */}
      {selectedBagasi && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <div>
                <h3 className="text-sm font-bold text-slate-100">
                  Ulasan {selectedBagasi.senderName}
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5">Semua ulasan dikonfirmasi dari transaksi nyata</p>
              </div>
              <button 
                onClick={() => setSelectedBagasi(null)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {/* Rating Overview */}
              <div className="flex items-center space-x-3 bg-slate-950 p-4 rounded-2xl border border-slate-800/80">
                <div className="text-center bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-800">
                  <p className="text-2xl font-black text-amber-400">{selectedBagasi.rating.toFixed(1)}</p>
                  <p className="text-[9px] text-slate-500 font-bold">DARI 5.0</p>
                </div>
                <div>
                  <div className="flex text-amber-400 space-x-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs text-slate-300 font-semibold mt-1">100% Reputasi Sukses</p>
                  <p className="text-[10px] text-slate-500">Berdasarkan {selectedBagasi.reviewsCount} transaksi titip</p>
                </div>
              </div>

              {/* Ulasan List */}
              <div className="space-y-3">
                {selectedBagasi.reviews.length === 0 ? (
                  <p className="text-slate-500 text-xs italic text-center py-6">Belum ada ulasan untuk penyedia ini. Jadilah yang pertama menitipkan!</p>
                ) : (
                  selectedBagasi.reviews.map((rev, i) => (
                    <div key={i} className="bg-slate-950/40 border border-slate-800/60 p-3 rounded-xl">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-slate-200">{rev.reviewerName}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{rev.date}</span>
                      </div>
                      <div className="flex text-amber-400 space-x-0.5 mb-1.5">
                        {Array.from({ length: rev.rating }).map((_, rIdx) => (
                          <Star key={rIdx} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                      <p className="text-slate-400 text-xs italic">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT SLOT BAGASI MODAL */}
      {isEditModalOpen && editingBagasi && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 font-sans">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <div className="flex items-center space-x-2">
                <Edit2 className="w-5 h-5 text-blue-400" />
                <h3 className="text-sm font-bold text-slate-100">Edit Slot Bagasi</h3>
              </div>
              <button 
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingBagasi(null);
                }}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateBagasi} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Penyedia Bagasi *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Muhammad Farhan, Lc."
                  value={editSenderName}
                  onChange={(e) => setEditSenderName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kota Asal *</label>
                  <select
                    value={editOrigin}
                    onChange={(e) => {
                      setEditOrigin(e.target.value);
                      if (e.target.value.includes('Jakarta')) {
                        setEditDestination('Cairo (CAI)');
                      } else {
                        setEditDestination('Jakarta (CGK)');
                      }
                    }}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Jakarta (CGK)">Jakarta (CGK)</option>
                    <option value="Surabaya (SUB)">Surabaya (SUB)</option>
                    <option value="Cairo (CAI)">Cairo (CAI)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kota Tujuan *</label>
                  <input
                    type="text"
                    disabled
                    value={editDestination}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-800/60 rounded-xl text-xs text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Tanggal Berangkat *</label>
                  <input
                    type="date"
                    required
                    value={editDepartureDate}
                    onChange={(e) => setEditDepartureDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">No. WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: +201012345678"
                    value={editWhatsappNumber}
                    onChange={(e) => setEditWhatsappNumber(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Ongkos Jasa Per Kg *</label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      placeholder="Contoh: 95000"
                      value={editPricePerKg}
                      onChange={(e) => setEditPricePerKg(e.target.value)}
                      className="w-full pl-3 pr-12 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    />
                    <span className="absolute right-3 top-2.5 text-[10px] text-slate-500 font-mono font-bold">
                      {editOrigin.includes('Cairo') || editOrigin.includes('CAI') ? 'EGP' : 'IDR'}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kapasitas Maksimal (Kg) *</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 20"
                    value={editCapacityKg}
                    onChange={(e) => setEditCapacityKg(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Keterangan / Aturan Titipan</label>
                <textarea
                  placeholder="Sebutkan barang apa saja yang diterima (makanan kering, dokumen, dll) atau aturan khusus Anda."
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Titik Drop-off (Manual)</label>
                  <input
                    type="text"
                    placeholder="Lokasi pengumpulan"
                    value={editDropOffLocation}
                    onChange={(e) => setEditDropOffLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Titik Pick-up (Manual)</label>
                  <input
                    type="text"
                    placeholder="Lokasi pengambilan"
                    value={editPickUpLocation}
                    onChange={(e) => setEditPickUpLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Estimasi Tiba (Ketik Manual Tanggal)</label>
                <input
                  type="text"
                  placeholder="Contoh: 25 Juli 2026"
                  value={editEta}
                  onChange={(e) => setEditEta(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Simpan Perubahan
              </button>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTargetId && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl p-6 space-y-4">
            <div className="flex items-center space-x-3 text-red-400">
              <div className="p-2 bg-red-500/10 rounded-xl border border-red-500/20">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100">Hapus Postingan Bagasi</h3>
                <p className="text-[10px] text-slate-500">Tindakan ini tidak dapat dibatalkan</p>
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Apakah Anda yakin ingin menghapus postingan penawaran bagasi ini dari sistem?
            </p>
            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  if (onDeleteBagasi) {
                    onDeleteBagasi(deleteTargetId);
                  }
                  setDeleteTargetId(null);
                }}
                className="flex-1 py-2 bg-red-500 hover:bg-red-600 text-slate-950 font-extrabold rounded-xl text-xs transition-colors shadow-md shadow-red-500/10"
              >
                Hapus Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
