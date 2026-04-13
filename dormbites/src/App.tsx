/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  ShoppingBag, 
  User, 
  Home as HomeIcon, 
  ChevronLeft, 
  Star, 
  Clock, 
  Plus, 
  Minus, 
  MapPin, 
  CreditCard, 
  Users, 
  CheckCircle2, 
  Truck, 
  Timer,
  ArrowRight,
  Gift,
  Flame,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Screen = 'home' | 'restaurant' | 'cart' | 'checkout' | 'tracking' | 'profile';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface Restaurant {
  id: string;
  name: string;
  rating: number;
  deliveryTime: string;
  image: string;
  category: string;
  isLateNight?: boolean;
  menu: MenuItem[];
}

interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
}

// --- Mock Data ---

const RESTAURANTS: Restaurant[] = [
  {
    id: '1',
    name: 'Campus Grill',
    rating: 4.8,
    deliveryTime: '15-20 min',
    image: 'https://picsum.photos/seed/grill/400/300',
    category: 'Fast Food',
    menu: [
      { id: 'm1', name: 'Dorm Burger', price: 8.99, description: 'Double patty with secret sauce', image: 'https://picsum.photos/seed/burger/200/200' },
      { id: 'm2', name: 'Study Fries', price: 3.99, description: 'Extra crispy with sea salt', image: 'https://picsum.photos/seed/fries/200/200' },
      { id: 'm3', name: 'Cumberland Shake', price: 4.50, description: 'Thick chocolate goodness', image: 'https://picsum.photos/seed/shake/200/200' },
    ]
  },
  {
    id: '2',
    name: 'Lebanon Pizza Co.',
    rating: 4.6,
    deliveryTime: '25-35 min',
    image: 'https://picsum.photos/seed/pizza/400/300',
    category: 'Late Night',
    isLateNight: true,
    menu: [
      { id: 'm4', name: 'Pepperoni Party', price: 12.99, description: 'Classic pepperoni and mozzarella', image: 'https://picsum.photos/seed/piz1/200/200' },
      { id: 'm5', name: 'Veggie Dorm', price: 11.99, description: 'Fresh veggies from local market', image: 'https://picsum.photos/seed/piz2/200/200' },
      { id: 'm6', name: 'Garlic Knots (6)', price: 5.99, description: 'Buttery and garlicky', image: 'https://picsum.photos/seed/knots/200/200' },
    ]
  },
  {
    id: '3',
    name: 'Study Snacks Café',
    rating: 4.9,
    deliveryTime: '10-15 min',
    image: 'https://picsum.photos/seed/cafe/400/300',
    category: 'Healthy',
    menu: [
      { id: 'm7', name: 'A+ Acai Bowl', price: 9.50, description: 'Fresh berries and granola', image: 'https://picsum.photos/seed/acai/200/200' },
      { id: 'm8', name: 'Green Tea Matcha', price: 4.99, description: 'Energy boost for finals', image: 'https://picsum.photos/seed/matcha/200/200' },
      { id: 'm9', name: 'Avocado Toast', price: 7.99, description: 'Sourdough with chili flakes', image: 'https://picsum.photos/seed/avocado/200/200' },
    ]
  }
];

const DORMS = [
  'Cumberland Hall',
  'Justin Potter Hall',
  'Edward Hall',
  'South Hall',
  'West Hall',
  'University Commons'
];

