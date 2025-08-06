import React, { useState } from "react";

const ContactUs = () => {
  const [subject, setSubject] = useState("General Inquiry");

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-600 mb-6">Home &gt; Contact Us</p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Left Box: Contact Info */}
        <div className="bg-sky-200 p-6 rounded-lg text-white relative">
          <h2 className="text-xl font-semibold mb-1">Contact Information</h2>
          <p className="mb-6 text-sm text-white/80">
            Say something to start a live chat!
          </p>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <span className="text-lg">📞</span>
              <span>+91 1234567890</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-lg">📧</span>
              <span>Earthbubs@gmail.com</span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-lg">📍</span>
              <span>
                No.5, 12th Main Road, Vijaya Nagar,<br />
                Velacheri, Chennai – 600 042.
              </span>
            </div>
          </div>

          {/* Decorative Circle */}
          <div className="absolute bottom-0 right-0 w-28 h-28 bg-cyan-400 rounded-full opacity-70 translate-x-1/2 translate-y-1/2"></div>
        </div>

        {/* Right Box: Form */}
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm">First Name</label>
              <input
                type="text"
                className="w-full border-b-2 focus:outline-none bg-transparent"
              />
            </div>
            <div>
              <label className="text-sm">Last Name</label>
              <input
                type="text"
                className="w-full border-b-2 focus:outline-none bg-transparent"
              />
            </div>
            <div>
              <label className="text-sm">Email</label>
              <input
                type="email"
                className="w-full border-b-2 focus:outline-none bg-transparent"
              />
            </div>
            <div>
              <label className="text-sm">Phone Number</label>
              <input
                type="tel"
                className="w-full border-b-2 focus:outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Subject Radio */}
          <div>
            <p className="text-sm mb-2">Select Subject?</p>
            <div className="flex flex-wrap gap-6 text-sm text-gray-700">
              {["General Inquiry", "Call Request", "Complaint", "Information"].map(
                (option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="subject"
                      value={option}
                      checked={subject === option}
                      onChange={() => setSubject(option)}
                      className="accent-cyan-400"
                    />
                    {option}
                  </label>
                )
              )}
            </div>
          </div>

          {/* Message Box */}
          <div>
            <label className="text-sm block mb-1">Message</label>
            <textarea
              rows="3"
              placeholder="Write your message.."
              className="w-full border-b-2 focus:outline-none bg-transparent resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-cyan-400 hover:bg-cyan-500 text-white px-6 py-2 rounded shadow"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
