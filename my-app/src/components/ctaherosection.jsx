import React from "react";
import { Phone, ArrowRight } from "lucide-react";
import city from "../assets/City-CTA.jpg"

const CTAHeroSection = () => {
  return (
    <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800">
        {/* This is where your background image will go */}
        <div className="absolute inset-0 bg-black opacity-50" />
        <div className="absolute inset-0 flex items-center justify-center text-white text-6xl opacity-10">
          <img src={city} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Content */}
          <div className="text-white max-w-2xl">
            {/* Call Badge */}
            <div className="inline-block mb-6">
              <a
                href="tel:9555232595"
                className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-bold px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call 9555232595 Now
              </a>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Book Your Device Repair
              <br />
              With Srinfotech Today
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-gray-200 font-medium">
              Get Onsite Repair At Your Location.
            </p>
          </div>

          {/* Right Button */}
          <div className="lg:flex-shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 flex items-center gap-3"
            >
              <span className="flex items-center gap-2">
                <span className="inline-block w-8 h-0.5 bg-gray-900" />
                Book A Repair Now
              </span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-pink-500 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-400 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2" />
    </section>
  );
};

export default CTAHeroSection;