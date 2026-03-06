import { motion } from 'motion/react';
import { Truck } from 'lucide-react';
import SectionTransition from '@/src/components/SectionTransition';
import type { SiteContent } from '@/src/data/site-content';

type AboutSectionProps = {
  about: SiteContent['about'];
};

export default function AboutSection({ about }: AboutSectionProps) {
  return (
    <SectionTransition className="bg-brand-black">
      <section id="about" className="py-32 px-6 bg-brand-black overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute -inset-4 bg-brand-orange/12 blur-2xl md:blur-3xl rounded-full" />
            <video
              className="relative w-full h-[600px] object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-700"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={about.imageAlt}
            >
              <source src="/grok-video-208c7d1e-cd61-43c2-953c-c7441f1c4f06.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
              <div className="flex items-center gap-4">
                <div className="bg-brand-orange p-3 rounded-full text-brand-black">
                  <Truck className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl uppercase">{about.badgeTitle}</p>
                  <p className="text-sm text-white/70">{about.badgeDescription}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <span className="text-brand-orange uppercase tracking-[0.2em] text-[10px] font-medium block mb-3">{about.kicker}</span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="font-display text-5xl md:text-7xl uppercase leading-none mb-8"
            >
              {about.titlePrefix} <br />
              <span className="text-brand-orange">{about.titleHighlight}</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="text-xl text-white/70 mb-8 font-normal"
            >
              {about.description}
            </motion.p>

            <ul className="space-y-6 mb-12">
              {about.bullets.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-center gap-4 text-lg font-medium"
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <span className="w-2 h-2 bg-brand-orange rounded-full" />
                  {item}
                </motion.li>
              ))}
            </ul>

            <a href={about.ctaHref} className="text-brand-orange uppercase font-bold tracking-widest border-b border-brand-orange pb-1 hover:text-white hover:border-white transition-colors">
              {about.ctaLabel}
            </a>
          </motion.div>
        </div>
      </section>
    </SectionTransition>
  );
}
