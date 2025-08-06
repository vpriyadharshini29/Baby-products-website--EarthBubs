import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';

const SoapProductPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const { addToCart, showMessage } = useCart();

  const allProducts = [
    { id: 's1', title: 'Gentle Baby Soap', price: 380, mrp: 460, rating: 4.8, description: 'Mild and gentle soap for daily baby use' ,image :'./images/s1.png',},
    { id: 's2', title: 'Baby Soap', price: 325, mrp: 500, rating: 4.6, description: 'Soft and nourishing baby soap',image :'./images/s2.png', },
    { id: 's3', title: 'Natural Soap', price: 599, mrp: 600, rating: 4.9, description: 'Made with natural extracts, safe for babies',image :'./images/s3.png', },
    { id: 's4', title: 'Pro Baby Soap', price: 320, mrp: 470, rating: 4.7, description: 'Professional care soap with shea butter',image :'./images/s4.png', },
    { id: 's5', title: 'Mee Baby Soap', price: 389, mrp: 460, rating: 4.5, description: 'Specially designed for baby skin nourishment',image :'./images/s5.png', },
    { id: 's6', title: 'Milk Baby Soap', price: 800, mrp: 890, rating: 4.9, description: 'Enriched with milk proteins for softness',image :'./images/s6.png', },
  ];

  const filteredProducts = allProducts.filter((product) => {
    if (filter === 'all') return true;
    if (filter === '0-400') return product.price <= 400;
    if (filter === '400-700') return product.price > 400 && product.price <= 700;
    if (filter === '700+') return product.price > 700;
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
        <h1 className="text-2xl font-bold">Baby Soaps</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="all">Filter: All</option>
          <option value="0-400">Price: ₹0 - ₹400</option>
          <option value="400-700">Price: ₹400 - ₹700</option>
          <option value="700+">Price: ₹700+</option>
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

export default SoapProductPage;
