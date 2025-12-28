  import React, { useState, useEffect } from "react";
  import { Star } from "lucide-react";
  import hh from "../assets/pp1.png"
  import hh1 from "../assets/pp2.png"
  import hh2 from "../assets/pp3.png"
  import hh3 from "../assets/pp4.png"
  import hh4 from "../assets/pp5.png"

  const AnimatedHero = () => {
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    const words = [
      "iWatch",
      "Laptop",
      "Mobile",
      "Tablet",
      "MacBook",
      "iPhone",
      "iPad",
      "Desktop"
    ];

    useEffect(() => {
      const interval = setInterval(() => {
        setIsVisible(false);
        
        setTimeout(() => {
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setIsVisible(true);
        }, 500); // Wait for fade out before changing word
      }, 3000); // Change word every 3 seconds

      return () => clearInterval(interval);
    }, []);

    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Gradient Background - Blue Theme */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100">
          {/* Animated Blob 1 */}
          <div className="absolute top-0 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-blue-300 to-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
          
          {/* Animated Blob 2 */}
          <div className="absolute top-0 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-cyan-300 to-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
          
          {/* Animated Blob 3 */}
          <div className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
          
          {/* Animated Blob 4 */}
          <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-cyan-200 to-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob-slow" />
          
          {/* Animated Blob 5 */}
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-blue-200 to-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob-slow animation-delay-3000" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          {/* Main Heading with Fade Animation */}
          <h1 className="font-['Inter',sans-serif] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight tracking-tight">
            <span className="block mb-2">Get</span>
            <span 
              className={`block text-blue-600 transition-all duration-500 min-h-[1.2em] ${
                isVisible 
                  ? 'opacity-100 transform translate-y-0' 
                  : 'opacity-0 transform -translate-y-4'
              }`}
              style={{ display: 'inline-block' }}
            >
              {words[currentWordIndex]}
            </span>
            <span className="block text-gray-800 mt-2">Repair In Gurgaon</span>
            <span className="block text-gray-700 text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-2 font-semibold">
              & Delhi NCR
            </span>
          </h1>

          {/* Subheading */}
          <p className="font-['Inter',sans-serif] text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8 font-medium leading-relaxed">
            Professional doorstep repair services for Laptops, Mobile Phones, MacBooks,
            <br className="hidden sm:block" />
            iPhones, iPads, Tablets & Desktops anywhere in Delhi NCR
          </p>

          {/* CTA Button */}
          <button className="font-['Inter',sans-serif] group bg-blue-600 hover:bg-blue-700 text-white font-bold text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:scale-105 mb-10">
            <span className="flex items-center gap-3 justify-center">
              <span className="inline-block w-6 sm:w-8 h-0.5 bg-white" />
              Book A Repair
            </span>
          </button>

          {/* Customer Reviews */}
          <div className="flex flex-col items-center gap-4">
            {/* Avatar Group - Replace these src values with your image paths */}
            <div className="flex -space-x-3">
              {[hh, hh1, hh2, hh3, hh4].map((imgSrc, i) => (

                <div
                  key={i}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-200"
                >
                  <img
                    src={imgSrc}
                    alt={`Customer ${i + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to gradient if image fails to load
                      e.target.style.display = 'none';
                      e.target.parentElement.style.background = 'linear-gradient(to bottom right, #60a5fa, #22d3ee)';
                    }}
                  />
                </div>
              ))}
            </div>

          {/* Review Text */}
          <div className="font-['Inter',sans-serif] flex flex-col sm:flex-row items-center gap-2">
            <p className="text-base sm:text-lg font-bold text-gray-900">
              10k+ Customer reviews
            </p>
            <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-sm font-bold text-gray-900">(4.8 of 5)</span>
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        @keyframes blob-slow {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(-30px, 40px) scale(1.1);
          }
          66% {
            transform: translate(30px, -30px) scale(0.95);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-blob-slow {
          animation: blob-slow 10s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-3000 {
          animation-delay: 3s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default AnimatedHero;