import { useEffect, useRef } from 'react';
import { useInView } from 'motion/react';
import { trackEvent } from '@/src/lib/analytics';
import type { SiteContent } from '@/src/data/site-content';

type UseAppTrackingParams = {
  scrollProgress: number;
  faqItems: SiteContent['faq']['items'];
};

export function useAppTracking({ scrollProgress, faqItems }: UseAppTrackingParams) {
  const solutionsSectionRef = useRef<HTMLElement | null>(null);
  const scrollMilestonesRef = useRef<Set<number>>(new Set());
  const solutionsInView = useInView(solutionsSectionRef, { once: true, amount: 0.35 });

  useEffect(() => {
    if (solutionsInView) {
      trackEvent('view_solutions');
    }
  }, [solutionsInView]);

  useEffect(() => {
    const milestones = [25, 50, 75, 100];
    for (const percent of milestones) {
      if (scrollProgress >= percent && !scrollMilestonesRef.current.has(percent)) {
        scrollMilestonesRef.current.add(percent);
        trackEvent('scroll_depth', { percent });
      }
    }
  }, [scrollProgress]);

  useEffect(() => {
    const onDocumentClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      trackEvent('click_whatsapp', {
        href: anchor.getAttribute('href') ?? '',
        location: anchor.dataset.analyticsLocation ?? 'unknown',
        link_text: (anchor.textContent ?? '').trim().slice(0, 80)
      });
    };

    const onFormSubmit = (event: Event) => {
      const form = event.target as HTMLFormElement | null;
      if (!form || form.tagName !== 'FORM') return;

      trackEvent('submit_lead_form', {
        form_id: form.id || 'no-id',
        form_name: form.getAttribute('name') || 'no-name',
        form_action: form.getAttribute('action') || 'no-action'
      });
    };

    document.addEventListener('click', onDocumentClick, true);
    document.addEventListener('submit', onFormSubmit, true);

    return () => {
      document.removeEventListener('click', onDocumentClick, true);
      document.removeEventListener('submit', onFormSubmit, true);
    };
  }, []);

  useEffect(() => {
    const faqJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer
        }
      }))
    };

    let script = document.getElementById('faq-jsonld-dynamic') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'faq-jsonld-dynamic';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(faqJsonLd);
  }, [faqItems]);

  return { solutionsSectionRef };
}


