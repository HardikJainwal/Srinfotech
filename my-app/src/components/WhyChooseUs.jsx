import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, DollarSign, Users, Wrench, Headphones } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Shield,
      title: "Certified Experts",
      description: "All our technicians are certified professionals with years of hands-on experience.",
      color: "from-blue-600 to-cyan-500"
    },
    {
      icon: Clock,
      title: "Fast Service",
      description: "Same-day service available for most repairs. We value your time as much as you do.",
      color: "from-purple-600 to-pink-500"
    },
    {
      icon: DollarSign,
      title: "Affordable Pricing",
      description: "Transparent pricing with no hidden costs. Quality service that fits your budget.",
      color: "from-green-600 to-teal-500"
    },
    {
      icon: Users,
      title: "500+ Happy Clients",
      description: "Join hundreds of satisfied customers who trust us for their tech needs.",
      color: "from-orange-600 to-red-500"
    },
    {
      icon: Wrench,
      title: "Genuine Parts",
      description: "We use only authentic, high-quality parts for all repairs and replacements.",
      color: "from-indigo-600 to-purple-500"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer support to assist you whenever you need help.",
      color: "from-pink-600 to-rose-500"
    }
  ];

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
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Makes Us <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Different</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to providing exceptional service that exceeds your expectations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 h-full">
                {/* Gradient Background Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>

                {/* Icon */}
                <div className={`inline-block p-4 bg-gradient-to-br ${reason.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {React.createElement(reason.icon, {
                    className: "w-8 h-8 text-white"
                  })}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;