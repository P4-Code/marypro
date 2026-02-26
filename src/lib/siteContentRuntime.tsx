import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { siteContent } from '@/src/data/site-content';
import type { SiteContent } from '@/src/data/site-content';

type SiteContentContextValue = {
  content: SiteContent;
};

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

const REQUIRED_KEYS: Array<keyof SiteContent> = [
  'global',
  'accessibility',
  'navigation',
  'marquee',
  'preloader',
  'hero',
  'about',
  'howItWorks',
  'solutions',
  'missingVisual',
  'faq',
  'cta',
  'footer'
];

function isPreviewEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).has('preview');
}

function getAllowedOrigins(): Set<string> {
  const localhostOrigins = [
    'http://localhost:3000',
    'http://localhost:4173',
    'http://localhost:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:4173',
    'http://127.0.0.1:5173'
  ];
  const configuredOrigins = (import.meta.env.VITE_PREVIEW_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return new Set([...localhostOrigins, ...configuredOrigins]);
}

function isSiteContentPayload(payload: unknown): payload is SiteContent {
  if (!payload || typeof payload !== 'object') return false;
  return REQUIRED_KEYS.every((key) => key in (payload as Record<string, unknown>));
}

function deepMerge(a: any, b: any): any {
  if (Array.isArray(a) && Array.isArray(b)) return b;
  if (a && typeof a === 'object' && b && typeof b === 'object') {
    const out: any = { ...a };
    for (const k of Object.keys(b)) out[k] = deepMerge(a[k], b[k]);
    return out;
  }
  return b ?? a;
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(siteContent);

  useEffect(() => {
    if (!isPreviewEnabled()) return;

    const allowedOrigins = getAllowedOrigins();

    const onMessage = (event: MessageEvent) => {
      if (!allowedOrigins.has(event.origin)) return;
      const data = event.data as { type?: string; payload?: unknown; target?: unknown } | null;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'marypro:update') {
        if (!data.payload || typeof data.payload !== 'object') return;
        setContent((prev) => deepMerge(prev, data.payload));
        return;
      }

      if (data.type === 'marypro:scroll') {
        if (typeof data.target !== 'string') return;
        const targetId = data.target.trim();
        if (!targetId) return;
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const contextValue = useMemo(() => ({ content }), [content]);

  return <SiteContentContext.Provider value={contextValue}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(): SiteContent {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContent must be used within SiteContentProvider');
  }
  return context.content;
}

