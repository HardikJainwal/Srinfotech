import React from 'react';
import { Helmet } from 'react-helmet';
import Navbar from "./components/Navbar"
import Hero from './components/Hero';
import Carousel from './components/Carousel';
import Services from './components/Services';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';
import ServiceLocations from './components/ServiceLocations';
import Footer from './components/Footer';
import { Toaster } from './ui/toaster';
import PricingSection from './components/PricingSection';
import CTAMarqueeBanner from './components/marqueebanner';
import FeaturesSection from './components/feature';
import CTAHeroSection from './components/ctaherosection';
import TestimonialsSection from './components/Testimonials';

function App() {
  return (
    <>
      <Helmet>
        <title>SRinfotech Solutions - Expert Laptop, Printer Repair & IT Support Services</title>
        <meta name="description" content="Professional laptop repair, printer repair, CCTV installation, and IT support services in Delhi NCR & Gurgaon. Fast, reliable, and affordable tech solutions for your business." />
      </Helmet>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Hero />
        
        <Services />
        <AboutUs />
      
        <CTAMarqueeBanner/>
        <PricingSection/>
        <FeaturesSection/>
        <CTAHeroSection/>
        <TestimonialsSection/>
        {/* <Gallery /> */}
        {/* <Carousel /> */}
        <CTAMarqueeBanner/>
        <ContactForm />
          <WhyChooseUs />
        <ServiceLocations />
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;