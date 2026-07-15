import React, { useState } from 'react';
import { Tutor } from '../types';
import { 
  GraduationCap, 
  Star, 
  Clock, 
  DollarSign, 
  Phone, 
  X, 
  BookOpen, 
  Calendar,
  CheckCircle,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface TutorSectionProps {
  tutorList: Tutor[];
}

export default function TutorSection({ tutorList }: TutorSectionProps) {
  const [selectedSubject, setSelectedSubject] = useState<'All' | 'Bahasa Arab' | 'Nahwu' | 'Sharaf' | 'Inggris' | 'Matematika'>('All');
  const [activeBookingTutor, setActiveBookingTutor] = useState<Tutor | null>(null);
  const [bookedSuccess, setBookedSuccess] = useState(false);

  // Booking form states
  const [selectedSlot, setSelectedSlot] = useState('');
  const [studentName, setStudentName] = useState('');
  const [notes, setNotes] = useState('');

  const filteredTutors = tutorList.filter((t) => {
    return selectedSubject === 'All' || t.subject === selectedSubject;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !selectedSlot) {
      alert('Mohon isi nama Anda dan pilih jadwal slot bimbingan!');
      return;
    }
    setBookedSuccess(true);
  };

  const getWhatsAppMessage = () => {
    if (!activeBookingTutor) return '';
    const text = `Assalamu'alaikum ${activeBookingTutor.name}.\n\nSaya *${studentName}*, ingin memesan bimbingan belajar privat untuk materi *${activeBookingTutor.subject}*.\nJadwal yang dipilih: *${selectedSlot}*\nCatatan tambahan: ${notes || '-'}\n\nMohon konfirmasi ketersediaan Ustadz/Ustadzah. Syukron!`;
    return encodeURIComponent(text);
  };

  const closeBookingFlow = () => {
    setActiveBookingTutor(null);
    setBookedSuccess(false);
    setSelectedSlot('');
    setStudentName('');
    setNotes('');
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
          <GraduationCap className="w-7 h-7 text-violet-400" />
          <span>Tutor & Bimbingan Belajar</span>
        </h2>
        <p className="text-slate-400 text-xs mt-1">Belajar intensif langsung dengan mahasiswa senior Al-Azhar yang ahli di bidangnya</p>
      </div>

      {/* Course Subject Tabs */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <label className="block text-slate-500 text-xs font-semibold mb-2 uppercase tracking-wider">Pilih Mata Kuliah / Materi</label>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'All', label: 'Semua Tutor' },
            { id: 'Bahasa Arab', label: 'Bahasa Arab 🇸🇦' },
            { id: 'Nahwu', label: 'Nahwu' },
            { id: 'Sharaf', label: 'Sharaf' },
            { id: 'Inggris', label: 'Inggris 🇬🇧' },
            { id: 'Matematika', label: 'Matematika' }
          ].map((sub) => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id as any)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedSubject === sub.id
                  ? 'bg-violet-500/10 text-violet-400 border border-violet-500/30'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
              }`}
              id={`filter-tutor-subject-${sub.id.replace(/\s+/g, '-')}`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tutor Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTutors.map((tutor) => (
          <div
            key={tutor.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-750 p-5 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
            id={`tutor-card-${tutor.id}`}
          >
            <div>
              {/* Profile Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={tutor.avatarUrl}
                    alt={tutor.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-800"
                  />
                  <div>
                    <h3 className="text-slate-200 font-extrabold text-sm">{tutor.name}</h3>
                    <span className="inline-flex items-center text-[10px] bg-violet-500/10 text-violet-400 border border-violet-500/20 px-2 py-0.5 rounded font-bold uppercase tracking-wide mt-1">
                      {tutor.subject}
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-amber-400 space-x-0.5 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-bold font-mono">{tutor.rating.toFixed(1)}</span>
                </div>
              </div>

              {/* Tutor Bio */}
              <p className="text-slate-400 text-xs leading-relaxed mb-4 italic bg-slate-950/40 p-3 rounded-xl border border-slate-900">
                &ldquo;{tutor.bio}&rdquo;
              </p>

              {/* Rates */}
              <div className="flex justify-between items-center text-xs text-slate-500 mb-4 bg-slate-950 p-2.5 rounded-lg border border-slate-900/40">
                <span className="flex items-center"><Clock className="w-3.5 h-3.5 text-slate-600 mr-1" /> Tarif per Jam:</span>
                <span className="font-extrabold text-violet-400 font-mono text-sm">{tutor.pricePerHour} EGP</span>
              </div>

              {/* Schedule Teaser */}
              <div className="space-y-1 mb-5">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Slot Waktu Tersedia</p>
                <div className="flex flex-wrap gap-1">
                  {tutor.schedule.map((sch, i) => (
                    <span key={i} className="text-[10px] bg-slate-950 text-slate-400 border border-slate-850 px-2 py-0.5 rounded">
                      {sch.split(' (')[0]}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking action button */}
            <button
              onClick={() => setActiveBookingTutor(tutor)}
              className="w-full py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold tracking-wide shadow-md transition-colors flex items-center justify-center space-x-1"
              id={`btn-pesan-tutor-${tutor.id}`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Booking Tutor Langsung</span>
            </button>
          </div>
        ))}
      </div>

      {/* BOOKING FLOW MODAL */}
      {activeBookingTutor && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <GraduationCap className="w-4.5 h-4.5 text-violet-400" />
                <span>Form Pemesanan Tutor</span>
              </h3>
              <button 
                onClick={closeBookingFlow}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!bookedSuccess ? (
              <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
                
                {/* Tutor Card Snippet */}
                <div className="flex items-center space-x-3 bg-slate-950 p-3 rounded-2xl border border-slate-850 mb-2">
                  <img
                    src={activeBookingTutor.avatarUrl}
                    alt={activeBookingTutor.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{activeBookingTutor.name}</h4>
                    <p className="text-[10px] text-violet-400 font-semibold">{activeBookingTutor.subject} • {activeBookingTutor.pricePerHour} EGP/Jam</p>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap Siswa *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Fauzan"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Pilih Jadwal Tutor Tersedia *</label>
                  <select
                    required
                    value={selectedSlot}
                    onChange={(e) => setSelectedSlot(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="">-- Pilih Hari & Jam --</option>
                    {activeBookingTutor.schedule.map((sch, idx) => (
                      <option key={idx} value={sch}>{sch}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Materi / Catatan Khusus Belajar</label>
                  <textarea
                    placeholder="Contoh: Saya ingin fokus mempelajari bab Tashrif Fi'il Tsulatsi Mazid dan contoh I'rab."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-violet-500"
                  ></textarea>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] text-slate-400 leading-relaxed flex items-start space-x-1">
                  <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>Sistem akan menghasilkan template pesan WhatsApp otomatis untuk dikirim ke Ustadz sebagai konfirmasi bimbingan privat Anda.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
                >
                  Konfirmasi Booking Tutor
                </button>
              </form>
            ) : (
              // Success Panel
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-100">Booking Berhasil Dikirim!</h4>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                    Pesanan bimbingan privat Anda untuk materi <strong className="text-slate-200">{activeBookingTutor.subject}</strong> telah berhasil kami siapkan.
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-2xl text-left border border-slate-850 space-y-1.5 text-xs">
                  <p className="text-slate-500">Ringkasan Sesi:</p>
                  <p className="text-slate-300 font-semibold">Tutor: <span className="text-violet-400">{activeBookingTutor.name}</span></p>
                  <p className="text-slate-300 font-semibold">Jadwal: <span className="text-slate-200">{selectedSlot}</span></p>
                  <p className="text-slate-300 font-semibold">Biaya Sesi: <span className="text-emerald-400">{activeBookingTutor.pricePerHour} EGP / Jam</span></p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={closeBookingFlow}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Tutup
                  </button>
                  <a
                    href={`https://wa.me/${activeBookingTutor.contactNumber.replace(/[^0-9]/g, '')}?text=${getWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-1 transition-colors"
                  >
                    <span>Kirim WA Konfirmasi</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
