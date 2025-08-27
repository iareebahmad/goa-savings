import React, { useState } from 'react';
import { Search, Plus, Star, TrendingUp } from 'lucide-react';
import { mockProducts } from '../data/mockProducts';
import { Product, CartItem } from '../types';

interface ProductSearchProps {
  onAddToCart: (item: CartItem) => void;
}

const ProductSearch: React.FC<ProductSearchProps> = ({ onAddToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products] = useState<Product[]>(mockProducts);

  const categories = ['All', 'Bakery', 'Dairy', 'Grains', 'Fruits', 'Meat', 'Vegetables'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStoreColor = (store: string) => {
    const colors = {
      'Blinkit': 'text-green-600 bg-green-100',
      'Zepto': 'text-blue-600 bg-blue-100',
      'Amazon Fresh': 'text-orange-600 bg-orange-100',
      'Big Basket': 'text-purple-600 bg-purple-100'
    };
    return colors[store as keyof typeof colors] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Search Products</h1>
        <p className="text-gray-600">Find the best prices across all stores</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for products..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStoreColor(product.bestStore)}`}>
                  Best at {product.bestStore}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-gray-800">{product.name}</h3>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl font-bold text-green-600">₹{product.lowestPrice}</span>
                  <Star className="text-yellow-400" size={16} fill="currentColor" />
                  <span className="text-sm text-gray-500">Best Price</span>
                </div>
                
                {/* Price Comparison */}
                <div className="space-y-1">
                  {Object.entries(product.prices).map(([store, price]) => (
                    <div key={store} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 capitalize">{store.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <div className="flex items-center space-x-2">
                        <span className={`font-medium ${price === product.lowestPrice ? 'text-green-600' : 'text-gray-700'}`}>
                          ₹{price}
                        </span>
                        {price === product.lowestPrice && (
                          <TrendingUp className="text-green-600" size={14} />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <button
                onClick={() => onAddToCart({ product, quantity: 1 })}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all flex items-center justify-center space-x-2"
              >
                <Plus size={18} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search size={64} className="mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
          <p className="text-gray-500">Try adjusting your search terms or category filter</p>
        </div>
      )}
    </div>
  );
};

export default ProductSearch;