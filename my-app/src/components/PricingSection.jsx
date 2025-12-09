import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import RepairImg from "../assets/new.png"

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#e5e8ea]"
    >
      {/* Full Width Soft Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.toptal.com/designers/subtlepatterns/uploads/double-bubble-dark.png')] opacity-[0.15]"></div>

      {/* Darker center glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#00304922] via-[#00304911] to-[#00304922] pointer-events-none"></div>

      {/* Soft top shadow */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#00304933] to-transparent"></div>

      {/* Very soft radial spotlight */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0030490D] to-transparent pointer-events-none"></div>

      {/* Heading */}
      <div className="relative max-w-4xl mx-auto text-center mb-14">
        <h2 className="text-4xl sm:text-5xl font-bold text-[#003049]">
          Our Best Selling Plan
        </h2>
        <p className="text-gray-600 mt-3 text-lg">
          The ultimate monthly laptop care package for everyday users
        </p>
      </div>

      {/* Two-Column Layout */}
      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-md mx-auto w-full"
        >
          <div className="bg-white shadow-xl rounded-3xl p-10 border border-gray-200 backdrop-blur-sm">
            <h3 className="text-3xl font-semibold text-[#003049] mb-2">
              Laptop Care Plan
            </h3>

            <p className="text-gray-600 mb-6">
              Our best-selling plan for everyday laptop problems
            </p>

            {/* Price */}
            <div className="mb-8">
              <span className="text-5xl font-bold text-[#003049]">₹799</span>
              <span className="text-gray-500 text-lg ml-1">/ month</span>
            </div>

            {/* Features */}
            <div className="space-y-4 text-left">
              {[
                "Includes All Basic Care Service",
                "Hardware Repair & Replacement",
                "Operating System Installation",
                "Screen, Keyboard, or Battery Fixes",
                "1-Month Service Warranty",
                "Ideal For: Professionals & Regular Users",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#003049]" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Button */}
            <button className="mt-10 w-full py-3 bg-[#003049] text-white font-semibold rounded-xl hover:bg-[#002233] transition-all duration-300 shadow-lg">
              Get This Plan
            </button>
          </div>
        </motion.div>

        {/* Right Side Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center lg:justify-end"
        >
          <img
            src={RepairImg}     // <-- your image here
            alt="Laptop Repair"
            className="w-full max-w-lg rounded-3xl shadow-2xl border border-[#00304922] object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Pricing;
