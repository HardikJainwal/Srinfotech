import React, { useState, useEffect } from "react";
import { Laptop, Smartphone, Monitor, Tablet, Wrench } from "lucide-react";
import macbookImg from "../assets/macbookrepair.jpg";
import iphoneImg from "../assets/iphonerepair.jpg";
import imacImg from "../assets/imacrepair.jpg";
import desktopImg from "../assets/desktoprepair.jpg";
import tabletImg from "../assets/mobilerepair.jpg"; // or tablet image if you have one
import iwatchImg from "../assets/iwatchrepair.jpg"; // optional



const MarqueeServices = () => {



  const services = [
  {
    title: "MacBook Repair",
    description:
      "MacBook acting up? We offer expert MacBook repair services—screen replacements, battery swaps, keyboard fixes, and more. Get your MacBook back to peak performance.",
    icon: Laptop,
    image: macbookImg,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "iPhone Repair",
    description:
      "Need an iPhone fix? Screen replacements, battery issues, or water damage—our technicians provide fast and affordable iPhone repairs.",
    icon: Smartphone,
    image: iphoneImg,
    color: "from-purple-500 to-purple-600",
  },
  {
    title: "iMac Repair",
    description:
      "Is your iMac running slow or experiencing hardware issues? Our experts provide efficient repairs and upgrades.",
    icon: Monitor,
    image: imacImg,
    color: "from-cyan-500 to-cyan-600",
  },
  {
    title: "Desktop Repair",
    description:
      "Desktop slow, freezing, or not powering up? We handle hardware, software, and upgrades with precision.",
    icon: Monitor,
    image: desktopImg,
    color: "from-pink-500 to-pink-600",
  },
  {
    title: "Tablet Repair",
    description:
      "Tablet screen cracked or not responding? Screen replacement, charging port fixes, and battery replacement.",
    icon: Tablet,
    image: tabletImg,
    color: "from-orange-500 to-orange-600",
  },
];


  // Duplicate services for seamless loop
  const duplicatedServices = [...services, ...services, ...services];

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-12">
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 text-center mb-4">
          Our <span className="text-cyan-500">Repair Services</span>
        </h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto">
          Expert technicians ready to fix all your devices with fast, reliable service
        </p>
      </div>

      <div className="relative">
        {/* Gradient overlays for fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />

        {/* Marquee container */}
        <div className="marquee-container group">
          <div 
            className="marquee-content"
           style={{
  animationDuration: "20s",
}}

          >
            {duplicatedServices.map((service, index) => (
              <div
                key={index}
                className="marquee-card bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 flex-shrink-0 w-80 mx-4"
              >
                {/* Real Image */}
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-center"
                  />
                  
                  {/* Icon badge */}
                  <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-lg">
                    <service.icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .marquee-container {
          width: 100%;
          overflow: hidden;
        }

        .marquee-content {
          display: flex;
          animation: marquee 40s linear infinite;
        }

        .marquee-container:hover .marquee-content {
          animation-play-state: paused;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-card {
          transition: transform 0.3s ease;
        }

        .marquee-card:hover {
          transform: translateY(-8px);
        }
      `}</style>
    </section>
  );
};

export default MarqueeServices;