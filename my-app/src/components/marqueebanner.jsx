import React, { useState, useEffect } from "react";
import { Phone } from "lucide-react";

const CTAMarqueeBanner = () => {
  const [scrollSpeed, setScrollSpeed] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      // Speed increases as you scroll down
      const scrollY = window.scrollY;
      const speed = 1 + (scrollY / 300);
      setScrollSpeed(Math.min(speed, 1)); // Cap at 4x speed
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Repeat the text multiple times for seamless loop
  const ctaText = "Book Your Device Repair";
  const phoneText = "Call 095552 32595";
  const repeatedContent = Array(10).fill(null);

  return (
    <div className="relative overflow-hidden bg-white py-4 transform -skew-y-2">
      {/* Blue stripe */}
      <div className="relative overflow-hidden bg-blue-600 py-6">
        <div 
          className="flex whitespace-nowrap animate-marquee"
          style={{
            animationDuration: `${20 / scrollSpeed}s`,
          }}
        >
          {repeatedContent.map((_, index) => (
            <span
              key={`blue-${index}`}
              className="inline-block text-white text-4xl sm:text-5xl md:text-6xl font-bold px-8"
            >
              {ctaText}
            </span>
          ))}
        </div>
      </div>

      {/* Yellow stripe */}
      <div className="relative overflow-hidden bg-yellow-400 py-6">
        <div 
          className="flex whitespace-nowrap animate-marquee-reverse"
          style={{
            animationDuration: `${20 / scrollSpeed}s`,
          }}
        >
          {repeatedContent.map((_, index) => (
            <span
              key={`yellow-${index}`}
              className="inline-flex items-center text-gray-900 text-4xl sm:text-5xl md:text-6xl font-bold px-8"
            >
              <Phone className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mr-4" />
              {phoneText}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-marquee {
          animation: marquee linear infinite;
          display: flex;
        }

        .animate-marquee-reverse {
          animation: marquee-reverse linear infinite;
          display: flex;
        }
      `}</style>
    </div>
  );
};

export default CTAMarqueeBanner;