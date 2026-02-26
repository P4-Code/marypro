import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react';
import { ArrowLeft, Check, ChevronDown, Globe, LayoutGrid, Search, Smartphone, TrendingUp, Camera, FileText } from 'lucide-react';

type ServiceOption = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  tags: readonly string[] | string[];
  badgeText?: string;
};

type ServicePickerProps = {
  label: string;
  selectedId: string;
  options: ServiceOption[];
  onChange: (id: string) => void;
  onAfterSelect?: (id: string) => void;
};

const iconByKey = {
  menu: Smartphone,
  saas: LayoutGrid,
  landing: Globe,
  photo: Camera,
  growth: TrendingUp,
  legal: FileText
} as const;

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export default function ServicePicker({ label, selectedId, options, onChange, onAfterSelect }: ServicePickerProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const selectedOption = useMemo(
    () => options.find((option) => option.id === selectedId) ?? options[0],
    [options, selectedId]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((option) => `${option.title} ${option.subtitle}`.toLowerCase().includes(q));
  }, [options, query]);

  const popularOptions = useMemo(() => {
    const explicit = options.filter((option) => option.badgeText?.toLowerCase().includes('popular'));
    const merged = [...explicit, ...options.filter((option) => !explicit.some((item) => item.id === option.id))];
    return merged.slice(0, 3);
  }, [options]);

  const closeMobilePicker = () => {
    setMobileOpen(false);
    setQuery('');
    setHighlightedIndex(0);
  };

  const selectService = (id: string) => {
    onChange(id);
    onAfterSelect?.(id);
    closeMobilePicker();
  };

  useEffect(() => {
    if (!isMobile || !mobileOpen || typeof document === 'undefined') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobile, mobileOpen]);

  useEffect(() => {
    if (!isMobile || !mobileOpen) return;
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isMobile, mobileOpen]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query, mobileOpen]);

  useEffect(() => {
    if (!isMobile || !mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobilePicker();
        return;
      }
      if (!filteredOptions.length) return;
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setHighlightedIndex((prev) => (prev + 1) % filteredOptions.length);
        return;
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setHighlightedIndex((prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length);
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        const option = filteredOptions[highlightedIndex];
        if (option) {
          selectService(option.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredOptions, highlightedIndex, isMobile, mobileOpen]);

  if (!selectedOption) return null;

  if (!isMobile) {
    return (
      <div className="rounded-2xl border border-white/10 bg-brand-black/60 backdrop-blur-sm p-4">
        <label id="solution-picker-label" htmlFor="solution-picker-button" className="block text-[11px] uppercase tracking-[0.14em] text-white/55 mb-2">
          {label}
        </label>
        <Listbox value={selectedOption.id} onChange={onChange}>
          <ListboxButton
            id="solution-picker-button"
            aria-labelledby="solution-picker-label solution-picker-button"
            className="group relative w-full h-12 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-left focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
          >
            <span className="block truncate text-white text-base font-medium pr-8">{selectedOption.title}</span>
            <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-white/50 group-data-[hover]:text-brand-orange transition-colors" aria-hidden="true" />
          </ListboxButton>

          <ListboxOptions
            portal
            anchor="bottom start"
            className="z-[130] mt-2 w-[var(--button-width)] max-h-[60vh] overflow-auto rounded-2xl border border-white/10 bg-brand-black/95 backdrop-blur-xl p-2 shadow-[0_22px_60px_rgba(0,0,0,0.55)] focus:outline-none [--anchor-gap:10px]"
          >
            {options.map((option) => {
              const isSelected = option.id === selectedOption.id;
              return (
                <ListboxOption
                  key={`picker-${option.id}`}
                  value={option.id}
                  className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-white cursor-pointer data-[focus]:bg-white/5 data-[selected]:bg-brand-orange/10"
                >
                  <div className="min-w-0">
                    <p className={`truncate text-sm ${isSelected ? 'text-brand-orange font-semibold' : 'text-white/90'}`}>{option.title}</p>
                    <p className="truncate text-xs text-white/50">{option.subtitle}</p>
                  </div>
                  <span className={`shrink-0 ${isSelected ? 'text-brand-orange' : 'text-transparent'}`} aria-hidden="true">
                    <Check className="w-4 h-4" />
                  </span>
                </ListboxOption>
              );
            })}
          </ListboxOptions>
        </Listbox>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-2xl border border-white/10 bg-brand-black/60 backdrop-blur-sm p-4">
        <label id="solution-picker-mobile-label" htmlFor="solution-picker-mobile-button" className="block text-[11px] uppercase tracking-[0.14em] text-white/55 mb-2">
          {label}
        </label>
        <button
          id="solution-picker-mobile-button"
          type="button"
          aria-labelledby="solution-picker-mobile-label solution-picker-mobile-button"
          onClick={() => setMobileOpen(true)}
          className="group relative w-full h-12 rounded-2xl border border-white/10 bg-white/[0.03] px-4 text-left focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30"
        >
          <span className="block truncate text-white text-base font-medium pr-8">{selectedOption.title}</span>
          <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-white/50 group-hover:text-brand-orange transition-colors" aria-hidden="true" />
        </button>
      </div>

      {mobileOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className="fixed inset-0 z-[90] bg-brand-black/95 backdrop-blur-md overflow-x-hidden">
            <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            <div className="relative h-full flex flex-col p-4">
              <div className="sticky top-0 z-10 bg-brand-black/85 backdrop-blur-md pb-3">
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={closeMobilePicker}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 hover:text-brand-orange transition-colors"
                    aria-label="Voltar"
                  >
                    <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <h3 className="text-base font-semibold tracking-wide text-white">Escolha um serviço</h3>
                  <div className="w-10" aria-hidden="true" />
                </div>

                <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 flex items-center gap-2">
                  <Search className="w-4 h-4 text-white/45" aria-hidden="true" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Buscar serviço..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 pb-3">
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/50 mb-2">Mais procurados</p>
                <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  {popularOptions.map((option) => (
                    <button
                      key={`popular-${option.id}`}
                      type="button"
                      onClick={() => selectService(option.id)}
                      className={`shrink-0 px-3 py-2 rounded-xl border text-xs font-medium transition-colors ${
                        option.id === selectedOption.id
                          ? 'border-brand-orange/60 bg-brand-orange/10 text-brand-orange'
                          : 'border-white/10 bg-white/[0.03] text-white/75 hover:bg-white/5'
                      }`}
                    >
                      {option.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-auto pb-6">
                <div className="space-y-2">
                  {filteredOptions.map((option, index) => {
                    const isSelected = option.id === selectedOption.id;
                    const IconComponent = iconByKey[option.icon as keyof typeof iconByKey] ?? Smartphone;
                    const rightTag = option.tags?.[0] ?? option.subtitle;
                    const isHighlighted = index === highlightedIndex;

                    return (
                      <button
                        key={`mobile-option-${option.id}`}
                        type="button"
                        onClick={() => selectService(option.id)}
                        className={`w-full rounded-2xl border px-3 py-3 flex items-center gap-3 text-left transition-colors ${
                          isSelected
                            ? 'border-brand-orange/70 ring-1 ring-brand-orange bg-brand-orange/10'
                            : isHighlighted
                              ? 'border-white/20 bg-white/5'
                              : 'border-white/10 bg-white/[0.03] hover:bg-white/5'
                        }`}
                      >
                        <span className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-brand-orange/50 text-brand-orange bg-brand-orange/10' : 'border-white/10 text-white/65 bg-white/5'
                        }`}>
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate text-base ${isSelected ? 'text-brand-orange font-semibold' : 'text-white font-semibold'}`}>
                            {option.title}
                          </span>
                          <span className="block truncate text-xs text-white/55 mt-0.5">{option.subtitle}</span>
                        </span>
                        <span className="shrink-0 flex items-center gap-2">
                          <span className="px-2 py-1 rounded-lg border border-white/10 bg-white/[0.03] text-[10px] uppercase tracking-[0.08em] text-white/60 max-w-24 truncate">
                            {rightTag}
                          </span>
                          <span className={`${isSelected ? 'text-brand-orange' : 'text-transparent'}`} aria-hidden="true">
                            <Check className="w-4 h-4" />
                          </span>
                        </span>
                      </button>
                    );
                  })}
                  {filteredOptions.length === 0 && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-white/60">
                      Nenhum serviço encontrado para essa busca.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
