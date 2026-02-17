
import React, { useState, useRef, useMemo } from 'react';
import { Package, Plus, MapPin, X, User, Phone, Edit3, Smartphone, UserCheck, Image as ImageIcon, ShoppingBag, Bell, Calendar, PhoneCall, Building2, Home, DollarSign, Scale, Loader2, MessageSquare } from 'lucide-react';
import { Product, Category, REGIONS, FarmerProfile, Order } from '../types';
import { LOCATION_HIERARCHY } from '../constants';

interface FarmerDashboardProps {
  products: Product[];
  onAddProduct: (p: Product) => void;
  profile: FarmerProfile;
  orders: Order[];
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({ products, onAddProduct, profile, orders }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'stats'>('products');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [farmerInfo] = useState(profile);

  const myOrders = useMemo(() => {
    return orders.filter(order => 
      order.items.some(item => item.farmerPhone === farmerInfo.phone || item.farmerName === farmerInfo.name)
    ).map(order => ({
      ...order,
      myItems: order.items.filter(item => item.farmerPhone === farmerInfo.phone || item.farmerName === farmerInfo.name)
    }));
  }, [orders, farmerInfo]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    nameRu: '',
    description: '',
    category: Category.SABZAVOT,
    pricePerKg: 0,
    stockKg: 0,
    harvestDate: new Date().toISOString().split('T')[0],
    isOrganic: true,
    region: farmerInfo.region,
    district: farmerInfo.district || '',
    neighborhood: farmerInfo.neighborhood || '',
    farmerName: farmerInfo.name,
    farmerPhone: farmerInfo.phone,
    minOrderKg: 1
  });

  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  const districts = useMemo(() => Object.keys(LOCATION_HIERARCHY[newProduct.region] || {}), [newProduct.region]);
  const neighborhoods = useMemo(() => LOCATION_HIERARCHY[newProduct.region]?.[newProduct.district] || [], [newProduct.region, newProduct.district]);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const finalImages = selectedImages.length > 0 ? selectedImages : ['https://picsum.photos/seed/' + Math.random() + '/400/300'];

      const localProduct: Product = { 
        ...newProduct, 
        id: Math.random().toString(36).substr(2, 9),
        images: finalImages, 
        rating: 5, 
        farmerId: farmerInfo.phone // Use phone as temporary ID
      };

      onAddProduct(localProduct);

      setIsModalOpen(false);
      setSelectedImages([]);
      setNewProduct({ ...newProduct, name: '', nameRu: '', description: '', pricePerKg: 0, stockKg: 0 });
      alert('Mahsulot muvaffaqiyatli saqlandi!');
    } catch (err: any) {
      console.error('Save error:', err);
      alert('Xatolik yuz berdi.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 shadow-inner shrink-0">
            <User className="w-10 h-10" />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-2xl font-black text-gray-900">{farmerInfo.name}</h1>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-2">
              <span className="flex items-center gap-1.5 text-xs font-bold text-gray-500"><MapPin className="w-3.5 h-3.5 text-emerald-500" /> {farmerInfo.neighborhood}, {farmerInfo.district}, {farmerInfo.region}</span>
            </div>
          </div>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="w-full bg-emerald-500 text-white font-black py-5 rounded-[2rem] flex items-center justify-center gap-3 shadow-xl hover:bg-emerald-600 transition-all active:scale-95">
          <Plus className="w-6 h-6" /> MAHSULOT QO'SHISH
        </button>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto hide-scrollbar">
        {[{ id: 'products', label: 'Mahsulotlarim', icon: Package }, { id: 'orders', label: 'Buyurtmalar', icon: ShoppingBag }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`px-8 py-4 font-black border-b-4 uppercase text-xs tracking-widest flex items-center gap-2 transition-all ${activeTab === tab.id ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-gray-400'}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'products' && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
          {products.filter(p => p.farmerPhone === farmerInfo.phone).map(p => (
            <div key={p.id} className="bg-white p-6 rounded-[3rem] border border-gray-100 shadow-sm flex gap-6 group hover:shadow-md transition-all">
              <div className="relative w-32 h-32 shrink-0">
                <img src={p.images && p.images[0] ? p.images[0] : 'https://via.placeholder.com/150'} className="w-full h-full rounded-[2rem] object-cover" />
                {p.isOrganic && <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[8px] font-black px-2 py-1 rounded-lg uppercase">Bio</div>}
              </div>
              <div className="flex-1">
                <h3 className="font-black text-gray-900 text-xl group-hover:text-emerald-600 transition-colors">{p.name}</h3>
                <p className="text-emerald-600 font-black text-lg mt-1">{p.pricePerKg.toLocaleString()} so'm/kg</p>
                <div className="flex items-center gap-2 mt-2">
                   <div className="bg-gray-50 px-3 py-1 rounded-xl border border-gray-100 text-[10px] font-bold text-gray-500 uppercase">
                     Zaxira: {p.stockKg} kg
                   </div>
                   <div className="bg-blue-50 px-3 py-1 rounded-xl border border-blue-100 text-[10px] font-bold text-blue-500 uppercase">
                     {p.category}
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="px-10 py-8 border-b border-gray-50 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-gray-900">Yangi mahsulot</h2>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">E'lon yaratish</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="w-6 h-6 text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto hide-scrollbar">
              
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest ml-1">Mahsulot nomi</label>
                  <input required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all" placeholder="Masalan: Pushti Pomidor" />
                </div>

                <div className="col-span-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest ml-1">Mahsulot haqida sharh/tavsif</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-emerald-500" />
                    <textarea 
                      required 
                      value={newProduct.description} 
                      onChange={e => setNewProduct({...newProduct, description: e.target.value})} 
                      className="w-full bg-gray-50 border-none rounded-2xl p-4 pl-12 font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all min-h-[120px]" 
                      placeholder="Mahsulotning o'ziga xosligi, ta'mi va yetishtirish uslubi haqida yozing..." 
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest ml-1">Kategoriya</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})} className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 appearance-none transition-all">
                    {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div className="relative group">
                  <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest ml-1">Narxi (so'm/kg)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500" />
                    <input required type="number" value={newProduct.pricePerKg || ''} onChange={e => setNewProduct({...newProduct, pricePerKg: Number(e.target.value)})} className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 font-bold outline-none focus:ring-2 focus:ring-emerald-500 transition-all" placeholder="0" />
                  </div>
                </div>

                <div className="relative group">
                  <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest ml-1">Zaxira (kg)</label>
                  <div className="relative">
                    <Scale className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-500" />
                    <input required type="number" value={newProduct.stockKg || ''} onChange={e => setNewProduct({...newProduct, stockKg: Number(e.target.value)})} className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="0" />
                  </div>
                </div>

                <div className="col-span-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase mb-2 block tracking-widest ml-1">Rasmlar</label>
                   <div onClick={() => fileInputRef.current?.click()} className="w-full h-32 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 hover:border-emerald-500 hover:text-emerald-500 transition-all cursor-pointer bg-gray-50/50">
                     <ImageIcon className="w-8 h-8 mb-2" />
                     <span className="text-xs font-bold uppercase tracking-widest">Rasm qo'shish</span>
                     <input type="file" multiple ref={fileInputRef} onChange={handleImageChange} className="hidden" accept="image/*" />
                   </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-8 py-5 bg-gray-100 text-gray-400 font-black rounded-2xl uppercase tracking-widest text-xs">Bekor qilish</button>
                <button type="submit" disabled={isSaving} className="flex-1 bg-emerald-600 text-white font-black py-5 rounded-2xl uppercase tracking-[0.2em] text-sm shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2">
                  {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : 'SAQLASH'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
