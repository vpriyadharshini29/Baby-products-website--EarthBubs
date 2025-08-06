import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';

const OfferProductPage = () => {
  const navigate = useNavigate();
  const { addToCart, showMessage } = useCart();

  const offerProducts = [
    {
      id: 'o1',
      title: 'Diaper Combo',
      price: 1300,
      mrp: 1850,
      rating: 5,
      image: './images/p1.png',
    },
    {
      id: 'o2',
      title: 'Marcus',
      price: 1199,
      mrp: 1499,
      rating: 4,
      image: './images/b1.png',
    },
    {
      id: 'o3',
      title: 'Halemons Floral',
      price: 1399,
      mrp: 1649,
      rating: 5,
      image: './images/g1.png',
    },
    {
      id: 'o4',
      title: 'Natural Soap',
      price: 599,
      mrp: 799,
      rating: 4,
      image: './images/s3.png',
    },
    {
      id: 'o5',
      title: 'Lavern',
      price: 3999,
      mrp: 4046,
      rating: 5,
      image: './images/st3.png',
    },
    {
      id: 'o6',
      title: 'Philips',
      price: 599,
      mrp: 690,
      rating: 5,
      image: './images/bt1.png',
    },
  ];

  const handleProductClick = (product) => {
    navigate('/desc', { state: product });
  };

  const handleBuy = (e, product) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="min-h-screen bg-white py-10 px-6 font-poppins">
      {showMessage && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow animate-bounce z-50">
          ✅ Added to cart!
        </div>
      )}

      <h1 className="text-3xl font-bold mb-8">🎁 Exclusive Offers</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {offerProducts.map((product) => (
          <div
            key={product.id}
            onClick={() => handleProductClick(product)}
            className="relative bg-white border rounded-xl shadow p-4 hover:shadow-lg transition cursor-pointer"
          >
            <div className="absolute top-2 left-2 bg-cyan-500 text-white text-xs font-semibold px-2 py-1 rounded">
              NEW
            </div>

            <img
              src={product.image}
              alt={product.title}
              className="w-full h-58 object-contain rounded mb-4 bg-[#e1f5fe]"
            />

            <h2 className="text-lg font-semibold mb-1">{product.title}</h2>

            <div className="flex items-center mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-yellow-400 text-sm ${i < product.rating ? '' : 'opacity-30'}`}
                >
                  ★
                </span>
              ))}
            </div>

            <div className="text-gray-500 text-sm mb-1 line-through">
              MRP ₹{product.mrp.toFixed(2)}
            </div>

            <div className="flex justify-between items-center">
              <div className="text-[#007ea7] font-semibold text-base">
                Price ₹{product.price.toFixed(2)}
              </div>
              <button
                onClick={(e) => handleBuy(e, product)}
                className="bg-[#00b4d8] text-white px-4 py-1 rounded-full text-sm hover:bg-[#007ea7] transition"
              >
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OfferProductPage;
