import React,{ useState } from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { Link } from 'react-router-dom';


const categories = [
  {
    title: 'Diapers & Pampers',
    image: './images/p1.png',
  },
  {
    title: 'Baby Dress',
    image: './images/g1.png',
  },
  {
    title: 'Baby Soap',
    image: './images/s1.png',
  },
  {
    title: 'Baby Stroller & Prams',
    image: './images/st1.png',
  },
];



import { FaStar } from 'react-icons/fa';

const products = [
  {
    name: 'wipes',
    image: '',
    mrp: 1444,
    price: 1299,
  },
  {
    name: 'Mama Miel Baby',
    image: 'https://via.placeholder.com/250x200?text=Mama+Miel',
    mrp: 1444,
    price: 1299,
  },
  {
    name: 'Zibuyu',
    image: 'https://via.placeholder.com/250x200?text=Zibuyu',
    mrp: 1444,
    price: 1299,
  },
];


import {
  FaHandHoldingMedical,
  FaSeedling,
  FaHandshake,
  FaGlobeAmericas,
  FaShippingFast,
} from 'react-icons/fa';

const trustPoints = [
  {
    icon: <FaHandHoldingMedical size={36} />,
    title: 'Dermatologist Approved',
    desc: 'Every product is tested and safe for even the most sensitive baby skin.',
  },
  {
    icon: <FaSeedling size={36} />,
    title: 'Natural & Non-Toxic Ingredients',
    desc: 'We use only gentle, plant-based formulas free from harsh chemicals.',
  },
  {
    icon: <FaHandshake size={36} />,
    title: 'Loved by Thousands of Parents',
    desc: 'Real reviews, real results trusted by families across the country.',
  },
  {
    icon: <FaGlobeAmericas size={36} />,
    title: 'Eco-Friendly Promise',
    desc: 'From biodegradable packaging to cruelty-free manufacturing, we care for the planet as much as your baby.',
  },
  {
    icon: <FaShippingFast size={36} />,
    title: 'Fast & Reliable Shipping',
    desc: 'We deliver your baby’s essentials swiftly and safely because every moment counts.',
  },
];



const testimonials = [
  {
    name: "Rahul S.",
    location: "Bangalore, India",
    image: "./images/c1.png",
    quote:
      "We love the stroller – lightweight, easy to fold, and super smooth on roads. Perfect for city walks. The quality feels premium, and my daughter is always comfy in it.",
  },
  {
    name: "Priya M.",
    location: "Chennai, India",
    image: "./images/c2.png",
    quote:
      "The EarthBubs diapers are amazing! My baby sleeps through the night without any leaks or rashes. I’ve tried many brands, but this one is truly gentle and reliable.",
  },
  {
    name: "Anika R.",
    location: "Mumbai, India",
    image: "./images/c3.png",
    quote:
      "I ordered the baby soap kit and I’m blown away. The lotion and wash are so gentle, and the natural fragrance is lovely. No irritation at all – just soft, healthy skin.",
  },
];


import { ChevronDown, ChevronUp } from "lucide-react"; // Optional: Use any icon library

const faqData = [
  {
    question: "Are your products safe for newborns?",
    answer:
      "Yes, all our products are dermatological tested and made with gentle, non-toxic ingredients that are safe for newborns and sensitive skin.",
  },
  {
    question: "How long does delivery take?",
    answer: "Delivery typically takes 3–5 business days, depending on your location.",
  },
  {
    question: "Can I return or exchange a product?",
    answer: "Yes, we have a 30-day return/exchange policy for unused and unopened products.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, UPI, net banking, and mobile wallets.",
  },
];





