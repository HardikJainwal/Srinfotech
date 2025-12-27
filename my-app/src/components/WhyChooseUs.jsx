import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, DollarSign, Users, Wrench, Headphones } from 'lucide-react';
import imgnew from "../assets/img1.png"
import imgnew2 from "../assets/img2.png"
import imgnew3 from "../assets/img3.png"
import imgnew4 from "../assets/img4.png"
import imgnew5 from "../assets/img5.png"
import imgnew6 from "../assets/img6.png"

const WhyChooseUs = () => {
 

  return (
   <section className="max-w-7xl mx-auto px-4 py-20">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    {/* LEFT COLUMN */}
    <div className="flex flex-col gap-6">
      <div className="h-[260px] rounded-2xl overflow-hidden">
        <img
          src={imgnew}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="h-[380px] rounded-2xl overflow-hidden">
        <img
          src={imgnew2}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>

    {/* MIDDLE COLUMN */}
    <div className="flex flex-col gap-6">
      <div className="h-[420px] rounded-2xl overflow-hidden">
        <img
          src={imgnew3}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="h-[300px] rounded-2xl overflow-hidden">
        <img
          src={imgnew4}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>

    {/* RIGHT COLUMN */}
    <div className="flex flex-col gap-6">
      <div className="h-[360px] rounded-2xl overflow-hidden">
        <img
          src={imgnew5}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="h-[320px] rounded-2xl overflow-hidden">
        <img
          src={imgnew6}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>

  </div>
</section>

  );
};

export default WhyChooseUs;