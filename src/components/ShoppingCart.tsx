import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface ShoppingCartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.product.lowestPrice * item.quantity), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <ShoppingBag size={64} className="mx-auto" />
          </div>
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
          <p className="text-gray-500">Add some products to start shopping</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Shopping Cart</h1>
        <p className="text-gray-600">{totalItems} items in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div key={item.product.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center space-x-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800">{item.product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.product.category}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-green-600 bg-green-100 px-2 py-1 rounded-full">
                      Best at {item.product.bestStore}
                    </span>
                    <span className="text-lg font-bold text-gray-800">₹{item.product.lowestPrice}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Minus size={18} />
                  </button>
                  
                  <span className="w-12 text-center font-semibold text-gray-800">
                    {item.quantity}
                  </span>
                  
                  <button
                    onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-lg font-bold text-gray-800 mb-2">
                    ₹{(item.product.lowestPrice * item.quantity).toLocaleString()}
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax</span>
                <span>₹{Math.round(totalAmount * 0.05).toLocaleString()}</span>
              </div>
              <hr className="my-4" />
              <div className="flex justify-between text-lg font-bold text-gray-800">
                <span>Total</span>
                <span>₹{(totalAmount + Math.round(totalAmount * 0.05)).toLocaleString()}</span>
              </div>
            </div>

            {/* Store Breakdown */}
            <div className="mb-6">
              <h3 className="text-md font-semibold text-gray-800 mb-3">Store Breakdown</h3>
              {Object.entries(
                cartItems.reduce((acc, item) => {
                  const store = item.product.bestStore;
                  if (!acc[store]) acc[store] = { items: 0, total: 0 };
                  acc[store].items += item.quantity;
                  acc[store].total += item.product.lowestPrice * item.quantity;
                  return acc;
                }, {} as Record<string, { items: number; total: number }>)
              ).map(([store, data]) => (
                <div key={store} className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{store} ({data.items} items)</span>
                  <span>₹{data.total.toLocaleString()}</span>
                </div>
              ))}
            </div>

            <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all">
              Proceed to Checkout
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              Orders will be placed separately for each store
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;