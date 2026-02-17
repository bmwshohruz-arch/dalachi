
export type Role = 'buyer' | 'farmer' | 'support';

export interface FarmerProfile {
  name: string;
  farmName: string;
  region: string;
  district: string;
  neighborhood: string;
  phone: string;
  isCompleted: boolean;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface User {
  id: string;
  phone: string;
  name: string;
  role: Role;
  region?: string;
  district?: string;
  neighborhood?: string;
  location?: UserLocation;
  avatar?: string;
  farmerProfile?: FarmerProfile;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  nameRu: string;
  description: string;
  category: string;
  pricePerKg: number;
  stockKg: number;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  harvestDate: string;
  isOrganic: boolean;
  region: string;
  district: string;
  neighborhood: string;
  images: string[];
  minOrderKg: number;
  bulkDiscount?: { minKg: number; discountPercent: number };
  rating: number;
  tasteRating?: number;
  reviews?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
  needsCooling: boolean;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  buyerAddress: {
    region: string;
    district: string;
    neighborhood: string;
  };
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'delivered' | 'cancelled';
  paymentMethod: 'payme' | 'click' | 'cash';
  createdAt: string;
}

export enum Category {
  SABZAVOT = 'Sabzavot',
  MEVALAR = 'Mevalar',
  KOKATLAR = "Ko'katlar",
  URUG = "Urug'",
  YEM_YEMISH = 'Yem va yemish',
  VETERINARIYA = 'Hayvonlar uchun dori',
  ISH_QUROLLARI = 'Ish qurollari',
  BOSHQA = 'Boshqa mahsulotlar'
}

export const REGIONS = [
  'Toshkent shahri',
  'Sirdaryo viloyati'
];

export interface LocationData {
  [region: string]: {
    [district: string]: string[]; 
  };
}
