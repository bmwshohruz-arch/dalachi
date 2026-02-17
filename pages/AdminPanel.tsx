
import React, { useState, useRef, useMemo, useEffect } from 'react';
import { 
  BarChart3, Package, Trash2, Settings as SettingsIcon, Save, Image as ImageIcon, Plus, X, Globe, Layout, MapPin, Scale, Users, DollarSign, Loader2, ShoppingBag, User, Phone, Clock, ChevronRight, CheckCircle2, Mail, Info, Palette
} from 'lucide-react';
import { Product, Order, Category, REGIONS } from '../types';
import { supabase } from '../services/supabase';

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  onDeleteProduct: (id: string) => void;
  onAddProduct: (p: Product) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ products, orders, onDeleteProduct, onAddProduct }) => {
  const [view, setView] = useState<'stats' | 'inventory' | 'orders' | 'settings'>('stats');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Site Settings State
  const [siteSettings, setSiteSettings] = useState<any>({
    banners: [],
    support: {
      title: "Yordam \nMarkazi",
      desc: "Dalachi yordamchi tizimi barcha savollaringizga tezkor va aniq javob berish uchun xizmatingizda.",
      phone: "71 200 00 00",
      email: "info@dalachi.uz",
      address: "Toshkent shahri, Yunusobod",
      hours: "Dush-Shan: 09:00 - 18:00",
      telegram: "@dalachi_bot"
    }
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('site_settings').select('*').eq('key', 'main').maybeSingle();
      if (data && data.value) {
        setSiteSettings(data.value);
      }
    };
    fetchSettings();
  }, []);

  const handleSaveSettings = async () => {
    setIsSavingSettings(true);
    const { error } = await supabase.from('site_settings').upsert({
      key: 'main',
      value: siteSettings,
      updated_at: new Date().toISOString()
    });
    
    if (!error) {
      alert("Sozlamalar muvaffaqiyatli saqlandi! Barcha foydalanuvchilar endi yangi kontentni ko'radi.");
    } else {
      console.error(error);
      alert("Xatolik yuz berdi: " + error.message);
    }
    setIsSavingSettings(false);
  };

  const [newProduct, setNewProduct] = useState({
    name: '',
    name_ru: '',
    description: '',
    category: Category.SABZAVOT,
    price_per_kg: 0,
    stock_kg: 0,
    region: REGIONS[0],
    district: '',
    neighborhood: ''
  });

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    const productData = {
      name: newProduct.name,
      name_ru: newProduct.name_ru,
      description: newProduct.description,
      category: newProduct.category,
      price_per_kg: newProduct.price_per_kg,
      stock_kg: newProduct.stock_kg,
      region: newProduct.region,
      district: newProduct.district,
      neighborhood: newProduct.neighborhood,
      images: selectedImages.length > 0 ? selectedImages : ['https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&q=80&w=400'],
      farmer_name: 'Admin',
      farmer_phone: '712000000',
      is_organic: true,
      rating: 5.0
    };
    
    const { data, error } = await supabase.from('products').insert([productData]).select();
    
    if (!error && data) {
      const mapped: Product = {
        id: data[0].id,
        name: data[0].name,
        nameRu: data[0].name_ru,
        description: data[0].description,
        category: data[0].category,
        pricePerKg: data[0].price_per_kg,
        stockKg: data[0].stock_kg,
        farmerId: data[0].farmer_id || 'admin',
        farmerName: data[0].farmer_name,
        farmerPhone: data[0].farmer_phone,
        harvestDate: data[0].harvest_date,
        isOrganic: data[0].is_organic,
        region: data[0].region,
        district: data[0].district,
        neighborhood: data[0].neighborhood,
        images: data[0].images,
        minOrderKg: data[0].min_order_kg || 1,
        rating: data[0].rating
      };
      onAddProduct(mapped);
      setIsAddModalOpen(false);
      setNewProduct({ ...newProduct, name: '', name_ru: '', description: '', price_per_kg: 0, stock_kg: 0 });
      setSelectedImages([]);
    } else if (error) {
      alert("Xatolik: " + error.message);
    }
    setIsSaving(false);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => setSelectedImages(prev => [...prev, reader.result as string]);
        reader.readAsDataURL(file);
      });
    }
  };

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
    const activeProducts = products.length;
    return { totalRevenue, totalOrders: orders.length, activeProducts };
  }, [orders, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gray-900 text-white rounded-[2rem] flex items-center justify-center shadow-2xl">
            <Layout className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Admin</h1>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Boshqaruv Paneli</p>
          </div>
        </div>
        <div className="flex bg-white p-1.5 rounded-3xl shadow-sm border border-gray-100 overflow-x-auto hide-scrollbar">
          {[
            { id: 'stats', label: 'Dashboard', icon: BarChart3 },
            { id: 'inventory', label: "Ombor", icon: Package },
            { id: 'orders', label: "Buyurtmalar", icon: ShoppingBag, badge: orders.filter(o => o.status === 'pending').length },
            { id: 'settings', label: "Sozlamalar", icon: SettingsIcon },
          ].map(tab => (
            <button 
              key={tab.id} 
              onClick={() => setView(tab.id as any)} 
              className={`flex items-center gap-2 px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all relative ${view === tab.id ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[8px] border-2 border-white">{tab.badge}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {view === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="bg-emerald-50 text-emerald-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <DollarSign className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Umumiy Tushum</p>
            <p className="text-3xl font-black text-gray-900">{stats.totalRevenue.toLocaleString()} sum</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="bg-blue-50 text-blue-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Buyurtmalar Soni</p>
            <p className="text-3xl font-black text-gray-900">{stats.totalOrders}</p>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="bg-amber-50 text-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
              <Package className="w-6 h-6" />
            </div>
            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Faol Mahsulotlar</p>
            <p className="text-3xl font-black text-gray-900">{stats.activeProducts}</p>
          </div>
        </div>
      )}

      {view === 'inventory' && (
        <div className="space-y-8 animate-in fade-in duration-500">
           <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center"><Package className="w-8 h-8" /></div>
                 <h2 className="text-xl font-black text-gray-900">Mahsulotlar Ombori</h2>
              </div>
              <button onClick={() => setIsAddModalOpen(true)} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-emerald-100 active:scale-95 transition-all">
                <Plus className="w-5 h-5" /> YANGI MAHSULOT QO'SHISH
              </button>
           </div>
           
           <div className="bg-white rounded-[3rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50 border-b border-gray-100">
                    <tr>
                      <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Mahsulot</th>
                      <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Hudud</th>
                      <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Narx / Zaxira</th>
                      <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Amallar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50/30 transition-colors group">
                        <td className="px-8 py-6">
                           <div className="flex items-center gap-4">
                              <img src={p.images[0]} className="w-12 h-12 rounded-xl object-cover shadow-sm border border-gray-100" />
                              <div>
                                 <p className="font-black text-gray-900 text-sm">{p.name}</p>
                                 <p className="text-[9px] font-bold text-gray-400 uppercase">{p.category}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-8 py-6">
                           <p className="font-bold text-gray-600 text-xs">{p.region}</p>
                           <p className="text-[10px] text-gray-400 font-medium">{p.district}</p>
                        </td>
                        <td className="px-8 py-6 text-center">
                           <p className="font-black text-emerald-600 text-sm">{p.pricePerKg.toLocaleString()} sum</p>
                           <p className="text-[10px] font-black text-gray-400 uppercase">{p.stockKg} kg qoldi</p>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button onClick={() => { if(confirm('Ochirish?')) onDeleteProduct(p.id) }} className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-600 hover:text-white transition-all">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </div>
        </div>
      )}

      {view === 'orders' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          {orders.map(o => (
            <div key={o.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-lg transition-all">
               <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Buyurtmachi</p>
                      <h3 className="text-xl font-black text-gray-900">{o.buyerName}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Phone className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-600 font-bold text-sm">+998 {o.buyerPhone}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Jami Summa</p>
                    <p className="text-3xl font-black text-emerald-600">{o.totalAmount.toLocaleString()} sum</p>
                    <div className="flex items-center gap-2 mt-2 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                       <Clock className="w-3 h-3" /> {o.createdAt}
                    </div>
                  </div>
               </div>
               <div className="bg-gray-50 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                  <div className="flex gap-3 items-center">
                    <MapPin className="text-blue-500 w-5 h-5 shrink-0" />
                    <p className="text-sm font-bold text-gray-600">{o.buyerAddress.region}, {o.buyerAddress.district}, {o.buyerAddress.neighborhood} mahallasi</p>
                  </div>
                  <div className="flex gap-2">
                    {o.items.map((item, idx) => (
                      <div key={idx} className="bg-white border border-gray-100 px-3 py-2 rounded-xl text-xs font-bold text-gray-500 flex items-center gap-2">
                        {item.name} <span className="text-emerald-500">x{item.quantity}kg</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="bg-white py-32 rounded-[3rem] border border-dashed border-gray-100 text-center">
              <ShoppingBag className="w-16 h-16 text-gray-100 mx-auto mb-4" />
              <p className="text-gray-300 font-black uppercase text-xs tracking-widest">Hozircha buyurtmalar yo'q</p>
            </div>
          )}
        </div>
      )}

      {view === 'settings' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-2xl font-black flex items-center gap-3"><Palette className="text-emerald-500" /> Sayt Sozlamalari</h2>
              <button 
                onClick={handleSaveSettings}
                disabled={isSavingSettings}
                className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-xl hover:bg-emerald-700 transition-all active:scale-95"
              >
                {isSavingSettings ? <Loader2 className="animate-spin w-5 h-5" /> : <><Save className="w-5 h-5" /> BARCHASINI SAQLASH</>}
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Home Page Banners Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                   <Layout className="w-5 h-5 text-blue-500" />
                   <h3 className="font-black text-gray-900 uppercase text-[10px] tracking-[0.2em]">Bosh sahifa bannerlari</h3>
                </div>
                {siteSettings.banners?.map((banner: any, index: number) => (
                  <div key={banner.id} className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 space-y-4 relative group">
                    <button 
                      onClick={() => {
                        const newBanners = [...siteSettings.banners];
                        newBanners.splice(index, 1);
                        setSiteSettings({...siteSettings, banners: newBanners});
                      }}
                      className="absolute top-4 right-4 p-2 bg-red-50 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <input 
                      value={banner.title} 
                      onChange={e => {
                        const newBanners = [...siteSettings.banners];
                        newBanners[index].title = e.target.value;
                        setSiteSettings({...siteSettings, banners: newBanners});
                      }}
                      className="w-full bg-white p-3 rounded-xl font-bold border-none outline-none focus:ring-2 focus:ring-blue-500" 
                      placeholder="Banner sarlavhasi..." 
                    />
                    <input 
                      value={banner.image} 
                      onChange={e => {
                        const newBanners = [...siteSettings.banners];
                        newBanners[index].image = e.target.value;
                        setSiteSettings({...siteSettings, banners: newBanners});
                      }}
                      className="w-full bg-white p-3 rounded-xl font-bold text-xs border-none outline-none focus:ring-2 focus:ring-blue-500" 
                      placeholder="Rasm URL manzili..." 
                    />
                    <div className="grid grid-cols-2 gap-4">
                       <input 
                        value={banner.label} 
                        onChange={e => {
                          const newBanners = [...siteSettings.banners];
                          newBanners[index].label = e.target.value;
                          setSiteSettings({...siteSettings, banners: newBanners});
                        }}
                        className="w-full bg-white p-3 rounded-xl font-bold text-xs border-none outline-none" 
                        placeholder="Label (masalan: Yangi Hosil)" 
                       />
                       <select 
                        value={banner.color} 
                        onChange={e => {
                          const newBanners = [...siteSettings.banners];
                          newBanners[index].color = e.target.value;
                          setSiteSettings({...siteSettings, banners: newBanners});
                        }}
                        className="w-full bg-white p-3 rounded-xl font-bold text-xs border-none outline-none"
                       >
                         <option value="from-emerald-900">Yashil</option>
                         <option value="from-blue-900">Ko'k</option>
                         <option value="from-amber-900">Sariq</option>
                         <option value="from-red-900">Qizil</option>
                       </select>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => setSiteSettings({
                    ...siteSettings, 
                    banners: [...(siteSettings.banners || []), { id: Date.now(), label: "Yangi", title: "Yangi Banner", image: "", color: "from-emerald-900" }]
                  })}
                  className="w-full border-2 border-dashed border-gray-100 py-4 rounded-[2rem] text-gray-400 font-black text-[10px] uppercase tracking-widest hover:border-blue-500 hover:text-blue-500 transition-all"
                >
                  + BANNER QO'SHISH
                </button>
              </div>

              {/* Support Center Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                   <Phone className="w-5 h-5 text-emerald-500" />
                   <h3 className="font-black text-gray-900 uppercase text-[10px] tracking-[0.2em]">Yordam Markazi ma'lumotlari</h3>
                </div>
                <div className="bg-gray-50 p-8 rounded-[3rem] border border-gray-100 space-y-6">
                   <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Sarlavha</label>
                      <textarea 
                        value={siteSettings.support?.title || ''} 
                        onChange={e => setSiteSettings({...siteSettings, support: {...siteSettings.support, title: e.target.value}})}
                        className="w-full bg-white p-4 rounded-2xl font-bold border-none outline-none h-24" 
                      />
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Tavsif</label>
                      <textarea 
                        value={siteSettings.support?.desc || ''} 
                        onChange={e => setSiteSettings({...siteSettings, support: {...siteSettings.support, desc: e.target.value}})}
                        className="w-full bg-white p-4 rounded-2xl font-bold border-none outline-none h-24" 
                      />
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Telefon</label>
                        <input 
                          value={siteSettings.support?.phone || ''} 
                          onChange={e => setSiteSettings({...siteSettings, support: {...siteSettings.support, phone: e.target.value}})}
                          className="w-full bg-white p-4 rounded-2xl font-bold border-none outline-none" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Email</label>
                        <input 
                          value={siteSettings.support?.email || ''} 
                          onChange={e => setSiteSettings({...siteSettings, support: {...siteSettings.support, email: e.target.value}})}
                          className="w-full bg-white p-4 rounded-2xl font-bold border-none outline-none" 
                        />
                      </div>
                   </div>
                   <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Manzil</label>
                      <input 
                        value={siteSettings.support?.address || ''} 
                        onChange={e => setSiteSettings({...siteSettings, support: {...siteSettings.support, address: e.target.value}})}
                        className="w-full bg-white p-4 rounded-2xl font-bold border-none outline-none" 
                      />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isAddModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-white w-full max-w-xl rounded-[3rem] p-10 overflow-hidden flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black">Yangi mahsulot</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><X className="w-6 h-6 text-gray-400"/></button>
              </div>
              <form onSubmit={handleProductSubmit} className="space-y-6 overflow-y-auto hide-scrollbar pr-2">
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Mahsulot Nomi (UZ)</label>
                   <input required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition-all" placeholder="Masalan: Pushti Pomidor" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Nomi (RU)</label>
                   <input required value={newProduct.name_ru} onChange={e => setNewProduct({...newProduct, name_ru: e.target.value})} className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition-all" placeholder="Розовый помидор" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Batafsil Tavsif</label>
                   <textarea required value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none h-32 border-2 border-transparent focus:border-emerald-500 transition-all" placeholder="Mahsulot haqida..." />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Narxi (so'm/kg)</label>
                      <input type="number" required value={newProduct.price_per_kg || ''} onChange={e => setNewProduct({...newProduct, price_per_kg: Number(e.target.value)})} className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition-all" placeholder="0" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Zaxira (kg)</label>
                      <input type="number" required value={newProduct.stock_kg || ''} onChange={e => setNewProduct({...newProduct, stock_kg: Number(e.target.value)})} className="w-full bg-gray-50 p-4 rounded-2xl font-bold outline-none border-2 border-transparent focus:border-emerald-500 transition-all" placeholder="0" />
                    </div>
                 </div>
                 
                 <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Rasm yuklash</label>
                   <div onClick={() => fileInputRef.current?.click()} className="w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 hover:border-emerald-500 hover:text-emerald-500 cursor-pointer transition-all">
                      {selectedImages.length > 0 ? <p className="text-emerald-500 font-bold">{selectedImages.length} rasm tanlandi</p> : <><ImageIcon className="w-8 h-8 mb-2"/><span className="text-[10px] font-black uppercase">Rasm tanlash</span></>}
                      <input type="file" multiple ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                   </div>
                 </div>

                 <button disabled={isSaving} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl shadow-emerald-100 flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all active:scale-95">
                   {isSaving ? <Loader2 className="animate-spin w-5 h-5"/> : <><Save className="w-5 h-5"/> MAHSULOTNI SAQLASH</>}
                 </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};
