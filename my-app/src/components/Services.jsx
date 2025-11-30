import React from 'react';
import { motion } from 'framer-motion';
import { Laptop, Printer, Camera, Headphones } from 'lucide-react';
import { Button } from '../ui/button';
import { useToast } from '../ui/toast';

const Services = () => {
  const { toast } = useToast();

  const services = [
    {
      icon: Laptop,
      title: "Laptop Repair",
      description: "Expert diagnostics and repair for all laptop brands. Screen replacement, keyboard issues, battery problems, and more.",
      features: ["Hardware Repair", "Software Troubleshooting", "Data Recovery", "Upgrade Services"],
      color: "from-blue-600 to-cyan-500"
    },
    {
      icon: Printer,
      title: "Printer Repair",
      description: "Complete printer maintenance and repair services for all types including inkjet, laser, and multifunction printers.",
      features: ["Repair & Maintenance", "Ink Issues", "Paper Jams", "Network Setup"],
      color: "from-purple-600 to-pink-500"
    },
    {
      icon: Camera,
      title: "CCTV Installation",
      description: "Professional CCTV camera installation and monitoring systems for homes and businesses with 24/7 support.",
      features: ["Installation", "Configuration", "Monitoring Setup", "Maintenance"],
      color: "from-green-600 to-teal-500"
    },
    {
      icon: Headphones,
      title: "IT Support",
      description: "Comprehensive IT support services including network setup, troubleshooting, and ongoing technical assistance.",
      features: ["Network Setup", "Remote Support", "System Maintenance", "Consulting"],
      color: "from-orange-600 to-red-500"
    }
  ];

  const handleLearnMore = (title) => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: `Detailed information about ${title} will be available soon. Contact us for immediate assistance!`,
    });
  };

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What We <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Offer</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional tech solutions tailored to meet your needs with expert service and support
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 h-full flex flex-col">
                {/* Icon */}
                <div className={`inline-block p-4 bg-gradient-to-br ${service.color} rounded-xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {React.createElement(service.icon, {
                    className: "w-8 h-8 text-white"
                  })}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 flex-grow">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <span className={`w-1.5 h-1.5 bg-gradient-to-br ${service.color} rounded-full mr-2`}></span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <Button
                  onClick={() => handleLearnMore(service.title)}
                  className={`w-full bg-gradient-to-r ${service.color} hover:opacity-90 text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;