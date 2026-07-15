import React, { useState, useEffect } from 'react';
import { JobPosting, UserProfile } from '../types';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Calendar, 
  X, 
  Paperclip, 
  CheckCircle, 
  Search,
  Plus,
  Send,
  Building,
  ArrowRight
} from 'lucide-react';

interface PartTimeSectionProps {
  jobList: JobPosting[];
  onAddJob: (newJob: JobPosting) => void;
  userProfile?: UserProfile;
}

export default function PartTimeSection({ jobList, onAddJob, userProfile }: PartTimeSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Translator' | 'Desain' | 'Admin' | 'Les Privat' | 'Freelance' | 'Online'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeApplyJob, setActiveApplyJob] = useState<JobPosting | null>(null);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Application Form States
  const [studentName, setStudentName] = useState('');
  const [major, setMajor] = useState('');
  const [coverLetter, setCoverLetter] = useState('');

  // Post Job Form States
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [category, setCategory] = useState<JobPosting['category']>('Translator');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [requirementsInput, setRequirementsInput] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  // Prefill details for apply flow
  useEffect(() => {
    if (activeApplyJob && userProfile) {
      if (!studentName) setStudentName(userProfile.name || '');
    }
  }, [activeApplyJob, userProfile]);

  // Prefill details for posting flow
  useEffect(() => {
    if (isModalOpen && userProfile) {
      if (!companyName) setCompanyName(userProfile.name || '');
      if (!contactNumber) setContactNumber(userProfile.whatsappNumber || '');
    }
  }, [isModalOpen, userProfile]);

  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !companyName || !salary || !location || !contactNumber) {
      alert('Mohon isi semua data pekerjaan wajib!');
      return;
    }

    const requirements = requirementsInput.split('\n').filter(r => r.trim() !== '');

    const newJob: JobPosting = {
      id: `job-${Date.now()}`,
      title,
      companyName,
      category,
      salary,
      location,
      description,
      requirements: requirements.length > 0 ? requirements : ['Mahasiswa aktif Al-Azhar', 'Amanah dan jujur'],
      contactNumber,
      postedAt: new Date().toISOString().split('T')[0]
    };

    onAddJob(newJob);
    setIsModalOpen(false);

    // Reset Form
    setTitle('');
    setCompanyName('');
    setCategory('Translator');
    setSalary('');
    setLocation('');
    setDescription('');
    setRequirementsInput('');
    setContactNumber('');
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !major) {
      alert('Mohon isi nama lengkap dan jurusan Anda!');
      return;
    }
    setAppliedSuccess(true);
  };

  const getWhatsAppMessage = () => {
    if (!activeApplyJob) return '';
    const text = `Assalamu'alaikum Wr. Wb. ${activeApplyJob.companyName}.\n\nSaya *${studentName}*, mahasiswa Al-Azhar jurusan *${major}*, bermaksud melamar untuk lowongan paruh waktu: *${activeApplyJob.title}*.\n\nBerikut surat pengantar singkat saya:\n"${coverLetter || '-'}"\n\nApakah masih menerima lamaran paruh waktu ini? Syukron jazilan.`;
    return encodeURIComponent(text);
  };

  const closeApplyFlow = () => {
    setActiveApplyJob(null);
    setAppliedSuccess(false);
    setStudentName('');
    setMajor('');
    setCoverLetter('');
  };

  const filteredJobs = jobList.filter(job => {
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <Briefcase className="w-7 h-7 text-amber-400" />
            <span>Lowongan Kerja Part-Time</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Temukan peluang penghasilan tambahan halal yang fleksibel dengan jadwal kuliah Al-Azhar</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-tambah-job"
        >
          <Plus className="w-4 h-4" />
          <span>Pasang Lowongan Kerja</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Category Selector */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Lowongan' },
            { id: 'Translator', label: 'Translator' },
            { id: 'Desain', label: 'Desain' },
            { id: 'Admin', label: 'Admin' },
            { id: 'Les Privat', label: 'Les Privat' },
            { id: 'Online', label: 'Online' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                  : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-850'
              }`}
              id={`filter-job-category-${cat.id.replace(/\s+/g, '-')}`}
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
            placeholder="Cari penerjemah, bimbingan, privat..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-amber-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* JobList Grid */}
      {filteredJobs.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
          <Briefcase className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h4 className="text-slate-300 font-bold">Lowongan Belum Tersedia</h4>
          <p className="text-slate-500 text-xs mt-1">Coba gunakan filter kategori lain atau daftarkan lowongan baru.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-750 p-6 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-lg transition-all"
              id={`job-card-${job.id}`}
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-start mb-3 border-b border-slate-850 pb-3">
                  <div>
                    <h3 className="text-slate-100 font-extrabold text-sm hover:text-white transition-colors">{job.title}</h3>
                    <p className="text-slate-400 text-xs mt-1 flex items-center">
                      <Building className="w-3.5 h-3.5 text-slate-500 mr-1" />
                      {job.companyName}
                    </p>
                  </div>
                  <span className="text-[10px] bg-slate-950 text-amber-400 font-bold px-2 py-0.5 rounded border border-slate-850">
                    {job.category}
                  </span>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-4 bg-slate-950 p-3 rounded-xl border border-slate-900 mb-4 text-xs">
                  <div>
                    <p className="text-slate-550 text-[10px] uppercase font-bold">Gaji / Honor</p>
                    <p className="font-extrabold text-emerald-400 font-mono mt-0.5">{job.salary}</p>
                  </div>
                  <div>
                    <p className="text-slate-550 text-[10px] uppercase font-bold">Lokasi</p>
                    <p className="font-bold text-slate-300 mt-0.5 flex items-center">
                      <MapPin className="w-3.5 h-3.5 text-slate-500 mr-1" />
                      {job.location.split(' (')[0]}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-xs mb-4 leading-relaxed line-clamp-3">
                  {job.description}
                </p>

                {/* Requirements */}
                <div className="space-y-1 mb-6">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Persyaratan Pelamar:</p>
                  <ul className="space-y-1">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="text-slate-400 text-xs flex items-start space-x-1">
                        <span className="text-amber-400 font-bold mt-0.5">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Apply Footer */}
              <div className="pt-4 border-t border-slate-850 flex items-center justify-between">
                <span className="text-[10px] text-slate-550 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  Diposting: {job.postedAt}
                </span>

                <button
                  onClick={() => setActiveApplyJob(job)}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1 shadow-md transition-colors"
                >
                  <span>Lamar Sekarang</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* POST NEW JOB MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <Briefcase className="w-5 h-5 text-amber-400" />
                <span>Pasang Lowongan Paruh Waktu</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePostJobSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Instansi / Toko / Keluarga *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: KBRI Cairo atau Toko Barokah"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kategori Kerja *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Translator">Translator</option>
                    <option value="Desain">Desain Grafis / Media</option>
                    <option value="Admin">Admin Toko / Medsos</option>
                    <option value="Les Privat">Les Privat / Pengajar</option>
                    <option value="Freelance">Freelance Umum</option>
                    <option value="Online">Online / WFH</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Judul Pekerjaan *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Admin Toko Sembako Paruh Waktu"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Gaji / Honor Bulanan (EGP) *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: 3000 EGP / bln"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Lokasi Kerja *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Nasr City, Cairo"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">WhatsApp Kontak Penyedia *</label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: +201011223344"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Deskripsi Tugas Pekerjaan *</label>
                <textarea
                  required
                  placeholder="Ceritakan detail deskripsi pekerjaan, jam kerja harian, dan apa saja tugas utama pelamar."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Daftar Persyaratan (Satu baris per syarat)</label>
                <textarea
                  placeholder="Contoh:&#10;Mahasiswi tingkat 2 Al-Azhar&#10;Bisa mengoperasikan laptop dasar&#10;Ramah dan jujur"
                  value={requirementsInput}
                  onChange={(e) => setRequirementsInput(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Posting Lowongan Pekerjaan
              </button>
            </form>
          </div>
        </div>
      )}

      {/* APPLY FLOW MODAL */}
      {activeApplyJob && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-sm font-bold text-slate-100">
                Lamar Lowongan Kerja
              </h3>
              <button 
                onClick={closeApplyFlow}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!appliedSuccess ? (
              <form onSubmit={handleApplySubmit} className="p-6 space-y-4">
                
                {/* Job snippet banner */}
                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-850">
                  <h4 className="text-xs font-bold text-slate-200">{activeApplyJob.title}</h4>
                  <p className="text-[10px] text-amber-400 font-semibold mt-0.5">{activeApplyJob.companyName} • {activeApplyJob.salary}</p>
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap Anda *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Syarifuddin"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Fakultas / Jurusan & Tingkat Kuliah *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ushuluddin - Tafsir Tingkat 3"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Mengapa Anda Tertarik? (Pesan Pengantar)</label>
                  <textarea
                    placeholder="Sebutkan pengalaman singkat Anda atau kelebihan Anda yang relevan."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                  ></textarea>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] text-slate-400 leading-relaxed flex items-center space-x-1.5">
                  <Paperclip className="w-4 h-4 text-slate-500" />
                  <span>Sistem akan mengemas surat lamaran Anda ke dalam format pesan WhatsApp siap kirim ke pihak rekruter.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
                >
                  Kirim Lamaran Pekerjaan
                </button>
              </form>
            ) : (
              <div className="p-6 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-xl">
                  ✓
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-100">Lamaran Siap Dikirim!</h4>
                  <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                    Kami telah menyusun pesan lamaran pekerjaan Anda untuk posisi <strong className="text-slate-200">{activeApplyJob.title}</strong> secara profesional.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={closeApplyFlow}
                    className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Tutup
                  </button>
                  <a
                    href={`https://wa.me/${activeApplyJob.contactNumber.replace(/[^0-9]/g, '')}?text=${getWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <span>Kirim Lewat WA</span>
                    <Send className="w-3.5 h-3.5 text-slate-950" />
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
