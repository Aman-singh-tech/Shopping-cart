import React, { useState, useEffect } from 'react';

const products = [
  { id: 1, name: 'iPhone 15 Pro', price: 999, image: '📱' },
  { id: 2, name: 'MacBook Pro', price: 1999, image: '💻' },
  { id: 3, name: 'AirPods Pro', price: 249, image: '🎧' },
  { id: 4, name: 'Apple Watch', price: 399, image: '⌚' },
];

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const itemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const priceTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalItems(itemsCount);
    setTotalPrice(priceTotal);
  }, [cartItems]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 0) return;
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      ).filter(item => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-500 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold  from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Shopping Cart Demo
          </h1>
          <div className="bg-white p-4 rounded-xl shadow-lg inline-flex items-center gap-3">
            <span className="text-2xl">🛒</span>
            <span className="text-3xl font-bold text-gray-800">
              Cart: {totalItems} items
            </span>
            <span className="px-4 py-2 bg-blue-500 text-white rounded-full text-lg font-semibold">
              ${totalPrice.toFixed(2)}
            </span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Products Section */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-left">Available Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map(product => (
                <div key={product.id} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className="text-5xl mb-4">{product.image}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-3xl font-bold text-blue-600 mb-6">${product.price}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Cart Section */}
          <section>
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-left">Your Cart ({cartItems.length} items)</h2>
            {cartItems.length === 0 ? (
              <div className="bg-white p-12 rounded-2xl shadow-lg text-center">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-xl text-gray-500">Your cart is empty</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {cartItems.map(item => (
                  <div key={item.id} className="p-6 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-3xl">{item.image}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg text-gray-800">{item.name}</h4>
                        <p className="text-2xl font-bold text-blue-600">${item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg font-bold text-xl transition-colors"
                        >
                          -
                        </button>
                        <span className="w-16 text-center text-xl font-bold text-gray-800">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-lg font-bold text-xl transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-600 font-semibold px-4 py-2 rounded-lg hover:bg-red-50 transition-all"
                      >
                        Remove
                      </button>
                      <span className="ml-auto text-xl font-bold text-gray-700">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="p-6 bg-pink-500 from-blue-50 to-purple-50 border-t border-gray-200">
                  <div className="flex justify-between items-center text-2xl font-bold">
                    <span>Total:</span>
                    <span className="text-blue-600">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;

