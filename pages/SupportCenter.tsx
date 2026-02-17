
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  ChevronRight,
  Headphones,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';
import { supabase } from '../services/supabase';

export const SupportCenter: React.FC = () => {
  const [siteContent, setSiteContent] = useState<any>({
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
      const { data } = await supabase.from('site_settings').select('*').eq('key', 'main').single();
      if (data && data.value) {
        setSiteContent(data.value);
      }
    };
    fetchSettings();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-24">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-blue-600 text-white rounded-[2.5rem] flex items-center justify-center mb-8 mx-auto shadow-2xl shadow-blue-100">
              <Headphones className="w-12 h-12" />
            </div>
            <h1 className="text-5xl font-black text-gray-900 leading-tight whitespace-pre-line">{siteContent.support.title}</h1>
            <p className="text-gray-500 font-bold text-xl leading-relaxed max-w-2xl mx-auto">{siteContent.support.desc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <a href={`tel:+998${siteContent.support.phone.replace(/\s/g, '')}`} className="flex items-center gap-6 p-10 bg-white rounded-[3.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all group">
               <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-inner"><Phone className="w-10 h-10" /></div>
               <div className="flex-1">
                  <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Call-markaz</p>
                  <p className="text-2xl font-black text-gray-900">+998 {siteContent.support.phone}</p>
               </div>
               <ChevronRight className="w-6 h-6 text-gray-300 group-hover:translate-x-2 transition-transform" />
            </a>

            <div className="flex items-center gap-6 p-10 bg-white rounded-[3.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all group">
               <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-inner"><Mail className="w-10 h-10" /></div>
               <div className="flex-1">
                  <p className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Elektron pochta</p>
                  <p className="text-2xl font-black text-gray-900">{siteContent.support.email}</p>
               </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Manzilimiz", val: siteContent.support.address, icon: MapPin, color: "emerald" },
              { label: "Ish vaqti", val: siteContent.support.hours, icon: Clock, color: "blue" },
              { label: "Telegram", val: siteContent.support.telegram, icon: Headphones, color: "amber" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 text-center">
                 <item.icon className={`w-8 h-8 mx-auto mb-4 text-emerald-500`} />
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{item.label}</p>
                 <p className="text-sm font-black text-gray-900">{item.val}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
