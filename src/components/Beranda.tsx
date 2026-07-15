import { 
  Luggage, 
  Package, 
  Home, 
  Users, 
  GraduationCap, 
  Briefcase, 
  ShoppingCart, 
  Calendar, 
  Megaphone, 
  PhoneCall, 
  MessageSquare, 
  Wallet,
  TrendingUp,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface BerandaProps {
  userName: string;
  setActiveTab: (tab: string) => void;
  quickStats: {
    activeBagasi: number;
    activeCargo: number;
    availableApts: number;
    upcomingEvents: number;
  };
}

export default function Beranda({ userName, setActiveTab, quickStats }: BerandaProps) {
  
  const menuItems = [
    {
      id: 'bagasi',
      label: 'Iklan Bagasi Mahasiswa',
      icon: Luggage,
      color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      hoverColor: 'hover:border-emerald-500/50 hover:bg-emerald-500/5',
      desc: 'Jasa titip bagasi penerbangan Jakarta ⇄ Cairo.',
      badge: 'Utama'
    },
    {
      id: 'kirim_barang',
      label: 'Kirim Barang',
      icon: Package,
      color: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
      hoverColor: 'hover:border-teal-500/50 hover:bg-teal-500/5',
      desc: 'Cargo udara & laut dengan status pelacakan real-time.'
    },
    {
      id: 'apartemen',
      label: 'Cari Apartemen',
      icon: Home,
      color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
      hoverColor: 'hover:border-indigo-500/50 hover:bg-indigo-500/5',
      desc: 'Sewa flat dekat Al-Azhar, Nasr City, & stasiun Metro.'
    },
    {
      id: 'roommate',
      label: 'Cari Roommate',
      icon: Users,
      color: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
      hoverColor: 'hover:border-pink-500/50 hover:bg-pink-500/5',
      desc: 'Temukan rekan sekamar sehobi untuk menghemat sewa.'
    },
    {
      id: 'tutor',
      label: 'Tutor',
      icon: GraduationCap,
      color: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
      hoverColor: 'hover:border-violet-500/50 hover:bg-violet-500/5',
      desc: 'Bimbingan Nahwu, Sharaf, Bahasa Arab, & persiapan ujian.'
    },
    {
      id: 'part_time',
      label: 'Part Time',
      icon: Briefcase,
      color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      hoverColor: 'hover:border-amber-500/50 hover:bg-amber-500/5',
      desc: 'Penerjemah paruh waktu, privat mengajar, & admin sosial.'
    },
    {
      id: 'marketplace',
      label: 'Jual Beli',
      icon: ShoppingCart,
      color: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      hoverColor: 'hover:border-sky-500/50 hover:bg-sky-500/5',
      desc: 'Pasar mahasiswa untuk peralatan flat, kitab, & elektronik.'
    },
    {
      id: 'event',
      label: 'Event',
      icon: Calendar,
      color: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
      hoverColor: 'hover:border-rose-500/50 hover:bg-rose-500/5',
      desc: 'Kajian rutin, seminar kelulusan, & turnamen olahraga.'
    },
    {
      id: 'kampus',
      label: 'Info Kampus',
      icon: Megaphone,
      color: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      hoverColor: 'hover:border-orange-500/50 hover:bg-orange-500/5',
      desc: 'Kalender akademik, jadwal ujian Al-Azhar, & libur resmi.'
    },
    {
      id: 'nomor_penting',
      label: 'Nomor Penting',
      icon: PhoneCall,
      color: 'bg-red-500/10 text-red-400 border-red-500/20',
      hoverColor: 'hover:border-red-500/50 hover:bg-red-500/5',
      desc: 'Kontak darurat KBRI, rumah sakit, PPI Mesir, & ambulans.'
    },
    {
      id: 'forum',
      label: 'Forum Komunitas',
      icon: MessageSquare,
      color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      hoverColor: 'hover:border-blue-500/50 hover:bg-blue-500/5',
      desc: 'Tanya jawab seputar tempat print, kuliah, & kehidupan Kairo.'
    },
    {
      id: 'dompet',
      label: 'Dompet Catatan',
      icon: Wallet,
      color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
      hoverColor: 'hover:border-cyan-500/50 hover:bg-cyan-500/5',
      desc: 'Catat transaksi patungan flat, bayar bagasi, & iuran acara.',
      badge: 'Asisten'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Banner / Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-80 h-80 rounded-full bg-indigo-500/5 blur-3xl"></div>
        
        <div className="relative z-10 max-w-2xl flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          
          <div>
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full text-emerald-400 text-[10px] md:text-xs font-semibold mb-3">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
              <span>Update Libur Musim Panas ☀️</span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-1 text-slate-100 leading-tight">
              Ahlan wa Sahlan, {userName}! 
            </h2>
            <p className="text-emerald-300 font-mono text-xs sm:text-sm md:text-base mb-3 font-medium">
              &ldquo;One-stop App Mahasiswa Indonesia di Kairo.&rdquo;
            </p>
            <p className="text-slate-400 text-[11px] sm:text-xs md:text-sm leading-relaxed mb-5 max-w-lg">
              Solusi aman & cepat untuk cari bagasi, apartemen, tutor Nahwu, hingga info akademik Al-Azhar langsung dari komunitas.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => setActiveTab('bagasi')}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-600 hover:to-teal-500 text-slate-950 text-xs font-bold rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transform hover:-translate-y-0.5 transition duration-150 flex items-center space-x-2"
                id="hero-find-bagasi"
              >
                <span>Cari Bagasi</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setActiveTab('forum')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 hover:border-slate-600 transition duration-150 flex items-center space-x-2"
                id="hero-join-forum"
              >
                <span>Forum PPI</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Status / Binders */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {[
          { label: 'Bagasi', count: `${quickStats.activeBagasi} Flight`, color: 'text-emerald-400', tab: 'bagasi' },
          { label: 'Lacak Cargo', count: `${quickStats.activeCargo} Aktif`, color: 'text-teal-400', tab: 'kirim_barang' },
          { label: 'Apartemen', count: `${quickStats.availableApts} Flat`, color: 'text-indigo-400', tab: 'apartemen' },
          { label: 'Event PPI', count: `${quickStats.upcomingEvents} Acara`, color: 'text-rose-400', tab: 'event' }
        ].map((stat, i) => (
          <div 
            key={i} 
            onClick={() => setActiveTab(stat.tab)}
            className="bg-slate-900 border border-slate-800/80 p-3 md:p-4 rounded-xl md:rounded-2xl hover:border-slate-700/80 cursor-pointer transition-colors duration-150 text-center sm:text-left shadow-sm hover:shadow-md"
          >
            <p className="text-slate-500 text-[10px] md:text-[11px] font-semibold uppercase tracking-wider">{stat.label}</p>
            <p className={`text-base md:text-xl font-bold mt-0.5 md:mt-1 ${stat.color}`}>{stat.count}</p>
          </div>
        ))}
      </div>

      {/* Main Grid Navigation */}
      <div>
        <div className="flex justify-between items-center mb-4 md:mb-6 px-1">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-slate-100 tracking-tight flex items-center space-x-2">
              <TrendingUp className="w-4 md:w-5 h-4 md:h-5 text-emerald-400" />
              <span>Layanan Unggulan</span>
            </h3>
            <p className="text-slate-500 text-[10px] md:text-xs mt-0.5">Akses cepat semua kebutuhan mahasiswa di Mesir</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-5">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: idx * 0.04 }}
                onClick={() => setActiveTab(item.id)}
                className={`group bg-slate-900 border ${item.color} p-3 md:p-5 rounded-xl md:rounded-2xl cursor-pointer ${item.hoverColor} transition-all duration-200 flex flex-col justify-between h-28 md:h-44 shadow-sm hover:shadow-lg relative overflow-hidden`}
                id={`beranda-menu-${item.id}`}
              >
                {/* Background Accent */}
                <div className="absolute top-0 right-0 -mt-6 -mr-6 w-16 h-16 rounded-full bg-current opacity-[0.02] group-hover:scale-150 transition-transform duration-300"></div>

                <div>
                  <div className="flex justify-between items-start">
                    <div className="p-1.5 md:p-3 bg-slate-950 rounded-lg md:rounded-xl border border-slate-800">
                      <Icon className="w-4 md:w-6 h-4 md:h-6" />
                    </div>
                    {item.badge && (
                      <span className="text-[8px] md:text-[10px] bg-slate-800 text-slate-300 font-bold px-1 md:px-2 py-0.5 rounded-full border border-slate-700/60 uppercase tracking-widest">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs md:text-base font-bold text-slate-100 mt-2 md:mt-4 group-hover:text-white transition-colors">
                    {item.label}
                  </h4>
                  <p className="text-slate-400 text-[9px] md:text-xs mt-0.5 line-clamp-1 md:line-clamp-2">
                    {item.desc}
                  </p>
                </div>
                
                <div className="flex items-center text-[9px] md:text-xs text-slate-400 group-hover:text-slate-200 mt-1.5 md:mt-3 font-medium">
                  <span>Buka</span>
                  <ArrowRight className="w-3 md:w-3.5 h-3 md:h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Revenue & Platform Value Information Info Section */}
      <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 text-xs text-slate-400">
        <h4 className="font-bold text-slate-300 mb-2 uppercase tracking-widest text-[10px] text-emerald-400">Model Pendapatan Kairo Connect</h4>
        <p className="leading-relaxed">
          Kairo Connect dikelola secara mandiri oleh tim pelajar Indonesia di Kairo. Pendapatan operasional berasal dari komisi kecil penyedia bagasi penerbangan, promosi prioritas kamar kosong, jasa pemasangan iklan kuliner/toko Indonesia, serta sponsor event kemahasiswaan PPI. Seluruh keuntungan dialokasikan kembali untuk server hosting dan subsidi kegiatan kemanusiaan mahasiswa Al-Azhar.
        </p>
      </div>

    </div>
  );
}