// --- Components ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDorm, setSelectedDorm] = useState(DORMS[0]);
  const [isGroupOrder, setIsGroupOrder] = useState(false);
  const [orderStatus, setOrderStatus] = useState<'preparing' | 'delivering' | 'delivered'>('preparing');

  // --- Logic ---

  const addToCart = (item: MenuItem, restaurantId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, restaurantId }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i.id !== itemId);
    });
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const deliveryFee = 2.99;
  const finalTotal = cartTotal + deliveryFee;

  const handlePlaceOrder = () => {
    setCurrentScreen('tracking');
    setOrderStatus('preparing');
    // Simulate tracking
    setTimeout(() => setOrderStatus('delivering'), 5000);
    setTimeout(() => setOrderStatus('delivered'), 15000);
  };

  // --- Render Helpers ---

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col gap-6 p-4 pb-24"
          >
            <header className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-black text-orange-600 tracking-tighter">DormBites</h1>
                <p className="text-sm text-gray-500 font-medium">Cumberland University</p>
              </div>
              <div className="bg-orange-100 p-2 rounded-full">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
            </header>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search food or restaurants..."
                className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-orange-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Categories</h2>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                {[
                  { name: 'Late Night', icon: <Moon className="w-5 h-5" /> },
                  { name: 'Fast Food', icon: <Flame className="w-5 h-5" /> },
                  { name: 'Healthy', icon: <Star className="w-5 h-5" /> },
                  { name: 'Group', icon: <Users className="w-5 h-5" /> },
                ].map((cat) => (
                  <button key={cat.name} className="flex flex-col items-center gap-2 min-w-[80px]">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm hover:bg-orange-50 transition-colors">
                      <span className="text-orange-600">{cat.icon}</span>
                    </div>
                    <span className="text-xs font-bold text-gray-600">{cat.name}</span>
                  </button>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Featured Restaurants</h2>
              <div className="flex flex-col gap-4">
                {RESTAURANTS.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase())).map(restaurant => (
                  <motion.div 
                    key={restaurant.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedRestaurant(restaurant);
                      setCurrentScreen('restaurant');
                    }}
                    className="bg-white rounded-3xl overflow-hidden shadow-sm cursor-pointer group"
                  >
                    <div className="relative h-48">
                      <img 
                        src={restaurant.image} 
                        alt={restaurant.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {restaurant.isLateNight && (
                        <div className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                          <Moon className="w-3 h-3" /> Late Night
                        </div>
                      )}
                      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-xs font-bold">
                        <Clock className="w-3 h-3 text-orange-600" /> {restaurant.deliveryTime}
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-lg font-bold text-gray-900">{restaurant.name}</h3>
                        <div className="flex items-center gap-1 text-orange-600">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-bold">{restaurant.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 font-medium">{restaurant.category} • Free Delivery</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </motion.div>
        );

      case 'restaurant':
        if (!selectedRestaurant) return null;
        return (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="flex flex-col h-full bg-white"
          >
            <div className="relative h-64">
              <img src={selectedRestaurant.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <button 
                onClick={() => setCurrentScreen('home')}
                className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
              >
                <ChevronLeft className="w-6 h-6 text-gray-900" />
              </button>
            </div>
            
            <div className="flex-1 bg-white -mt-8 rounded-t-[40px] p-6 shadow-2xl overflow-y-auto">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">{selectedRestaurant.name}</h2>
                <div className="bg-orange-100 px-3 py-1 rounded-full flex items-center gap-1 text-orange-600">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold">{selectedRestaurant.rating}</span>
                </div>
              </div>
              <div className="flex gap-4 text-sm font-bold text-gray-500 mb-6">
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {selectedRestaurant.deliveryTime}</span>
                <span className="text-orange-600">Dorm Delivery Available</span>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Menu</h3>
                {selectedRestaurant.menu.map(item => (
                  <div key={item.id} className="flex gap-4 items-center bg-gray-50 p-4 rounded-3xl">
                    <img src={item.image} className="w-20 h-20 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{item.name}</h4>
                      <p className="text-xs text-gray-500 mb-2 line-clamp-1">{item.description}</p>
                      <span className="text-orange-600 font-black">${item.price.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={() => addToCart(item, selectedRestaurant.id)}
                      className="bg-orange-600 text-white p-2 rounded-xl shadow-lg active:scale-90 transition-transform"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-white border-t">
                <button 
                  onClick={() => setCurrentScreen('cart')}
                  className="w-full bg-orange-600 text-white py-4 rounded-2xl font-black flex justify-between px-6 shadow-xl shadow-orange-200"
                >
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5" />
                    View Cart ({cart.reduce((a, b) => a + b.quantity, 0)})
                  </span>
                  <span>${cartTotal.toFixed(2)}</span>
                </button>
              </div>
            )}
          </motion.div>
        );

      case 'cart':
        return (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="flex flex-col h-full bg-gray-50"
          >
            <header className="p-6 flex items-center gap-4 bg-white">
              <button onClick={() => setCurrentScreen('restaurant')} className="p-2 bg-gray-100 rounded-full">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-black text-gray-900">Your Cart</h2>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                  <ShoppingBag className="w-16 h-16 opacity-20" />
                  <p className="font-bold">Your cart is empty</p>
                  <button 
                    onClick={() => setCurrentScreen('home')}
                    className="text-orange-600 font-bold"
                  >
                    Go find some snacks!
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-3xl flex gap-4 items-center shadow-sm">
                    <img src={item.image} className="w-16 h-16 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{item.name}</h4>
                      <span className="text-orange-600 font-black">${item.price.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-gray-100 p-1 rounded-xl">
                      <button onClick={() => removeFromCart(item.id)} className="p-1 text-gray-500"><Minus className="w-4 h-4" /></button>
                      <span className="font-black text-sm">{item.quantity}</span>
                      <button onClick={() => addToCart(item, item.restaurantId)} className="p-1 text-orange-600"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="bg-white p-6 rounded-t-[40px] shadow-2xl space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-500 font-bold">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-bold">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-900 text-xl font-black pt-2 border-t">
                    <span>Total</span>
                    <span className="text-orange-600">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="relative">
                  <Gift className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-600 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Promo Code"
                    className="w-full bg-gray-100 border-none rounded-2xl py-4 pl-12 pr-4 font-bold focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button 
                  onClick={() => setCurrentScreen('checkout')}
                  className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-200 flex justify-center items-center gap-2"
                >
                  Checkout <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </motion.div>
        );

      case 'checkout':
        return (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="flex flex-col h-full bg-gray-50"
          >
            <header className="p-6 flex items-center gap-4 bg-white">
              <button onClick={() => setCurrentScreen('cart')} className="p-2 bg-gray-100 rounded-full">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-black text-gray-900">Checkout</h2>
            </header>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <section className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900">Delivery Location</h3>
                <div className="bg-white p-4 rounded-3xl shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <MapPin className="w-5 h-5 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Your Dorm</p>
                      <select 
                        value={selectedDorm}
                        onChange={(e) => setSelectedDorm(e.target.value)}
                        className="w-full border-none p-0 font-black text-gray-900 focus:ring-0 bg-transparent"
                      >
                        {DORMS.map(dorm => <option key={dorm} value={dorm}>{dorm}</option>)}
                      </select>
                    </div>
                  </div>
                  <input 
                    type="text" 
                    placeholder="Room Number (e.g. 204B)"
                    className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 font-bold focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-lg font-bold text-gray-900">Payment Method</h3>
                <div className="bg-white p-4 rounded-3xl shadow-sm flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-gray-900">Apple Pay</p>
                    <p className="text-xs text-gray-500 font-bold">Default Payment</p>
                  </div>
                  <button className="text-orange-600 font-bold text-sm">Change</button>
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-900">Order Options</h3>
                  <div className="bg-orange-100 px-2 py-1 rounded-lg text-[10px] font-black text-orange-600 uppercase tracking-tighter">Student Special</div>
                </div>
                <div 
                  onClick={() => setIsGroupOrder(!isGroupOrder)}
                  className={`bg-white p-4 rounded-3xl shadow-sm flex items-center gap-3 border-2 transition-all cursor-pointer ${isGroupOrder ? 'border-orange-600' : 'border-transparent'}`}
                >
                  <div className={`p-2 rounded-full ${isGroupOrder ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-gray-900">Group Order</p>
                    <p className="text-xs text-gray-500 font-bold">Split the bill with roommates</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isGroupOrder ? 'border-orange-600 bg-orange-600' : 'border-gray-300'}`}>
                    {isGroupOrder && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                </div>
              </section>
            </div>

            <div className="bg-white p-6 rounded-t-[40px] shadow-2xl">
              <button 
                onClick={handlePlaceOrder}
                className="w-full bg-orange-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-orange-200"
              >
                Place Order • ${finalTotal.toFixed(2)}
              </button>
            </div>
          </motion.div>
        );

      case 'tracking':
        return (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col h-full bg-white"
          >
            <div className="flex-1 relative overflow-hidden">
              {/* Mock Map */}
              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                <div className="relative w-full h-full bg-[url('https://picsum.photos/seed/map/800/1200')] bg-cover opacity-50 grayscale" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="bg-orange-600 p-3 rounded-full shadow-2xl"
                  >
                    <Truck className="w-8 h-8 text-white" />
                  </motion.div>
                </div>
                <div className="absolute top-1/3 right-1/4">
                  <div className="bg-white p-2 rounded-full shadow-lg">
                    <MapPin className="w-6 h-6 text-red-600" />
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setCurrentScreen('home')}
                className="absolute top-6 left-6 bg-white p-2 rounded-full shadow-lg"
              >
                <ChevronLeft className="w-6 h-6 text-gray-900" />
              </button>
            </div>

            <div className="bg-white p-8 rounded-t-[40px] shadow-2xl -mt-12 relative z-10 space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">
                    {orderStatus === 'preparing' && 'Preparing your feast...'}
                    {orderStatus === 'delivering' && 'Out for delivery!'}
                    {orderStatus === 'delivered' && 'Enjoy your meal!'}
                  </h2>
                  <p className="text-gray-500 font-bold">Estimated arrival: 15-25 min</p>
                </div>
                <div className="bg-orange-100 p-4 rounded-3xl">
                  <Timer className="w-8 h-8 text-orange-600" />
                </div>
              </div>

              <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: '0%' }}
                  animate={{ 
                    width: orderStatus === 'preparing' ? '30%' : orderStatus === 'delivering' ? '70%' : '100%' 
                  }}
                  className="absolute inset-y-0 left-0 bg-orange-600 rounded-full"
                />
              </div>

              <div className="bg-orange-50 p-4 rounded-2xl flex gap-3 items-center">
                <div className="bg-orange-600 p-2 rounded-full">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <p className="text-sm font-bold text-orange-900">
                  Driver is familiar with <span className="underline">{selectedDorm}</span>
                </p>
              </div>

              <div className="flex items-center gap-4 border-t pt-6">
                <img src="https://picsum.photos/seed/driver/100/100" className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div className="flex-1">
                  <p className="font-black text-gray-900">Marcus J.</p>
                  <p className="text-xs text-gray-500 font-bold">Your DormBites Hero</p>
                </div>
                <button className="bg-gray-100 p-3 rounded-2xl text-gray-900 font-bold">Call</button>
              </div>
            </div>
          </motion.div>
        );

      case 'profile':
        return (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-full bg-gray-50 p-6 gap-6"
          >
            <header className="flex flex-col items-center gap-4 mt-8">
              <div className="relative">
                <img src="https://picsum.photos/seed/user/200/200" className="w-24 h-24 rounded-[40px] object-cover shadow-xl" referrerPolicy="no-referrer" />
                <div className="absolute -bottom-2 -right-2 bg-orange-600 p-2 rounded-2xl border-4 border-gray-50">
                  <Star className="w-4 h-4 text-white fill-current" />
                </div>
              </div>
              <div className="text-center">
                <h2 className="text-2xl font-black text-gray-900">Alex Student</h2>
                <p className="text-sm text-gray-500 font-bold">Sophomore • Cumberland University</p>
              </div>
            </header>

            <section className="bg-gradient-to-br from-orange-500 to-red-600 p-6 rounded-[40px] text-white shadow-xl shadow-orange-200">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-black">DormBites+</h3>
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase">Active</span>
              </div>
              <p className="text-sm font-medium mb-6 opacity-90">You've saved $42.50 on delivery fees this month!</p>
              <button className="w-full bg-white text-orange-600 py-3 rounded-2xl font-black text-sm">Manage Subscription</button>
            </section>

            <div className="space-y-3">
              {[
                { label: 'Order History', icon: <Clock className="w-5 h-5" /> },
                { label: 'Referral Rewards', icon: <Gift className="w-5 h-5" />, badge: '$10' },
                { label: 'Payment Methods', icon: <CreditCard className="w-5 h-5" /> },
                { label: 'Settings', icon: <User className="w-5 h-5" /> },
              ].map(item => (
                <button key={item.label} className="w-full bg-white p-4 rounded-3xl flex items-center gap-4 shadow-sm hover:bg-gray-100 transition-colors">
                  <div className="text-orange-600">{item.icon}</div>
                  <span className="flex-1 text-left font-bold text-gray-900">{item.label}</span>
                  {item.badge && <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded-lg text-xs font-black">{item.badge}</span>}
                  <ArrowRight className="w-4 h-4 text-gray-300" />
                </button>
              ))}
            </div>

            <button className="w-full py-4 text-red-600 font-black text-sm mt-auto">Sign Out</button>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans selection:bg-orange-200">
      {/* Mobile Frame */}
      <div className="w-full max-w-[400px] h-[850px] bg-gray-50 rounded-[60px] shadow-[0_0_0_12px_#1a1a1a,0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden relative flex flex-col border-[8px] border-black">
        {/* Status Bar */}
        <div className="h-12 bg-transparent flex justify-between items-center px-8 pt-2 relative z-50">
          <span className="text-sm font-black text-gray-900">9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-4 h-4 rounded-full border-2 border-gray-900" />
            <div className="w-5 h-2.5 bg-gray-900 rounded-sm" />
          </div>
        </div>

        {/* Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-50" />

        {/* Screen Content */}
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {renderScreen()}
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        {['home', 'profile'].includes(currentScreen) && (
          <nav className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-10 py-6 flex justify-between items-center z-50 rounded-t-[40px]">
            <button 
              onClick={() => setCurrentScreen('home')}
              className={`flex flex-col items-center gap-1 ${currentScreen === 'home' ? 'text-orange-600' : 'text-gray-400'}`}
            >
              <HomeIcon className="w-6 h-6" />
              <span className="text-[10px] font-black uppercase tracking-widest">Home</span>
            </button>
            <button 
              onClick={() => setCurrentScreen('cart')}
              className={`flex flex-col items-center gap-1 relative ${currentScreen === 'cart' ? 'text-orange-600' : 'text-gray-400'}`}
            >
              <ShoppingBag className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
              <span className="text-[10px] font-black uppercase tracking-widest">Cart</span>
            </button>
            <button 
              onClick={() => setCurrentScreen('profile')}
              className={`flex flex-col items-center gap-1 ${currentScreen === 'profile' ? 'text-orange-600' : 'text-gray-400'}`}
            >
              <User className="w-6 h-6" />
              <span className="text-[10px] font-black uppercase tracking-widest">Profile</span>
            </button>
          </nav>
        )}

        {/* Home Indicator */}
        <div className="h-1.5 w-32 bg-gray-300 rounded-full mx-auto mb-2 absolute bottom-2 left-1/2 -translate-x-1/2" />
      </div>

      {/* Background Decoration */}
      <div className="fixed -z-10 top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-100 rounded-full blur-[120px] opacity-50" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-100 rounded-full blur-[120px] opacity-50" />
      </div>
    </div>
  );
}