const Home = () => {

      const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };
  return (
    <div>
    <section
      className="min-h-screen flex items-center justify-between px-10 md:px-24 py-12 font-poppins"
      style={{
        background: 'linear-gradient(to bottom, #B0E4F4 10%, #ffffff 100%)',
      }}
    >
      {/* Left Side Text */}
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Gentle Care for Growing Joy
        </h1>
        <p className="text-white text-lg md:text-xl leading-relaxed">
          Premium baby care products crafted with love, purity,<br />
          and the softest materials – because your baby deserves<br />
          the best.
        </p>
      </div>

      {/* Right Side Image */}
      <div className="hidden md:block">
        <img
          src="./images/Baby-img.png"
          alt="baby"
          className="w-full max-w-md object-contain"
        />
      </div>
    </section>



 <section className="py-16 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Featured Categories</h2>
        <p className="text-lg mt-2 text-gray-600">Everything Your Baby Needs</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6 md:px-20">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md border border-[#B0E4F4] transition-transform duration-300 hover:scale-105"
          >
            {/* Image */}
            <div className="p-4">
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-60 object-cover rounded-lg"
              />
            </div>

            {/* Bottom Section */}
            <div className="flex justify-between items-center px-4 py-3 bg-[#B0E4F4] rounded-b-xl">
              <h3 className="text-lg font-semibold text-black">{cat.title}</h3>
          <Link
  to="/stroll"
  className="inline-block bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300"
>    <button className="p-2 bg-white rounded-full shadow hover:bg-[#00B4D8] hover:text-white transition duration-300">
                <FiExternalLink />
              </button></Link>
            </div>
          </div>
        ))}
      </div>
    </section>

