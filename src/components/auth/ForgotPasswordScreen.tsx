import React, { useState } from 'react';
import { Mail, ChevronLeft, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordScreenProps {
  onNavigate: (screen: 'login') => void;
}

export default function ForgotPasswordScreen({ onNavigate }: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col pt-8 px-6 pb-6 relative overflow-hidden">
      <button 
        onClick={() => onNavigate('login')}
        className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800 text-slate-400 hover:text-white transition-colors mb-8 relative z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="w-full max-w-md mx-auto relative z-10">
        {!isSubmitted ? (
          <>
            <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Lupa Password?</h2>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Jangan khawatir! Masukkan email atau nomor telepon yang terdaftar, dan kami akan mengirimkan instruksi untuk mereset password Anda.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Email / Nomor Telepon</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="nama@email.com atau +201..."
                  />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5 transition-all duration-200"
              >
                {isLoading ? 'Mengirim...' : 'Kirim Link Reset'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Cek Inbox Anda</h2>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Kami telah mengirimkan instruksi pemulihan password ke <br/>
              <strong className="text-slate-200">{email}</strong>
            </p>
            <button
              onClick={() => onNavigate('login')}
              className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all duration-200"
            >
              Kembali ke Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
