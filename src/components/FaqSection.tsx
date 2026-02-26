import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { SiteContent } from '@/src/data/site-content';

type FaqSectionProps = {
  faq: SiteContent['faq'];
};

export default function FaqSection({ faq }: FaqSectionProps) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <motion.section
      id="faq"
      className="py-28 px-6 bg-brand-dark border-t border-white/5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">{faq.kicker}</span>
          <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9] mb-4">
            {faq.titlePrefix} <span className="text-brand-orange">{faq.titleHighlight}</span>
          </h2>
          <p className="text-white/70">{faq.description}</p>
        </div>

        <div className="space-y-4">
          {faq.items.map((item, index) => {
            const isOpen = openFaq === index;
            return (
              <article key={item.question} className="border border-white/10 rounded-xl bg-brand-black/50 overflow-hidden">
                <button
                  type="button"
                  className="w-full min-h-12 px-6 py-5 flex items-center justify-between text-left"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-lg">{item.question}</span>
                  <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180 text-brand-orange' : 'text-white/60'}`} aria-hidden="true" />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-white/70 leading-relaxed">{item.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

