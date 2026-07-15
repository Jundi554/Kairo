import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onNavigate: (screen: 'login' | 'register') => void;
}

export default function WelcomeScreen({ onNavigate }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full bg-gradient-to-tr from-emerald-500/10 to-teal-500/10 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        {/* Logo */}
        <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-4 rounded-3xl shadow-2xl shadow-emerald-500/20 mb-8 transform hover:scale-105 transition-transform duration-300">
          <ShieldCheck className="w-16 h-16 text-slate-950" />
        </div>

        {/* App Info */}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4 text-center">
          Kairo <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Connect</span>
        </h1>
        <p className="text-slate-400 text-center text-sm md:text-base mb-10 max-w-sm leading-relaxed">
          Satu aplikasi untuk semua kebutuhan mahasiswa Indonesia di Mesir. Temukan bagasi, apartemen, forum, dan lainnya secara instan.
        </p>

        {/* Action Buttons */}
        <div className="w-full space-y-4">
          <button
            onClick={() => onNavigate('login')}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold rounded-2xl shadow-lg shadow-emerald-500/20 transform hover:-translate-y-1 transition-all duration-200 flex justify-center items-center space-x-2"
          >
            <span>Masuk ke Akun</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('register')}
            className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold rounded-2xl transition-all duration-200 shadow-sm"
          >
            Daftar Akun Baru
          </button>
        </div>
        
        <p className="mt-8 text-xs text-slate-600 text-center">
          Dengan melanjutkan, Anda menyetujui <br />
          <a href="#" className="text-emerald-500 hover:underline">Syarat & Ketentuan</a> serta <a href="#" className="text-emerald-500 hover:underline">Kebijakan Privasi</a> kami.
        </p>
      </div>
    </div>
  );
}
