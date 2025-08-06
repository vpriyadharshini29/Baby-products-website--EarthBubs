import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#B0E4F4] text-gray-800 py-10 px-6 md:px-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* KNOW */}
        <div>
          <h3 className="text-lg font-semibold border-b-2 border-gray-700 inline-block mb-4">KNOW</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#00B4D8] no-underline">About Us</a></li>
            <li><a href="#" className="hover:text-[#00B4D8] no-underline">About Earthbubs Store</a></li>
            <li><a href="#" className="hover:text-[#00B4D8] no-underline">Bulk Purchase & Corporate Gifts</a></li>
          </ul>
        </div>

        {/* TERMS & CONDITIONS */}
        <div>
          <h3 className="text-lg font-semibold border-b-2 border-gray-700 inline-block mb-4">TERMS & CONDITIONS</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#00B4D8] no-underline">Shipping & Return Policies</a></li>
            <li><a href="#" className="hover:text-[#00B4D8] no-underline">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#00B4D8] no-underline">FAQ’s</a></li>
          </ul>
        </div>

        {/* CONTACT US */}
        <div>
          <h3 className="text-lg font-semibold border-b-2 border-gray-700 inline-block mb-4">CONTACT US</h3>
          <ul className="space-y-2 text-sm">
            <li>For Sale: Earthbubs@co.in</li>
            <li>Call: +91 1234567890</li>
            <li>For Complaints: 1800 202 2222</li>
            <li>Chat Time: Our Team is Available From Monday to Saturday from 9.00AM to 8.00PM</li>
            <li>For Complaints: Ebcustomercare.com</li>
          </ul>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3 className="text-lg font-semibold border-b-2 border-gray-700 inline-block mb-4">FOLLOW US</h3>
          <div className="flex space-x-4 mt-2">
            <a href="#"><FaInstagram className="text-xl hover:text-[#00B4D8] transition" /></a>
            <a href="#"><FaFacebookF className="text-xl hover:text-[#00B4D8] transition" /></a>
            <a href="#"><FaTwitter className="text-xl hover:text-[#00B4D8] transition" /></a>
          </div>
        </div>
      </div>

      <hr className="my-8 border-gray-600" />
      <p className="text-center text-sm">Copyright © 2025 All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
