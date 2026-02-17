
import { Product, Category, LocationData } from './types';

export const COLORS = {
  primary: '#10b981', // Emerald-500
  secondary: '#facc15', // Yellow-400
  accent: '#78350f', // Brown-900
};

export const LOCATION_HIERARCHY: LocationData = {
  'Toshkent shahri': {
    'Yunusobod': ['Bodomzor', 'Minor', 'Markaziy', 'Tiklanish', 'Obod', 'G\'ayratiy', 'Yangi Yunusobod'],
    'Chilonzor': ['Oqtepa', 'Qatortol', 'Gulsaroy', 'Cho\'ponota', 'Do\'mbirobod', 'Katta Chilonzor', 'Navro\'z'],
    'Mirzo Ulugbek': ['Buyuk Ipak Yo\'li', 'Oqqo\'rg\'on', 'Shalola', 'Oltintepa', 'Olimlar', 'Podsho bog\''],
    'Mirabod': ['Tong yulduzi', 'Salar', 'Movarounnahr', 'Inoqobod', 'Baynalmilal'],
    'Shayxontohur': ['Ko\'kcha', 'Chorsu', 'Oqlon', 'Tinchlik', 'Gulbozor', 'Bog\' ko\'cha', 'Zangiota'],
    'Olmazor': ['Qoraqamish', 'Chimboy', 'G\'alaba', 'Universitet', 'Paxta', 'Istiqlol'],
    'Yakkasaroy': ['Bobur', 'Qushbegi', 'Boshliq', 'To\'qimachi', 'Konstitutsiya'],
    'Sergeli': ['Qipchoq', 'Habibiy', 'Ittifoq', 'Sug\'diyona', 'Yangi Sergeli'],
    'Uchtepa': ['Vatan', 'Guzar', 'Farhod', 'Shirinkent', 'Taqachi', 'Latifguzar'],
    'Yashnobod': ['Tuzel', 'Iltifot', 'Navro\'zobod', 'Do\'stobod', 'Jarqo\'rg\'on', 'Osh'],
    'Bektemir': ['Binokor', 'Majnuntol', 'Abay', 'Gulbog\'', 'Mirishkor'],
    'Yangihayot': ['Yangi Choshtepa', 'Xo\'ja Uchqun', 'Gulshanobod', 'Al-Farg\'oniy']
  },
  'Sirdaryo viloyati': {
    'Guliston shahri': ['Do\'stlik', 'Ulug\'bek', 'Buyuk kelajak', 'Bahor'],
    'Guliston tumani': ['Dehqonobod', 'Oltin vodiy', 'Beshbuloq', 'Humo'],
    'Boyovut': ['Boyovut', 'Bekat', 'G\'allakor', 'Lalmikor'],
    'Mirzaobod': ['Navro\'z', 'Oqoltin', 'Mirzaobod', 'Gulbahor'],
    'Oqoltin': ['Sardoba', 'Bo\'ston', 'Shodlik', 'Mustaqillik'],
    'Sayxunobod': ['Sayxun', 'Ittifoq', 'Navbahor', 'Paxtakor'],
    'Sardoba': ['Paxtaobod', 'Qo\'rg\'ontepa', 'G\'alaba', 'Birlik'],
    'Sirdaryo tumani': ['Sirdaryo', 'Baxt', 'Ziyokor', 'Mevazor'],
    'Yangiyer': ['Yangiyer', 'Obod', 'Ma\'rifat', 'Shukrona'],
    'Xovos': ['Xovos', 'Binokor', 'Gulbahor', 'Istiqlol']
  }
};

export const MOCK_PRODUCTS: Product[] = [];
