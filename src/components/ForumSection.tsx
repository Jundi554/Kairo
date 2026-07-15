import React, { useState, useEffect } from 'react';
import { ForumQuestion, ForumReply, UserProfile } from '../types';
import { 
  MessageSquare, 
  HelpCircle, 
  Eye, 
  CornerDownRight, 
  CheckCircle2, 
  Plus, 
  X, 
  Send,
  Search,
  User,
  Clock,
  Sparkles
} from 'lucide-react';

interface ForumSectionProps {
  questionsList: ForumQuestion[];
  onAddQuestion: (newQuestion: ForumQuestion) => void;
  onAddReply: (questionId: string, newReply: ForumReply) => void;
  userProfile?: UserProfile;
}

export default function ForumSection({ questionsList, onAddQuestion, onAddReply, userProfile }: ForumSectionProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(questionsList[0]?.id || null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states for New Question
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [category, setCategory] = useState('Umum');
  const [tagsInput, setTagsInput] = useState('');

  // Reply Form states
  const [replyContent, setReplyContent] = useState('');
  const [replyAuthorName, setReplyAuthorName] = useState('');

  // Prefill user details in the forum modal
  useEffect(() => {
    if (isModalOpen && userProfile) {
      if (!authorName) setAuthorName(userProfile.name || '');
    }
  }, [isModalOpen, userProfile]);

  // Always prefill reply name if available
  useEffect(() => {
    if (userProfile && !replyAuthorName) {
      setReplyAuthorName(userProfile.name || '');
    }
  }, [userProfile]);

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !authorName) {
      alert('Mohon isi nama, judul, dan isi pertanyaan!');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t !== '');

    const newQ: ForumQuestion = {
      id: `forum-${Date.now()}`,
      title,
      content,
      authorName,
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      category,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      replies: [],
      tags: tags.length > 0 ? tags : ['tanya', 'kairo'],
      views: 12
    };

    onAddQuestion(newQ);
    setExpandedQuestionId(newQ.id); // Expand the newly created question
    setIsModalOpen(false);

    // Reset fields
    setTitle('');
    setContent('');
    setAuthorName('');
    setCategory('Umum');
    setTagsInput('');
  };

  const handleCreateReply = (e: React.FormEvent, questionId: string) => {
    e.preventDefault();
    if (!replyContent || !replyAuthorName) {
      alert('Mohon isi nama Anda dan tulisan jawaban!');
      return;
    }

    const newReply: ForumReply = {
      id: `reply-${Date.now()}`,
      authorName: replyAuthorName,
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      content: replyContent,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isVerified: replyAuthorName.toLowerCase().includes('ustadz') || replyAuthorName.toLowerCase().includes('panitia') || replyAuthorName.toLowerCase().includes('ppi')
    };

    onAddReply(questionId, newReply);
    
    // Reset reply fields
    setReplyContent('');
    setReplyAuthorName('');
  };

  const filteredQuestions = questionsList.filter(q => {
    const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory;
    const matchesSearch = 
      q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-100 flex items-center space-x-2">
            <MessageSquare className="w-7 h-7 text-blue-400" />
            <span>Forum Komunitas Al-Azhar</span>
          </h2>
          <p className="text-slate-400 text-xs mt-1">Diskusikan, ajukan pertanyaan, dan berikan solusi seputar studi &amp; kehidupan harian di Mesir</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/10 flex items-center space-x-2 text-sm transition-transform hover:-translate-y-0.5"
          id="btn-tambah-forum"
        >
          <Plus className="w-4 h-4" />
          <span>Tanya Komunitas</span>
        </button>
      </div>

      {/* Categories Tabs & Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Category Tabs */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 w-full md:w-auto">
          {[
            { id: 'All', label: 'Semua Topik' },
            { id: 'Akademik', label: 'Akademik 📚' },
            { id: 'Bagasi', label: 'Bagasi 🧳' },
            { id: 'Apartemen', label: 'Flat 🏠' },
            { id: 'Umum', label: 'Umum 👥' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-1 md:flex-none px-4 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                selectedCategory === cat.id 
                  ? 'bg-slate-800 text-blue-400 shadow-sm border border-slate-750' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id={`filter-forum-${cat.id}`}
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
            placeholder="Cari kata kunci, cetak, kos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-slate-950 text-slate-200 text-xs rounded-xl border border-slate-850 focus:outline-none focus:border-blue-500/50 placeholder-slate-650"
          />
        </div>
      </div>

      {/* Main Forum Split view Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Questions Threads Feed List */}
        <div className="lg:col-span-5 space-y-4 max-h-[80vh] overflow-y-auto pr-1">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Daftar Pertanyaan Aktif</h3>
          {filteredQuestions.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 text-center py-12 rounded-2xl">
              <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h4 className="text-slate-300 font-bold">Diskusi Belum Ada</h4>
              <p className="text-slate-500 text-xs mt-1">Coba sesuaikan kata kunci atau buat pertanyaan baru pertama kali.</p>
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const isSelected = expandedQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  onClick={() => setExpandedQuestionId(q.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-500/5 border-blue-500/40 shadow-md'
                      : 'bg-slate-900 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                  id={`forum-thread-${q.id}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] bg-slate-950 text-slate-400 border border-slate-850 px-2 py-0.5 rounded font-semibold uppercase">
                      {q.category}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">{q.createdAt.split(' ')[0]}</span>
                  </div>

                  <h4 className={`text-xs font-bold ${isSelected ? 'text-blue-300' : 'text-slate-200'} line-clamp-2 leading-relaxed`}>
                    {q.title}
                  </h4>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {q.tags.map((tag, i) => (
                      <span key={i} className="text-[9px] text-slate-500 font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-900">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Info stats */}
                  <div className="flex items-center space-x-3 text-[10px] text-slate-500 mt-3 pt-2.5 border-t border-slate-850/40">
                    <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {q.authorName}</span>
                    <span>•</span>
                    <span className="flex items-center"><MessageSquare className="w-3 h-3 mr-1" /> {q.replies.length} Jawaban</span>
                    <span>•</span>
                    <span className="flex items-center"><Eye className="w-3 h-3 mr-1" /> {q.views} kali</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* RIGHT COLUMN: Selected Expanded Thread details & Replies */}
        <div className="lg:col-span-7">
          {(() => {
            const selectedQ = questionsList.find(q => q.id === expandedQuestionId);
            if (!selectedQ) {
              return (
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center text-slate-550 h-full flex flex-col items-center justify-center">
                  <MessageSquare className="w-12 h-12 text-slate-700 mb-2" />
                  <p className="text-xs">Pilih salah satu diskusi di sebelah kiri untuk melihat detail jawaban &amp; menanggapi.</p>
                </div>
              );
            }

            return (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-md" id="forum-detail-view">
                
                {/* Selected Question Header block */}
                <div className="pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3 mb-3">
                    <img
                      src={selectedQ.authorAvatar}
                      alt={selectedQ.authorName}
                      className="w-10 h-10 rounded-xl object-cover border border-slate-800"
                    />
                    <div>
                      <h3 className="text-xs font-bold text-slate-200 flex items-center space-x-1">
                        <span>{selectedQ.authorName}</span>
                      </h3>
                      <p className="text-[9px] text-slate-500 flex items-center mt-0.5">
                        <Clock className="w-3 h-3 mr-1" />
                        Ditanyakan: {selectedQ.createdAt}
                      </p>
                    </div>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-100 leading-snug">
                    {selectedQ.title}
                  </h3>
                  
                  <p className="text-slate-350 text-xs mt-3 leading-relaxed whitespace-pre-line bg-slate-950/40 p-4 rounded-xl border border-slate-900">
                    {selectedQ.content}
                  </p>
                </div>

                {/* Replies Thread list */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
                    <CornerDownRight className="w-4 h-4 text-blue-400 mr-1" />
                    <span>Jawaban Komunitas ({selectedQ.replies.length})</span>
                  </h4>

                  <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                    {selectedQ.replies.length === 0 ? (
                      <p className="text-xs text-slate-500 italic text-center py-6">Belum ada jawaban. Bantu {selectedQ.authorName} dengan memberikan tanggapan Anda!</p>
                    ) : (
                      selectedQ.replies.map((reply) => (
                        <div 
                          key={reply.id} 
                          className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                            reply.isVerified 
                              ? 'bg-emerald-950/15 border-emerald-500/20 text-slate-300' 
                              : 'bg-slate-950 border-slate-850 text-slate-400'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-2 pb-1.5 border-b border-slate-900/60">
                            <span className="font-bold text-slate-200 flex items-center">
                              {reply.authorName}
                              {reply.isVerified && (
                                <span className="ml-1.5 inline-flex items-center text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold uppercase tracking-widest">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-400 mr-0.5" /> Terverifikasi
                                </span>
                              )}
                            </span>
                            <span className="text-[9px] text-slate-500 font-mono">{reply.createdAt}</span>
                          </div>
                          <p className="whitespace-pre-line text-slate-300">
                            {reply.content}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Write a Reply Form */}
                <form onSubmit={(e) => handleCreateReply(e, selectedQ.id)} className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-3">
                  <h4 className="text-xs font-bold text-slate-300">Bantu Jawab</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Nama Anda (contoh: Muhammad)"
                      value={replyAuthorName}
                      onChange={(e) => setReplyAuthorName(e.target.value)}
                      className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                    />
                    <p className="text-[10px] text-slate-500 flex items-center">
                      * Tulis nama &ldquo;Ustadz&rdquo; / &ldquo;PPI&rdquo; untuk mensimulasikan lencana verifikasi.
                    </p>
                  </div>

                  <div className="relative">
                    <textarea
                      required
                      placeholder="Ketik jawaban atau tanggapan Anda yang solutif di sini..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 pr-12 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                    ></textarea>
                    <button
                      type="submit"
                      className="absolute right-3 bottom-3.5 p-1.5 bg-blue-500 hover:bg-blue-600 text-slate-950 rounded-xl transition-colors"
                      id={`btn-post-reply-${selectedQ.id}`}
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>

              </div>
            );
          })()}
        </div>

      </div>

      {/* CREATE FORUM THREAD MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <h3 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-blue-400" />
                <span>Ajukan Pertanyaan Baru</span>
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 hover:bg-slate-850 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateQuestion} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Nama Lengkap Penanya *</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Muhammad Ilham"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1">Kategori Topik *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none"
                  >
                    <option value="Umum">Umum</option>
                    <option value="Akademik">Akademik</option>
                    <option value="Bagasi">Bagasi</option>
                    <option value="Apartemen">Apartemen / Flat</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Judul Pertanyaan Singkat & Padat *</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Di mana tempat laundry baju syariah dekat Darasah?"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Tag Kunci (Pisahkan dengan koma)</label>
                <input
                  type="text"
                  placeholder="Contoh: laundry, darasah, kos, maba"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1">Isi Pertanyaan Lengkap *</label>
                <textarea
                  required
                  placeholder="Ceritakan detail pertanyaan Anda, misalnya budget yang dimiliki, patokan jalan, atau jenis bantuan yang diharapkan agar yang lain mudah menjawab."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-blue-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl text-xs tracking-wide shadow-md transition-colors"
              >
                Posting Pertanyaan Ke Forum
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
