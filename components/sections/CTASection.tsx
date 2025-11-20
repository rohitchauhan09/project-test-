'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1366630/pexels-photo-1366630.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 glass-morphism rounded-full text-green-400 text-sm font-semibold mb-6">
              Ready for Adventure?
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-snow-white mb-6 leading-tight"
          >
            Begin Your <span className="text-gradient">Himalayan Journey</span> Today
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="font-body text-slate-300 text-lg md:text-xl mb-12 leading-relaxed"
          >
            Don't just dream about the mountains—experience them. Let us craft the perfect adventure tailored to your spirit of exploration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full font-bold text-lg hover-glow flex items-center space-x-3 group shadow-2xl"
            >
              <span>Book Your Adventure</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={22} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 glass-morphism text-white rounded-full font-bold text-lg border-2 border-white/20 hover:border-green-400/50 transition-all"
            >
              View All Tours
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 text-slate-300"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center">
                <Phone className="text-green-400" size={20} />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400">Call Us</p>
                <p className="font-semibold text-white">+91 98765 43210</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-slate-700"></div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center">
                <Mail className="text-green-400" size={20} />
              </div>
              <div className="text-left">
                <p className="text-sm text-slate-400">Email Us</p>
                <p className="font-semibold text-white">info@bhramanam.com</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto fill-slate-950">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" />
        </svg>
      </div>
    </section>
  );
}
