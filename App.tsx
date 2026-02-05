
import React, { useState, useMemo, useRef } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AiAssistant from './components/AiAssistant';
import { MOCK_PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, Category } from './types';
import { 
  ShoppingBag, 
  ChevronRight, 
  Zap, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  SlidersHorizontal,
  Star,
  X,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  
  // New States for functional buttons
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  
  // Filtering state
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 60000]);
  const [minRating, setMinRating] = useState<number>(0);

  const productsRef = useRef<HTMLElement>(null);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const categoryMatch = activeCategory === 'All' || p.category === activeCategory;
      const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
      const ratingMatch = p.rating >= minRating;
      return categoryMatch && priceMatch && ratingMatch;
    });
  }, [activeCategory, priceRange, minRating]);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNavClick = (type: 'all' | 'new' | 'best') => {
    setIsMobileMenuOpen(false);
    clearFilters();
    if (type === 'new') setActiveCategory('Electronics');
    if (type === 'best') setMinRating(4.8);
    scrollToProducts();
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearFilters = () => {
    setPriceRange([0, 60000]);
    setMinRating(0);
    setActiveCategory('All');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setSubscribed(true);
    setEmailInput('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onAiClick={() => setIsAiOpen(true)}
        onMenuClick={() => setIsMobileMenuOpen(true)}
        onNavClick={handleNavClick}
      />

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black text-white p-6 flex flex-col animate-in fade-in duration-300">
          <div className="flex justify-between items-center mb-12">
            <h1 className="text-xl font-bold tracking-tight">
              LUMINA <span className="font-light text-gray-400">LUXE</span>
            </h1>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
              <X className="w-8 h-8" />
            </button>
          </div>
          <nav className="flex flex-col gap-8 text-4xl font-bold">
            <button onClick={() => handleNavClick('all')} className="text-left hover:text-indigo-400 transition-colors">Shop All</button>
            <button onClick={() => handleNavClick('new')} className="text-left hover:text-indigo-400 transition-colors">New Arrivals</button>
            <button onClick={() => handleNavClick('best')} className="text-left hover:text-indigo-400 transition-colors">Best Sellers</button>
            <button onClick={() => { setIsMobileMenuOpen(false); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }} className="text-left hover:text-indigo-400 transition-colors text-2xl mt-4 opacity-60">About Us</button>
          </nav>
        </div>
      )}

      {/* Lookbook Modal */}
      {isLookbookOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/95 animate-in zoom-in-95 duration-300">
          <button onClick={() => setIsLookbookOpen(false)} className="absolute top-6 right-6 text-white p-2">
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-5xl w-full grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 text-white">
              <span className="text-indigo-400 font-bold tracking-widest uppercase text-xs">Season 2024</span>
              <h2 className="text-5xl font-bold">The Art of <br/>Living Well</h2>
              <p className="text-gray-400 text-lg leading-relaxed">Our latest collection explores the balance between organic forms and digital precision. Each piece is selected for its ability to transform the everyday into the extraordinary.</p>
              <button onClick={() => { setIsLookbookOpen(false); scrollToProducts(); }} className="px-8 py-4 bg-white text-black rounded-full font-bold flex items-center gap-2">
                Shop The Look <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1542744094-24638eff58bb?w=500&q=80" className="rounded-2xl aspect-[3/4] object-cover" alt="Look 1"/>
              <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&q=80" className="rounded-2xl aspect-[3/4] object-cover translate-y-8" alt="Look 2"/>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[65vh] md:h-[80vh] bg-gray-900 flex items-center overflow-hidden">
          <div className="absolute inset-0 opacity-50">
            <img 
              src="https://images.unsplash.com/photo-1549439602-43ebca2327af?w=1600&q=80" 
              className="w-full h-full object-cover" 
              alt="Hero"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
          
          <div className="relative max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-2xl space-y-6">
              <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-widest uppercase rounded">
                Special Collection
              </span>
              <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-none">
                Elevate Your <br />
                <span className="text-indigo-400">Digital Realm</span>
              </h2>
              <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                Experience the intersection of luxury design and cutting-edge technology. Curated for the modern visionary.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button 
                  onClick={() => setIsAiOpen(true)}
                  className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-indigo-50 transition-all flex items-center gap-2"
                >
                  Shop with AI <ChevronRight className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setIsLookbookOpen(true)}
                  className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-bold hover:bg-white/10 transition-all"
                >
                  View Lookbook
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bar */}
        <div className="bg-white border-b border-gray-100 py-6">
           <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-8 md:gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Truck className="w-5 h-5" /></div>
                <div><h4 className="text-sm font-bold">Fast Shipping</h4><p className="text-xs text-gray-500">Free within Metro Manila</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><ShieldCheck className="w-5 h-5" /></div>
                <div><h4 className="text-sm font-bold">Secure Payments</h4><p className="text-xs text-gray-500">GCash / Maya / CC</p></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Zap className="w-5 h-5" /></div>
                <div><h4 className="text-sm font-bold">Expert Support</h4><p className="text-xs text-gray-500">24/7 AI Assistance</p></div>
              </div>
           </div>
        </div>

        {/* Shopping Section */}
        <section ref={productsRef} className="max-w-7xl mx-auto px-4 py-16 scroll-mt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">The Essentials</h2>
              <p className="text-gray-500">Discover our most popular tech and lifestyle pieces.</p>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar max-w-[200px] sm:max-w-none">
                {CATEGORIES.map(category => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category as Category)}
                    className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                      activeCategory === category 
                        ? 'bg-black text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setIsFilterExpanded(!isFilterExpanded)}
                className={`p-2 rounded-full border transition-all ${
                  isFilterExpanded || minRating > 0 || priceRange[0] > 0 || priceRange[1] < 60000
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
                title="Filters"
              >
                <SlidersHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          {isFilterExpanded && (
            <div className="mb-12 p-6 bg-white rounded-3xl border border-gray-100 shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Price Range */}
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    Price Range 
                    <span className="text-indigo-600 font-medium">₱{priceRange[0].toLocaleString()} — ₱{priceRange[1].toLocaleString()}</span>
                  </label>
                  <input 
                    type="range" 
                    min="0" 
                    max="60000" 
                    step="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <span>₱0</span>
                    <span>₱60,000</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="space-y-4">
                  <label className="text-sm font-bold text-gray-900">Minimum Rating</label>
                  <div className="flex gap-2">
                    {[0, 3, 4, 4.5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMinRating(rating)}
                        className={`flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                          minRating === rating
                            ? 'bg-black border-black text-white'
                            : 'bg-white border-gray-100 text-gray-500 hover:border-gray-300'
                        }`}
                      >
                        {rating === 0 ? 'Any' : (
                          <>
                            {rating}+ <Star className={`w-3 h-3 ${minRating === rating ? 'fill-white' : 'fill-gray-400'}`} />
                          </>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-end justify-end gap-3">
                  <button 
                    onClick={clearFilters}
                    className="px-6 py-2.5 text-sm font-bold text-gray-500 hover:text-black transition-colors flex items-center gap-2"
                  >
                    <X className="w-4 h-4" /> Clear All
                  </button>
                  <button 
                    onClick={() => setIsFilterExpanded(false)}
                    className="px-8 py-2.5 bg-black text-white rounded-xl text-sm font-bold hover:bg-gray-800 transition-all"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={addToCart}
                isWishlisted={wishlistIds.has(product.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24 bg-gray-50 rounded-[2.5rem] border border-dashed border-gray-200">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <ShoppingBag className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-500 mb-8 max-w-xs mx-auto">We couldn't find any products matching your current filters. Try adjusting them!</p>
              <button 
                onClick={clearFilters}
                className="px-8 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-all"
              >
                Reset all filters
              </button>
            </div>
          )}
        </section>

        {/* AI Promo Section */}
        <section className="bg-indigo-600 py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500 skew-x-[-20deg] translate-x-1/2 opacity-30" />
          <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center mb-8">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Can't decide what to get?</h2>
            <p className="text-indigo-100 max-w-2xl mb-10 text-lg">
              Let our intelligent assistant Lumina help you find the perfect gift or home tech setup. Just tell us who it's for or what you're looking for.
            </p>
            <button 
              onClick={() => setIsAiOpen(true)}
              className="px-10 py-5 bg-white text-indigo-600 rounded-full font-bold hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Start Chatting with Lumina
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              LUMINA <span className="font-light text-gray-400">LUXE</span>
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed">
              Curating the world's finest digital lifestyle products since 2024. Quality meets innovation.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Collections</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><button onClick={() => handleNavClick('all')} className="hover:text-black transition-colors">Digital Essentials</button></li>
              <li><button onClick={() => { clearFilters(); setActiveCategory('Wearables'); scrollToProducts(); }} className="hover:text-black transition-colors">Wearable Tech</button></li>
              <li><button onClick={() => { clearFilters(); setActiveCategory('Home'); scrollToProducts(); }} className="hover:text-black transition-colors">Home Automation</button></li>
              <li><button onClick={() => { clearFilters(); setActiveCategory('Lifestyle'); scrollToProducts(); }} className="hover:text-black transition-colors">Wellness</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-black transition-colors">Home</button></li>
              <li><button className="hover:text-black transition-colors">Careers</button></li>
              <li><button className="hover:text-black transition-colors">Press</button></li>
              <li><button className="hover:text-black transition-colors">Sustainability</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            {subscribed ? (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-xl border border-green-100 animate-in zoom-in-95 duration-300">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm font-bold">Successfully joined!</span>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-4">Get first access to limited releases.</p>
                <form onSubmit={handleSubscribe} className="flex gap-2">
                   <input 
                     type="email" 
                     required
                     value={emailInput}
                     onChange={(e) => setEmailInput(e.target.value)}
                     placeholder="Enter your email" 
                     className="bg-gray-100 px-4 py-2 rounded-lg text-sm flex-1 focus:outline-none focus:ring-1 focus:ring-black"
                   />
                   <button type="submit" className="px-4 py-2 bg-black text-white rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors">Join</button>
                </form>
              </>
            )}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-gray-400">© 2024 Lumina Luxe Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <button className="hover:text-black">Privacy Policy</button>
            <button className="hover:text-black">Terms of Service</button>
            <button className="hover:text-black">Cookies</button>
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <AiAssistant 
        isOpen={isAiOpen} 
        onClose={() => setIsAiOpen(false)} 
        cart={cartItems.map(item => ({...item}))}
      />
    </div>
  );
};

export default App;
