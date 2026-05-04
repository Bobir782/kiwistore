import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../data/products';
import { Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, showNotification } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = () => {
    setIsAdding(true);
    addToCart(product.id);
    showNotification(`${product.name} added to cart!`, 'success');
    setTimeout(() => setIsAdding(false), 1500);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
    >
      {/* Product Image with Gradient */}
      <div 
        className="relative h-64 overflow-hidden"
      >
        {/* Image */}
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient Overlay for texture */}
        <div 
          className="absolute inset-0 opacity-20 transition-opacity group-hover:opacity-40"
          style={{ background: product.gradient }}
        />

        {/* Dot Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
            backgroundSize: '20px 20px'
          }} />
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {product.isNew && (
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-semibold rounded-full">
              NEW
            </span>
          )}
          {discount > 0 && (
            <span className="px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-semibold rounded-full">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${
              inWishlist ? 'fill-rose-500 text-rose-500' : 'text-gray-400'
            }`}
          />
        </button>

        {/* Quick Add Button - Reveals on Hover */}
        <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleQuickAdd}
            disabled={isAdding}
            className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center space-x-2 transition-all ${
              isAdding
                ? 'bg-emerald-500 text-white'
                : 'bg-white/95 backdrop-blur-sm text-gray-800 hover:bg-emerald-500 hover:text-white'
            }`}
          >
            {isAdding ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5">
        {/* Category */}
        <p className="text-xs text-emerald-600 font-medium mb-1">{product.category}</p>
        
        {/* Name */}
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">{product.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-700">{product.rating}</span>
          <span className="text-sm text-gray-400">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <p className={`text-xs mt-2 ${product.inStock ? 'text-emerald-600' : 'text-red-500'}`}>
          {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
        </p>
      </div>
    </motion.div>
  );
}
