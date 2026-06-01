import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import who from "../assets/newpew.jpg"

const AboutUs = () => {
  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* 🔹 Dark Blue Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#050b1f] via-[#0b1635] to-[#020617]" />

      {/* 🔹 Dotted Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(#94a3b8 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-widest text-cyan-400 font-semibold mb-4 uppercase">
              Who We Are
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
              Technicians You Can <br />
              Trust With Your Data.
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-xl">
              At <span className="text-white font-semibold">SRinfotech</span>, we
              understand that your device is your life. Established in 2015,
              we bridge the gap between expensive official service centers and
              unreliable local repair shops.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
              Our ESD-safe lab ensures your sensitive electronics are handled
              with professional care and complete transparency.
            </p>

            {/* Trust Points */}
            <div className="space-y-4 mb-10">
              {[
                "No Fix, No Fee Policy",
                "100% Data Privacy Guarantee",
                "Free Pickup & Drop in City Limits",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-emerald-400 w-6 h-6" />
                  <span className="text-white text-lg">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            {/* <button className="bg-cyan-500 hover:bg-cyan-600 transition px-8 py-4 rounded-xl text-white font-semibold shadow-lg">
              Book a Visit
            </button> */}
          </motion.div>

          {/* RIGHT IMAGE CARD */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-200 to-gray-400 h-[520px]">
              {/* Replace this with real image later */}
              
              <img src={who}></img>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
