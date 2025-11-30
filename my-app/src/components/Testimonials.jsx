import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Business Owner",
      image: "Professional businessman in formal attire",
      rating: 5,
      text: "Excellent service! They repaired my laptop within hours and the pricing was very reasonable. Highly recommended for anyone looking for reliable tech support."
    },
    {
      name: "Priya Gupta",
      role: "IT Manager",
      image: "Professional woman in business attire smiling",
      rating: 5,
      text: "The CCTV installation was seamless and professional. The team was knowledgeable and completed the job on time. Great experience overall!"
    },
    {
      name: "Amit Kumar",
      role: "Entrepreneur",
      image: "Young professional man with glasses",
      rating: 5,
      text: "Fast and efficient printer repair service. They diagnosed the issue quickly and fixed it the same day. Will definitely use their services again!"
    },
    {
      name: "Sneha Patel",
      role: "Freelancer",
      image: "Young professional woman working on laptop",
      rating: 5,
      text: "Amazing IT support! They helped me set up my entire home office network and provided excellent guidance. Very patient and professional."
    },
    {
      name: "Vikram Singh",
      role: "Retail Manager",
      image: "Middle-aged professional man in business suit",
      rating: 5,
      text: "Best tech service in Delhi NCR! Quick response, fair pricing, and quality work. They've become our go-to for all tech-related issues."
    },
    {
      name: "Anita Reddy",
      role: "Designer",
      image: "Creative professional woman with modern style",
      rating: 5,
      text: "Saved my project deadline by recovering my data from a crashed laptop! Professional, fast, and trustworthy. Can't thank them enough!"
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Clients Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied customers
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 h-full">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16 text-blue-600" />
                </div>

                {/* Rating Stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4 mt-auto">
                  <img alt={`${testimonial.name} testimonial photo`} className="w-14 h-14 rounded-full object-cover" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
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

export default Testimonials;