import { motion } from 'motion/react';
import { Cog, Store, TrendingUp } from 'lucide-react';
import type { SiteContent } from '@/src/data/site-content';

const howItWorksIconByKey = {
  diagnosis: <Store className="w-6 h-6" aria-hidden="true" />,
  implementation: <Cog className="w-6 h-6" aria-hidden="true" />,
  scale: <TrendingUp className="w-6 h-6" aria-hidden="true" />
} as const;

type HowItWorksSectionProps = {
  howItWorks: SiteContent['howItWorks'];
};

export default function HowItWorksSection({ howItWorks }: HowItWorksSectionProps) {
  return (
    <motion.section
      id="how-it-works"
      className="py-28 px-6 bg-brand-dark border-y border-white/5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">{howItWorks.kicker}</span>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-[0.9]">
              {howItWorks.titlePrefix} <span className="text-brand-orange">{howItWorks.titleHighlight}</span>
            </h2>
          </div>
          <p className="text-white/70 max-w-xl">{howItWorks.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {howItWorks.steps.map((step, index) => (
            <motion.article
              key={step.title}
              className="group relative p-8 rounded-2xl border border-white/10 bg-brand-black/60 backdrop-blur-sm hover:border-brand-orange/30 transition-colors"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 rounded-xl bg-brand-orange/15 border border-brand-orange/25 text-brand-orange flex items-center justify-center">
                  {howItWorksIconByKey[step.iconKey]}
                </div>
                <span className="font-display text-4xl text-white/15">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="font-display text-3xl uppercase mb-3">{step.title}</h3>
              <p className="text-white/65 leading-relaxed">{step.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
