import type { JSX } from 'react';
import type { FormEvent, RefObject } from 'react';
import Hero from '@/src/components/Hero';
import FaqSection from '@/src/components/FaqSection';
import Marquee from '@/src/components/Marquee';
import AboutSection from '@/src/components/AboutSection';
import HowItWorksSection from '@/src/components/HowItWorksSection';
import SolutionsSection from '@/src/components/SolutionsSection';
import TestimonialsSection from '@/src/components/TestimonialsSection';
import CtaSection from '@/src/components/CtaSection';
import Footer from '@/src/components/Footer';
import type { SiteContent } from '@/src/data/site-content';

type LeadFormState = {
  name: string;
  phone: string;
  business: string;
  city: string;
  goal: string;
};

export type RegistryRenderContext = {
  solutionsSectionRef: RefObject<HTMLElement | null>;
  leadForm: LeadFormState;
  leadFormStatus: 'idle' | 'success' | 'error';
  leadFormSubmitting: boolean;
  onLeadFormChange: (field: keyof LeadFormState, value: string) => void;
  handleLeadFormSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export type SectionRenderer = (content: SiteContent, context: RegistryRenderContext) => JSX.Element;

export type SectionPlugin = {
  label: string;
  anchor: string;
  render: SectionRenderer;
};

export const sectionsRegistry: Record<string, SectionPlugin> = {
  hero: {
    label: 'Hero',
    anchor: 'hero',
    render: () => (
      <>
        <Hero />
        <Marquee />
      </>
    )
  },
  about: {
    label: 'Sobre',
    anchor: 'about',
    render: (content) => <AboutSection about={content.about} />
  },
  howItWorks: {
    label: 'Como Funciona',
    anchor: 'how-it-works',
    render: (content) => <HowItWorksSection howItWorks={content.howItWorks} />
  },
  solutions: {
    label: 'Soluções',
    anchor: 'solutions',
    render: (content, context) => <SolutionsSection solutions={content.solutions} sectionRef={context.solutionsSectionRef} />
  },
  testimonials: {
    label: 'Depoimentos',
    anchor: 'testimonials',
    render: (content) => <TestimonialsSection testimonials={content.missingVisual.testimonials} />
  },
  faq: {
    label: 'FAQ',
    anchor: 'faq',
    render: (content) => <FaqSection faq={content.faq} />
  },
  cta: {
    label: 'Contato',
    anchor: 'contact',
    render: (content, context) => (
      <CtaSection
        cta={content.cta}
        leadForm={context.leadForm}
        leadFormStatus={context.leadFormStatus}
        leadFormSubmitting={context.leadFormSubmitting}
        onLeadFormChange={context.onLeadFormChange}
        handleLeadFormSubmit={context.handleLeadFormSubmit}
      />
    )
  },
  footer: {
    label: 'RodapÃ©',
    anchor: 'footer',
    render: () => <Footer />
  }
};

