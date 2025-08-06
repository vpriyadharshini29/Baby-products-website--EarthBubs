import React from 'react';
import { useCart } from '../context/Cartcontext';
import { Link } from 'react-router-dom';
import { Minus, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Cart = () => {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();
const navigate = useNavigate();

  // Total calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = 250; // static for now
  const total = subtotal - discount;

  return (
    <div className="min-h-screen bg-white p-6 md:p-12 font-poppins">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-gray-500 text-lg">🛒 Your cart is empty</p>
          <Link to="/" className="mt-4 inline-block bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">
            Browse Products
          </Link>
        </div>
      ) : (
        <>
          {/* Table Header */}
          <div className="hidden md:grid grid-cols-6 items-center gap-4 text-sm font-semibold text-gray-600 border-b pb-2 mb-4">
            <div className="col-span-2">Product</div>
            <div>Price</div>
            <div>Quantity</div>
            <div>Subtotal</div>
            <div></div>
          </div>

          {/* Cart Items */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-2 md:grid-cols-6 items-center gap-4 border rounded-xl p-4 bg-[#e5f9ff] shadow-sm mb-4"
            >
              {/* Product Info */}
              <div className="col-span-2 flex items-center gap-4">
                <img
                  src={item.image || `https://via.placeholder.com/80x80?text=${encodeURIComponent(item.title)}`}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded"
                />
                <span className="font-medium">{item.title}</span>
              </div>

              {/* Price */}
              <div>₹ {item.price}</div>

              {/* Quantity Control */}
              <div className="flex items-center border rounded px-2">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="p-1"
                >
                  <Minus size={14} />
                </button>
                <span className="px-2">{item.quantity}</span>
                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="p-1"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Subtotal */}
              <div>₹ {(item.price * item.quantity).toFixed(2)}</div>

              {/* Remove */}
              <div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ))}

          {/* Coupon and Summary */}
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {/* Coupon Input */}
            <div className="md:col-span-2 flex gap-4 items-center">
              <input
                type="text"
                placeholder="Coupon Code"
                className="border rounded px-4 py-2 w-full bg-blue-50"
              />
              <button className="bg-blue-400 hover:bg-blue-500 text-white px-6 py-2 rounded">
                Apply Coupon
              </button>
            </div>

            {/* Cart Summary */}
            <div className="border rounded-lg p-4 shadow-md text-sm space-y-2">
              <h2 className="text-lg font-bold mb-2">Cart Total</h2>
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Discount:</span>
                <span>₹ {discount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <hr />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total:</span>
                <span>₹ {total.toFixed(2)}</span>
              </div>
            <button
  className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
  onClick={() =>
    navigate('/payment', {
      state: {
        subtotal: subtotal.toFixed(2),
        discount: discount.toFixed(2),
        shipping: 'Free',
        total: total.toFixed(2),
      },
    })
  }
>
  Proceed to Checkout
</button>

            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
