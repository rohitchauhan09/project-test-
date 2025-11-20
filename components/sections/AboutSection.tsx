'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mountain, Users, Award, Heart } from 'lucide-react';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { icon: Mountain, value: '500+', label: 'Adventures Completed' },
    { icon: Users, value: '10K+', label: 'Happy Travelers' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Heart, value: '100%', label: 'Satisfaction Rate' },
  ];

  return (
    <section id="about" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1619569/pexels-photo-1619569.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      ></div>

      <div className="relative container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 glass-morphism rounded-full text-green-400 text-sm font-semibold mb-6"
            >
              About Uttarakhand
            </motion.span>

            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-snow-white mb-6 leading-tight">
              The Land of <span className="text-gradient">Gods & Adventures</span>
            </h2>

            <p className="font-body text-slate-300 text-lg leading-relaxed mb-6">
              Nestled in the lap of the majestic Himalayas, Uttarakhand is a realm where spirituality meets adventure. From the sacred ghats of Haridwar to the snow-capped peaks of Nanda Devi, every corner tells a story of divine beauty and thrilling possibilities.
            </p>

            <p className="font-body text-slate-300 text-lg leading-relaxed mb-8">
              At Bhramanam, we craft immersive experiences that go beyond ordinary travel. Whether you seek the serenity of ancient temples, the adrenaline of mountain treks, or the tranquility of pristine valleys, we guide you through journeys that transform souls and create memories for a lifetime.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-full font-semibold hover-glow"
            >
              Learn More
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-morphism p-6 rounded-2xl text-center hover:bg-white/10 transition-all cursor-pointer"
                >
                  <stat.icon className="w-12 h-12 text-green-400 mx-auto mb-4" />
                  <h3 className="font-heading text-3xl md:text-4xl font-bold text-snow-white mb-2">
                    {stat.value}
                  </h3>
                  <p className="font-body text-slate-300 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full blur-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
