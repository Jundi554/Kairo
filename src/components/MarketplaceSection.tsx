import React, { useState, useEffect } from 'react';
import { MarketplaceItem, UserProfile } from '../types';
import { 
  ShoppingCart, 
  Search, 
  Tag, 
  Plus, 
  X, 
  Phone, 
  Info,
  Calendar,
  Sparkles
} from 'lucide-react';

interface MarketplaceSectionProps {
  marketplaceList: MarketplaceItem[];
  onAddItem: (newItem: MarketplaceItem) => void;
  userProfile?: UserProfile;
}

export default function MarketplaceSection({ marketplaceList, onAddItem, userProfile }: MarketplaceSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MarketplaceItem['category']>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<MarketplaceItem['category']>('Buku Kuliah');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<MarketplaceItem['condition']>('Sangat Baik');
  const [imageUrl, setImageUrl] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [description, setDescription] = useState('');

  // Prefill details from authenticated user profile
  useEffect(() => {
    if (isModalOpen && userProfile) {
      if (!sellerName) setSellerName(userProfile.name || '');
      if (!contactNumber) setContactNumber(userProfile.whatsappNumber || '');
    }
  }, [isModalOpen, userProfile]);

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !sellerName || !contactNumber) {
      alert('Mohon isi semua data barang wajib!');
      return;
    }

    const defaultImages: Record<MarketplaceItem['category'], string> = {
      Laptop: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500',
      HP: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
      Sepeda: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500',
      'Meja Belajar': 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500',
      'Buku Kuliah': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
      Printer: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500',
      'Rice Cooker': 'https://images.unsplash.com/photo-1544237515-ad8f38987a49?w=500',
      Kulkas: 'https://images.unsplash.com/photo-1571175432247-fe03a571a506?w=500',
      Kasur: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500',
      Lainnya: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
    };

    const finalImage = imageUrl || defaultImages[category] || defaultImages['Lainnya'];

    const newItem: MarketplaceItem = {
      id: `item-${Date.now()}`,
      title,
      category,
      price: parseFloat(price),
      condition,
      imageUrl: finalImage,
      sellerName,
      contactNumber,
      description,
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddItem(newItem);
    setIsModalOpen(false);

    // Reset Form
    setTitle('');
    setCategory('Buku Kuliah');
    setPrice('');
    setCondition('Sangat Baik');
    setImageUrl('');
    setSellerName('');
    setContactNumber('');
    setDescription('');
  };

  const filteredList = marketplaceList.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sellerName.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const getConditionColor = (cond: MarketplaceItem['condition']) => {
    switch (cond) {
      case 'Baru': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'Sangat Baik': return 'bg-teal-500/10 text-teal-400 border border-teal-500/20';
      case 'Baik': return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      case 'Layak Pakai': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <ShoppingCart className="w-7 h-7 text-sky-400" />
            <span>Jual Beli & Marketplace Mahasiswa</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Pasar loak (suk musta&apos;mal) khusus transaksi aman antar sesama mahasiswa Indonesia di Kairo</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-sky-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-tambah-marketplace"
        >
          <Plus className="w-4 h-4" />
          <span>Mulai Jual Barang</span>
        </button>
      </div>

      {/* Info Notice Banner */}
      <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl flex items-start space-x-3 text-xs text-slate-400">
        <Info className="w-4.5 h-4.5 text-sky-400 flex-shrink-0 mt-0.5" />
        <div>
          <p>
            <strong className="text-slate-300 font-semibold">Keamanan Transaksi:</strong> Biasakan bertemu langsung (COD) di tempat ramai seperti Masjid Salam, sekretariat PPI, atau stasiun metro terdekat saat serah terima barang guna menghindari kesalahpahaman kondisi barang.
          </p>
        </div>
      </div>

      {/* Categories & Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Categories Bar */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Barang' },
            { id: 'Laptop', label: 'Laptop' },
            { id: 'HP', label: 'HP' },
            { id: 'Sepeda', label: 'Sepeda' },
            { id: 'Buku Kuliah', label: 'Buku Kitab' },
            { id: 'Rice Cooker', label: 'Rice Cooker' },
            { id: 'Kulkas', label: 'Kulkas' },
            { id: 'Kasur', label: 'Kasur' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
              }`}
              id={`filter-market-${cat.id.replace(/\s+/g, '-')}`}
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
            placeholder="Cari sepeda, kulkas, kitab..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-sky-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* Grid items */}
      {filteredList.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
          <ShoppingCart className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-slate-300 font-bold">Barang Tidak Ditemukan</h4>
          <p className="text-slate-500 text-xs mt-1">Belum ada barang di kategori ini. Jadilah yang pertama memposting!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredList.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-750 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
              id={`market-card-${item.id}`}
            >
              {/* Product Cover image */}
              <div className="relative h-44 bg-slate-950">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 font-extrabold text-sm px-2.5 py-1 rounded-lg border border-emerald-500/20 font-mono">
                  {item.price.toLocaleString('id-ID')} EGP
                </span>
                <span className={`absolute top-3 right-3 text-[10px] px-2.5 py-1 rounded-full font-bold shadow ${getConditionColor(item.condition)}`}>
                  {item.condition}
                </span>
              </div>

              {/* Product Info details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-slate-200 text-xs line-clamp-1 mb-1 hover:text-white transition-colors">
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-sky-400 font-bold uppercase tracking-wider block mb-2">{item.category}</span>
                  <p className="text-slate-400 text-xs italic leading-relaxed line-clamp-3 mb-4 bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                    &ldquo;{item.description}&rdquo;
                  </p>
                </div>

                {/* Seller info contact details */}
                <div className="pt-3 border-t border-slate-850 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] text-slate-550 uppercase">Penjual:</p>
                    <p className="text-xs font-bold text-slate-300">{item.sellerName}</p>
                  </div>

                  <a
                    href={`https://wa.me/${item.contactNumber.replace(/[^0-9]/g, '')}?text=Assalamu'alaikum%20saya%20tertarik%20dengan%20barang%20marketplace%20Anda:%20*${encodeURIComponent(item.title)}*`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="p-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center space-x-1 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Tanya Seller</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREATE LISTING MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Tag className="w-5 h-5 text-sky-400" />
                <span>Mulai Jual Barang Bekas</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateItem} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Barang Jualan *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Rice Cooker Miyako 1.2L Mulus"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kategori Barang *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Laptop">Laptop / Komputer</option>
                    <option value="HP">Handphone / Tablet</option>
                    <option value="Sepeda">Sepeda</option>
                    <option value="Meja Belajar">Meja Belajar / Kursi</option>
                    <option value="Buku Kuliah">Buku Kuliah / Kitab</option>
                    <option value="Printer">Printer / Scanner</option>
                    <option value="Rice Cooker">Rice Cooker</option>
                    <option value="Kulkas">Kulkas / Freezer</option>
                    <option value="Kasur">Kasur / Ranjang</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kondisi Barang *</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Baru">Baru (Belum Pernah Dipakai)</option>
                    <option value="Sangat Baik">Sangat Baik (Mulus Tanpa Cacat)</option>
                    <option value="Baik">Baik (Pemakaian Wajar)</option>
                    <option value="Layak Pakai">Layak Pakai (Ada Minus Pemakaian)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Harga Jual (EGP) *</label>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 1200"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap Penjual *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Bagus Setyawan"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Nomor WhatsApp Kontak Penjual *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: +201099112233"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Link URL Foto Barang (Opsional)</label>
                <input
                  type="url"
                  placeholder="Link gambar Unsplash / hosting gambar bebas"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Deskripsi & Minus Barang *</label>
                <textarea
                  required
                  placeholder="Tulis spesifikasi lengkap barang, berapa lama pemakaian, dan minusnya jika ada agar pembeli tahu."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-sky-500 hover:bg-sky-600 text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Posting Barang Jualan
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
