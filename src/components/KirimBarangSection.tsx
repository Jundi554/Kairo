import React, { useState } from 'react';
import { CargoOrder, UserProfile } from '../types';

const EGYPT_PROVIDERS = [
  'Aramex Egypt',
  'Barq Systems',
  'Bosta',
  'DHL Express Egypt',
  'Egypt Post (Egyptian National Post)',
  'EgyExpress',
  'Express Distribution',
  'Falcon Express',
  'FedEx Egypt',
  'Lain-lain',
  'Middle East Courier Services (MCS)',
  'MNG Kargo Egypt',
  'Mylerz',
  'Naqel Express Egypt',
  'OTO Egypt',
  'R2S Logistics',
  'ShipBlu',
  'SMSA Express Egypt',
  'TNT Express Egypt',
  'UPS Egypt',
  'Wasalha'
];
import { 
  Package, 
  Search, 
  MapPin, 
  Calendar, 
  Scale, 
  Clock, 
  CheckCircle, 
  Circle, 
  ArrowRight, 
  FileText, 
  Plus, 
  X,
  Plane,
  Ship,
  Sparkles
} from 'lucide-react';

interface KirimBarangSectionProps {
  cargoOrders: CargoOrder[];
  onAddCargoOrder: (newOrder: CargoOrder) => void;
  userProfile: UserProfile;
}

