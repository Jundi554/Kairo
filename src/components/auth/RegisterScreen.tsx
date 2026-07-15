import React, { useState } from 'react';
import { Mail, Lock, Phone, User, MapPin, ChevronLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../lib/firebase';

interface RegisterScreenProps {
  onNavigate: (screen: 'welcome' | 'login') => void;
  onRegisterSuccess: () => void;
}

// Simple mock icons for social logins
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

export default function RegisterScreen({ onNavigate, onRegisterSuccess }: RegisterScreenProps) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) setStep(2);
    else {
      setIsLoading(true);
      setError('');
      setTimeout(() => {
        setIsLoading(false);
        onRegisterSuccess();
      }, 1500);
    }
  };

  const handleGoogleRegister = async () => {
    setError('');
    setIsLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      onRegisterSuccess();
    } catch (err: any) {
      console.warn(err);
      setError(err.message || 'Gagal mendaftar dengan Google.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col pt-8 px-6 pb-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 -mt-20 -ml-20 w-80 h-80 rounded-full bg-gradient-to-br from-indigo-500/10 to-purple-500/5 blur-3xl"></div>
      
      <button 
        onClick={() => step === 2 ? setStep(1) : onNavigate('welcome')}
        className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800 text-slate-400 hover:text-white transition-colors mb-6 relative z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="w-full max-w-md mx-auto relative z-10">
        <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Buat Akun Baru</h2>
        <p className="text-slate-400 text-sm mb-6">Bergabung dengan komunitas mahasiswa Indonesia di Kairo.</p>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
            <p className="text-xs text-rose-200 font-medium">{error}</p>
          </div>
        )}

        {/* Progress Bar */}
        <div className="flex space-x-2 mb-8">
          <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? 'bg-emerald-500' : 'bg-slate-800'}`}></div>
          <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? 'bg-emerald-500' : 'bg-slate-800'}`}></div>
        </div>

        <form onSubmit={handleNext} className="space-y-4">
          {step === 1 ? (
            <>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="text"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="Contoh: Ahmad Fauzi"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Username</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-slate-500 font-semibold">@</span>
                  <input
                    type="text"
                    required
                    className="w-full pl-9 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="ahmadfauzi"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="email"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 mt-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all duration-200 flex justify-center items-center space-x-2"
              >
                <span>Lanjutkan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-800"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-950 px-4 text-slate-500 font-medium tracking-widest">Atau daftar dengan</span>
                </div>
              </div>

              <button 
                type="button"
                onClick={handleGoogleRegister}
                disabled={isLoading}
                className="w-full flex justify-center items-center py-3.5 px-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-all hover:bg-slate-800/80 active:scale-[0.98]"
              >
                <GoogleIcon />
                <span className="ml-3 text-sm font-bold text-slate-200">Google Account</span>
              </button>
            </>
          ) : (
            <>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Nomor Telepon (Mesir/Indo)</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="tel"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="+20 109 887 7665"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Negara Asal</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <select required className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors appearance-none">
                    <option value="ID">Indonesia</option>
                    <option value="MY">Malaysia</option>
                    <option value="SG">Singapura</option>
                    <option value="BN">Brunei Darussalam</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="password"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="Min. 8 karakter"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5 transition-all duration-200"
              >
                {isLoading ? 'Membuat Akun...' : 'Daftar Sekarang'}
              </button>
            </>
          )}
        </form>

        {step === 1 && (
          <p className="mt-8 text-center text-sm text-slate-400">
            Sudah punya akun?{' '}
            <button onClick={() => onNavigate('login')} className="text-emerald-400 font-bold hover:underline">
              Masuk
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
