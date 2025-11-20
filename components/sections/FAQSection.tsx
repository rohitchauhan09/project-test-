'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is the best time to visit Uttarakhand?',
      answer: 'Uttarakhand offers different experiences throughout the year. Summer (April-June) is ideal for trekking and sightseeing with pleasant weather. Monsoon (July-September) brings lush greenery but some roads may be closed. Winter (October-March) is perfect for snow adventures, though higher altitudes experience heavy snowfall. For pilgrimages, May to October is recommended.',
    },
    {
      question: 'Do I need any special permits for trekking?',
      answer: 'Most popular treks require Inner Line Permits (ILP) or forest permits, which we arrange for you as part of your package. Some restricted areas near the Indo-China border require additional permits. Our team handles all documentation, ensuring a hassle-free experience. You just need to provide valid ID proof and photographs.',
    },
    {
      question: 'What level of fitness is required for treks?',
      answer: 'We offer treks for all fitness levels, from easy to challenging. Easy treks require basic fitness and walking ability. Moderate treks need regular exercise routine and stamina. Difficult treks demand excellent physical conditioning and prior trekking experience. We recommend consulting your doctor and starting preparation at least 4-6 weeks before departure.',
    },
    {
      question: 'Are your tours suitable for families with children?',
      answer: 'Absolutely! We design family-friendly packages with comfortable accommodations, shorter travel distances, and child-appropriate activities. Our camping and sightseeing tours are particularly popular with families. For treks, we recommend children above 10 years for moderate trails and above 14 for challenging ones. Our guides are trained to assist families throughout the journey.',
    },
    {
      question: 'What safety measures do you have in place?',
      answer: 'Safety is our top priority. All guides are certified mountaineers with first-aid training. We provide quality equipment, conduct pre-trip briefings, and maintain constant communication. Emergency evacuation plans are in place for all treks. Comprehensive travel insurance is included in our packages. We follow strict safety protocols and maintain low guide-to-traveler ratios.',
    },
    {
      question: 'What is included in the tour package price?',
      answer: 'Our packages typically include accommodation, meals (as per itinerary), transportation, guide fees, permits, and basic equipment for treks. Inclusions vary by package, so please check the specific tour details. Exclusions usually include personal expenses, additional meals, travel insurance upgrades, and tips. We provide detailed breakdowns before booking.',
    },
  ];

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-slate-950">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 glass-morphism rounded-full text-green-400 text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-snow-white mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="font-body text-slate-300 text-lg max-w-2xl mx-auto">
            Everything you need to know before embarking on your Himalayan adventure
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-morphism rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <h3 className="font-heading text-lg md:text-xl font-semibold text-snow-white pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="text-green-400" size={24} />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 pt-2">
                      <p className="font-body text-slate-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-slate-400 mb-4">Still have questions?</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 glass-morphism rounded-full text-green-400 font-semibold hover:bg-white/10 transition-all border border-green-400/30"
          >
            Contact Our Team
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
