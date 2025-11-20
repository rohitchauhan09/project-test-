'use client';

import { motion } from 'framer-motion';
import { Shield, Users, MapPin, Clock, Award, Leaf } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Certified guides, quality equipment, and comprehensive insurance for worry-free adventures.',
    },
    {
      icon: Users,
      title: 'Expert Guides',
      description: 'Local mountaineers with years of experience and deep knowledge of Himalayan terrain.',
    },
    {
      icon: MapPin,
      title: 'Curated Routes',
      description: 'Handpicked trails and destinations offering authentic and unforgettable experiences.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock assistance before, during, and after your journey with us.',
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized for excellence in sustainable tourism and customer satisfaction.',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Committed to responsible tourism that preserves nature for future generations.',
    },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-slate-950">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-600"></div>
      </div>

      <div className="relative container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 glass-morphism rounded-full text-green-400 text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-snow-white mb-6">
            Your Trusted <span className="text-gradient">Adventure Partner</span>
          </h2>
          <p className="font-body text-slate-300 text-lg max-w-2xl mx-auto">
            We go beyond tourism to create transformative experiences grounded in safety, expertise, and respect for nature
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="glass-morphism p-8 rounded-2xl group hover:bg-white/10 transition-all duration-300"
            >
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="w-16 h-16 bg-gradient-to-br from-green-600 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-green-500/50 transition-shadow"
              >
                <feature.icon size={32} className="text-white" />
              </motion.div>

              <h3 className="font-heading text-2xl font-bold text-snow-white mb-3 group-hover:text-green-400 transition-colors">
                {feature.title}
              </h3>
              <p className="font-body text-slate-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full font-semibold text-lg hover-glow"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
