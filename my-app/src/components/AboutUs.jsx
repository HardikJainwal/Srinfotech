import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, TrendingUp, Award } from 'lucide-react';

const AboutUs = () => {
  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Award, value: "10+", label: "Years Experience" },
    { icon: TrendingUp, value: "98%", label: "Success Rate" },
    { icon: Target, value: "24/7", label: "Support Available" }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#003049]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              We’re Laptop Repair Experts in  <span className="bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent">Gurgaon, Noida & Delhi NCR</span>
            </h2>
            <p className="text-lg text-gray-100 mb-6 leading-relaxed">
              With over 10 years of experience in the tech service industry, TechCare Solutions has been the go-to choice for businesses and individuals across Delhi NCR and Gurgaon. We specialize in providing comprehensive IT solutions that keep your technology running smoothly.
            </p>
            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Our team of certified technicians is dedicated to delivering fast, reliable, and affordable services. From laptop repairs to complete CCTV installations, we handle it all with expertise and care.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      {React.createElement(stat.icon, {
                        className: "w-6 h-6 text-white"
                      })}
                    </div>
                    <div>
                      <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-1">
                        {stat.value}
                      </p>
                      <p className="text-sm text-gray-900">{stat.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
           <div className="relative">
  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl transform -rotate-6 opacity-20"></div>

  <img
    alt="TechCare Solutions team of expert technicians"
    className="
      relative rounded-3xl shadow-2xl w-full 
      h-[260px] object-cover           /* Mobile */
      sm:h-[300px]                     /* Tablets */
      md:h-[350px]                     /* Medium screens */
      lg:h-[540px]                     /* Large screens */
    "
    src="https://images.unsplash.com/photo-1681184025442-1517cb9319c1"
  />
</div>


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;