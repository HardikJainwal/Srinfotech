import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { ArrowRight, Phone } from 'lucide-react';
import banner from "../assets/banner-new.png";

const Hero = () => {
  return (
    <section
  id="home"
  className="relative h-[80vh] lg:h-[90vh] flex items-center overflow-hidden"
>
      {/* Banner Background */}
      <div className="absolute inset-0">
        <img
          src={banner}
          alt="Professional tech support banner"
          className="w-full h-full object-cover object-center"
        />


      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HERO TEXT (optional – add if needed later) */}
      </div>

      {/* 🔥 Blur Stats Bar */}
      <div className="absolute bottom-0 left-0 w-full z-20">
        <div className="backdrop-blur-md bg-black/40 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            
            <div>
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-sm text-gray-300">Years Experience</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">10k+</p>
              <p className="text-sm text-gray-300">
                Devices Repaired
              </p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">4.9</p>
              <p className="text-sm text-gray-300">
                Google Rating
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
