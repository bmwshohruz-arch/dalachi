
import React, { useState } from 'react';
import { X, Lock, User, ShieldAlert, ChevronRight, Loader2, Eye, EyeOff } from 'lucide-react';

interface AdminAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    // ADMIN CREDENTIALS UPDATED
    // Logins: Khuromov_Abror, Rahmatullayev_Shohruz
    // Password: dalachi
    setTimeout(() => {
      const validLogins = ['Khuromov_Abror', 'Rahmatullayev_Shohruz'];
      const validPassword = 'dalachi';

      if (validLogins.includes(login) && password === validPassword) {
        onSuccess();
        onClose();
        setLogin('');
        setPassword('');
        setShowPassword(false);
      } else {
        setError(true);
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] overflow-hidden shadow-2xl relative border border-gray-100">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X className="w-5 h-5 text-gray-400" />
        </button>

        <div className="p-10">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-[2rem] flex items-center justify-center mb-8 mx-auto shadow-inner">
            <Lock className="w-10 h-10" />
          </div>

          <h2 className="text-3xl font-black text-center text-gray-900 mb-2">Admin Kirish</h2>
          <p className="text-center text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-10">Platforma boshqaruvi</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Login</label>
              <div className="relative">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />
                <input 
                  autoFocus
                  required
                  type="text"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  className={`w-full bg-gray-50 border-2 rounded-2xl py-4 pl-14 pr-5 outline-none font-bold transition-all ${error ? 'border-red-100 bg-red-50 text-red-900' : 'border-transparent focus:border-emerald-500 bg-gray-50'}`}
                  placeholder="Login..."
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Parol</label>
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500" />
                <input 
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-gray-50 border-2 rounded-2xl py-4 pl-14 pr-14 outline-none font-bold transition-all ${error ? 'border-red-100 bg-red-50 text-red-900' : 'border-transparent focus:border-emerald-500 bg-gray-50'}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-500 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 animate-in slide-in-from-top-2">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <p className="text-xs font-black uppercase tracking-tight">Login yoki parol noto'g'ri!</p>
              </div>
            )}

            <button 
              disabled={loading}
              type="submit" 
              className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>KIRISH <ChevronRight className="w-4 h-4" /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
