'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';

export default function ClientReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAIModal, setShowAIModal] = useState(false);

  const reviews = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai, Maharashtra',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The Kedarkantha trek with Bhramanam was absolutely magical! Our guide Rakesh was knowledgeable and made sure everyone felt safe. The camping arrangements were top-notch, and the sunrise view from the summit was worth every step.',
    },
    {
      name: 'Arjun Mehta',
      location: 'Delhi',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Best travel experience ever! The Char Dham Yatra was spiritually enriching and exceptionally organized. Bhramanam took care of every detail, allowing us to focus on the divine journey. Highly recommended for pilgrimage tours.',
    },
    {
      name: 'Sneha Reddy',
      location: 'Bangalore, Karnataka',
      image: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'Our family camping trip near Rishikesh was unforgettable. The team arranged river rafting, bonfire nights, and nature walks. My kids had the time of their lives, and we returned with memories to cherish forever.',
    },
    {
      name: 'Vikram Singh',
      location: 'Jaipur, Rajasthan',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 5,
      text: 'The Jim Corbett wildlife safari exceeded expectations! Spotted tigers, elephants, and rare birds. The naturalist guide was fantastic at tracking animals. Perfect blend of adventure and nature conservation.',
    },
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="relative py-24 lg:py-32 bg-slate-900">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,197,94,0.3),transparent)]"></div>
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
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-snow-white mb-6">
            Traveler <span className="text-gradient">Stories</span>
          </h2>
          <p className="font-body text-slate-300 text-lg max-w-2xl mx-auto mb-8">
            Real experiences from adventurers who discovered the magic of Uttarakhand with us
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAIModal(true)}
            className="inline-flex items-center space-x-2 px-6 py-3 glass-morphism rounded-full text-green-400 font-semibold hover:bg-white/10 transition-all border border-green-400/30"
          >
            <Sparkles size={20} />
            <span>AI Review Insights</span>
          </motion.button>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="glass-morphism p-8 lg:p-12 rounded-3xl"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                <img
                  src={reviews[currentIndex].image}
                  alt={reviews[currentIndex].name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-green-400/30"
                />
                <div className="text-center md:text-left">
                  <h3 className="font-heading text-2xl font-bold text-snow-white mb-2">
                    {reviews[currentIndex].name}
                  </h3>
                  <p className="text-slate-400 mb-3">{reviews[currentIndex].location}</p>
                  <div className="flex justify-center md:justify-start space-x-1">
                    {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="font-body text-slate-300 text-lg leading-relaxed italic">
                "{reviews[currentIndex].text}"
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center items-center space-x-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevReview}
              className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center text-green-400 hover:bg-white/10 transition-all"
            >
              <ChevronLeft size={24} />
            </motion.button>

            <div className="flex space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-green-400 w-8'
                      : 'bg-slate-600 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextReview}
              className="w-12 h-12 glass-morphism rounded-full flex items-center justify-center text-green-400 hover:bg-white/10 transition-all"
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showAIModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowAIModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-morphism max-w-2xl w-full p-8 rounded-3xl relative"
            >
              <button
                onClick={() => setShowAIModal(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full glass-morphism flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center space-x-3 mb-6">
                <Sparkles className="text-green-400" size={32} />
                <h3 className="font-heading text-3xl font-bold text-snow-white">
                  AI Review Summary
                </h3>
              </div>

              <div className="space-y-6">
                <div className="glass-morphism p-6 rounded-xl">
                  <h4 className="font-heading text-xl font-semibold text-green-400 mb-3">
                    Overall Sentiment: Excellent
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    Based on 500+ reviews, 98% of travelers rate their experience as exceptional. Common highlights include professional guides, well-organized itineraries, and authentic cultural experiences.
                  </p>
                </div>

                <div className="glass-morphism p-6 rounded-xl">
                  <h4 className="font-heading text-xl font-semibold text-green-400 mb-3">
                    Top Praised Aspects
                  </h4>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      <span>Expert local guides with deep knowledge</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      <span>Safety measures and quality equipment</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      <span>Breathtaking locations and experiences</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      <span>Excellent customer support and communication</span>
                    </li>
                  </ul>
                </div>

                <div className="glass-morphism p-6 rounded-xl">
                  <h4 className="font-heading text-xl font-semibold text-green-400 mb-3">
                    Recommendation Score
                  </h4>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1 h-4 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-600 to-emerald-400 rounded-full" style={{ width: '98%' }}></div>
                    </div>
                    <span className="text-2xl font-bold text-green-400">98%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
