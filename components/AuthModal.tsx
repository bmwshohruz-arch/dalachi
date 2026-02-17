
import React, { useState } from 'react';
import { X, Phone, ShieldCheck, User, MapPin } from 'lucide-react';
import { supabase } from '../services/supabase';
import { REGIONS } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [step, setStep] = useState<'phone' | 'profile'>('phone');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [region, setRegion] = useState(REGIONS[0]);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Supabase Auth logic would go here, for demo we switch to profile
    setTimeout(() => {
      setLoading(false);
      setStep('profile');
    }, 1000);
  };

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Create Profile in Supabase
    // Note: In real app, first use supabase.auth.signUp
    // Here we simulate profile creation
    const { error } = await supabase.from('profiles').upsert([{
      phone: phone,
      name: name,
      region: region,
      role: 'buyer'
    }]);

    if (!error) {
      onLoginSuccess();
      onClose();
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-6 right-6 p-2"><X className="w-5 h-5 text-gray-400" /></button>
        <h2 className="text-2xl font-black text-center mb-8">{step === 'phone' ? 'Xush kelibsiz!' : 'Ma\'lumotlar'}</h2>
        
        {step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-gray-400">+998</span>
              <input autoFocus type="tel" maxLength={9} required placeholder="90 123 45 67" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-gray-50 rounded-2xl py-5 pl-20 pr-5 outline-none font-black text-lg" />
            </div>
            <button disabled={loading} className="w-full bg-emerald-500 text-white font-black py-5 rounded-2xl shadow-xl uppercase tracking-widest text-xs">
              DAVOM ETISH
            </button>
          </form>
        ) : (
          <form onSubmit={handleProfileSubmit} className="space-y-4">
             <input required value={name} onChange={e => setName(e.target.value)} placeholder="Ism familiya" className="w-full bg-gray-50 rounded-2xl p-4 font-bold outline-none" />
             <select value={region} onChange={e => setRegion(e.target.value)} className="w-full bg-gray-50 rounded-2xl p-4 font-bold outline-none appearance-none">
                {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
             </select>
             <button disabled={loading} className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl uppercase tracking-widest text-xs">
              RO'YXATDAN O'TISH
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
