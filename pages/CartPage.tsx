
import React, { useState } from 'react';
import { Trash2, Plus, Minus, Thermometer, Banknote, CheckCircle2, ArrowLeft, ChevronRight, Info } from 'lucide-react';
import { CartItem, Order, User } from '../types';

interface CartPageProps {
  items: CartItem[];
  currentUser: User | null;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onToggleCooling: (id: string) => void;
  lang: 'uz' | 'ru';
  onConfirmOrder: (order: Order) => void;
  isAuthenticated: boolean;
  onOpenLogin: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({ 
  items, 
  currentUser,
  onUpdateQty, 
  onRemove, 
  onToggleCooling, 
  lang, 
  onConfirmOrder,
  isAuthenticated,
  onOpenLogin
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');

  const subtotal = items.reduce((acc, item) => acc + (item.pricePerKg * item.quantity), 0);
  const coolingFee = items.reduce((acc, item) => item.needsCooling ? acc + (item.pricePerKg * item.quantity * 0.05) : acc, 0);
  const total = subtotal + coolingFee;

  const handleConfirmOrder = () => {
    if (!isAuthenticated || !currentUser) {
      onOpenLogin();
      return;
    }

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      buyerId: currentUser.id || currentUser.phone,
      buyerName: currentUser.name,
      buyerPhone: currentUser.phone,
      buyerAddress: {
        region: currentUser.region || '',
        district: currentUser.district || '',
        neighborhood: currentUser.neighborhood || '',
      },
      items: [...items],
      totalAmount: total,
      status: 'pending',
      paymentMethod: 'cash',
      createdAt: new Date().toLocaleString('uz-UZ')
    };

    onConfirmOrder(newOrder);
    setStep('success');
  };

  const handleGoToCheckout = () => {
    if (!isAuthenticated) {
      onOpenLogin();
      return;
    }
    setStep('checkout');
  };

  if (step === 'success') {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-emerald-50">
          <CheckCircle2 className="w-14 h-14" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-4">Buyurtmangiz qabul qilindi!</h2>
        <p className="text-gray-500 mb-10 font-medium leading-relaxed">
          Sizning buyurtmangiz muvaffaqiyatli rasmiylashtirildi. Tez orada dehqonlarimiz mahsulotni yetkazib berish bo'yicha siz bilan bog'lanishadi.
        </p>
        <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 mb-10 text-left">
           <div className="flex justify-between mb-2">
             <span className="text-xs font-bold text-gray-400 uppercase">To'lov usuli:</span>
             <span className="text-sm font-black text-gray-900">Yetib kelganda (Naqd/Terminal)</span>
           </div>
           <div className="flex justify-between">
             <span className="text-xs font-bold text-gray-400 uppercase">Umumiy summa:</span>
             <span className="text-sm font-black text-emerald-600">{total.toLocaleString()} so'm</span>
           </div>
        </div>
        <button 
          onClick={() => window.location.hash = ''}
          className="w-full bg-emerald-500 text-white font-black py-5 rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-600 transition-all uppercase tracking-widest text-sm"
        >
          Asosiy sahifaga qaytish
        </button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300"><Trash2 className="w-12 h-12" /></div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Savat bo'sh</h2>
        <p className="text-gray-500 mb-8">Hozircha savatingizda hech narsa yo'q. Mahsulotlarni tanlang!</p>
        <button onClick={() => window.location.hash = ''} className="bg-emerald-500 text-white font-bold px-8 py-3 rounded-xl shadow-lg">Xarid qilishni boshlash</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {step === 'cart' ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h1 className="text-3xl font-black text-gray-900 mb-8">Savatingiz</h1>
            {items.map(item => (
              <div key={item.id} className="bg-white p-5 rounded-[2rem] flex gap-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <img src={item.images[0]} className="w-28 h-28 rounded-2xl object-cover shadow-sm" />
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-black text-gray-900 text-lg">{lang === 'uz' ? item.name : item.nameRu}</h3>
                    <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-500 p-1"><Trash2 className="w-5 h-5" /></button>
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{item.farmerName} • {item.region}</p>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                      <button onClick={() => onUpdateQty(item.id, -0.1)} className="w-8 h-8 flex items-center justify-center bg-white text-gray-400 hover:text-emerald-500 rounded-lg shadow-sm"><Minus className="w-4 h-4" /></button>
                      <span className="font-black w-14 text-center text-sm">{item.quantity.toFixed(1)} kg</span>
                      <button onClick={() => onUpdateQty(item.id, 0.1)} className="w-8 h-8 flex items-center justify-center bg-white text-gray-400 hover:text-emerald-500 rounded-lg shadow-sm"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => onToggleCooling(item.id)} className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all text-xs font-black uppercase tracking-tighter ${item.needsCooling ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-gray-50 border-gray-100 text-gray-300 hover:border-blue-200 hover:text-blue-400'}`}><Thermometer className="w-4 h-4" /> Muzlatish (+5%)</button>
                      <div className="text-right"><div className="font-black text-emerald-600 text-lg">{(item.pricePerKg * item.quantity).toLocaleString()} so'm</div></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-black text-gray-900 mb-6">Buyurtma xulosasi</h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-500 font-bold text-sm"><span>Mahsulotlar ({items.length})</span><span>{subtotal.toLocaleString()} so'm</span></div>
                {coolingFee > 0 && <div className="flex justify-between text-blue-500 font-bold text-sm"><span>Sovutish xizmati</span><span>+{coolingFee.toLocaleString()} so'm</span></div>}
              </div>
              <div className="border-t border-dashed border-gray-200 pt-6 mb-8"><div className="flex justify-between items-baseline"><span className="text-gray-400 font-black text-xs uppercase tracking-widest">Jami summa:</span><span className="text-2xl font-black text-gray-900">{total.toLocaleString()} so'm</span></div></div>
              <button 
                onClick={handleGoToCheckout} 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-xl shadow-emerald-100 transition-all active:scale-95 uppercase tracking-widest text-xs"
              >
                RASMIYLASHTIRISHGA O'TISH
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto">
          <button onClick={() => setStep('cart')} className="flex items-center gap-2 text-gray-400 hover:text-emerald-500 font-black text-xs uppercase tracking-widest mb-8 transition-colors"><ArrowLeft className="w-4 h-4" /> Savatga qaytish</button>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-gray-900">Xarid tafsilotlari</h2>
              <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                    <Banknote className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="font-black text-gray-900 text-lg">Yetib kelganda to'lash</p>
                    <p className="text-sm font-medium text-gray-400">Naqd pul yoki terminal orqali</p>
                  </div>
                </div>
                
                <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100 flex gap-4">
                  <div className="flex flex-col">
                    <p className="text-sm text-blue-800 font-black mb-1">Xaridor ma'lumotlari:</p>
                    <p className="text-xs text-blue-600 font-bold">{currentUser?.name} | +998 {currentUser?.phone}</p>
                    <p className="text-[10px] text-blue-500 font-bold uppercase mt-1">{currentUser?.region}, {currentUser?.district}, {currentUser?.neighborhood}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-emerald-100/50 border border-gray-50 h-fit">
              <h3 className="text-xl font-black text-gray-900 mb-6 text-center">Xaridni yakunlash</h3>
              <div className="space-y-4 mb-8 text-sm">
                <div className="flex justify-between text-gray-400 font-bold uppercase tracking-tighter"><span>Mahsulotlar summasi</span><span>{subtotal.toLocaleString()} so'm</span></div>
                <div className="border-t border-gray-100 pt-4 flex justify-between items-baseline"><span className="text-gray-900 font-black text-lg">Jami:</span><span className="text-3xl font-black text-emerald-600">{total.toLocaleString()} so'm</span></div>
              </div>
              <button 
                onClick={handleConfirmOrder} 
                className="w-full py-5 rounded-2xl font-black text-white shadow-xl bg-emerald-500 hover:bg-emerald-600 shadow-emerald-100 transition-all active:scale-95 uppercase tracking-widest text-sm flex items-center justify-center gap-3"
              >
                BUYURTMANI TASDIQLASH
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
