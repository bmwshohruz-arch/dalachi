
import React from 'react';
import { Phone, Mail, Instagram, Facebook, MessageCircle, ArrowUpRight, Lock } from 'lucide-react';
import { Category } from '../types';
import { useNavigate } from 'react-router-dom';

interface FooterProps {
  onCategorySelect: (cat: Category) => void;
  onInfoClick: (title: string) => void;
  onAdminClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onCategorySelect, onInfoClick, onAdminClick }) => {
  const navigate = useNavigate();

  const handleCategoryClick = (cat: Category) => {
    navigate('/');
    onCategorySelect(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo and About */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-100">
                D
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-lg font-black text-black">Dalachi</span>
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-tighter">Uzbekistan</span>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              O'zbekistonning birinchi raqamli qishloq xo'jaligi bozori. Biz dehqon va xaridorlarni o'rtakashlarsiz birlashtiramiz.
            </p>
            <div className="flex items-center gap-3">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                <span className="sr-only">Instagram</span>
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                <span className="sr-only">Facebook</span>
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                <span className="sr-only">Telegram</span>
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6">Kategoriyalar</h4>
            <ul className="space-y-4">
              {Object.values(Category).map((cat) => (
                <li key={cat}>
                  <button 
                    onClick={() => handleCategoryClick(cat)}
                    className="text-sm text-gray-500 hover:text-emerald-600 font-bold flex items-center gap-2 group transition-colors"
                  >
                    <span className="w-1 h-1 bg-gray-300 rounded-full group-hover:bg-emerald-500 transition-colors"></span>
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6">Ma'lumot</h4>
            <ul className="space-y-4">
              {['Biz haqimizda', 'Foydalanish shartlari', 'Maxfiylik siyosati', 'Fermerlar uchun'].map((link) => (
                <li key={link}>
                  <button 
                    onClick={() => onInfoClick(link)}
                    className="text-sm text-gray-500 hover:text-emerald-600 font-bold flex items-center justify-between group w-full text-left"
                  >
                    {link}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest mb-6">Bog'lanish</h4>
            <div className="space-y-6">
              <a href="tel:+998712000000" className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase">Qo'llab-quvvatlash</p>
                  <p className="text-sm font-black text-gray-900">+998 71 200 00 00</p>
                </div>
              </a>
              <a href="mailto:info@dalachi.uz" className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase">Elektron pochta</p>
                  <p className="text-sm font-black text-gray-900">info@dalachi.uz</p>
                </div>
              </a>
              {/* Admin Panel Entry */}
              <button 
                onClick={onAdminClick}
                className="flex items-center gap-4 group mt-2 w-full text-left"
              >
                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-gray-900 group-hover:text-white transition-all">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase">Tizim</p>
                  <p className="text-sm font-black text-gray-900">Kirish</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-bold text-gray-400">
            © 2024 Dalachi Uzbekistan. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-6">
            <a href="https://payme.uz" target="_blank" rel="noopener noreferrer">
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Payme_logo.png" alt="Payme" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            </a>
            <a href="https://click.uz" target="_blank" rel="noopener noreferrer">
              <img src="https://click.uz/click/images/click-logo.png" alt="Click" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
