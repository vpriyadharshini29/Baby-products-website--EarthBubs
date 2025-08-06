import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { subtotal, discount, shipping, total } = location.state || {};

  const [showSuccess, setShowSuccess] = useState(false);

  const handlePlaceOrder = () => {
    setShowSuccess(true);

    // Redirect after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-10 px-4 md:px-20 relative">
      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg text-center animate-bounce">
            <h2 className="text-2xl font-bold text-green-600 mb-4">✅ Payment Successful!</h2>
            <p className="text-gray-700">You will be redirected to the homepage shortly.</p>
          </div>
        </div>
      )}

      {/* Form Section */}
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Details Form */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Details</h2>
          <form className="space-y-4">
            {/* Form fields (as-is) */}
            <div>
              <label className="block text-sm font-medium">First Name<span className="text-red-500">*</span></label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Company Name</label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Street Address</label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Apartment, Floor, etc (Optional)</label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Town/City<span className="text-red-500">*</span></label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Phone Number</label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div>
              <label className="block text-sm font-medium">Email Address<span className="text-red-500">*</span></label>
              <input className="w-full bg-blue-50 border border-gray-300 p-2 rounded" />
            </div>
            <div className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <label className="text-sm">Save this information for faster check-out next time</label>
            </div>
          </form>
        </div>

        {/* Cart Total Section */}
        <div className="bg-white border border-blue-200 rounded-lg p-6 shadow-md">
          <h3 className="text-lg font-semibold mb-4">Cart Total</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Discount:</span>
              <span>- ₹{discount}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>{shipping}</span>
            </div>
            <div className="flex justify-between font-semibold text-base">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Google_Pay_Logo.svg/2560px-Google_Pay_Logo.svg.png" alt="GPay" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Apple_Pay_logo.svg" alt="ApplePay" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_Pay_logo.svg" alt="AmazonPay" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" className="h-6" />
            <button className="text-sm px-2 py-1 border border-gray-300 rounded">+ ADD</button>
          </div>

          <div className="mt-4">
            <label className="flex items-center space-x-2">
              <input type="radio" name="payment" defaultChecked />
              <span>Cash on delivery</span>
            </label>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-2 rounded transition duration-200"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
