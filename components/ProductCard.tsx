
import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onOpenDetail?: (p: Product) => void;
  lang: 'uz' | 'ru';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onOpenDetail, lang }) => {
  const name = lang === 'uz' ? product.name : product.nameRu;

  return (
    <div 
      onClick={() => onOpenDetail && onOpenDetail(product)}
      className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full border border-gray-100 cursor-pointer active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.images[0]} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {product.isOrganic && (
          <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[9px] font-black px-2.5 py-1.5 rounded-xl uppercase tracking-widest shadow-lg">
            Organic
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-xl text-xs font-black flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          {product.rating}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-black text-gray-800 line-clamp-2 mb-1 group-hover:text-emerald-600 transition-colors leading-tight">
          {name}
        </h3>
        
        <div className="flex items-start gap-1.5 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-4">
          <MapPin className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
          <span className="line-clamp-2">
            {product.neighborhood}, {product.district}
          </span>
        </div>

        <div className="mt-auto">
          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-xl font-black text-gray-900">{product.pricePerKg.toLocaleString()}</span>
            <span className="text-[10px] text-gray-400 font-black uppercase">so'm/kg</span>
          </div>

          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black py-3 rounded-2xl transition-all shadow-lg shadow-emerald-50 uppercase text-[10px] tracking-widest"
          >
            Savatga qo'shish
          </button>
        </div>
      </div>
    </div>
  );
};
