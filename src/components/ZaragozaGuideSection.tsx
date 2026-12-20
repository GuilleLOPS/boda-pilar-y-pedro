import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BedDouble,
  Check,
  ChevronDown,
  Compass,
  ExternalLink,
} from 'lucide-react';
import { weddingConfig, type StayOption } from '../config/weddingConfig';

type CategoryKey = StayOption['category'];

const CATEGORY_OPTIONS: Array<{ key: CategoryKey; label: string }> = [
  { key: 'discount', label: 'Nuestros descuentos' },
  { key: '5star', label: '5 estrellas' },
  { key: '4star', label: '4 estrellas' },
  { key: 'budget', label: 'Económicos' },
  { key: 'groups', label: 'Para grupos' },
];

export const ZaragozaGuideSection: React.FC = () => {
  const { zaragozaGuide } = weddingConfig;
  const [selectedKey, setSelectedKey] = useState<CategoryKey>('discount');
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      // Fallback silencioso si clipboard no está disponible
    }
  };

  const activeOption =
    CATEGORY_OPTIONS.find((opt) => opt.key === selectedKey) ??
    CATEGORY_OPTIONS[0];
  const visibleHotels = zaragozaGuide.hotels.filter(
    (h) => h.category === selectedKey
  );

  return (
    <section
      id="zaragoza"
      aria-labelledby="zaragoza-title"
      className="relative w-full border-t border-[#8CA5B8]/25 bg-[#FAF4EC] px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
            {zaragozaGuide.eyebrow}
          </p>
          <h2
            id="zaragoza-title"
            className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
          >
            {zaragozaGuide.title}
          </h2>
          <p className="font-body-editorial mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#384959]">
            {zaragozaGuide.intro}
          </p>
        </motion.div>

        {/* Único desplegable para elegir categoría de alojamiento */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="mb-5 flex items-center justify-center gap-2 text-[#526A7D]">
            <BedDouble className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.6} />
            <h3 className="font-body-editorial text-xs uppercase tracking-[0.34em]">
              Alojamiento recomendado
            </h3>
          </div>

          <div ref={dropdownRef} className="relative mx-auto w-full max-w-xs">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-[#526A7D]/45 bg-[#F5EDE2] px-6 py-3 font-body-editorial text-base text-[#24313E] shadow-[0_8px_22px_rgba(36,49,62,0.06)] transition hover:border-[#526A7D] hover:bg-[#EFE4D5]"
            >
              <span>{activeOption.label}</span>
              <ChevronDown
                className={`h-4 w-4 text-[#526A7D] transition-transform duration-200 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.75}
              />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.ul
                  role="listbox"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 right-0 z-30 mt-2 overflow-hidden border border-[#8CA5B8]/45 bg-[#FAF4EC] py-1.5 shadow-[0_18px_40px_rgba(36,49,62,0.14)]"
                >
                  {CATEGORY_OPTIONS.map((opt) => {
                    const isSelected = opt.key === selectedKey;
                    return (
                      <li key={opt.key} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedKey(opt.key);
                            setMenuOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between px-5 py-2.5 text-left font-body-editorial text-base transition ${
                            isSelected
                              ? 'bg-[#EBF0F4] font-medium text-[#24313E]'
                              : 'text-[#384959] hover:bg-[#F5EDE2]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {isSelected && (
                            <Check className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.8} />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Tarjeta(s) de la categoría elegida */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className={`mt-8 grid gap-6 ${
                visibleHotels.length > 1
                  ? 'sm:grid-cols-2'
                  : 'mx-auto max-w-md'
              }`}
            >
              {visibleHotels.map((hotel) => (
                <article
                  key={hotel.name}
                  className="flex flex-col justify-between border border-[#8CA5B8]/35 bg-[#F5EDE2]/60 p-6 text-center"
                >
                  <div>
                    <span className="font-body-editorial inline-block rounded-full border border-[#9D7B56]/45 bg-[#FAF4EC] px-3 py-0.5 text-[10px] uppercase tracking-[0.24em] text-[#9D7B56]">
                      {hotel.tag}
                    </span>
                    <h4 className="font-body-editorial mt-3 text-xl font-medium text-[#24313E]">
                      {hotel.name}
                    </h4>
                    <p className="font-body-editorial mt-1 text-sm italic text-[#526A7D]">
                      {hotel.distance}
                    </p>
                    <p className="font-body-editorial mt-3 text-base leading-relaxed text-[#384959]">
                      {hotel.note}
                    </p>

                    {hotel.discountCode && (
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => handleCopyCode(hotel.discountCode!)}
                          title="Pulsa para copiar el código de descuento"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-dashed border-[#9D7B56] bg-[#FAF4EC] px-5 py-1.5 font-body-editorial text-sm font-medium tracking-[0.22em] text-[#24313E] transition hover:bg-[#EBF0F4]"
                        >
                          <span>{hotel.discountCode}</span>
                          {copiedCode === hotel.discountCode && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-normal italic tracking-normal text-[#526A7D]">
                              <Check className="h-3.5 w-3.5 text-[#9D7B56]" />
                              Copiado
                            </span>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {hotel.url && (
                    <a
                      href={hotel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-1.5 font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D] underline decoration-[#8CA5B8]/60 underline-offset-4 transition hover:text-[#24313E]"
                    >
                      <span>{hotel.ctaLabel ?? 'Ver hotel'}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bloque Guía de la ciudad */}
        <div className="mt-16 border-t border-[#8CA5B8]/25 pt-14">
          <div className="mb-8 flex items-center justify-center gap-2 text-[#526A7D]">
            <Compass className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.6} />
            <h3 className="font-body-editorial text-xs uppercase tracking-[0.34em]">
              Pasear por Zaragoza
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {zaragozaGuide.spots.map((spot, idx) => (
              <motion.div
                key={spot.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="text-center"
              >
                <p className="font-body-editorial text-[11px] uppercase tracking-[0.26em] text-[#9D7B56]">
                  {spot.subtitle}
                </p>
                <h4 className="font-body-editorial mt-1 text-xl font-medium text-[#24313E]">
                  {spot.title}
                </h4>
                <p className="font-body-editorial mt-2 text-base leading-relaxed text-[#384959]">
                  {spot.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
