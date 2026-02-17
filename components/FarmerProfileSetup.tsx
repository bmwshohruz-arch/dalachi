
import React, { useState, useMemo } from 'react';
import { MapPin, Phone, User, ArrowRight, CheckCircle2, Tractor, Building2, Home, Edit3 } from 'lucide-react';
import { FarmerProfile, REGIONS } from '../types';
import { LOCATION_HIERARCHY } from '../constants';

interface FarmerProfileSetupProps {
  onComplete: (profile: FarmerProfile) => void;
  initialPhone?: string;
}

export const FarmerProfileSetup: React.FC<FarmerProfileSetupProps> = ({ onComplete, initialPhone = '' }) => {
  const [profile, setProfile] = useState<FarmerProfile>({
    name: '',
    farmName: 'Mening Xo\'jaligim',
    region: REGIONS[0],
    district: '',
    neighborhood: '',
    phone: initialPhone,
    isCompleted: false
  });

  const [customDistrict, setCustomDistrict] = useState('');
  const [customNeighborhood, setCustomNeighborhood] = useState('');

  // Calculate districts with "Boshqa" option
  const districts = useMemo(() => {
    const list = Object.keys(LOCATION_HIERARCHY[profile.region] || {});
    const final = [...list, 'Boshqa...'];
    if (!profile.district && final.length > 0) {
      setProfile(prev => ({ ...prev, district: final[0] }));
    }
    return final;
  }, [profile.region]);

  // Calculate neighborhoods with "Boshqa" option
  const neighborhoods = useMemo(() => {
    if (profile.district === 'Boshqa...') return ['Boshqa...'];
    const list = LOCATION_HIERARCHY[profile.region]?.[profile.district] || [];
    const final = [...list, 'Boshqa...'];
    if (!profile.neighborhood && final.length > 0) {
      setProfile(prev => ({ ...prev, neighborhood: final[0] }));
    }
    return final;
  }, [profile.region, profile.district]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalDistrict = profile.district === 'Boshqa...' ? customDistrict : profile.district;
    const finalNeighborhood = profile.neighborhood === 'Boshqa...' ? customNeighborhood : profile.neighborhood;

    onComplete({ 
      ...profile, 
      district: finalDistrict,
      neighborhood: finalNeighborhood,
      isCompleted: true 
    });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in duration-500">
        <div className="bg-emerald-600 p-8 text-white text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Tractor className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black">Sotuvni boshlash</h2>
          <p className="text-emerald-100 text-sm mt-1">Sotuvchi sifatida ro'yxatdan o'ting va daromad qiling!</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Ism va Familiya</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500 group-focus-within:text-emerald-600 transition-colors" />
                <input 
                  required
                  type="text" 
                  value={profile.name}
                  onChange={e => setProfile({...profile, name: e.target.value})}
                  placeholder="Masalan: Azamat Abdullayev"
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-emerald-500 font-bold transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Viloyat</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500 pointer-events-none" />
                <select 
                  value={profile.region}
                  onChange={e => {
                    const reg = e.target.value;
                    setProfile({...profile, region: reg, district: '', neighborhood: ''});
                  }}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-10 outline-none focus:ring-2 focus:ring-emerald-500 font-bold appearance-none cursor-pointer transition-all"
                >
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Tuman</label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500 pointer-events-none" />
                <select 
                  value={profile.district}
                  onChange={e => setProfile({...profile, district: e.target.value, neighborhood: ''})}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-10 outline-none focus:ring-2 focus:ring-emerald-500 font-bold appearance-none cursor-pointer transition-all"
                >
                  {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>

            {profile.district === 'Boshqa...' && (
              <div className="animate-in slide-in-from-top-2">
                <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest ml-1 mb-2 block">Tuman nomini kiriting</label>
                <div className="relative">
                  <Edit3 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  <input required value={customDistrict} onChange={e => setCustomDistrict(e.target.value)} placeholder="Tuman nomi..." className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
            )}

            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Mahalla</label>
              <div className="relative">
                <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-500 pointer-events-none" />
                <select 
                  value={profile.neighborhood}
                  onChange={e => setProfile({...profile, neighborhood: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-10 outline-none focus:ring-2 focus:ring-emerald-500 font-bold appearance-none cursor-pointer transition-all"
                >
                  {neighborhoods.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>

            {profile.neighborhood === 'Boshqa...' && (
              <div className="animate-in slide-in-from-top-2">
                <label className="text-[10px] font-black text-emerald-600 uppercase tracking-widest ml-1 mb-2 block">Mahalla nomini kiriting</label>
                <div className="relative">
                  <Edit3 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                  <input required value={customNeighborhood} onChange={e => setCustomNeighborhood(e.target.value)} placeholder="Mahalla nomi..." className="w-full bg-emerald-50/50 border border-emerald-100 rounded-2xl py-4 pl-12 pr-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
                </div>
              </div>
            )}
          </div>

          <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-[11px] text-emerald-800 font-medium leading-relaxed">
              Siz tanlagan hudud xaridorlarga mahsulotingizni topishda yordam beradi.
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-emerald-100 flex items-center justify-center gap-3 hover:bg-emerald-700 transition-all active:scale-95 uppercase tracking-widest text-sm"
          >
            SOTUVNI BOSHLASH <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
