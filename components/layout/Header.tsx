'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isToursOpen, setIsToursOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tours = [
    { name: 'Trekking Expeditions', href: '#' },
    { name: 'Camping Adventures', href: '#' },
    { name: 'Pilgrimage Tours', href: '#' },
    { name: 'Wildlife Safaris', href: '#' },
    { name: 'Heritage Stays', href: '#' },
    { name: 'River Rafting', href: '#' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-green-600 to-emerald-400 flex items-center justify-center"
            >
              <span className="text-white font-bold text-xl">B</span>
            </motion.div>
            <div>
              <h1 className="font-heading text-xl lg:text-2xl font-bold text-snow-white group-hover:text-green-400 transition-colors">
                Bhramanam
              </h1>
              <p className="font-subheading text-xs text-slate-400">The Way of Adventures</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="#home" className="text-snow-white hover:text-green-400 transition-colors font-medium">
              Home
            </Link>
            <Link href="#about" className="text-snow-white hover:text-green-400 transition-colors font-medium">
              About
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setIsToursOpen(true)}
              onMouseLeave={() => setIsToursOpen(false)}
            >
              <button className="flex items-center space-x-1 text-snow-white hover:text-green-400 transition-colors font-medium">
                <span>Tours</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isToursOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isToursOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 mt-2 w-56 glass-morphism rounded-lg shadow-xl overflow-hidden"
                  >
                    {tours.map((tour, index) => (
                      <Link
                        key={index}
                        href={tour.href}
                        className="block px-4 py-3 text-snow-white hover:bg-green-600/20 transition-colors border-b border-white/5 last:border-0"
                      >
                        {tour.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="#gallery" className="text-snow-white hover:text-green-400 transition-colors font-medium">
              Gallery
            </Link>
            <Link href="#faq" className="text-snow-white hover:text-green-400 transition-colors font-medium">
              FAQ
            </Link>
            <Link href="#contact" className="text-snow-white hover:text-green-400 transition-colors font-medium">
              Contact
            </Link>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full font-semibold hover-glow"
            >
              Book Now
            </motion.button>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-snow-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-4 pb-4 space-y-3"
            >
              <Link href="#home" className="block text-snow-white hover:text-green-400 transition-colors py-2">
                Home
              </Link>
              <Link href="#about" className="block text-snow-white hover:text-green-400 transition-colors py-2">
                About
              </Link>
              <div>
                <button
                  onClick={() => setIsToursOpen(!isToursOpen)}
                  className="flex items-center justify-between w-full text-snow-white hover:text-green-400 transition-colors py-2"
                >
                  <span>Tours</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isToursOpen ? 'rotate-180' : ''}`} />
                </button>
                {isToursOpen && (
                  <div className="pl-4 mt-2 space-y-2">
                    {tours.map((tour, index) => (
                      <Link
                        key={index}
                        href={tour.href}
                        className="block text-slate-300 hover:text-green-400 transition-colors py-1 text-sm"
                      >
                        {tour.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <Link href="#gallery" className="block text-snow-white hover:text-green-400 transition-colors py-2">
                Gallery
              </Link>
              <Link href="#faq" className="block text-snow-white hover:text-green-400 transition-colors py-2">
                FAQ
              </Link>
              <Link href="#contact" className="block text-snow-white hover:text-green-400 transition-colors py-2">
                Contact
              </Link>
              <button className="w-full mt-4 px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full font-semibold">
                Book Now
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
