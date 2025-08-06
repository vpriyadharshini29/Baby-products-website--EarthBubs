import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../context/Cartcontext';

const ProductDescription = () => {
  const { state: product } = useLocation();
  const { addToCart, showMessage } = useCart();

  const [selectedImage, setSelectedImage] = useState(product.image);
const images = [product.image]; // single image or expand later if needed

  // const [selectedImage, setSelectedImage] = useState(images[0]);

  if (!product) return <div className="p-8">Product not found</div>;

  return (
    <div className="p-8 font-poppins bg-white min-h-screen">
      {showMessage && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow transition-transform animate-bounce z-50">
          ✅ Added to cart!
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Thumbnails + Main Image side-by-side */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Thumbnails (vertical) */}
          <div className="flex md:flex-col gap-4">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumb-${idx}`}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 object-cover rounded-lg border-2 cursor-pointer ${
                  selectedImage === img ? 'border-blue-500' : 'border-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Selected Image */}
          <div className="flex-1">
            <img
              src={selectedImage}
              alt="Selected Product"
              className="w-full max-w-md object-cover rounded-lg shadow-md"
            />
          </div>
        </div>

        {/* Right: Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
          <div className="flex items-center mb-2 text-sm text-gray-500">
            <span className="mr-4">(18 Reviews)</span>
            <span className="text-green-600">In Stock</span>
          </div>

          <div className="flex items-center mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={`text-yellow-400 text-xl ${i < product.rating ? '' : 'opacity-30'}`}>
                ★
              </span>
            ))}
          </div>

          <p className="text-gray-700 text-lg mb-4">{product.description}</p>

          <div className="text-lg mb-2">
            <span className="text-green-600 font-semibold mr-2">₹{product.price.toFixed(2)}</span>
            <span className="line-through text-gray-500">₹{product.mrp.toFixed(2)}</span>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition"
          >
            Add to Cart
          </button>

          <div className="mt-6 border p-4 rounded-md text-sm space-y-2">
            <div>🚚 <strong>Free Delivery</strong> - Enter your postal code for delivery availability</div>
            <div>🔁 <strong>Return Delivery</strong> - Free 7 Days Delivery Returns</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDescription;
