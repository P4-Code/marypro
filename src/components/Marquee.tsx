import { Package, Store, Truck } from 'lucide-react';
import { useSiteContent } from '@/src/lib/siteContentRuntime';

const marqueeIconByKey = {
  truck: <Truck className="w-7 h-7 md:w-8 md:h-8 fill-current" aria-hidden="true" />,
  store: <Store className="w-7 h-7 md:w-8 md:h-8 fill-current" aria-hidden="true" />,
  package: <Package className="w-7 h-7 md:w-8 md:h-8 fill-current" aria-hidden="true" />
} as const;

export default function Marquee() {
  const { marquee } = useSiteContent();

  return (
    <div className="relative z-10 scale-110">
      <div className="group relative overflow-hidden bg-brand-orange text-brand-black py-4 rotate-[-2deg] border-y-4 border-brand-black">
        <div className="animate-marquee whitespace-nowrap flex gap-8 group-hover:[animation-play-state:paused]">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="text-3xl md:text-4xl font-display uppercase tracking-wider flex items-center gap-4">
              {marquee.primaryItems[i % marquee.primaryItems.length]}{' '}
              {marqueeIconByKey[marquee.iconSequence[i % marquee.iconSequence.length]]}
            </span>
          ))}
        </div>
      </div>
      <div className="group relative overflow-hidden bg-brand-orange text-brand-black py-4 rotate-[-1deg] border-y-4 border-brand-black mt-2">
        <div className="animate-marquee-reverse whitespace-nowrap flex gap-8 group-hover:[animation-play-state:paused]">
          {[...Array(8)].map((_, i) => (
            <span key={`rev-${i}`} className="text-3xl md:text-4xl font-display uppercase tracking-wider flex items-center gap-4">
              {marquee.secondaryItems[i % marquee.secondaryItems.length]}{' '}
              {marqueeIconByKey[marquee.iconSequence[i % marquee.iconSequence.length]]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
