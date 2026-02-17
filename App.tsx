
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { AdminAuthModal } from './components/AdminAuthModal';
import { Footer } from './components/Footer';
import { BuyerHome } from './pages/BuyerHome';
import { CartPage } from './pages/CartPage';
import { SupportCenter } from './pages/SupportCenter';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPanel } from './pages/AdminPanel';
import { Role, Product, CartItem, Category, Order, User } from './types';
import { supabase } from './services/supabase';
import { X, Loader2 } from 'lucide-react';

const mapProduct = (p: any): Product => ({
  id: p.id,
  name: p.name,
  nameRu: p.name_ru || p.name_ru || '',
  description: p.description,
  category: p.category,
  pricePerKg: p.price_per_kg,
  stockKg: p.stock_kg,
  farmerId: p.farmer_id || '',
  farmerName: p.farmer_name || 'Admin',
  farmerPhone: p.farmer_phone || '712000000',
  harvestDate: p.harvest_date,
  isOrganic: p.is_organic,
  region: p.region,
  district: p.district || '',
  neighborhood: p.neighborhood || '',
  images: p.images || [],
  minOrderKg: p.min_order_kg || 1,
  rating: p.rating || 5
});

const mapOrder = (o: any): Order => ({
  id: o.id,
  buyerId: o.buyer_id || '',
  buyerName: o.buyer_name || '',
  buyerPhone: o.buyer_phone || '',
  buyerAddress: {
    region: o.region || '',
    district: o.district || '',
    neighborhood: o.neighborhood || '',
  },
  items: (o.order_items || []).map((oi: any) => ({
    id: oi.product_id,
    name: oi.name,
    quantity: oi.quantity,
    pricePerKg: oi.price_at_purchase,
    images: [] // images usually not stored in order items for efficiency
  })),
  totalAmount: o.total_amount,
  status: o.status,
  paymentMethod: o.payment_method || 'cash',
  createdAt: new Date(o.created_at).toLocaleString('uz-UZ')
});

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);
  
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lang, setLang] = useState<'uz' | 'ru'>('uz');
  const [externalCategory, setExternalCategory] = useState<Category | 'Hammasi'>('Hammasi');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const initApp = async () => {
      setLoading(true);
      try {
        const { data: prodData } = await supabase.from('products').select('*').order('created_at', { ascending: false });
        if (prodData) setProducts(prodData.map(mapProduct));

        const { data: ordData } = await supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false });
        if (ordData) setOrders(ordData.map(mapOrder));

        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
          if (profile) {
            setCurrentUser(profile as any);
            setIsAuthenticated(true);
          }
        }
      } catch (err) {
        console.error('Supabase Init Error:', err);
      } finally {
        setLoading(false);
      }
    };
    initApp();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setIsAdminAuthenticated(false);
    setCurrentUser(null);
    navigate('/');
  };

  const onAddProduct = (newP: Product) => {
    setProducts([newP, ...products]);
  };

  const onDeleteProduct = async (id: string) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const onConfirmOrder = async (newOrder: Order) => {
    const { data: orderData, error: orderErr } = await supabase.from('orders').insert([{
      buyer_id: currentUser?.id,
      buyer_name: newOrder.buyerName,
      buyer_phone: newOrder.buyerPhone,
      region: newOrder.buyerAddress.region,
      district: newOrder.buyerAddress.district,
      neighborhood: newOrder.buyerAddress.neighborhood,
      total_amount: newOrder.totalAmount,
      status: 'pending',
      payment_method: 'cash'
    }]).select();

    if (!orderErr && orderData) {
      const itemsToInsert = newOrder.items.map(item => ({
        order_id: orderData[0].id,
        product_id: item.id,
        name: item.name,
        quantity: item.quantity,
        price_at_purchase: item.pricePerKg,
        needs_cooling: item.needsCooling
      }));
      await supabase.from('order_items').insert(itemsToInsert);
      
      const { data: fullOrder } = await supabase.from('orders').select('*, order_items(*)').eq('id', orderData[0].id).single();
      if (fullOrder) {
        setOrders([mapOrder(fullOrder), ...orders]);
      }
      setCart([]);
    } else if (orderErr) {
      console.error("Order Error:", orderErr);
      alert("Buyurtmani rasmiylashtirishda xatolik yuz berdi: " + orderErr.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-12 h-12 text-emerald-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar currentRole="buyer" setRole={() => {}} cartCount={cart.length} onSearch={setSearchQuery} lang={lang} setLang={setLang} isAuthenticated={isAuthenticated} onOpenLogin={() => setIsAuthModalOpen(true)} onLogout={handleLogout} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<BuyerHome products={products} onAddToCart={(p) => setCart([...cart, {...p, quantity: p.minOrderKg, needsCooling: false}])} searchQuery={searchQuery} lang={lang} externalCategory={externalCategory} onCategoryChange={setExternalCategory} />} />
          <Route path="/cart" element={<CartPage items={cart} currentUser={currentUser} onUpdateQty={(id, d) => setCart(cart.map(i => i.id === id ? {...i, quantity: i.quantity + d} : i))} onRemove={(id) => setCart(cart.filter(i => i.id !== id))} onToggleCooling={(id) => setCart(cart.map(i => i.id === id ? {...i, needsCooling: !i.needsCooling} : i))} lang={lang} onConfirmOrder={onConfirmOrder} isAuthenticated={isAuthenticated} onOpenLogin={() => setIsAuthModalOpen(true)} />} />
          <Route path="/support" element={<SupportCenter />} />
          <Route path="/admin" element={isAdminAuthenticated ? <AdminPanel products={products} orders={orders} onDeleteProduct={onDeleteProduct} onAddProduct={onAddProduct} /> : <Navigate to="/" />} />
          <Route path="/profile" element={<ProfilePage user={currentUser} orders={orders} onLogout={handleLogout} onUpdateUser={() => {}} lang={lang} setLang={setLang} onOpenLogin={() => setIsAuthModalOpen(true)} />} />
        </Routes>
      </main>
      <Footer onCategorySelect={setExternalCategory} onInfoClick={() => {}} onAdminClick={() => setIsAdminAuthModalOpen(true)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onLoginSuccess={() => window.location.reload()} />
      <AdminAuthModal isOpen={isAdminAuthModalOpen} onClose={() => setIsAdminAuthModalOpen(false)} onSuccess={() => { setIsAdminAuthenticated(true); navigate('/admin'); }} />
    </div>
  );
};

const App: React.FC = () => <HashRouter><AppContent /></HashRouter>;
export default App;
