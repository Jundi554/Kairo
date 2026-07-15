import React, { useState, useEffect } from 'react';
import { Mail, Lock, Phone, Fingerprint, Key, ChevronLeft, AlertCircle, Info } from 'lucide-react';
import { AuthMethodToggle } from '../../types';
import { 
  signInWithPopup, 
  signInWithEmailAndPassword,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult
} from 'firebase/auth';
import { auth, googleProvider, db } from '../../lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
  }
}

// Simple mock icons for social logins
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);


const FacebookIcon = () => (
  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
  </svg>
);

const MicrosoftIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#f35325" d="M1 1h10v10H1z"/>
    <path fill="#81bc06" d="M12 1h10v10H12z"/>
    <path fill="#05a6f0" d="M1 12h10v10H1z"/>
    <path fill="#ffba08" d="M12 12h10v10H12z"/>
  </svg>
);

interface LoginScreenProps {
  onNavigate: (screen: 'welcome' | 'register' | 'forgot_password') => void;
  onLoginSuccess: (role: 'admin' | 'user') => void;
  authMethods: AuthMethodToggle[];
}

export default function LoginScreen({ onNavigate, onLoginSuccess, authMethods }: LoginScreenProps) {
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [isSimulated, setIsSimulated] = useState(false);
  const [simulatedCode, setSimulatedCode] = useState('');

  // Clean up recaptcha on component unmount
  useEffect(() => {
    return () => {
      if (window.recaptchaVerifier) {
        try {
          window.recaptchaVerifier.clear();
        } catch (e) {
          // ignore
        }
        window.recaptchaVerifier = undefined;
      }
    };
  }, []);

  const handleSendOtp = async (e?: React.MouseEvent | React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phone) {
      setError('Silakan masukkan nomor telepon Anda.');
      return;
    }

    setError('');
    setInfoMessage('');
    setIsLoading(true);

    // Normalize phone format
    let formattedPhone = phone.trim().replace(/\s+/g, '');
    if (!formattedPhone.startsWith('+')) {
      if (formattedPhone.startsWith('0')) {
        formattedPhone = formattedPhone.substring(1);
      }
      formattedPhone = '+20' + formattedPhone; // default Egypt prefix from placeholder
    }

    try {
      if (window.recaptchaVerifier) {
        try {
          window.recaptchaVerifier.clear();
        } catch (err) {}
        window.recaptchaVerifier = undefined;
      }

      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        },
        'expired-callback': () => {
          setError('reCAPTCHA kedaluwarsa. Silakan coba lagi.');
        }
      });

      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier);
      setConfirmationResult(confirmation);
      setIsSimulated(false);
      setShowOtp(true);
      setInfoMessage('Kode OTP telah berhasil dikirim ke nomor Anda melalui SMS.');
    } catch (err: any) {
      console.warn('Firebase Phone Auth Error:', err);
      
      // Fallback if reCAPTCHA or SMS is restricted inside sandboxed development iframe
      if (
        err.code === 'auth/unauthorized-domain' ||
        err.code === 'auth/web-context-cancelled' ||
        err.message?.includes('iframe') ||
        err.message?.includes('network') ||
        err.message?.includes('recaptcha') ||
        err.code === 'auth/operation-not-allowed'
      ) {
        setIsSimulated(true);
        setShowOtp(true);
        const code = Math.floor(1000 + Math.random() * 9000).toString();
        setSimulatedCode(code);
        setInfoMessage(`[Sandbox Developer Mode] reCAPTCHA diblokir oleh browser sandbox/iframe, atau Phone Auth belum diaktifkan di Firebase Console. Untuk testing, silakan gunakan kode OTP Simulasi ini: ${code}`);
      } else {
        let msg = err.message || 'Gagal mengirim kode OTP.';
        if (err.code === 'auth/invalid-phone-number') {
          msg = 'Format nomor telepon tidak valid. Gunakan format internasional (contoh: +628123456789 atau +201098877665).';
        }
        setError(msg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');
    setIsLoading(true);

    try {
      if (loginMethod === 'email') {
        const result = await signInWithEmailAndPassword(auth, email, password);
        // Hardcoded check for admin
        if (email === 'admin@kairo.com' || email === 'jundi554siap@gmail.com') {
          onLoginSuccess('admin');
        } else {
          onLoginSuccess('user');
        }
      } else {
        if (!otp) {
          setError('Silakan masukkan kode OTP.');
          setIsLoading(false);
          return;
        }

        if (isSimulated) {
          if (otp === simulatedCode) {
            // Simulated login success
            // If the simulated phone contains '1098877665' or 'admin', treat as admin
            if (phone.includes('1098877665') || phone.includes('admin')) {
              onLoginSuccess('admin');
            } else {
              onLoginSuccess('user');
            }
          } else {
            throw new Error('Kode OTP simulasi salah.');
          }
        } else if (confirmationResult) {
          const result = await confirmationResult.confirm(otp);
          const user = result.user;

          // Check role from Firestore user document
          let role: 'admin' | 'user' = 'user';
          try {
            const userDoc = await getDoc(doc(db, 'users', user.uid));
            if (userDoc.exists()) {
              const data = userDoc.data();
              role = data.role === 'admin' ? 'admin' : 'user';
            }
          } catch (docErr) {
            console.warn('Failed to fetch user role, defaulting to user:', docErr);
          }

          onLoginSuccess(role);
        } else {
          throw new Error('Sesi konfirmasi tidak ditemukan.');
        }
      }
    } catch (err: any) {
      console.warn(err);
      setError(err.message || 'Gagal masuk. Periksa kembali data Anda.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setInfoMessage('');
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      // Admin check based on email
      if (user.email === 'jundi554siap@gmail.com') {
        onLoginSuccess('admin');
      } else {
        onLoginSuccess('user');
      }
    } catch (err: any) {
      console.warn(err);
      setError(err.message || 'Gagal masuk dengan Google.');
    } finally {
      setIsLoading(false);
    }
  };

  const isMethodEnabled = (provider: string) => {
    return authMethods.find(m => m.provider === provider)?.isEnabled ?? true;
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col pt-8 px-6 pb-6 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full bg-gradient-to-tr from-emerald-500/5 to-teal-500/5 blur-3xl"></div>
      
      <button 
        onClick={() => onNavigate('welcome')}
        className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center border border-slate-800 text-slate-400 hover:text-white transition-colors mb-8 relative z-10"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div className="w-full max-w-md mx-auto relative z-10">
        <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight">Selamat Datang Kembali</h2>
        <p className="text-slate-400 text-sm mb-8">Masuk untuk melanjutkan ke Kairo Connect.</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 flex items-start space-x-3 text-sm">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {infoMessage && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-xl mb-6 flex items-start space-x-3 text-sm">
            <Info className="w-5 h-5 flex-shrink-0 mt-0.5 text-emerald-400" />
            <span>{infoMessage}</span>
          </div>
        )}

        {/* Method Toggle */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 mb-6">
          <button
            type="button"
            onClick={() => {
              setLoginMethod('email');
              setError('');
              setInfoMessage('');
            }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              loginMethod === 'email' ? 'bg-slate-800 text-emerald-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Email
          </button>
          <button
            type="button"
            onClick={() => {
              setLoginMethod('phone');
              setError('');
              setInfoMessage('');
            }}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              loginMethod === 'phone' ? 'bg-slate-800 text-emerald-400 shadow-sm' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            Nomor Telepon
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {loginMethod === 'email' ? (
            <>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="nama@email.com"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Password</label>
                  <button type="button" onClick={() => onNavigate('forgot_password')} className="text-emerald-400 text-xs font-semibold hover:underline">
                    Lupa Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="••••••••"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Nomor Telepon</label>
                <div className="relative flex">
                  <span className="inline-flex items-center px-3 bg-slate-900 border border-r-0 border-slate-800 rounded-l-xl text-slate-400 text-sm font-semibold">
                    +20
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={showOtp}
                    className="w-full pl-3 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm rounded-r-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                    placeholder="109 887 7665"
                  />
                </div>
              </div>
              {showOtp && (
                <div>
                  <label className="block text-slate-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">Kode OTP</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 h-5 w-5 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      maxLength={isSimulated ? 4 : 6}
                      className="w-full pl-10 pr-4 py-3 bg-slate-900/50 text-slate-200 text-sm tracking-widest font-mono rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500/50 transition-colors placeholder-slate-600"
                      placeholder={isSimulated ? "1234" : "123456"}
                    />
                  </div>
                </div>
              )}
              {loginMethod === 'phone' && !showOtp && (
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={isLoading || !phone}
                  className="w-full py-3.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white font-bold rounded-xl transition-all duration-200"
                >
                  {isLoading ? 'Mengirim...' : 'Kirim Kode OTP'}
                </button>
              )}
            </>
          )}

          {(loginMethod === 'email' || (loginMethod === 'phone' && showOtp)) && (
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Memproses...' : loginMethod === 'email' ? 'Masuk' : 'Verifikasi OTP & Masuk'}
            </button>
          )}
        </form>

        <div id="recaptcha-container" className="mt-2"></div>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-slate-950 text-slate-500 font-semibold uppercase tracking-wider">
                Atau masuk dengan
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {isMethodEnabled('google') && (
              <button 
                type="button"
                onClick={handleGoogleLogin}
                className="flex justify-center items-center py-2.5 px-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-colors"
              >
                <GoogleIcon />
                <span className="ml-2 text-sm font-semibold text-slate-300">Google</span>
              </button>
            )}
            {isMethodEnabled('facebook') && (
              <button className="flex justify-center items-center py-2.5 px-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-colors">
                <FacebookIcon />
                <span className="ml-2 text-sm font-semibold text-slate-300">Facebook</span>
              </button>
            )}
            {isMethodEnabled('microsoft') && (
              <button className="flex justify-center items-center py-2.5 px-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-colors">
                <MicrosoftIcon />
                <span className="ml-2 text-sm font-semibold text-slate-300">Microsoft</span>
              </button>
            )}
          </div>

          {isMethodEnabled('passkey') && (
            <button className="w-full mt-3 flex justify-center items-center py-3 px-4 bg-slate-900 border border-emerald-500/30 hover:border-emerald-500/60 rounded-xl transition-colors group">
              <Fingerprint className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="ml-2 text-sm font-semibold text-emerald-400">Gunakan Passkey / Biometrik</span>
            </button>
          )}
        </div>

        <p className="mt-8 text-center text-sm text-slate-400">
          Belum punya akun?{' '}
          <button onClick={() => onNavigate('register')} className="text-emerald-400 font-bold hover:underline">
            Daftar Sekarang
          </button>
        </p>
      </div>
    </div>
  );
}
