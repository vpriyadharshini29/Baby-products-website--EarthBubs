import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';

const StrollerProductPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const { addToCart, showMessage } = useCart();

  const allProducts = [
    { id: 't1', title: 'Twin Baby', price: 4399, mrp: 5456, rating: 4.6, description: 'Double seating stroller for twins',image :'./images/st1.png', },
    { id: 't2', title: 'Baby Rocker', price: 8399, mrp: 9466, rating: 4.5, description: 'Comfortable rocking stroller for infants',image :'./images/st2.png', },
    { id: 't3', title: 'Lavern', price: 9399, mrp: 10466, rating: 4.7, description: 'Stylish convertible baby stroller' ,image :'./images/st3.png',},
    { id: 't4', title: 'Rock Roll', price: 3399, mrp: 4890, rating: 4.4, description: 'Durable stroller with suspension wheels',image :'./images/st4.png', },
    { id: 't5', title: 'Kinger', price: 6000, mrp: 7000, rating: 4.8, description: 'All-terrain stroller for active parents',image :'./images/st5.png', },
    { id: 't6', title: 'Dravo', price: 4399, mrp: 5456, rating: 4.6, description: 'Lightweight and foldable stroller',image :'./images/st6.png', },
  ];

  const filteredProducts = allProducts.filter((product) => {
    if (filter === 'all') return true;
    if (filter === '0-4000') return product.price <= 4000;
    if (filter === '4000-8000') return product.price > 4000 && product.price <= 8000;
    if (filter === '8000+') return product.price > 8000;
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
        <h1 className="text-2xl font-bold">Baby Strollers</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="all">Filter: All</option>
          <option value="0-4000">Price: ₹0 - ₹4000</option>
          <option value="4000-8000">Price: ₹4000 - ₹8000</option>
          <option value="8000+">Price: ₹8000+</option>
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

export default StrollerProductPage;
