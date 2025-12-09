import React from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useToast } from "../ui/toast";
import laptopImg from "../assets/laptop-repair.webp";
import macbookImg from "../assets/macbook-repair.webp";
import printerImg from "../assets/printer-repair.webp";
import desktopImg from "../assets/allin-one-repair.webp";

const Services = () => {
  const { toast } = useToast();

  const services = [
    {
      image: laptopImg,
      title: "Laptop Repair",
      description:
        "Expert diagnostics and repair for all laptop brands including screen, keyboard, battery issues and more.",
      features: [
        "Screen Replacement",
        "Keyboard Fix",
        "Data Recovery",
        "SSD / RAM Upgrade",
      ],
      color: "from-blue-600 to-cyan-500",
    },
    {
      image: macbookImg,
      title: "MacBook Repair",
      description:
        "Specialized MacBook repairs such as logic board fix, display replacement, keyboard repair & macOS optimization.",
      features: [
        "Logic Board Repair",
        "Battery Service",
        "Keyboard Replacement",
        "macOS Installation",
      ],
      color: "from-blue-600 to-cyan-500",
    },
    {
      image: printerImg,
      title: "Printer Repair",
      description:
        "Complete repair and maintenance for all printers—inkjet, laser, wireless & multifunction.",
      features: [
        "Paper Jam Fix",
        "Ink/Toner Issues",
        "Cleaning",
        "Network Setup",
      ],
      color: "from-blue-600 to-cyan-500",
    },
    {
      image: desktopImg,
      title: "All-in-One Desktop Repair",
      description:
        "Repair and upgrade services for all-in-one desktops including screen, OS issues & performance problems.",
      features: [
        "Screen Repair",
        "Slow System Fix",
        "Component Upgrade",
        "Driver Setup",
      ],
      color: "from-blue-600 to-cyan-500",
    },
  ];

  const handleLearnMore = (title) => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: `Detailed information about ${title} will be available soon. Contact us for immediate assistance!`,
    });
  };

  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
            Our Services
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What We{" "}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Offer
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional tech solutions tailored to meet your needs with expert
            service and support.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 h-full flex flex-col">

                {/* Image */}
                <div className="w-full h-48 rounded-xl relative mb-6 overflow-visible">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-800 transition-colors duration-300">
                  {service.title}
                </h3>




                {/* Description */}
                <p className="text-gray-600 mb-6 flex-grow">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-gray-600"
                    >
                      <span
                        className={`w-1.5 h-1.5 bg-gradient-to-br ${service.color} rounded-full mr-2`}
                      ></span>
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
