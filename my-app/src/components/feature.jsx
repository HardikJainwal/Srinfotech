import React from "react";
import { Search, DollarSign, Zap, Shield } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Search,
      title: "Free Diagnostics",
      description:
        "Not sure what's wrong with your device? Get a free diagnostic assessment. If repairs are needed, the fee will apply to your service.",
    },
    {
      icon: DollarSign,
      title: "Low Price Guarantee",
      description:
        "Found a lower device repair price elsewhere? We'll match it and give you an extra 5% off your repair. Try us today.",
    },
    {
      icon: Zap,
      title: "Quick Turnaround",
      description:
        "We'll return your device as quickly as possible. Most repairs completed within 24 hours. Get your device back fast.",
    },
    {
      icon: Shield,
      title: "Up To 1-Year Of Warranty",
      description:
        "Get peace of mind with every repair. Our services are backed by up to 12 months of warranty coverage.",
    },
  ];

  // Repeat text for seamless loop
  const marqueeText = "Call Srinfotech";
  const repeatedText = Array(20).fill(marqueeText);

  return (
    <section className="bg-gray-50 py-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 leading-tight">
          Get India's 🇮🇳 Most Reliable OnSite
          <br />
          Repair Service 🔧{" "}
          <span className="text-blue-600 underline decoration-blue-600">
            By Srinfotech
          </span>
          .
        </h2>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center"
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white rounded-lg border-2 border-blue-600 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-blue-600" />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Marquee */}
      <div className="relative overflow-hidden bg-white border-t-4 border-b-4 border-blue-600 py-8">
        <div className="marquee-smooth whitespace-nowrap">
          {repeatedText.map((text, index) => (
            <span
              key={index}
              className="inline-block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-blue-600 px-12"
              style={{
                WebkitTextStroke: "2px #2563eb",
                WebkitTextFillColor: "transparent",
                fontFamily: "system-ui, -apple-system, sans-serif",
                letterSpacing: "0.02em",
              }}
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee-smooth {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .marquee-smooth {
          display: flex;
          animation: marquee-smooth 20s linear infinite;
          will-change: transform;
        }

        .marquee-smooth:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;