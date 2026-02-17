
import React, { useState, useMemo, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { Category, REGIONS, Product, LocationData } from '../types';
import { Filter, SearchX, MapPin, Building2, Home, ChevronRight, Loader2 } from 'lucide-react';
import { LOCATION_HIERARCHY } from '../constants';
import { supabase } from '../services/supabase';

interface BuyerHomeProps {
  products: Product[];
  onAddToCart: (p: Product) => void;
  searchQuery: string;
  lang: 'uz' | 'ru';
  externalCategory?: Category | 'Hammasi';
  onCategoryChange?: (cat: Category | 'Hammasi') => void;
}

export const BuyerHome: React.FC<BuyerHomeProps> = ({ 
  products, 
  onAddToCart, 
  searchQuery, 
  lang,
  externalCategory = 'Hammasi',
  onCategoryChange
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Hammasi'>(externalCategory);
  const [selectedRegion, setSelectedRegion] = useState<string>('Hammasi');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Hammasi');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('Hammasi');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [siteContent, setSiteContent] = useState<any>({
    banners: [
      { id: 1, label: "Yangi Hosil", title: "Daladan Dasturxonga: \nEng Sarxil Hosil!", desc: "Quyoshli O'zbekiston zaminida yetilgan mahsulotlar.", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1200", color: "from-emerald-900", accent: "text-emerald-400" }
    ]
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const { data } = await supabase.from('site_settings').select('*').eq('key', 'main').single();
      if (data && data.value) {
        setSiteContent(data.value);
      }
    };
    fetchSettings();
  }, []);

  const [dynamicRegions] = useState<string[]>(REGIONS);
  const [dynamicHierarchy] = useState<LocationData>(LOCATION_HIERARCHY);

  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  useEffect(() => {
    if (siteContent.banners.length > 1) {
      const timer = setInterval(() => {
        setCurrentBannerIndex((prev) => (prev + 1) % siteContent.banners.length);
      }, 7000);
      return () => clearInterval(timer);
    }
  }, [siteContent.banners.length]);

  // Hierarchical Logic
  const districts = useMemo(() => {
    if (selectedRegion === 'Hammasi') return [];
    return Object.keys(dynamicHierarchy[selectedRegion] || {});
  }, [selectedRegion, dynamicHierarchy]);

  const neighborhoods = useMemo(() => {
    if (selectedDistrict === 'Hammasi') return [];
    return dynamicHierarchy[selectedRegion]?.[selectedDistrict] || [];
  }, [selectedRegion, selectedDistrict, dynamicHierarchy]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory === 'Hammasi' || p.category === selectedCategory;
      
      let matchesLocation = true;
      if (selectedRegion !== 'Hammasi') {
        matchesLocation = p.region === selectedRegion;
        if (selectedDistrict !== 'Hammasi') {
          matchesLocation = matchesLocation && p.district === selectedDistrict;
          if (selectedNeighborhood !== 'Hammasi') {
            matchesLocation = matchesLocation && p.neighborhood === selectedNeighborhood;
          }
        }
      }

      const query = searchQuery.toLowerCase();
      const matchesSearch = !query || p.name.toLowerCase().includes(query) || p.nameRu.toLowerCase().includes(query);

      return matchesCategory && matchesLocation && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory, selectedRegion, selectedDistrict, selectedNeighborhood]);

  const currentBanner = siteContent.banners[currentBannerIndex] || siteContent.banners[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {!searchQuery && currentBanner && (
        <div className={`relative h-64 sm:h-80 md:h-[450px] rounded-[3rem] overflow-hidden mb-12 bg-gradient-to-r ${currentBanner.color} group shadow-2xl transition-all duration-1000`}>
          <img src={currentBanner.image} className="absolute inset-0 w-full h-full object-cover opacity-50" alt={currentBanner.label} />
          <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-16 text-white z-10">
            <div className="inline-block bg-white/20 backdrop-blur-xl px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6 w-fit border border-white/20">{currentBanner.label}</div>
            <h1 className="text-3xl sm:text-6xl font-black mb-6 leading-tight whitespace-pre-line drop-shadow-2xl">{currentBanner.title}</h1>
          </div>
        </div>
      )}

      {/* Hierarchical Location Filter */}
      <div className="mb-10 space-y-4">
        {/* Step 1: Regions */}
        <div className="flex items-center gap-3 bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm overflow-x-auto hide-scrollbar">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
            <MapPin className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Viloyat:</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => { setSelectedRegion('Hammasi'); setSelectedDistrict('Hammasi'); setSelectedNeighborhood('Hammasi'); }} 
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${selectedRegion === 'Hammasi' ? 'bg-emerald-600 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
            >
              Hamma viloyatlar
            </button>
            {dynamicRegions.map(reg => (
              <button 
                key={reg} 
                onClick={() => { setSelectedRegion(reg); setSelectedDistrict('Hammasi'); setSelectedNeighborhood('Hammasi'); }} 
                className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-2 ${selectedRegion === reg ? 'bg-emerald-600 text-white' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Districts (Only if Region is selected) */}
        {selectedRegion !== 'Hammasi' && districts.length > 0 && (
          <div className="flex items-center gap-3 bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm overflow-x-auto hide-scrollbar animate-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl shrink-0">
              <Building2 className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Tuman:</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => { setSelectedDistrict('Hammasi'); setSelectedNeighborhood('Hammasi'); }} 
                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${selectedDistrict === 'Hammasi' ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-400'}`}
              >
                Hamma tumanlar
              </button>
              {districts.map(dist => (
                <button 
                  key={dist} 
                  onClick={() => { setSelectedDistrict(dist); setSelectedNeighborhood('Hammasi'); }} 
                  className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${selectedDistrict === dist ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-400'}`}
                >
                  {dist}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Neighborhoods (Only if District is selected) */}
        {selectedDistrict !== 'Hammasi' && neighborhoods.length > 0 && (
          <div className="flex items-center gap-3 bg-white p-4 rounded-[2rem] border border-gray-100 shadow-sm overflow-x-auto hide-scrollbar animate-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-600 rounded-xl shrink-0">
              <Home className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">Mahalla:</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedNeighborhood('Hammasi')} 
                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${selectedNeighborhood === 'Hammasi' ? 'bg-amber-600 text-white' : 'bg-gray-50 text-gray-400'}`}
              >
                Hamma mahallalar
              </button>
              {neighborhoods.map(mah => (
                <button 
                  key={mah} 
                  onClick={() => setSelectedNeighborhood(mah)} 
                  className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all ${selectedNeighborhood === mah ? 'bg-amber-600 text-white' : 'bg-gray-50 text-gray-400'}`}
                >
                  {mah}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onOpenDetail={setSelectedProduct} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-gray-100">
           <SearchX className="w-16 h-16 text-gray-200 mx-auto mb-4" />
           <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Ushbu hududda mahsulot topilmadi</p>
        </div>
      )}

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={onAddToCart} lang={lang} />
    </div>
  );
};
