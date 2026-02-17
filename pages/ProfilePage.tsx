
import React, { useState, useRef, useEffect } from 'react';
import { 
  User, 
  MapPin, 
  Phone, 
  Package, 
  ChevronRight, 
  LogOut, 
  ShoppingBag, 
  Clock, 
  CheckCircle2, 
  Map as MapIcon,
  Settings,
  ShieldCheck,
  Edit2,
  Camera,
  Save,
  X,
  RefreshCw,
  Navigation,
  Bell,
  Globe,
  Lock,
  Smartphone,
  Check,
  ChevronLeft,
  LogIn
} from 'lucide-react';
import { User as UserType, Order, REGIONS, UserLocation } from '../types';

interface ProfilePageProps {
  user: UserType | null;
  orders: Order[];
  onLogout: () => void;
  onUpdateUser: (data: Partial<UserType>) => void;
  lang: 'uz' | 'ru';
  setLang: (l: 'uz' | 'ru') => void;
  onOpenLogin?: () => void;
}

type ProfileTab = 'info' | 'orders' | 'settings' | 'security';

export const ProfilePage: React.FC<ProfilePageProps> = ({ 
  user, 
  orders, 
  onLogout, 
  onUpdateUser, 
  lang,
  setLang,
  onOpenLogin
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('info');
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editRegion, setEditRegion] = useState(user?.region || REGIONS[0]);
  const [editAvatar, setEditAvatar] = useState(user?.avatar || '');
  const [editLocation, setEditLocation] = useState<UserLocation | undefined>(user?.location);
  const [isLocating, setIsLocating] = useState(false);
  
  // Settings States
  const [notifications, setNotifications] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [saveStatus, setSaveStatus] = useState<boolean | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (saveStatus) {
      const timer = setTimeout(() => setSaveStatus(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [saveStatus]);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center animate-in fade-in flex flex-col items-center">
        <div className="w-24 h-24 bg-gray-100 rounded-[2.5rem] flex items-center justify-center mb-8 text-gray-300">
          <User className="w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-4">Profilga kirilmadi</h2>
        <p className="text-gray-500 mb-10 font-medium max-w-sm">Ma'lumotlaringizni ko'rish va buyurtmalarni boshqarish uchun tizimga kiring.</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onOpenLogin} 
            className="bg-emerald-500 text-white font-black px-12 py-5 rounded-2xl shadow-xl shadow-emerald-100 uppercase tracking-widest text-xs active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <LogIn className="w-5 h-5" /> Kirish
          </button>
          <button 
            onClick={() => window.location.hash = ''} 
            className="bg-gray-100 text-gray-600 font-black px-12 py-5 rounded-2xl uppercase tracking-widest text-xs active:scale-95 transition-all"
          >
            Asosiy sahifa
          </button>
        </div>
      </div>
    );
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setEditAvatar(result);
        onUpdateUser({ avatar: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
          setEditLocation(loc);
          onUpdateUser({ location: loc });
          setIsLocating(false);
          setSaveStatus(true);
        },
        () => {
          setIsLocating(false);
          alert("Joylashuvni aniqlash imkoni bo'lmadi. Iltimos, brauzer sozlamalarini tekshiring.");
        }
      );
    }
  };

  const handleSave = () => {
    onUpdateUser({
      name: editName,
      phone: editPhone,
      region: editRegion,
      avatar: editAvatar,
      location: editLocation
    });
    setIsEditing(false);
    setSaveStatus(true);
  };

  const myOrders = orders.filter(o => o.buyerId === user.phone || o.buyerId === user.name || o.buyerId === user.id);

  const menuItems = [
    { id: 'info', label: 'Profil ma\'lumotlari', icon: User, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 'orders', label: 'Buyurtmalar tarixi', icon: Package, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'settings', label: 'Ilova sozlamalari', icon: Settings, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 'security', label: 'Xavfsizlik', icon: ShieldCheck, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-16">
      <div className="grid lg:grid-cols-4 gap-8 md:gap-12">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-[3rem] border border-gray-100 shadow-sm sticky top-28 transition-colors duration-300">
            <div className="flex flex-col gap-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as ProfileTab)}
                  className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${
                    activeTab === item.id 
                    ? `${item.bg} ${item.color} shadow-sm` 
                    : 'text-gray-400 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110`} />
                    <span className="text-sm font-black whitespace-nowrap">{item.label}</span>
                  </div>
                  {activeTab === item.id && <ChevronRight className="w-4 h-4" />}
                </button>
              ))}
              <div className="h-px bg-gray-50 my-4"></div>
              <button 
                onClick={onLogout}
                className="w-full flex items-center gap-3 p-4 rounded-2xl text-red-400 hover:bg-red-50 hover:text-red-600 transition-all group"
              >
                <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                <span className="text-sm font-black uppercase tracking-widest">Chiqish</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          
          {/* Header mobile breadcrumb */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
             <button onClick={() => window.history.back()} className="p-2 bg-white rounded-xl shadow-sm border border-gray-100 transition-colors"><ChevronLeft className="w-5 h-5"/></button>
             <h1 className="text-xl font-black text-gray-900">{menuItems.find(m => m.id === activeTab)?.label}</h1>
          </div>

          {activeTab === 'info' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
               <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden transition-colors duration-300">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-30"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-10 items-start md:items-center">
                  <div className="relative group">
                    <div className="w-32 h-32 md:w-40 md:h-40 bg-emerald-500 text-white rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-emerald-100 overflow-hidden border-4 border-white">
                      {editAvatar || user.avatar ? (
                        <img src={editAvatar || user.avatar} className="w-full h-full object-cover" />
                      ) : (
                        <User className="w-16 h-16 md:w-20 md:h-20" />
                      )}
                    </div>
                    {isEditing && (
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute -bottom-2 -right-2 w-12 h-12 bg-white rounded-2xl shadow-xl border border-gray-100 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 transition-all z-20"
                      >
                        <Camera className="w-6 h-6" />
                      </button>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                  </div>

                  <div className="flex-1 space-y-4">
                    {!isEditing ? (
                      <>
                        <div className="flex items-center gap-4">
                          <h2 className="text-4xl font-black text-gray-900 leading-none">{user.name}</h2>
                          <button onClick={() => setIsEditing(true)} className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:text-emerald-500 transition-colors">
                            <Edit2 className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-4 pt-2">
                           <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 rounded-2xl font-bold text-gray-600">
                              <Phone className="w-4 h-4 text-emerald-500" />
                              +998 {user.phone}
                           </div>
                           <div className="flex items-center gap-3 px-5 py-3 bg-gray-50 rounded-2xl font-bold text-gray-600">
                              <MapPin className="w-4 h-4 text-emerald-500" />
                              {user.region || 'Viloyat belgilanmagan'}
                           </div>
                        </div>
                      </>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-top-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">To'liq ism</label>
                          <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Telefon</label>
                          <input type="tel" value={editPhone} onChange={e => setEditPhone(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
                        </div>
                        <div className="space-y-1.5 md:col-span-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Viloyat</label>
                          <select value={editRegion} onChange={e => setEditRegion(e.target.value)} className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 appearance-none">
                            {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                          </select>
                        </div>
                        <div className="flex gap-4 md:col-span-2">
                          <button onClick={handleSave} className="flex-1 bg-emerald-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 uppercase tracking-widest text-xs">
                            <Save className="w-4 h-4" /> Saqlash
                          </button>
                          <button onClick={() => setIsEditing(false)} className="px-8 bg-gray-100 text-gray-400 font-black py-4 rounded-2xl uppercase tracking-widest text-xs">
                            Bekor qilish
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm transition-colors duration-300">
                 <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
                          <MapIcon className="w-6 h-6" />
                       </div>
                       <div>
                          <h3 className="text-xl font-black text-gray-900 leading-none">Yetkazib berish manzili</h3>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Geolokatsiya ma'lumotlari</p>
                       </div>
                    </div>
                    <button onClick={handleGetLocation} className="p-3 bg-blue-50 text-blue-500 rounded-2xl hover:bg-blue-500 hover:text-white transition-all">
                       <RefreshCw className={`w-6 h-6 ${isLocating ? 'animate-spin' : ''}`} />
                    </button>
                 </div>

                 {(editLocation || user.location) ? (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-100">
                         <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Latitude (Kenglik)</p>
                         <p className="text-2xl font-black text-blue-900">{(editLocation?.latitude || user.location?.latitude || 0).toFixed(6)}</p>
                      </div>
                      <div className="bg-blue-50/50 p-6 rounded-[2rem] border border-blue-100">
                         <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Longitude (Uzunlik)</p>
                         <p className="text-2xl font-black text-blue-900">{(editLocation?.longitude || user.location?.longitude || 0).toFixed(6)}</p>
                      </div>
                      <div className="md:col-span-2 p-6 bg-white border border-dashed border-gray-200 rounded-[2rem] flex items-center gap-4">
                         <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                         <p className="text-sm font-bold text-gray-500 leading-relaxed">Sizning aniq manzilingiz saqlandi. Dehqonlar buyurtmani yetkazishda ushbu nuqtadan foydalanishadi.</p>
                      </div>
                   </div>
                 ) : (
                    <div className="py-12 border-2 border-dashed border-gray-100 rounded-[3rem] text-center flex flex-col items-center">
                       <Navigation className="w-12 h-12 text-gray-200 mb-4" />
                       <p className="text-gray-400 font-bold mb-6">Manzilingiz belgilanmagan</p>
                       <button onClick={handleGetLocation} className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100 flex items-center gap-3">
                         <MapPin className="w-4 h-4" /> Hozirgi joylashuvni aniqlash
                       </button>
                    </div>
                 )}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-3xl font-black text-gray-900">Buyurtmalar tarixi</h2>
                <div className="bg-white px-4 py-2 rounded-xl text-xs font-black text-gray-400 border border-gray-100">Jami: {myOrders.length}</div>
              </div>

              {myOrders.length > 0 ? (
                <div className="space-y-4">
                  {myOrders.map((order) => (
                    <div key={order.id} className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-md transition-all group">
                      <div className="flex flex-col md:flex-row justify-between gap-6 mb-8 pb-6 border-b border-gray-50">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-gray-50 text-emerald-600 rounded-[1.5rem] flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                            <ShoppingBag className="w-7 h-7" />
                          </div>
                          <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5">ID: #{order.id}</p>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gray-300" />
                              <span className="text-sm font-black text-gray-900">{order.createdAt}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest h-fit">
                          <CheckCircle2 className="w-4 h-4" />
                          {order.status === 'pending' ? 'Bajarilmoqda' : 'Yetkazildi'}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-8">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-4 bg-gray-50 p-3 pr-6 rounded-[1.5rem] border border-gray-100">
                             <img src={item.images[0]} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                             <div>
                                <p className="text-xs font-black text-gray-900">{lang === 'uz' ? item.name : item.nameRu}</p>
                                <p className="text-[10px] font-bold text-gray-400 uppercase">{item.quantity.toFixed(1)} kg • {item.pricePerKg.toLocaleString()} sum</p>
                             </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-between items-end bg-gray-50/50 p-6 rounded-[2rem]">
                         <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">To'lov usuli</p>
                            <p className="text-sm font-black text-gray-900 capitalize">{order.paymentMethod === 'cash' ? 'Yetkazilganda (Naqd)' : order.paymentMethod}</p>
                         </div>
                         <div className="text-right">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Umumiy summa</p>
                            <p className="text-2xl font-black text-emerald-600">{order.totalAmount.toLocaleString()} so'm</p>
                         </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white py-32 rounded-[4rem] border-2 border-dashed border-gray-100 text-center px-10 transition-colors">
                   <div className="w-24 h-24 bg-gray-50 text-gray-200 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8">
                      <Package className="w-12 h-12" />
                   </div>
                   <h4 className="text-2xl font-black text-gray-900 mb-4">Hali xaridlar yo'q</h4>
                   <p className="text-gray-400 font-medium mb-10 max-w-sm mx-auto leading-relaxed">Siz hali birorta ham mahsulot xarid qilmagansiz. Dehqonlarimizning sarxil mahsulotlarini ko'rib chiqing!</p>
                   <button 
                      onClick={() => window.location.hash = ''} 
                      className="bg-emerald-600 text-white font-black px-12 py-5 rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all uppercase tracking-widest text-xs active:scale-95"
                   >
                      Xaridni boshlash
                   </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
               <h2 className="text-3xl font-black text-gray-900 px-2">Ilova sozlamalari</h2>
               
               <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden transition-colors">
                  <div className="p-10 space-y-10">
                     {/* Language */}
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                           <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center">
                              <Globe className="w-6 h-6" />
                           </div>
                           <div>
                              <p className="font-black text-gray-900 leading-none mb-2">Tizim tili</p>
                              <p className="text-xs font-bold text-gray-400">Ilova interfeysi tilini tanlang</p>
                           </div>
                        </div>
                        <div className="flex bg-gray-100 p-1.5 rounded-2xl">
                           <button 
                            onClick={() => setLang('uz')}
                            className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase transition-all ${lang === 'uz' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400'}`}
                           >
                            UZ
                           </button>
                           <button 
                            onClick={() => setLang('ru')}
                            className={`px-6 py-2.5 rounded-xl font-black text-[10px] uppercase transition-all ${lang === 'ru' ? 'bg-white text-emerald-600 shadow-sm' : 'text-gray-400'}`}
                           >
                            RU
                           </button>
                        </div>
                     </div>

                     <div className="h-px bg-gray-50"></div>

                     {/* Notifications */}
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-5">
                           <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
                              <Bell className="w-6 h-6" />
                           </div>
                           <div>
                              <p className="font-black text-gray-900 leading-none mb-2">Push-bildirishnomalar</p>
                              <p className="text-xs font-bold text-gray-400">Xabar va yangiliklarni qabul qilish</p>
                           </div>
                        </div>
                        <button 
                          onClick={() => setNotifications(!notifications)}
                          className={`w-16 h-8 rounded-full relative transition-all duration-300 ${notifications ? 'bg-emerald-500' : 'bg-gray-200'}`}
                        >
                           <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-sm ${notifications ? 'left-9' : 'left-1'}`}></div>
                        </button>
                     </div>
                  </div>
                  
                  <div className="p-8 bg-gray-50 flex justify-center">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        Platforma Versiyasi: v2.4.0 <Check className="w-3 h-3 text-emerald-500" />
                     </p>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
               <h2 className="text-3xl font-black text-gray-900 px-2">Xavfsizlik sozlamalari</h2>
               
               <div className="grid md:grid-cols-2 gap-8">
                  {/* Password Section */}
                  <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col h-full transition-colors">
                     <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center">
                           <Lock className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900">Parolni almashtirish</h3>
                     </div>
                     <div className="space-y-6 flex-1">
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Eski parol</label>
                           <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-red-500" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Yangi parol</label>
                           <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500" />
                        </div>
                     </div>
                     <button className="w-full bg-gray-900 text-white font-black py-5 rounded-2xl mt-10 uppercase tracking-widest text-xs active:scale-95 transition-all">Yangilash</button>
                  </div>

                  {/* 2FA Section */}
                  <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col h-full transition-colors">
                     <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center">
                           <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900">Ikki bosqichli kod</h3>
                     </div>
                     <p className="text-sm font-medium text-gray-500 leading-relaxed mb-8">
                        Har gal kirganingizda telefoningizga SMS kod yuborish orqali hisobingizni qo'shimcha himoyalang.
                     </p>
                     
                     <div className="mt-auto p-6 rounded-[2rem] border-2 border-dashed border-gray-100 flex items-center justify-between">
                        <div>
                           <p className="text-sm font-black text-gray-900">{twoFactor ? 'Yoqilgan' : 'O'chirilgan'}</p>
                           <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">SMS orqali tasdiqlash</p>
                        </div>
                        <button 
                          onClick={() => setTwoFactor(!twoFactor)}
                          className={`w-16 h-8 rounded-full relative transition-all duration-300 ${twoFactor ? 'bg-purple-500' : 'bg-gray-200'}`}
                        >
                           <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-sm ${twoFactor ? 'left-9' : 'left-1'}`}></div>
                        </button>
                     </div>
                  </div>
               </div>

               {/* Active Devices */}
               <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm transition-colors">
                  <h3 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
                     <Smartphone className="w-6 h-6 text-blue-500" /> Faol qurilmalar
                  </h3>
                  <div className="space-y-4">
                     <div className="flex items-center justify-between p-5 bg-gray-50 rounded-[2rem] border border-gray-100">
                        <div className="flex items-center gap-4">
                           <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-500 shadow-sm">
                              <Check className="w-6 h-6" />
                           </div>
                           <div>
                              <p className="text-sm font-black text-gray-900">Ushbu brauzer (Chrome / macOS)</p>
                              <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Hozir faol</p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Save Success Notification */}
      {saveStatus && (
        <div className="fixed bottom-10 right-10 z-[300] bg-emerald-600 text-white px-8 py-5 rounded-3xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-10">
           <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
              <Check className="w-6 h-6" />
           </div>
           <div>
              <p className="font-black text-sm uppercase tracking-widest">Muvaffaqiyatli saqlandi!</p>
              <p className="text-[10px] opacity-80 font-bold">Ma'lumotlaringiz yangilandi.</p>
           </div>
           <button onClick={() => setSaveStatus(null)} className="ml-4 p-1 hover:bg-white/10 rounded-lg transition-colors"><X className="w-4 h-4"/></button>
        </div>
      )}
    </div>
  );
};