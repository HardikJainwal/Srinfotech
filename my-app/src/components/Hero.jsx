import React from "react";
import mobileBanner from "../assets/new-banners.png";
import repairImg from "../assets/new-banners.png";

const AnimatedHero = () => {
  return (
    <>
      {/* Mobile */}
      <div className="block md:hidden w-full pt-16 mt-6">
        <img
          src={mobileBanner}
          alt="Hero Banner"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Desktop */}
      <div className="hidden md:block w-full">
        <img
          src={repairImg}
          alt="Hero Banner"
          className="w-full h-auto object-cover"
        />
      </div>
    </>
  );
};

export default AnimatedHero;