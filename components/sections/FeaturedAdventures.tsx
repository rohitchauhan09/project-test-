'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Mountain, Tent, Church, Binoculars, Home } from 'lucide-react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
}

function TiltCard({ children, className = '' }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function FeaturedAdventures() {
  const adventures = [
    {
      icon: Mountain,
      title: 'Trekking Expeditions',
      description: 'Conquer legendary trails like Valley of Flowers, Roopkund, and Kedarkantha with expert guides.',
      image: 'https://images.pexels.com/photos/869258/pexels-photo-869258.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: Tent,
      title: 'Camping Adventures',
      description: 'Sleep under starlit skies in pristine campsites surrounded by towering peaks and tranquil rivers.',
      image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-green-500/20 to-emerald-500/20',
    },
    {
      icon: Church,
      title: 'Pilgrimage Tours',
      description: 'Experience divine journeys to Char Dham, Hemkund Sahib, and sacred temples of Devbhoomi.',
      image: 'https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-orange-500/20 to-amber-500/20',
    },
    {
      icon: Binoculars,
      title: 'Wildlife Safaris',
      description: 'Spot majestic tigers, elephants, and exotic birds in Jim Corbett and Rajaji National Parks.',
      image: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-red-500/20 to-rose-500/20',
    },
    {
      icon: Home,
      title: 'Heritage Stays',
      description: 'Immerse in local culture with authentic homestays in traditional Garhwali and Kumaoni villages.',
      image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
      color: 'from-purple-500/20 to-pink-500/20',
    },
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-slate-900">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 glass-morphism rounded-full text-green-400 text-sm font-semibold mb-4">
            Our Adventures
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-snow-white mb-6">
            Featured <span className="text-gradient">Experiences</span>
          </h2>
          <p className="font-body text-slate-300 text-lg max-w-2xl mx-auto">
            Handpicked adventures designed to awaken your spirit and satisfy your wanderlust
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {adventures.map((adventure, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <TiltCard className="h-full">
                <div className="group relative h-full glass-morphism rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                      style={{ backgroundImage: `url(${adventure.image})` }}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-b ${adventure.color} to-transparent`} />

                    <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                      <adventure.icon className="text-green-400" size={24} />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-2xl font-bold text-snow-white mb-3 group-hover:text-green-400 transition-colors">
                      {adventure.title}
                    </h3>
                    <p className="font-body text-slate-300 mb-4 leading-relaxed">
                      {adventure.description}
                    </p>

                    <motion.button
                      whileHover={{ x: 5 }}
                      className="flex items-center space-x-2 text-green-400 font-semibold group/btn"
                    >
                      <span>Explore More</span>
                      <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
