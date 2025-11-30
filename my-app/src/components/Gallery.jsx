import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    {
      title: "Laptop Repair Workshop",
      description: "Modern laptop repair workstation with professional tools and equipment"
    },
    {
      title: "CCTV Installation",
      description: "Professional technician installing security camera system on building exterior"
    },
    {
      title: "Printer Maintenance",
      description: "Expert technician servicing and repairing office printer equipment"
    },
    {
      title: "IT Support Team",
      description: "Friendly IT support team working together in modern tech office"
    },
    {
      title: "Network Setup",
      description: "Professional network infrastructure setup with cables and server equipment"
    },
    {
      title: "Customer Service",
      description: "Satisfied customer receiving repaired laptop from smiling technician"
    }
  ];

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
            Our Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Project <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Take a look at our recent projects and see the quality of our work
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                 src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-white font-bold text-xl mb-2">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;