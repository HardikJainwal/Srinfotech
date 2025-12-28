import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(1);

  const testimonials = [
    {
      text: "I wasn't sure if my iWatch could be fixed when the screen started glitching, but Srinfotech proved me wrong. They handled it quickly and professionally, and now it's like nothing ever happened. It's back working perfectly!",
      author: "Aaryan Joshi",
      location: "Mumbai, iWatch User",
      rating: 5,
    },
    {
      text: "My MacBook hinge was broken, making it hard to open and close. Srinfotech fixed it quickly and professionally. The hinge is now like new, and everything works perfectly. Great service and fast turnaround!",
      author: "Charulata Sen",
      location: "Jamshedpur, MacBook Pro User",
      rating: 5,
    },
    {
      text: "My iPad had a cracked screen and was acting glitchy, so I reached out to Srinfotech. They provided quick and excellent service. The repair was done within a few hours, and my iPad looks as good as new. I'm really impressed by their work.",
      author: "Ishaan Mehta",
      location: "Ahmedabad, iPad Mini User",
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What people say about us
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            With over 10 years of experience and 6000+ reviews across all platforms, 
            consistently rated 4.5 stars and above, we are proud to be one of India's 
            top-rated repair service centers.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-6xl mx-auto">
          {/* Mobile: Simple single card view */}
          <div className="md:hidden">
            <div className="bg-blue-600 text-white rounded-3xl p-6 shadow-2xl relative mx-4">
              <Quote className="absolute top-4 left-4 w-10 h-10 opacity-20" />
              
              <div className="relative">
                <p className="text-base leading-relaxed mb-4">
                  {testimonials[currentIndex].text}
                </p>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-white text-white" />
                  ))}
                </div>

                <div>
                  <p className="font-bold text-base">{testimonials[currentIndex].author}</p>
                  <p className="text-blue-200 text-xs">{testimonials[currentIndex].location}</p>
                </div>
              </div>

              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[15px] border-t-blue-600" />
            </div>
          </div>

          {/* Desktop/Tablet: 3D carousel view */}
          <div className="hidden md:flex items-center justify-center min-h-[400px]">
            {testimonials.map((testimonial, index) => {
              const position = (index - currentIndex + testimonials.length) % testimonials.length;
              
              let translateX = "0%";
              let scale = 1;
              let opacity = 1;
              let zIndex = 1;
              let blur = "0px";

              if (position === 0) {
                translateX = "0%";
                scale = 1;
                opacity = 1;
                zIndex = 30;
                blur = "0px";
              } else if (position === 1 || position === testimonials.length - 1) {
                translateX = position === 1 ? "75%" : "-75%";
                scale = 0.85;
                opacity = 0.4;
                zIndex = 10;
                blur = "2px";
              } else {
                opacity = 0;
                scale = 0.7;
                zIndex = 0;
              }

              return (
                <div
                  key={index}
                  className="absolute w-full max-w-2xl px-4 transition-all duration-700 ease-out"
                  style={{
                    transform: `translateX(${translateX}) scale(${scale})`,
                    opacity,
                    zIndex,
                    filter: `blur(${blur})`,
                  }}
                >
                  <div className="bg-blue-600 text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative">
                    <Quote className="absolute top-6 left-6 w-12 h-12 opacity-20" />
                    
                    <div className="relative">
                      <p className="text-lg lg:text-xl leading-relaxed mb-6">
                        {testimonial.text}
                      </p>

                      <div className="flex gap-1 mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-white text-white" />
                        ))}
                      </div>

                      <div>
                        <p className="font-bold text-lg">{testimonial.author}</p>
                        <p className="text-blue-200 text-sm">{testimonial.location}</p>
                      </div>
                    </div>

                    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[20px] border-t-blue-600" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-16">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg group"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white border-2 border-gray-300 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300 flex items-center justify-center shadow-md hover:shadow-lg group"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;