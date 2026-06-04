import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import macbookImg from "../assets/macbookrepair.jpg";
import iphoneImg from "../assets/iphonerepair.jpg";
import imacImg from "../assets/imacrepair.jpg";
import desktopImg from "../assets/desktoprepair.jpg";
import tabletImg from "../assets/mobilerepair.jpg";
import iwatchImg from "../assets/iwatchrepair.jpg";
import printer from "../assets/img3.png";
import ink from "../assets/ink.jpg"
import camera from "../assets/camera.jpg"
import cpu from "../assets/img4.png";

const MarqueeServices = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const services = [
    {
      title: "Printer Repair",
      description:
        "Printer not working? We fix all types of printers—laser, inkjet, and multifunction. From paper jams and connectivity issues to print head repairs, we'll get your printer running like new.",
      image: printer,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Ink Replacement",
      description:
        "Running low on ink or toner? We provide genuine and compatible ink & toner replacements for all major printer brands. Quick refills and cartridge replacements at affordable prices.",
      image: ink,
      color: "from-purple-500 to-purple-600",
    },
    {
      title: "Camera Repair",
      description:
        "Camera not focusing or lens damaged? We repair DSLR, mirrorless, and security cameras—lens fixes, sensor cleaning, shutter repairs, and more to restore your camera's performance.",
      image: camera,
      color: "from-cyan-500 to-cyan-600",
    },
    {
      title: "Desktop Repair",
      description:
        "Desktop slow, freezing, or not powering up? We handle hardware upgrades, motherboard repairs, software troubleshooting, and virus removal with precision and care.",
      image: desktopImg,
      color: "from-pink-500 to-pink-600",
    },
    {
      title: "CPU Repair",
      description:
        "CPU overheating or crashing? Our experts diagnose and fix processor issues, thermal paste replacement, fan repairs, and performance optimization to keep your system cool and fast.",
      image: cpu,
      color: "from-orange-500 to-orange-600",
    },
  ];

  // More duplicates for smooth marquee on desktop
  const duplicatedServices = [...services, ...services, ...services, ...services];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-advance slides on mobile
  useEffect(() => {
    if (isMobile) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % services.length);
      }, 4000);
      
      return () => clearInterval(interval);
    }
  }, [isMobile, services.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    }
    if (touchEndX.current - touchStartX.current > 50) {
      prevSlide();
    }
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8 md:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-3 md:mb-4">
          Our <span className="text-cyan-500">Repair Services</span>
        </h2>
        <p className="text-base md:text-lg text-gray-600 text-center max-w-2xl mx-auto">
          Expert technicians ready to fix all your devices with fast, reliable service
        </p>
      </div>

      {/* Mobile View - Swipeable Carousel */}
      {isMobile ? (
        <div className="relative px-4">
          <div 
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {services.map((service, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20`}></div>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-gray-800" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-gray-800" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index 
                    ? 'w-8 h-2 bg-cyan-500' 
                    : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Desktop View - Infinite Marquee */
        <div className="relative">
          {/* Gradient overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-20 lg:w-32 bg-gradient-to-r from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 lg:w-32 bg-gradient-to-l from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />

          {/* Marquee container */}
          <div className="marquee-container group">
            <div className="marquee-content">
              {duplicatedServices.map((service, index) => (
                <div
                  key={index}
                  className="marquee-card bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 flex-shrink-0 w-80 mx-4"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20`}></div>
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
      )}

      <style jsx>{`
        .marquee-container {
          width: 100%;
          overflow: hidden;
        }

        .marquee-content {
          display: flex;
          animation: marquee 50s linear infinite;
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