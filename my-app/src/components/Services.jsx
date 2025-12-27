import React from "react";
import { motion } from "framer-motion";
import { Laptop, Smartphone, Monitor, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "Laptop Solutions",
      description:
        "Professional repair and upgrade services for all laptop brands.",
      price: "₹800",
      icon: Laptop,
      includes: [
        "Screen & keyboard repair",
        "Battery & charging issues",
        "SSD / RAM upgrade",
        "Chip-level diagnostics",
      ],
    },
    {
      title: "Mobile & Tablet Repair",
      description:
        "Advanced repair solutions for smartphones and tablets.",
      price: "₹499",
      icon: Smartphone,
      includes: [
        "OCA glass replacement",
        "Charging port repair",
        "Battery replacement",
        "Speaker & mic issues",
      ],
    },
    {
      title: "Desktop & Gaming PC",
      description:
        "Custom builds, upgrades, and hardware troubleshooting.",
      price: "₹600",
      icon: Monitor,
      includes: [
        "Hardware upgrades",
        "Thermal paste service",
        "Power supply issues",
        "Performance optimization",
      ],
    },
  ];

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-cyan-500">Repair Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transparent pricing, expert technicians, and reliable service for
            all your devices.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition overflow-hidden"
            >
              {/* Image Placeholder */}
              <div className="relative h-52 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200">
                <div className="absolute top-4 right-4 bg-white p-3 rounded-full shadow">
                  <service.icon className="w-6 h-6 text-cyan-500" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>

                {/* Includes */}
                <ul className="space-y-2 mb-6">
                  {service.includes.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-700 flex items-center"
                    >
                      <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between">
                  <p className="text-lg font-bold text-gray-900">
                    From {service.price}
                  </p>

                  <button className="flex items-center gap-2 border-2 border-cyan-500 text-cyan-500 px-5 py-2 rounded-lg font-medium hover:bg-cyan-50 transition">
                    Add to Quote
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
