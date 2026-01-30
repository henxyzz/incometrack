
import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import { Eye, EyeOff, Lock, Mail, Loader2 } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (user: User, token: string) => void;
  onToggle: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess, onToggle }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        onLoginSuccess(data.user, data.token);
      } else {
        setError(data.message || 'Email atau password salah.');
      }
    } catch (err) {
      setError('Gagal koneksi! Pastikan Node.js (backend/server.ts) sudah dijalankan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 transition-all duration-500">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 transition-all">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-6 shadow-xl animate-bounce-subtle">
            F
          </div>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">FinTrack Pro</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium">Monitoring Jajan Jadi Lebih Mudah</p>
        </div>
        
        {error && (
          <div className="bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 p-4 rounded-2xl text-sm font-semibold border border-rose-100 dark:border-rose-900/30 animate-shake">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative group">
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-1.5 transition-colors group-focus-within:text-indigo-600">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-indigo-500 transition-colors" size={18} />
                <input
                  type="email"
                  required
                  className="w-full pl-11 pr-4 py-4 border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm font-medium"
                  placeholder="user@test.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="relative group">
              <label className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 mb-1.5 transition-colors group-focus-within:text-indigo-600">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-600 group-focus-within:text-indigo-500 transition-colors" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pl-11 pr-12 py-4 border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-800 transition-all text-sm font-medium"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
                >
                  <div className="relative w-5 h-5 flex items-center justify-center">
                    <div className={`absolute transition-all duration-300 transform ${showPassword ? 'opacity-0 scale-50 rotate-45' : 'opacity-100 scale-100 rotate-0'}`}>
                      <Eye size={20} />
                    </div>
                    <div className={`absolute transition-all duration-300 transform ${showPassword ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-45'}`}>
                      <EyeOff size={20} />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center py-4 px-4 border border-transparent text-sm font-bold rounded-2xl text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100 dark:shadow-none transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading && <Loader2 className="animate-spin mr-2" size={20} />}
            {loading ? 'Menghubungkan...' : 'Masuk Sekarang'}
          </button>
        </form>
        
        <div className="text-center pt-2">
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Belum punya akun?{' '}
            <button onClick={onToggle} className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
              Daftar Sekarang
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
