import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from './ProductCard';
import { Package } from 'lucide-react';

export default function ProductGrid() {
  const { filteredProducts, searchQuery, selectedCategory } = useStore();

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No products found</h3>
        <p className="text-gray-500">
          {searchQuery 
            ? `No results for "${searchQuery}"` 
            : `No products in ${selectedCategory}`}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}