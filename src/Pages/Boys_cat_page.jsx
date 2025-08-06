
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';

const BoysProductPage = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const { addToCart, showMessage } = useCart();

  const allProducts = [
    { id: '1', title: 'Mama Miel Baby', price: 2199, mrp: 2399, rating: 4.5, description: 'Soft cotton baby wear with cap',image :'./images/b1.png', },
    { id: '2', title: 'Caleb', price: 1800, mrp: 2300, rating: 4.5, description: 'Cool full-sleeve outfit for baby boys',image :'./images/b2.png', },
    { id: '3', title: 'Mee Mee Premium', price: 1399, mrp: 2465, rating: 4.2, description: 'Premium winter baby romper',image :'./images/b3.png', },
    { id: '4', title: 'Saphis', price: 1800, mrp: 2300, rating: 4.3, description: 'Trendy everyday clothing for infants',image :'./images/b4.png', },
    { id: '5', title: 'Archer', price: 1399, mrp: 1465, rating: 4.7, description: 'Stylish knitwear with cozy feel',image :'./images/b5.png', },
    { id: '6', title: 'Marcus', price: 1199, mrp: 1485, rating: 4.8, description: 'Minimalist outfit with adorable prints',image :'./images/b6.png', },
  ];

  const filteredProducts = allProducts.filter((product) => {
    if (filter === 'all') return true;
    if (filter === '0-1000') return product.price <= 1000;
    if (filter === '1000-1500') return product.price > 1000 && product.price <= 1500;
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
        <h1 className="text-2xl font-bold">Baby Boy Outfits</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="all">Filter: All</option>
          <option value="0-1000">Price: ₹0 - ₹1000</option>
          <option value="1000-1500">Price: ₹1000 - ₹1500</option>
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

export default BoysProductPage;
