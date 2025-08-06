import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';

const BottleProductPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const { addToCart, showMessage } = useCart();

  const allProducts = [
    { id: 'b1', title: 'Feeding Bottle', price: 499, mrp: 699, rating: 4.5, description: 'Anti-colic BPA-free feeding bottle', image :'./images/bt1.png',},
    { id: 'b2', title: 'Glass Bottle', price: 899, mrp: 1099, rating: 4.7, description: 'Durable glass feeding bottle',image :'./images/bt2.png', },
    { id: 'b3', title: 'Insulated Bottle', price: 1299, mrp: 1499, rating: 4.8, description: 'Keeps milk warm for hours',image :'./images/bt3.png', },
    { id: 'b4', title: 'Training Cup', price: 399, mrp: 499, rating: 4.3, description: 'Helps baby transition from bottle to cup' ,image :'./images/bt4.png',},
    { id: 'b5', title: 'Silicone Bottle', price: 699, mrp: 899, rating: 4.6, description: 'Soft and squeezable for easy feeding',image :'./images/bt6.png', },
    { id: 'b6', title: 'Classic Bottle', price: 299, mrp: 399, rating: 4.2, description: 'Simple and easy-to-clean design',image :'./images/bt5.png', },
  ];

  const filteredProducts = allProducts.filter((product) => {
    if (filter === 'all') return true;
    if (filter === '0-500') return product.price <= 500;
    if (filter === '500-1000') return product.price > 500 && product.price <= 1000;
    if (filter === '1000+') return product.price > 1000;
    return true;
  });

  const handleClick = (product) => navigate('/desc', { state: product });

  const handleBuyClick = (e, product) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-white py-8 px-4 relative">
      {showMessage && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow transition-transform animate-bounce z-50">
          ✅ Added to cart!
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Baby Bottles</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="all">Filter: All</option>
          <option value="0-500">Price: ₹0 - ₹500</option>
          <option value="500-1000">Price: ₹500 - ₹1000</option>
          <option value="1000+">Price: ₹1000+</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="relative border border-gray-200 p-4 rounded-xl bg-[#e5f9ff] shadow-md transition cursor-pointer"
            onClick={() => handleClick(product)}
          >
            <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">NEW</span>
            <img
src={product.image}
              alt={product.title}
              className="w-full h-58 object-cover rounded-lg mb-4"
            />
            <h2 className="text-lg font-semibold">{product.title}</h2>
            <div className="flex items-center mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`text-yellow-400 text-sm ${i < Math.round(product.rating) ? '' : 'opacity-30'}`}>★</span>
              ))}
            </div>
            <p className="text-sm text-gray-700 mb-2">{product.description}</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#00b4d8] font-bold">Price ₹{product.price.toFixed(2)}</span>
              <span className="line-through text-sm text-gray-500">MRP ₹{product.mrp.toFixed(2)}</span>
            </div>
            <button
              onClick={(e) => handleBuyClick(e, product)}
              className="bg-[#00b4d8] text-white px-4 py-1 rounded-full text-sm hover:bg-[#007ea7] transition"
            >
              Add to cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BottleProductPage;