<section className="py-16 bg-white">
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-bold text-gray-800">Why Parents Trust Us</h2>
        <p className="text-lg mt-2 text-gray-600">Designed with Love. Backed by Science.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 px-4 md:px-20">
        {trustPoints.map((item, index) => (
          <div
            key={index}
            className="border rounded-2xl p-6 text-center shadow-sm transition-transform duration-300 hover:scale-105 border-[#B0E4F4]"
          >
            <div className="text-[#111] mb-4">{item.icon}</div>
            <div className="bg-[#B0E4F4] rounded-xl p-4 shadow text-sm md:text-base">
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>



{/* 
<section className="py-16 bg-white">
      <div className="text-center mb-12 px-4">
        <h2 className="text-4xl font-bold text-gray-800">Best Sellers</h2>
        <p className="text-lg mt-2 text-gray-600">Our Most Loved Products</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-20">
        {products.map((product, index) => (
          <div
            key={index}
            className="border rounded-2xl overflow-hidden shadow-sm transition-transform duration-300 hover:scale-105 border-[#B0E4F4] relative"
          >
           
            <div className="absolute top-0 left-0 bg-[#00B4D8] text-white text-xs font-semibold px-3 py-1 rounded-br-lg z-10">
              NEW
            </div>

          
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-52 object-cover rounded-t-2xl"
            />

           
            <div className="bg-[#B0E4F4] p-4 relative">
              <h3 className="font-semibold text-lg text-black mb-2 capitalize">{product.name}</h3>

            
              <div className="flex mb-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-sm" />
                ))}
              </div>

           
              <div className="flex items-center justify-between">
                <div className="text-gray-600 text-sm line-through">MRP ₹{product.mrp}.00</div>
                <div className="text-black font-semibold">Price ₹{product.price}.00</div>
              </div>

             
              <button className="absolute top-4 right-4 bg-[#00B4D8] text-white text-sm px-4 py-1 rounded-full shadow hover:bg-[#009EC2] transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>

 */}


    <section className="py-16 px-4 md:px-12 lg:px-24 bg-white font-poppins">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-black">Trending Products</h2>
        <p className="text-lg mt-2 font-medium text-gray-700">
          Parent Favorites, Baby Approved
        </p>
      </div>

      {/* Product Section */}
      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="./images/stroller.png"
            alt="Baby Stroller"
            className="rounded-3xl shadow-lg w-full"
          />
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-1/2">
          <h3 className="text-3xl md:text-4xl font-semibold text-black mb-4">
            Baby Stroller
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Explore the world in comfort with our smooth and stylish baby stroller.
            Designed for safety, ease, and flexibility perfect for every little adventure.
            Lightweight, foldable, and parent-friendly for life on the go.
          </p>
       <Link
  to="/stroll" // Update per product
  className="inline-block bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300"
>   <button className="bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300">
            Buy Now ↗
          </button></Link>
        </div>
      </div>
    </section>




     <section className="py-16 px-4 md:px-12 lg:px-24 bg-white font-poppins">
      {/* Product Section */}
      <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
        {/* Product Info */}
        <div className="w-full lg:w-1/2">
          <h3 className="text-3xl md:text-4xl font-semibold text-black mb-4">
            Feeding Bottle
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            The baby feeding bottle is made from 100% BPA-free, safe materials. Its soft silicone nipple feels natural and gentle on the baby’s mouth. The anti-colic design helps reduce gas and fussiness during feeding. It’s lightweight, easy to hold, and perfect for everyday use.
          </p>
         <Link
  to="/bottle" // Update per product
  className="inline-block bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300"
> <button className="bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300">
            Buy Now ↗
          </button></Link>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="./images/h-b.png"
            alt="Feeding Bottle"
            className="rounded-3xl shadow-lg w-full"
          />
        </div>
      </div>
    </section>


     <section className="py-16 px-4 md:px-12 lg:px-24 bg-white font-poppins">
      {/* Product Section */}
      <div className="flex flex-col lg:flex-row items-center gap-12">
        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img
            src="./images/h-p.png"
            alt="Pampers Diapers"
            className="rounded-3xl shadow-lg w-full"
          />
        </div>

        {/* Product Info */}
        <div className="w-full lg:w-1/2">
          <h3 className="text-3xl md:text-4xl font-semibold text-black mb-4">
            Pampers
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            Keep your baby dry, comfy, and smiling all day with our ultra-soft diapers. Designed with leak-lock technology and breathable layers for extra protection. Gentle on delicate skin, perfect for day and night comfort.
          </p>
         <Link
  to="/pampers" // Update per product
  className="inline-block bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300"
> <button className="bg-[#B0E4F4] text-[#00B4D8] font-semibold px-6 py-3 rounded-full hover:bg-[#00B4D8] hover:text-white transition duration-300">
            Buy Now ↗
          </button></Link>
        </div>
      </div>
    </section>




<section className="py-16 px-4 md:px-12 lg:px-24 bg-white font-poppins text-center">
      <h2 className="text-4xl font-bold text-black">Customer Testimonials</h2>
      <p className="text-lg mt-2 text-gray-700">Parent Favorites, Baby Approved</p>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-[#E0F6FC] p-6 rounded-[3rem] border-2 border-[#B0E4F4] relative transform -rotate-2"
          >
            {/* Avatar */}
            <div className="flex justify-center mb-4 relative">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <span className="absolute bottom-0 right-[calc(50%-1rem)] translate-x-1/2 translate-y-1/2 bg-yellow-400 rounded-full w-5 h-5 flex items-center justify-center text-xs text-white font-bold border-2 border-white">
                ★
              </span>
            </div>

            {/* Name & Quote */}
            <p className="font-medium text-black">{testimonial.name} – {testimonial.location}</p>
            <p className="text-sm text-gray-700 mt-3 leading-relaxed">"{testimonial.quote}"</p>
          </div>
        ))}
      </div>
    </section>




     <section className="py-16 px-4 md:px-12 lg:px-24 font-poppins bg-white">
      <h2 className="text-4xl font-bold text-center text-black">Frequently Asked Questions</h2>
      <p className="text-lg text-center mt-2 text-gray-700">We’re Here to Help – Every Step of the Way</p>

      <div className="mt-12 max-w-4xl mx-auto divide-y divide-[#0fa5c1]">
        {faqData.map((item, index) => (
          <div key={index} className="py-6">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center text-left"
            >
              <span className="text-lg font-semibold text-[#1f1f1f]">
                {item.question}
              </span>
              {openIndex === index ? (
                <ChevronUp className="text-[#0fa5c1]" />
              ) : (
                <ChevronDown className="text-[#0fa5c1]" />
              )}
            </button>
            {openIndex === index && (
              <p className="mt-3 text-gray-700 text-sm">{item.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>



    </div>
  );
};

export default Home;
