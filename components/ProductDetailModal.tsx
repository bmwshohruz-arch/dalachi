
import React, { useEffect, useState } from 'react';
import { X, Phone, MapPin, Star, ShieldCheck, ShoppingCart, Calendar, MessageSquare, Send, User, Info } from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product) => void;
  lang: 'uz' | 'ru';
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose, onAddToCart, lang }) => {
  const [localReviews, setLocalReviews] = useState<Review[]>([]);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);

  useEffect(() => {
    if (product) {
      setLocalReviews(product.reviews || []);
    }
  }, [product]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const review: Review = {
      id: Math.random().toString(36).substr(2, 9),
      userName: 'Siz (Mehmon)',
      rating: newRating,
      comment: newComment.trim(),
      date: new Date().toISOString().split('T')[0]
    };
    setLocalReviews([review, ...localReviews]);
    setNewComment('');
  };

  if (!product) return null;
  const name = lang === 'uz' ? product.name : product.nameRu;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-5xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[90vh]">
        <div className="md:w-1/2 relative bg-gray-50 h-64 md:h-full">
          <img src={product.images[0]} className="w-full h-full object-cover" alt={name} />
          <button onClick={onClose} className="absolute top-4 left-4 p-3 bg-white/90 rounded-2xl md:hidden"><X className="w-6 h-6" /></button>
        </div>

        <div className="md:w-1/2 flex flex-col h-full bg-white relative overflow-hidden">
          <button onClick={onClose} className="absolute top-6 right-8 p-2 hover:bg-gray-100 rounded-full hidden md:block z-20"><X className="w-6 h-6 text-gray-400" /></button>
          
          <div className="flex-1 overflow-y-auto hide-scrollbar p-8 md:p-12">
            <div className="mb-10">
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-3">{product.category}</p>
              <h2 className="text-4xl font-black text-gray-900 mb-6">{name}</h2>
              
              {/* DESCRIPTION SECTION */}
              {product.description && (
                <div className="mb-8 p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                  <div className="flex items-center gap-2 mb-3 text-gray-400">
                    <Info className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Mahsulot sharhi</span>
                  </div>
                  <p className="text-gray-700 font-medium leading-relaxed">{product.description}</p>
                </div>
              )}

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-black text-emerald-600">{product.pricePerKg.toLocaleString()}</span>
                <span className="text-lg font-bold text-gray-400">so'm/kg</span>
              </div>
            </div>

            {/* FARMER INFO */}
            <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm"><User className="w-6 h-6"/></div>
                  <div>
                    <p className="text-xs font-black text-gray-900 leading-none">{product.farmerName}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">Sotuvchi</p>
                  </div>
               </div>
               <a href={`tel:${product.farmerPhone}`} className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-emerald-100"><Phone className="w-4 h-4" /></a>
            </div>
          </div>

          <div className="p-8 border-t border-gray-100 bg-white flex items-center gap-4">
            <button 
              onClick={() => { onAddToCart(product); onClose(); }}
              className="flex-1 bg-emerald-500 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 shadow-xl uppercase tracking-widest text-xs"
            >
              <ShoppingCart className="w-5 h-5" /> SAVATGA QO'SHISH
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
