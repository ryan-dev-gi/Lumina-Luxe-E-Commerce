
import React, { useEffect, useRef, useState } from 'react';
import { Star, Plus, PackageX, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  isWishlisted, 
  onToggleWishlist 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const isSoldOut = product.stock <= 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/40 transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } ${isSoldOut ? 'opacity-75' : ''}`}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${isSoldOut ? 'grayscale scale-100' : 'group-hover:scale-105'}`}
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-4 right-4 p-2 rounded-full shadow-sm transition-all duration-300 ${
            isWishlisted 
              ? 'bg-red-50 text-red-500 scale-110' 
              : 'bg-white/80 backdrop-blur-sm text-gray-400 hover:text-red-400 hover:scale-110'
          }`}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-5 h-5 transition-all ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
        
        {!isSoldOut && (
          <button 
            onClick={() => onAddToCart(product)}
            className="absolute bottom-4 right-4 p-3 bg-white text-black rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-black hover:text-white"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}

        {isSoldOut && (
          <div className="absolute inset-0 bg-black/5 flex items-center justify-center backdrop-blur-[1px]">
            <div className="bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-2 shadow-lg border border-red-500">
              <PackageX className="w-3.5 h-3.5" />
              Sold Out
            </div>
          </div>
        )}

        <div className="absolute top-4 left-4">
           <span className="bg-white/90 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-gray-600 border border-gray-100">
             {product.category}
           </span>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          <Star className={`w-3 h-3 ${isSoldOut ? 'fill-gray-300 text-gray-300' : 'fill-yellow-400 text-yellow-400'}`} />
          <span className="text-xs font-medium text-gray-500">{product.rating} ({product.reviews})</span>
        </div>
        <h3 className={`text-lg font-semibold mb-1 line-clamp-1 ${isSoldOut ? 'text-gray-400' : 'text-gray-900'}`}>{product.name}</h3>
        <p className="text-sm text-gray-400 line-clamp-2 mb-4 leading-relaxed h-10">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className={`text-xl font-bold ${isSoldOut ? 'text-gray-400 line-through decoration-1' : 'text-gray-900'}`}>
            ₱{product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <div className="flex gap-1">
             {product.tags.slice(0, 2).map(tag => (
               <span key={tag} className="text-[10px] text-gray-300 font-medium">#{tag}</span>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
