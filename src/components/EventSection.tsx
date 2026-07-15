import React, { useState } from 'react';
import { StudentEvent } from '../types';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Tag, 
  Plus, 
  X, 
  CheckCircle, 
  Award,
  Sparkles,
  Search
} from 'lucide-react';

interface EventSectionProps {
  eventsList: StudentEvent[];
  onRegisterEvent: (eventId: string, isRegistered: boolean) => void;
}

export default function EventSection({ eventsList, onRegisterEvent }: EventSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | StudentEvent['category']>('All');
  const [activeRegisterEvent, setActiveRegisterEvent] = useState<StudentEvent | null>(null);
  
  // Registration Form state
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [ticketSeat, setTicketSeat] = useState('');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName) {
      alert('Mohon isi nama lengkap Anda!');
      return;
    }

    // Generate random Seat number
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const row = rows[Math.floor(Math.random() * rows.length)];
    const seatNum = Math.floor(1 + Math.random() * 90);
    setTicketSeat(`${row}-${seatNum}`);

    if (activeRegisterEvent) {
      onRegisterEvent(activeRegisterEvent.id, true);
    }
  };

  const closeRegistrationFlow = () => {
    setActiveRegisterEvent(null);
    setFullName('');
    setStudentId('');
    setTicketSeat('');
  };

  const filteredEvents = eventsList.filter((ev) => {
    return selectedCategory === 'All' || ev.category === selectedCategory;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
          <Calendar className="w-7 h-7 text-rose-400" />
          <span>Event & Kegiatan Mahasiswa</span>
        </h2>
        <p className="text-slate-400 text-xs mt-1">Ikuti berbagai kegiatan ilmiah, seminar keilmuan, turnamen olahraga, dan buka bersama paguyuban</p>
      </div>

      {/* Category Tabs */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <label className="block text-slate-500 text-xs font-semibold mb-2 uppercase tracking-wider">Kategori Kegiatan</label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'All', label: 'Semua Event' },
            { id: 'Kajian', label: 'Kajian Keislaman' },
            { id: 'Turnamen Futsal', label: 'Olahraga' },
            { id: 'Seminar', label: 'Seminar Akademik' },
            { id: 'Buka Bersama', label: 'Buka Bersama' },
            { id: 'Workshop', label: 'Workshop' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
              }`}
              id={`filter-event-cat-${cat.id.replace(/\s+/g, '-')}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Events */}
      {filteredEvents.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
          <Calendar className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-slate-300 font-bold">Event Belum Tersedia</h4>
          <p className="text-slate-500 text-xs mt-1">Coba cari di kategori lain atau hubungi panitia PPI.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev) => {
            const isRegistered = ev.isRegistered || false;
            const progressPercent = ev.maxCapacity 
              ? (ev.registeredCount / ev.maxCapacity) * 100 
              : 50;

            return (
              <div
                key={ev.id}
                className="bg-slate-900 border border-slate-800 hover:border-slate-750 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
                id={`event-card-${ev.id}`}
              >
                {/* Image Banner */}
                <div className="relative h-44 bg-slate-950 overflow-hidden">
                  <img 
                    src={ev.imageUrl} 
                    alt={ev.title} 
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                    {ev.category}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-sm text-slate-300 font-bold text-xs px-2.5 py-1 rounded-lg border border-slate-800">
                    {ev.price === 0 ? 'GRATIS / FREE' : `${ev.price} EGP`}
                  </span>
                </div>

                {/* Event Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-extrabold text-slate-200 text-sm mb-3 hover:text-white transition-colors line-clamp-2">
                      {ev.title}
                    </h3>

                    {/* Date/Time/Location */}
                    <div className="space-y-2 text-xs text-slate-400 mb-4">
                      <div className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 text-slate-500 mr-2 flex-shrink-0" />
                        <span>{new Date(ev.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-3.5 h-3.5 text-slate-500 mr-2 flex-shrink-0" />
                        <span>{ev.time}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 text-slate-500 mr-2 flex-shrink-0" />
                        <span className="line-clamp-1">{ev.location}</span>
                      </div>
                    </div>

                    {/* Capacity Indicator Bar */}
                    {ev.maxCapacity && (
                      <div className="mb-4 bg-slate-950/40 p-2.5 rounded-xl border border-slate-900">
                        <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                          <span>Kapasitas Terisi</span>
                          <span>{ev.registeredCount} / {ev.maxCapacity} Peserta</span>
                        </div>
                        <div className="w-full bg-slate-950 rounded-full h-1 overflow-hidden border border-slate-900">
                          <div 
                            className="h-full bg-rose-500 rounded-full"
                            style={{ width: `${progressPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions footer */}
                  <div className="pt-3 border-t border-slate-850 flex items-center justify-between">
                    <span className="text-[10px] text-slate-550 block font-semibold uppercase tracking-wider">Penyelenggara: {ev.organizer.split(' - ')[0]}</span>
                    
                    {isRegistered ? (
                      <button
                        onClick={() => setActiveRegisterEvent(ev)}
                        className="px-3.5 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold flex items-center space-x-1"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Tiket Saya</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setActiveRegisterEvent(ev)}
                        className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
                      >
                        Daftar Event
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* REGISTRATION AND ENTRY PASS MODAL */}
      {activeRegisterEvent && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-sm font-bold text-slate-100">
                {activeRegisterEvent.isRegistered ? 'Student Entry Pass Anda' : 'Registrasi Kehadiran Event'}
              </h3>
              <button 
                onClick={closeRegistrationFlow}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* If NOT Registered, show Form */}
            {!activeRegisterEvent.isRegistered && !ticketSeat ? (
              <form onSubmit={handleRegisterSubmit} className="p-6 space-y-4">
                
                {/* Event Summary Banner */}
                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-850 text-xs">
                  <p className="text-[10px] text-rose-400 font-bold uppercase tracking-wider">{activeRegisterEvent.category}</p>
                  <h4 className="font-bold text-slate-200 mt-1">{activeRegisterEvent.title}</h4>
                  <p className="text-slate-400 text-[10px] mt-1 flex items-center">
                    <MapPin className="w-3 h-3 mr-1" /> {activeRegisterEvent.location}
                  </p>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap (Sesuai Paspor/KTM) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Mudarris"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nomor Induk Mahasiswa Al-Azhar (NIM / KTM)</label>
                  <input
                    type="text"
                    placeholder="Contoh: 120261189 (Kosongkan jika maba)"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] text-slate-400 leading-relaxed flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>Sistem akan langsung mengeluarkan barcode boarding tiket digital yang sah untuk masuk ruang acara.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
                >
                  Registrasi & Ambil Tiket Masuk
                </button>
              </form>
            ) : (
              // TICKET PASS GENERATOR (PREMIUM DESIGN)
              <div className="p-6 space-y-6 bg-slate-950 text-white">
                
                {/* Actual Ticket Visual Wrapper */}
                <div className="border border-slate-800 rounded-2xl overflow-hidden bg-slate-900 shadow-xl relative">
                  
                  {/* Rounded half cuts in sidebars to represent physical ticket cuts */}
                  <div className="absolute -left-3 top-1/2 -mt-3 w-6 h-6 rounded-full bg-slate-950 border-r border-slate-850"></div>
                  <div className="absolute -right-3 top-1/2 -mt-3 w-6 h-6 rounded-full bg-slate-950 border-l border-slate-850"></div>

                  {/* Top portion */}
                  <div className="bg-gradient-to-r from-rose-900/40 to-slate-800 p-5 border-b border-dashed border-slate-800">
                    <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-rose-400">
                      <span>KAIRO CONNECT PASS</span>
                      <span>ENTRY VERIFIED ✓</span>
                    </div>
                    <h4 className="text-sm font-extrabold text-slate-100 mt-2 line-clamp-1">
                      {activeRegisterEvent.title}
                    </h4>
                    <p className="text-slate-400 text-[10px] mt-1">Organized by: {activeRegisterEvent.organizer}</p>
                  </div>

                  {/* Bottom portion */}
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Nama Peserta</p>
                        <p className="font-bold text-slate-200 mt-0.5 truncate">{fullName || 'Ahmad Fauzi'}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Nomor Kursi / Seat</p>
                        <p className="font-mono font-extrabold text-emerald-400 mt-0.5">{ticketSeat || 'A-28'}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Waktu Mulai</p>
                        <p className="font-bold text-slate-300 mt-0.5">{activeRegisterEvent.time.split(' CLT')[0]}</p>
                      </div>
                      <div>
                        <p className="text-slate-500 text-[9px] uppercase font-bold tracking-wider">Tanggal</p>
                        <p className="font-bold text-slate-300 mt-0.5 font-mono">{activeRegisterEvent.date}</p>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850 text-[10px] text-center text-slate-400">
                      📍 {activeRegisterEvent.location}
                    </div>

                    {/* Barcode Visual Code */}
                    <div className="pt-3 flex flex-col items-center justify-center border-t border-slate-850">
                      <div className="bg-white p-2 rounded-lg inline-block">
                        {/* Simulate Barcode using styled divs */}
                        <div className="flex space-x-0.5 h-10 w-44 bg-white items-center">
                          {[2,1,3,1,2,4,1,2,1,3,2,1,3,1,4,1,2,3,1,2,1].map((bar, bIdx) => (
                            <div 
                              key={bIdx} 
                              className="bg-black h-full" 
                              style={{ width: `${bar * 1.5}px` }}
                            ></div>
                          ))}
                        </div>
                      </div>
                      <p className="text-[9px] font-mono mt-1 text-slate-500 tracking-widest uppercase">KC-PASS-AZHAR-{activeRegisterEvent.id.toUpperCase()}</p>
                    </div>

                  </div>
                </div>

                <div className="text-center text-[10px] text-slate-500">
                  * Tunjukkan barcode di atas saat registrasi di gerbang aula pendaftaran.
                </div>

                <button
                  onClick={closeRegistrationFlow}
                  className="w-full py-2 bg-slate-850 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold transition-colors"
                >
                  Tutup Tiket Saya
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
