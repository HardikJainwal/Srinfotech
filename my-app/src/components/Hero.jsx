import React, { useState, useEffect } from "react";
import { Star, CheckCircle2 } from "lucide-react";
import repairImg from "../assets/repairImgNew.webp";
import hh from "../assets/pp1.png";
import hh1 from "../assets/pp2.png";
import hh2 from "../assets/pp3.png";
import hh3 from "../assets/pp4.png";
import hh4 from "../assets/pp5.png";
import mobileBanner from "../assets/mobilebanner.png";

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
    "Desktop",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setIsVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const features = [
    { highlight: "Free", text: "Doorstep Visit" },
    { highlight: "100% off", text: "on Diagnosis" },
    { highlight: "No Fee", text: "If No Fix" },
  ];

  return (
    <>
      {/* Mobile view: Only image */}
      <div className="block md:hidden w-full pt-16 bg-white shrink-0 mt-6" >
        <img src={repairImg} alt="Hero Mobile Banner" className="w-full h-auto object-contain" />
      </div>

      {/* Desktop view */}
      <section className="relative min-h-screen hidden md:flex items-center justify-center overflow-hidden">
        {/* Full Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${repairImg})` }}
        />

        {/* Dark overlay over entire section for readability */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Green curved overlay on left side */}
        <div
          className="absolute inset-y-0 left-0 w-[55%]"
          style={{
            background: "linear-gradient(135deg, #16a34a 0%, #15803d 60%, transparent 100%)",
            clipPath: "ellipse(90% 100% at 0% 50%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full py-20">
          <div className="max-w-xl">
            {/* Main Heading */}
            <h1
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-3 leading-tight"
              style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "-0.02em" }}
            >
              Quality Repair
              <br />
              <span className="text-white/90 text-3xl sm:text-4xl md:text-5xl font-bold">
                At Your Doorstep
              </span>
            </h1>

            {/* Animated device word */}
            <div className="mb-6">
              <span
                className="text-white/70 text-lg sm:text-xl font-medium"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Expert{" "}
              </span>
              <span
                className={`text-yellow-300 text-lg sm:text-xl font-bold transition-all duration-400 inline-block ${isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                  }`}
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {words[currentWordIndex]}
              </span>
              <span
                className="text-white/70 text-lg sm:text-xl font-medium"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {" "}repair in Gurgaon & Delhi NCR
              </span>
            </div>

            {/* Feature checklist */}
            <ul className="mb-8 space-y-3">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2
                    className="w-6 h-6 flex-shrink-0"
                    style={{ color: "#facc15" }}
                    strokeWidth={2.5}
                  />
                  <span
                    className="text-white text-base sm:text-lg font-medium"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <span className="text-yellow-300 font-bold">{f.highlight}</span>{" "}
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button
              className="bg-white text-gray-900 font-bold text-base sm:text-lg px-8 py-3 rounded-lg transition-all duration-300 shadow-xl hover:bg-yellow-300 hover:text-gray-900 hover:scale-105 mb-10"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Book Now
            </button>

            {/* Customer Reviews */}
            <div className="flex items-center gap-4 mt-4">
              <div className="flex -space-x-3">
                {[hh, hh1, hh2, hh3, hh4].map((imgSrc, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-3 border-white shadow-lg overflow-hidden bg-gray-200"
                    style={{ borderWidth: "3px", borderColor: "white" }}
                  >
                    <img
                      src={imgSrc}
                      alt={`Customer ${i + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.style.background =
                          "linear-gradient(to bottom right, #16a34a, #facc15)";
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                <span className="font-bold text-sm sm:text-base">10k+ Customer reviews</span>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-xs font-semibold text-white/80">(4.8 of 5)</span>
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
      `}</style>
      </section>
    </>
  );
};

export default AnimatedHero;