
import React from 'react';
import { ShoppingBag, Search, Sparkles, Menu } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onAiClick: () => void;
  onMenuClick: () => void;
  onNavClick: (type: 'all' | 'new' | 'best') => void;
}

const Header: React.FC<HeaderProps> = ({ cartCount, onCartClick, onAiClick, onMenuClick, onNavClick }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-gray-50 rounded-full transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xl font-bold tracking-tight text-gray-900 cursor-pointer"
          >
            LUMINA <span className="font-light text-gray-400">LUXE</span>
          </h1>
        </div>

        <nav className="hidden lg:flex items-center gap-8">
          <button onClick={() => onNavClick('all')} className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Shop All</button>
          <button onClick={() => onNavClick('new')} className="text-sm font-medium text-gray-600 hover:text-black transition-colors">New Arrivals</button>
          <button onClick={() => onNavClick('best')} className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Best Sellers</button>
          <button 
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
            className="text-sm font-medium text-gray-600 hover:text-black transition-colors"
          >
            About
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button 
            onClick={onAiClick}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium hover:bg-indigo-100 transition-all border border-indigo-100"
          >
            <Sparkles className="w-4 h-4" />
            <span className="hidden sm:inline">Ask Lumina</span>
          </button>
          
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors relative">
            <Search className="w-5 h-5 text-gray-600" />
          </button>

          <button 
            onClick={onCartClick}
            className="p-2 hover:bg-gray-50 rounded-full transition-colors relative"
          >
            <ShoppingBag className="w-5 h-5 text-gray-600" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
