import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import Logo from "../assets/Logo.jpeg";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 bg-white shadow-[0_2px_20px_rgba(0,0,0,0.10)] border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">

            {/* Logo */}
            <motion.a
              href="#home"
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2.5"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-md ring-2 ring-green-100">
                <img src={Logo} alt="SRinfoTech Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col leading-tight">
                <span
                  className="text-[17px] font-extrabold tracking-tight text-gray-900"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  SR<span className="text-blue-800">infoTech</span>
                </span>
                <span
                  className="text-[10px] font-medium tracking-widest uppercase text-gray-400"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Solutions
                </span>
              </div>
            </motion.a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-semibold text-gray-700 hover:text-green-600 transition-all duration-200 relative group"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {link.name}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 rounded-full bg-green-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:09555232595"
                className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-all duration-300"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <Phone className="w-3.5 h-3.5" />
                095552 32595
              </a>
            </div>

            {/* Mobile: Phone icon + Hamburger */}
            <div className="lg:hidden flex items-center gap-2">
              <a
                href="tel:09555232595"
                className="p-2 rounded-lg bg-green-50 text-green-600 transition-all duration-300"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all duration-300"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-2xl lg:hidden flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 py-5 border-b border-gray-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg overflow-hidden shadow ring-2 ring-green-100">
                    <img src={Logo} alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <span
                    className="text-base font-extrabold text-gray-900"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    SR<span className="text-green-600">infoTech</span>
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Nav Links */}
              <div className="flex-1 overflow-y-auto py-4 px-3">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-gray-700 hover:bg-green-50 hover:text-green-700 font-semibold text-sm transition-all duration-200 mb-1"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    {link.name}
                  </motion.a>
                ))}
              </div>

              {/* Drawer Footer CTA */}
              <div className="px-5 py-5 border-t border-gray-100">
                <a
                  href="tel:09555232595"
                  className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-bold text-sm py-3.5 rounded-xl transition-colors shadow-md"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <Phone className="w-4 h-4" />
                  Call: 095552 32595
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
      `}</style>
    </>
  );
};

export default Navbar;