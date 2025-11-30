import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle } from 'lucide-react';

const ServiceLocations = () => {
  const locations = {
    "Delhi NCR": [
      "Connaught Place",
      "Nehru Place",
      "Lajpat Nagar",
      "Saket",
      "Dwarka",
      "Rohini",
      "Pitampura",
      "Janakpuri"
    ],
    "Gurgaon": [
      "Cyber City",
      "Sector 14",
      "Sector 15",
      "MG Road",
      "Golf Course Road",
      "Sohna Road",
      "DLF Phase 1-5",
      "Udyog Vihar"
    ]
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
            Service Areas
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Where We <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Serve</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide our services across major locations in Delhi NCR and Gurgaon
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(locations).map(([region, areas], regionIndex) => (
            <motion.div
              key={region}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: regionIndex * 0.2 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{region}</h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {areas.map((area, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="flex items-center space-x-2 text-gray-700 group"
                  >
                    <CheckCircle className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
                    <span className="text-sm group-hover:text-blue-600 transition-colors">
                      {area}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coverage Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl shadow-2xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-3">Don't See Your Location?</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            We're constantly expanding our service areas. Contact us to check if we can serve your location or to request coverage in your area.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4" />
              <span>Free Site Visit</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4" />
              <span>Same Day Service</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full">
              <CheckCircle className="w-4 h-4" />
              <span>Doorstep Support</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceLocations;