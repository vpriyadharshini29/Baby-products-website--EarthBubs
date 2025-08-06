import React from "react";

const AboutUs = () => {
  return (
    <div className="flex flex-col md:flex-row items-start gap-10 p-8 max-w-6xl mx-auto">
      {/* Left: Logo and Brand */}
      <div className="flex flex-col items-center md:items-start md:w-1/3">
        <img
          src="./images/logo.png" // Replace with actual logo if hosted
          alt="EarthBubs Logo"
          className="w-28 h-28 mb-2"
        />
        <h1 className="text-2xl font-semibold">EarthBubs</h1>
      </div>

      {/* Right: About Text */}
      <div className="md:w-2/3 space-y-4">
        <h2 className="text-2xl font-bold">About Us</h2>
        <p className="text-gray-700">
          At EarthBubs, we believe that every baby deserves the safest, softest start
          in life. That’s why we’re dedicated to offering high quality, trusted baby
          products that combine comfort, care, and innovation all wrapped in love.
          Born from a parent’s desire for gentle, safe, and natural baby essentials,
          our journey began with one goal: to make parenting a little easier, and a
          lot more joyful. From soft diapers and skin-loving care to smart strollers
          and feeding must haves, every product we offer is thoughtfully chosen and
          thoroughly tested for your baby’s well being. We’re more than just a store
          — we’re part of your parenting journey.
        </p>

        <div>
          <h4 className="font-semibold mb-2">What Makes Us Different:</h4>
          <ul className="space-y-1 text-gray-800">
            <li>🪴 Natural, safe, and toxin-free ingredients</li>
            <li>🛡️ Pediatrician & dermatologist approved</li>
            <li>👪 Designed with real parents in mind</li>
            <li>🌍 Eco-conscious and cruelty-free practices</li>
            <li>❤️ 10,000+ happy families and growing!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