export default function KirimBarangSection({ cargoOrders, onAddCargoOrder, userProfile }: KirimBarangSectionProps) {
  const [trackingInput, setTrackingInput] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<CargoOrder | null>(cargoOrders[0] || null);
  const [trackError, setTrackError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Synchronize trackedOrder when cargoOrders list changes
  React.useEffect(() => {
    if (trackedOrder) {
      const updatedOrder = cargoOrders.find(o => o.id === trackedOrder.id);
      if (updatedOrder) {
        setTrackedOrder(updatedOrder);
      }
    }
  }, [cargoOrders]);

  // Form states
  const [senderName, setSenderName] = useState(userProfile.name);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [recipientWhatsappNumber, setRecipientWhatsappNumber] = useState('');
  const [domesticLogistics, setDomesticLogistics] = useState('JNE');
  const [deliveryMethod, setDeliveryMethod] = useState<'Ambil di Gudang' | 'Kurir Domestik'>('Ambil di Gudang');
  const [pickupMethod, setPickupMethod] = useState<'Antar ke Gudang' | 'Kurir'>('Antar ke Gudang');
  const [dropOffLocation, setDropOffLocation] = useState('Jakarta Hub (Bandara Mas)');
  const [pickUpLocation, setPickUpLocation] = useState('Nasr City Hub (Hay Asher)');
  const [eta, setEta] = useState('');

  // Calculate ETA for the form preview
  const getETA = () => {
    if (eta) return eta;
    const today = new Date();
    let days = 0;

    if (category === 'Cargo Udara') {
      days = direction === 'Jakarta ke Kairo' ? 10 : 14;
    } else {
      days = 50;
    }

    const arrivalDate = new Date(today);
    arrivalDate.setDate(today.getDate() + days);

    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    return arrivalDate.toLocaleDateString('id-ID', options);
  };
  const [direction, setDirection] = useState<'Jakarta ke Kairo' | 'Kairo ke Jakarta'>('Jakarta ke Kairo');
  const [category, setCategory] = useState<CargoOrder['category']>('Makanan');
  const [weightKg, setWeightKg] = useState('');
  const [origin, setOrigin] = useState('Solo, Jawa Tengah');
  const [destination, setDestination] = useState('Hay Asher, Nasr City');

  // Calculator states
  const [calcCategory, setCalcCategory] = useState<'Udara' | 'Laut'>('Udara');
  const [calcDirection, setCalcDirection] = useState<'Jakarta ke Kairo' | 'Kairo ke Jakarta'>('Jakarta ke Kairo');
  const [calcWeight, setCalcWeight] = useState('1');

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingInput.trim()) return;

    const found = cargoOrders.find(o => o.trackingNumber.toLowerCase() === trackingInput.trim().toLowerCase());
    if (found) {
      setTrackedOrder(found);
      setTrackError('');
    } else {
      setTrackError('Resi kargo tidak terdaftar. Coba gunakan kode resi aktif di bawah.');
      setTrackedOrder(null);
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const isPickup = direction === 'Jakarta ke Kairo' && deliveryMethod === 'Ambil di Gudang';
    
    if (!senderName || !whatsappNumber || !weightKg || !recipientName || (!isPickup && !recipientAddress) || !recipientWhatsappNumber) {
      alert('Mohon lengkapi semua data pengiriman!');
      return;
    }

    // Determine origin/destination based on direction
    const finalOrigin = direction === 'Jakarta ke Kairo' ? 'Jakarta, Indonesia' : 'Kairo, Mesir';
    const finalDestination = direction === 'Jakarta ke Kairo' ? 'Kairo, Mesir' : 'Jakarta, Indonesia';

    const weight = parseFloat(weightKg);
    if (weight < 1) {
      alert('Minimal pemesanan adalah 1 Kg atau 1 Pcs per barang.');
      return;
    }

    const trackingNum = `KC-${category === 'Cargo Laut' ? 'SEA' : 'AIR'}-${Math.floor(10000 + Math.random() * 90000)}`;

    // Set estimated delivery based on category and direction
    const today = new Date();
    let days = 0;

    if (category === 'Cargo Udara') {
      days = direction === 'Jakarta ke Kairo' ? 10 : 14;
    } else {
      days = 50;
    }

    const arrivalDate = new Date(today);
    arrivalDate.setDate(today.getDate() + days);

    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    const estStr = arrivalDate.toLocaleDateString('id-ID', options);

    const newOrder: CargoOrder = {
      id: `cargo-${Date.now()}`,
      senderName,
      whatsappNumber,
      recipientName,
      recipientAddress: isPickup ? 'Ambil di Gudang Kairo Connect' : recipientAddress,
      recipientWhatsappNumber,
      deliveryMethod: direction === 'Jakarta ke Kairo' ? deliveryMethod : 'Kurir Domestik',
      domesticLogistics: direction === 'Kairo ke Jakarta' 
        ? domesticLogistics 
        : (direction === 'Jakarta ke Kairo' && deliveryMethod === 'Kurir Domestik' ? domesticLogistics : undefined),
      category,
      weightKg: weight,
      origin: finalOrigin,
      destination: finalDestination,
      trackingNumber: trackingNum,
      status: 'Diproses',
      estimatedArrival: eta || estStr,
      dropOffLocation: dropOffLocation || (pickupMethod === 'Antar ke Gudang' ? 'Jakarta Hub' : 'Kurir Pickup'),
      pickUpLocation: pickUpLocation || (deliveryMethod === 'Ambil di Gudang' ? 'Cairo Hub' : 'Kurir Antar'),
      history: [
        {
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          status: 'Diproses',
          note: 'Pesanan cargo berhasil didaftarkan di Kairo Connect'
        }
      ]
    };

    onAddCargoOrder(newOrder);
    console.log("New order created:", newOrder);
    setTrackedOrder(newOrder); // Focus on the newly created order
    setIsModalOpen(false);
    
    // Explicit success notification
    alert(`Data pengiriman berhasil dicatat di Kairo Connect Control Center!\n\nNomor Resi: ${trackingNum}`);

    // Reset Form
    setSenderName(userProfile.name);
    setWhatsappNumber('');
    setRecipientName('');
    setRecipientAddress('');
    setRecipientWhatsappNumber('');
    setDomesticLogistics('JNE');
    setWeightKg('');
    setDirection('Jakarta ke Kairo');
  };

  const getStepStatus = (order: CargoOrder, stepName: CargoOrder['status']) => {
    const steps = order.origin.includes('Kairo') 
      ? ['Diproses', 'Di Gudang Kairo', 'Dalam Perjalanan', 'Tiba di Jakarta', 'Selesai']
      : ['Diproses', 'Di Gudang Jakarta', 'Dalam Perjalanan', 'Tiba di Kairo', 'Selesai'];
    
    const currentIndex = steps.indexOf(order.status);
    const stepIndex = steps.indexOf(stepName);

    if (currentIndex >= stepIndex) {
      return 'completed';
    }
    return 'pending';
  };

  // Cost calculation estimation
  const getCargoCostEstimation = () => {
    let w = parseFloat(calcWeight) || 0;
    if (w < 1) w = 1; // Minimum 1kg

    if (calcCategory === 'Udara') {
      const rate = calcDirection === 'Jakarta ke Kairo' ? 180000 : 90000;
      return w * rate;
    } else {
      return w * 35000; // Rp 35.000 / kg (cargo laut)
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <Package className="w-7 h-7 text-teal-400" />
            <span>Kirim Barang & Cargo</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Layanan pengiriman paket terintegrasi khusus mahasiswa Indonesia di Mesir</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-teal-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-kirim-barang"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Pengiriman Baru</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Tracking & Active Shipments */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Tracking Search Form */}
          <div className="bg-slate-900 border border-slate-800 p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-sm">
            <h3 className="text-sm md:text-base font-bold text-slate-200 mb-1 md:mb-2">Lacak Resi Cargo</h3>
            <p className="text-slate-500 text-[10px] md:text-xs mb-3 md:mb-4">Masukkan nomor resi kargo (contoh: KC-CARGO-77621)</p>
            
            <form onSubmit={handleTrackSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Resi KC-CARGO-XXXXX"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 bg-slate-950 text-slate-200 text-[11px] md:text-xs rounded-lg md:rounded-xl border border-slate-800 focus:outline-none focus:border-teal-500/50 transition-colors uppercase font-mono placeholder-slate-600"
                />
              </div>
              <button
                type="submit"
                className="px-4 md:px-5 py-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 font-bold rounded-lg md:rounded-xl text-[11px] md:text-xs border border-teal-500/20 transition-colors"
              >
                Lacak
              </button>
            </form>
            {trackError && <p className="text-red-400 text-[10px] mt-2 font-semibold">{trackError}</p>}
          </div>

          {/* Shipment Progress Display */}
          {trackedOrder && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl md:rounded-3xl p-4 md:p-6 space-y-4 md:space-y-6 shadow-md" id="tracker-display-panel" key={trackedOrder.id}>
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 md:pb-4 border-b border-slate-800 gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] md:text-xs bg-teal-500/10 text-teal-400 px-2 md:px-2.5 py-0.5 md:py-1 rounded-lg border border-teal-500/20 font-bold font-mono">
                      {trackedOrder.trackingNumber}
                    </span>
                    <span className="text-slate-500 text-[10px] md:text-xs">•</span>
                    <span className="text-slate-300 text-[10px] md:text-xs font-semibold">{trackedOrder.category}</span>
                  </div>
                  <p className="text-slate-400 text-[10px] md:text-xs mt-1">Pengirim: <strong className="text-slate-200">{trackedOrder.senderName}</strong></p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-slate-500 text-[9px] md:text-[10px] font-semibold uppercase tracking-wider">Estimasi Tiba</p>
                  <p className="text-xs md:text-sm font-bold text-slate-100 flex items-center sm:justify-end">
                    <Calendar className="w-3 md:w-3.5 h-3 md:h-3.5 mr-1 text-teal-400" />
                    {new Date(trackedOrder.estimatedArrival).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>

              {/* Graphical Timeline Stepper */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Status Kargo Saat Ini</h4>
                <div className="relative">
                  {/* Vertical Line */}
                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-800"></div>

                  {(trackedOrder.origin.includes('Kairo') ? [
                    { step: 'Diproses', label: 'Order Diproses', desc: 'Barang didaftarkan di sistem.' },
                    { step: 'Di Gudang Kairo', label: 'Diterima di Gudang Kairo', desc: 'Paket disortir & dikemas aman.' },
                    { step: 'Dalam Perjalanan', label: 'Dalam Penerbangan / Pengapalan', desc: 'Paket dalam transit internasional.' },
                    { step: 'Tiba di Jakarta', label: 'Tiba di Bea Cukai Jakarta', desc: 'Proses pemeriksaan pabean Indonesia.' },
                    { step: 'Selesai', label: 'Selesai didistribusikan', desc: 'Tiba di alamat tujuan.' }
                  ] : [
                    { step: 'Diproses', label: 'Order Diproses', desc: 'Barang didaftarkan di sistem.' },
                    { step: 'Di Gudang Jakarta', label: 'Diterima di Gudang Jakarta', desc: 'Paket disortir & dikemas aman.' },
                    { step: 'Dalam Perjalanan', label: 'Dalam Penerbangan / Pengapalan', desc: 'Paket dalam transit internasional.' },
                    { step: 'Tiba di Kairo', label: 'Tiba di Bea Cukai Kairo', desc: 'Proses pemeriksaan pabean Mesir.' },
                    { step: 'Selesai', label: 'Selesai didistribusikan', desc: 'Tiba di sekretariat / apartemen.' }
                  ]).map((item, idx) => {
                    const status = getStepStatus(trackedOrder, item.step as any);
                    
                    return (
                      <div key={idx} className="flex items-start space-x-4 mb-6 relative">
                        <div className="z-10 mt-1">
                          {status === 'completed' ? (
                            <div className="w-8.5 h-8.5 bg-teal-500 rounded-full flex items-center justify-center text-slate-950 font-bold border-4 border-slate-900 shadow-md">
                              ✓
                            </div>
                          ) : (
                            <div className="w-8.5 h-8.5 bg-slate-950 text-slate-600 rounded-full flex items-center justify-center text-xs font-bold border-2 border-slate-800">
                              {idx + 1}
                            </div>
                          )}
                        </div>
                        <div>
                          <h5 className={`text-xs font-bold ${status === 'completed' ? 'text-teal-300' : 'text-slate-500'}`}>
                            {item.label}
                          </h5>
                          <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Cargo Route */}
              <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-850">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Asal Pengiriman</p>
                  <p className="text-xs font-bold text-slate-200 mt-0.5 flex items-center">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 mr-1" />
                    {trackedOrder.origin}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Tujuan Pengiriman</p>
                  <p className="text-xs font-bold text-teal-400 mt-0.5 flex items-center">
                    <MapPin className="w-3.5 h-3.5 text-teal-500 mr-1" />
                    {trackedOrder.destination}
                  </p>
                </div>
              </div>

              {/* Shipment Details */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Kategori</p>
                  <p className="text-xs font-bold text-slate-200">{trackedOrder.category}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Berat</p>
                  <p className="text-xs font-bold text-slate-200">{trackedOrder.weightKg} kg</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">Pengirim</p>
                  <p className="text-xs font-bold text-slate-200">{trackedOrder.senderName}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-semibold">WA Pengirim</p>
                  <p className="text-xs font-bold text-slate-200">{trackedOrder.whatsappNumber}</p>
                </div>
              </div>

              {/* Recipient Details */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2">
                <h4 className="text-[10px] text-slate-500 uppercase font-semibold">Data Penerima</h4>
                <p className="text-xs text-slate-300 font-semibold">{trackedOrder.recipientName}</p>
                <p className="text-xs text-slate-400">{trackedOrder.recipientAddress}</p>
                <p className="text-xs text-slate-400">{trackedOrder.recipientWhatsappNumber}</p>
                {trackedOrder.domesticLogistics && (
                  <p className="text-xs text-slate-400">Jasa Logistik: <span className="font-bold text-teal-400">{trackedOrder.domesticLogistics}</span></p>
                )}
              </div>

              {/* Log History list */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Riwayat Perjalanan Detail</h4>
                <div className="bg-slate-950 rounded-2xl border border-slate-850 overflow-hidden divide-y divide-slate-900 text-xs">
                  {trackedOrder.history.map((h, i) => (
                    <div key={i} className="p-3 flex justify-between items-start">
                      <div>
                        <span className="font-mono text-[10px] text-slate-500 block">{h.date}</span>
                        <span className="font-semibold text-slate-300 mt-0.5 block">{h.note}</span>
                      </div>
                      <span className="text-[10px] bg-slate-900 text-teal-400 px-2 py-0.5 rounded border border-slate-800 font-bold font-mono">
                        {h.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* RIGHT COLUMN: Cargo Calculator & Quick Resi Code Selection */}
        <div className="space-y-6">
          
          {/* Active Orders List */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-sm">
            <h3 className="text-sm font-bold text-slate-200 mb-3">Pilih Resi Kargo Aktif</h3>
            <p className="text-slate-400 text-xs mb-3">Klik resi di bawah ini untuk melihat contoh simulasi pelacakan kargo Anda:</p>
            
            <div className="space-y-2">
              {cargoOrders.map((o) => (
                <div
                  key={o.id}
                  onClick={() => setTrackedOrder(o)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-colors ${
                    trackedOrder?.id === o.id
                      ? 'bg-teal-500/10 border-teal-500/40 text-teal-300 font-bold'
                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800 hover:text-slate-200'
                  }`}
                  id={`resi-quick-select-${o.id}`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-xs">{o.trackingNumber}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                      o.status === 'Tiba di Kairo' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/10 text-amber-300'
                    }`}>
                      {o.status}
                    </span>
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-500 font-normal">
                    <span>{o.category} ({o.weightKg}kg)</span>
                    <span>{o.origin.split(',')[0]} ➔ Kairo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Calculator */}
          <div className="bg-slate-900 border border-slate-800 p-5 rounded-3xl shadow-sm">
            <h3 className="text-sm font-bold text-slate-200 mb-2 flex items-center space-x-1">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Simulasi Tarif Kargo</span>
            </h3>
            <p className="text-slate-400 text-[11px] mb-4">Perkirakan ongkos kirim paket Anda melalui layanan kargo kami.</p>
            
            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-500 mb-1">Arah Pengiriman</label>
                <select
                  value={calcDirection}
                  onChange={(e) => setCalcDirection(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:border-teal-500 text-slate-200"
                >
                  <option value="Jakarta ke Kairo">Jakarta ke Kairo</option>
                  <option value="Kairo ke Jakarta">Kairo ke Jakarta</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Metode Pengiriman</label>
                <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl border border-slate-850">
                  <button
                    onClick={() => setCalcCategory('Udara')}
                    className={`py-1.5 rounded-lg text-center font-semibold flex items-center justify-center space-x-1 ${
                      calcCategory === 'Udara' ? 'bg-slate-850 text-teal-400 border border-slate-750' : 'text-slate-500'
                    }`}
                  >
                    <Plane className="w-3.5 h-3.5" />
                    <span>Cargo Udara</span>
                  </button>
                  <button
                    onClick={() => setCalcCategory('Laut')}
                    className={`py-1.5 rounded-lg text-center font-semibold flex items-center justify-center space-x-1 ${
                      calcCategory === 'Laut' ? 'bg-slate-850 text-teal-400 border border-slate-750' : 'text-slate-500'
                    }`}
                  >
                    <Ship className="w-3.5 h-3.5" />
                    <span>Cargo Laut</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Berat Paket (Kg)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={calcWeight}
                    onChange={(e) => setCalcWeight(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-850 rounded-xl focus:outline-none focus:border-teal-500 text-slate-200"
                  />
                  <span className="absolute right-3 top-2 text-slate-500 font-bold">Kg</span>
                </div>
              </div>

              <div className="border-t border-slate-850 pt-4">
                <div className="flex justify-between items-center text-slate-400 mb-2">
                  <span>Estimasi Ongkir:</span>
                  <span className="font-extrabold text-teal-400 text-sm">
                    Rp {getCargoCostEstimation().toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850 text-[10px] text-slate-500 leading-relaxed">
                  * Tarif kargo udara: Jakarta ke Kairo Rp 180.000 / Kg, Kairo ke Jakarta Rp 90.000 / Kg. Minimal pemesanan 1 Kg atau 1 Pcs per barang. Tarif belum termasuk jasa logistik domestik.
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* CREATE ORDER MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-scale-up">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Package className="w-5 h-5 text-teal-400" />
                <span>Buat Pengiriman Kargo Baru</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap Pengirim *</label>
                <input
                  type="text"
                  required
                  placeholder={`Contoh: ${userProfile.name}`}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">WhatsApp Pengirim *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: +201099887766"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kategori Barang *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                  >
                    <option value="Dokumen">Dokumen</option>
                    <option value="Makanan">Makanan</option>
                    <option value="Pakaian">Pakaian</option>
                    <option value="Elektronik">Elektronik</option>
                    <option value="Cargo Udara">Cargo Udara (Cepat)</option>
                    <option value="Cargo Laut">Cargo Laut (Irit)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Arah Pengiriman *</label>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                  >
                    <option value="Jakarta ke Kairo">Jakarta ke Kairo</option>
                    <option value="Kairo ke Jakarta">Kairo ke Jakarta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Berat Paket (Est. Kg) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    placeholder="Contoh: 3.5"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="border-t border-slate-800 pt-4 mt-2 space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 mb-3">Metode Pengumpulan (Drop-off)</h4>
                  <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
                    <label className="block text-slate-400 text-[10px] font-bold uppercase mb-2 tracking-wider">
                      Barang dikirim ke Warehouse?
                    </label>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <button
                        type="button"
                        onClick={() => setPickupMethod('Antar ke Gudang')}
                        className={`py-2 px-3 rounded-lg text-[10px] font-bold transition-all ${
                          pickupMethod === 'Antar ke Gudang'
                            ? 'bg-blue-500 text-slate-950 shadow-lg shadow-blue-500/20'
                            : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        Antar ke Gudang
                      </button>
                      <button
                        type="button"
                        onClick={() => setPickupMethod('Kurir')}
                        className={`py-2 px-3 rounded-lg text-[10px] font-bold transition-all ${
                          pickupMethod === 'Kurir'
                            ? 'bg-blue-500 text-slate-950 shadow-lg shadow-blue-500/20'
                            : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        Kirim via Kurir
                      </button>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wide">Titik Pengumpulan (Ketik Manual)</label>
                      <input
                        type="text"
                        placeholder="Contoh: Warehouse Jakarta (Bandara Mas)"
                        value={dropOffLocation}
                        onChange={(e) => setDropOffLocation(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-slate-200 focus:outline-none focus:border-teal-500"
                      />
                    </div>

                    <p className="mt-2 text-[9px] text-slate-500 italic">
                      {pickupMethod === 'Antar ke Gudang' 
                        ? '* Anda mengantarkan paket langsung ke gudang kami (Gratis).' 
                        : '* Paket Anda kirim ke alamat gudang kami via kurir ekspedisi.'}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-200 mb-3">Metode Penerimaan (Pick-up)</h4>
                  <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
                    <div className="space-y-2">
                      <label className="block text-[10px] text-slate-500 font-bold uppercase tracking-wide">Titik Pengambilan (Ketik Manual)</label>
                      <input
                        type="text"
                        placeholder="Contoh: Nasr City Hub (Hay Asher)"
                        value={pickUpLocation}
                        onChange={(e) => setPickUpLocation(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-slate-200 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-200 mb-3">Data Penerima</h4>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap Penerima *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs font-semibold mb-1">WhatsApp Penerima *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: +2010..."
                      value={recipientWhatsappNumber}
                      onChange={(e) => setRecipientWhatsappNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  {(!(direction === 'Jakarta ke Kairo' && deliveryMethod === 'Ambil di Gudang')) && (
                    <div>
                      <label className="block text-slate-400 text-xs font-semibold mb-1">Alamat Penerima Lengkap *</label>
                      <textarea
                        required
                        placeholder={direction === 'Jakarta ke Kairo' ? "Contoh: Flat 12, Hay Asher, Nasr City, Kairo" : "Contoh: Jl. Merdeka No. 123, Jakarta Pusat"}
                        value={recipientAddress}
                        onChange={(e) => setRecipientAddress(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                        rows={2}
                      />
                    </div>
                  )}

                  {direction === 'Jakarta ke Kairo' && (
                    <div className="p-3 bg-slate-950/50 border border-slate-800 rounded-xl">
                      <label className="block text-slate-400 text-[10px] font-bold uppercase mb-2 tracking-wider">Metode Penerimaan di Kairo</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setDeliveryMethod('Ambil di Gudang');
                            setDomesticLogistics('');
                          }}
                          className={`py-2 px-3 rounded-lg text-[10px] font-bold transition-all ${
                            deliveryMethod === 'Ambil di Gudang'
                              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
                              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          Ambil di Gudang
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setDeliveryMethod('Kurir Domestik');
                            setDomesticLogistics(EGYPT_PROVIDERS[0]);
                          }}
                          className={`py-2 px-3 rounded-lg text-[10px] font-bold transition-all ${
                            deliveryMethod === 'Kurir Domestik'
                              ? 'bg-teal-500 text-slate-950 shadow-lg shadow-teal-500/20'
                              : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          Kurir Domestik
                        </button>
                      </div>

                      {deliveryMethod === 'Ambil di Gudang' && (
                        <div className="mt-3 p-2.5 bg-blue-500/5 border border-blue-500/10 rounded-lg space-y-1.5">
                          <p className="text-[9px] font-bold text-blue-400 uppercase tracking-wider">Aturan & Kebijakan Pengambilan</p>
                          <ul className="space-y-1">
                            <li className="text-[9px] text-slate-400 flex items-start gap-1.5">
                              <span className="text-blue-500 mt-0.5">•</span>
                              <span>Membawa identitas diri (KTP/Paspor) atau bukti chat WhatsApp dari Kairo Connect.</span>
                            </li>
                            <li className="text-[9px] text-slate-400 flex items-start gap-1.5">
                              <span className="text-blue-500 mt-0.5">•</span>
                              <span>Pengambilan dilayani pada jam operasional gudang (10.00 - 18.00 CLT).</span>
                            </li>
                            <li className="text-[9px] text-slate-400 flex items-start gap-1.5">
                              <span className="text-blue-500 mt-0.5">•</span>
                              <span>Barang wajib dicek di tempat. Komplain setelah meninggalkan gudang tidak dilayani.</span>
                            </li>
                            <li className="text-[9px] text-slate-400 flex items-start gap-1.5">
                              <span className="text-blue-500 mt-0.5">•</span>
                              <span>Batas penyimpanan maksimal 7 hari setelah barang tiba di Kairo.</span>
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {direction === 'Jakarta ke Kairo' && deliveryMethod === 'Kurir Domestik' && (
                  <div className="mt-4">
                    <label className="block text-slate-400 text-xs font-semibold mb-1">Jasa Kurir Domestik (Mesir) *</label>
                    <select
                      value={domesticLogistics}
                      onChange={(e) => setDomesticLogistics(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                    >
                      {EGYPT_PROVIDERS.map(p => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>
                )}

                {direction === 'Kairo ke Jakarta' && (
                  <div className="mt-4">
                    <label className="block text-slate-400 text-xs font-semibold mb-1">Jasa Logistik Dalam Negeri *</label>
                    <select
                      value={domesticLogistics}
                      onChange={(e) => setDomesticLogistics(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-teal-500"
                    >
                      <option value="AnterAja">AnterAja</option>
                      <option value="Baraka Express">Baraka Express</option>
                      <option value="Dakota Cargo">Dakota Cargo</option>
                      <option value="ESL Express">ESL Express</option>
                      <option value="First Logistics">First Logistics</option>
                      <option value="ID Express">ID Express</option>
                      <option value="Indah Logistik Cargo">Indah Logistik Cargo</option>
                      <option value="J&T Express">J&T Express</option>
                      <option value="JNE">JNE</option>
                      <option value="JX Express">JX Express</option>
                      <option value="KGXpress">KGXpress</option>
                      <option value="Lain-lain">Lain-lain</option>
                      <option value="Lion Parcel">Lion Parcel</option>
                      <option value="Ninja Xpress">Ninja Xpress</option>
                      <option value="Pahala Express">Pahala Express</option>
                      <option value="Pandu Logistics">Pandu Logistics</option>
                      <option value="Paxel">Paxel</option>
                      <option value="PCP Express">PCP Express</option>
                      <option value="POS Indonesia">POS Indonesia</option>
                      <option value="REX Kiriman Express">REX Kiriman Express</option>
                      <option value="RPX Indonesia">RPX Indonesia</option>
                      <option value="SAP Express">SAP Express</option>
                      <option value="Sentral Cargo">Sentral Cargo</option>
                      <option value="SiCepat Ekspres">SiCepat Ekspres</option>
                      <option value="TIKI">TIKI</option>
                      <option value="Wahana Prestasi Logistik">Wahana Prestasi Logistik</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] text-slate-400/90 leading-relaxed space-y-3">
                <div>
                  <p className="text-teal-400 font-bold mb-1">Estimasi Pengiriman (Ketik Manual):</p>
                  <div className="flex items-center space-x-2 text-slate-200 bg-slate-900 p-2 rounded-lg border border-slate-800 mb-2">
                    <Clock className="w-3.5 h-3.5 text-teal-500" />
                    <input
                      type="text"
                      placeholder="Contoh: 15 Juli 2026"
                      value={eta || getETA()}
                      onChange={(e) => setEta(e.target.value)}
                      className="bg-transparent border-none focus:outline-none text-[11px] font-mono w-full"
                    />
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-800/50">
                  <p className="text-teal-400 font-bold mb-1">Estimasi Biaya Kargo Udara:</p>
                  <p>• Jakarta ke Kairo: <span className="text-slate-200">Rp 180.000 / Kg</span></p>
                  <p>• Kairo ke Jakarta: <span className="text-slate-200">Rp 90.000 / Kg</span></p>
                  <p className="mt-1 text-slate-500 italic">* Minimal 1 Kg. Harga belum termasuk logistik domestik.</p>
                </div>
                <strong>Catatan Penting:</strong> Setiap data pengiriman yang Anda buat akan otomatis tercatat secara permanen di <strong>Kairo Connect Control Center</strong> untuk diproses oleh admin. Pastikan data yang dimasukkan sudah benar.
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Daftarkan Pengiriman Kargo
              </button>
            </form>
          </div>
        </div>
      )}

      {/* WAREHOUSE LOCATIONS SECTION */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center space-x-2 mb-6">
          <MapPin className="w-5 h-5 text-teal-400" />
          <h3 className="text-base font-bold text-slate-100">Tempat Pengumpulan & Pengambilan Barang</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Jakarta Hub */}
          <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-500/20">
                  Hub Jakarta, Indonesia
                </span>
                <h4 className="text-sm font-bold text-slate-200 mt-2">Kairo Connect Jakarta Warehouse</h4>
              </div>
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800">
                <Package className="w-5 h-5 text-slate-500" />
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Ruko Bandara Mas, Blok A7 No. 12, Jl. Marsekal Suryadarma, Tangerang, Banten (Dekat Bandara Soekarno-Hatta)
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <p className="text-xs text-slate-400">09.00 - 17.00 WIB (Senin - Sabtu)</p>
              </div>
            </div>

            <button className="w-full py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-[10px] font-bold text-slate-300 transition-colors">
              Lihat di Google Maps
            </button>
          </div>

          {/* Cairo Hub */}
          <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded uppercase tracking-wider border border-emerald-500/20">
                  Hub Kairo, Mesir
                </span>
                <h4 className="text-sm font-bold text-slate-200 mt-2">Kairo Connect Nasr City Hub</h4>
              </div>
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800">
                <Package className="w-5 h-5 text-slate-500" />
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Flat 4, Building 12, Block 8, Hay Asher, Nasr City, Cairo (Dekat Sekretariat Mahasiswa Indonesia)
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-teal-500 flex-shrink-0" />
                <p className="text-xs text-slate-400">10.00 - 18.00 CLT (Setiap Hari)</p>
              </div>
            </div>

            <button className="w-full py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-xl text-[10px] font-bold text-slate-300 transition-colors">
              Lihat di Google Maps
            </button>
          </div>
        </div>

        <div className="mt-6 p-4 bg-teal-500/5 border border-teal-500/10 rounded-2xl flex items-start space-x-3">
          <Sparkles className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-slate-400 leading-relaxed">
            <strong className="text-teal-400">Layanan Drop-off Gratis:</strong> Anda dapat mengantarkan langsung paket Anda ke gudang kami tanpa biaya tambahan. Pastikan paket sudah dikemas dengan rapi dan ditempeli label pengiriman yang Anda dapatkan setelah mendaftar di sistem ini.
          </p>
        </div>
      </div>

    </div>
  );
}
