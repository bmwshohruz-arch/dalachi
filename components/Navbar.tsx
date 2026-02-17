
import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, LogIn, ShoppingBag, Headphones } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Role } from '../types';

interface NavbarProps {
  currentRole: Role;
  setRole: (role: Role) => void;
  cartCount: number;
  onSearch: (q: string) => void;
  lang: 'uz' | 'ru';
  setLang: (l: 'uz' | 'ru') => void;
  isAuthenticated: boolean;
  onOpenLogin: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentRole, 
  setRole, 
  cartCount, 
  onSearch, 
  lang, 
  setLang,
  isAuthenticated,
  onOpenLogin,
  onLogout
}) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState('');

  const roles = [
    { id: 'buyer', label: 'Harid qilish', icon: ShoppingBag, color: 'emerald' },
    { id: 'support', label: 'Yordam markazi', icon: Headphones, color: 'blue' }
  ];

  const handleSearchChange = (val: string) => {
    setLocalQuery(val);
    onSearch(val);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localQuery);
  };

  const handleProfileClick = () => {
    if (isAuthenticated) {
      navigate('/profile');
    } else {
      onOpenLogin();
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm transition-colors duration-300">
      {/* Top Role Switcher Bar */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex overflow-x-auto hide-scrollbar">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => {
                setRole(role.id as Role);
                navigate(role.id === 'buyer' ? '/' : `/${role.id}`);
              }}
              className={`flex items-center gap-2 px-6 py-2.5 text-xs font-black tracking-wider uppercase transition-all border-b-2 whitespace-nowrap ${
                currentRole === role.id 
                ? 'border-emerald-500 text-emerald-600 bg-white' 
                : 'border-transparent text-gray-400 hover:text-gray-600 hover:bg-gray-100'
              }`}
            >
              <role.icon className={`w-3.5 h-3.5 ${currentRole === role.id ? 'text-emerald-500' : 'text-gray-400'}`} />
              {role.label}
            </button>
          ))}
          <div className="ml-auto flex items-center pr-2">
            <button 
              onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')} 
              className="px-4 py-1.5 text-[10px] font-black text-gray-400 hover:text-emerald-500 transition-colors uppercase"
            >
              {lang}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar Row */}
      <div className="max-w-7xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 cursor-pointer shrink-0 group" onClick={() => navigate('/')}>
          <div className="w-10 h-10 sm:w-11 sm:h-11 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-lg shadow-emerald-100 group-hover:scale-105 transition-transform">
            D
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base sm:text-xl font-black text-gray-900 tracking-tight">Dalachi</span>
            <span className="text-[9px] sm:text-[10px] font-bold text-emerald-500 uppercase tracking-[0.1em]">Bozori</span>
          </div>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-2xl relative hidden sm:flex items-center">
          <div className="relative flex-1 group">
            <input 
              type="text" 
              value={localQuery}
              placeholder={lang === 'uz' ? "Mahsulot qidirish..." : "Поиск товаров..."}
              className="w-full bg-gray-100 border-2 border-transparent group-focus-within:border-emerald-500 group-focus-within:bg-white rounded-l-2xl py-3 pl-11 pr-4 outline-none transition-all font-bold text-sm h-[48px]"
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
          </div>
          <button 
            type="submit"
            className="bg-[#facc15] hover:bg-yellow-500 text-gray-900 px-8 h-[48px] rounded-r-2xl font-black text-xs uppercase tracking-widest transition-colors border-y-2 border-r-2 border-transparent"
          >
            Qidirish
          </button>
        </form>

        <div className="flex items-center gap-2 sm:gap-5 shrink-0">
          <div className="relative cursor-pointer group p-2 hover:bg-gray-100 rounded-xl transition-all" onClick={() => navigate('/cart')}>
            <ShoppingCart className="w-6 h-6 text-gray-700 group-hover:text-emerald-600" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-yellow-400 text-brown-900 text-[10px] font-black px-1.5 py-0.5 rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </div>

          {!isAuthenticated ? (
            <button 
              onClick={onOpenLogin}
              className="bg-emerald-600 text-white font-black px-4 sm:px-6 py-2.5 rounded-2xl flex items-center gap-2 hover:bg-emerald-700 transition-all active:scale-95 shadow-xl shadow-emerald-100 text-sm"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">Kirish</span>
            </button>
          ) : (
            <div 
              onClick={handleProfileClick}
              className="flex items-center gap-3 border-l pl-4 border-gray-100 cursor-pointer group"
            >
               <div className="hidden md:block text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase leading-none mb-1 group-hover:text-emerald-500 transition-colors">Hisobim</p>
                  <p className="text-xs font-bold text-gray-900 leading-none capitalize">Profil</p>
               </div>
               <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-all shadow-sm">
                <User className="w-6 h-6" />
              </div>
            </div>
          )}

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
      
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-2xl animate-in slide-in-from-top fixed inset-x-0 z-[60]">
          {isAuthenticated ? (
            <>
              <button 
                onClick={() => { navigate('/profile'); setIsMenuOpen(false); }}
                className="w-full text-left py-4 px-4 bg-gray-50 rounded-2xl font-bold text-gray-700"
              >
                Mening profilim
              </button>
              <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="w-full py-4 text-center text-red-500 font-black tracking-widest bg-red-50 rounded-2xl">CHIQISH</button>
            </>
          ) : (
            <button 
              onClick={() => { onOpenLogin(); setIsMenuOpen(false); }}
              className="w-full bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-emerald-100"
            >
              TIZIMGA KIRISH
            </button>
          )}
        </div>
      )}
    </nav>
  );
};
