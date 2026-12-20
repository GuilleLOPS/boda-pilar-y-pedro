import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BedDouble,
  Check,
  ChevronDown,
  Compass,
  ExternalLink,
  Home,
  Star,
  Tag,
} from 'lucide-react';
import { weddingConfig, type StayOption } from '../config/weddingConfig';

type CategoryKey = StayOption['category'];

interface CategoryGroup {
  key: CategoryKey;
  label: string;
  subtitle: string;
  icon: 'discount' | 'star' | 'budget' | 'groups';
}

const CATEGORY_GROUPS: CategoryGroup[] = [
  {
    key: 'discount',
    label: 'Código descuento invitados',
    subtitle: 'Palafox Hoteles · 10 % dto (viernes a domingo)',
    icon: 'discount',
  },
  {
    key: '5star',
    label: 'Hoteles 5 estrellas',
    subtitle: 'Máxima comodidad en el lugar del banquete',
    icon: 'star',
  },
  {
    key: '4star',
    label: 'Hoteles 4 estrellas',
    subtitle: 'En pleno centro histórico, entre La Seo y el Gran Hotel',
    icon: 'star',
  },
  {
    key: 'budget',
    label: 'Hoteles prácticos y económicos',
    subtitle: 'Opción cómoda a un paseo del casco histórico',
    icon: 'budget',
  },
  {
    key: 'groups',
    label: 'Apartamentos y grupos',
    subtitle: 'Apartamentos Almada y pisos en Airbnb',
    icon: 'groups',
  },
];

export const ZaragozaGuideSection: React.FC = () => {
  const { zaragozaGuide } = weddingConfig;
  const [openKey, setOpenKey] = useState<CategoryKey | null>('discount');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleToggle = (key: CategoryKey) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2200);
    } catch {
      // Fallback silencioso si clipboard no está disponible
    }
  };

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

        {/* Acordeón desplegable por código descuento, estrellas y grupos */}
        <div className="mx-auto mt-14 max-w-3xl">
          <div className="mb-6 flex items-center justify-center gap-2 text-[#526A7D]">
            <BedDouble className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.6} />
            <h3 className="font-body-editorial text-xs uppercase tracking-[0.34em]">
              Alojamiento recomendado
            </h3>
          </div>

          <div className="divide-y divide-[#8CA5B8]/35 border border-[#8CA5B8]/40 bg-[#F5EDE2]/55">
            {CATEGORY_GROUPS.map((group) => {
              const items = zaragozaGuide.hotels.filter(
                (h) => h.category === group.key
              );
              if (items.length === 0) return null;
              const isOpen = openKey === group.key;

              return (
                <div key={group.key}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(group.key)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#EBF0F4]/55 sm:px-7 sm:py-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#9D7B56]/40 bg-[#FAF4EC] text-[#9D7B56]">
                        {group.icon === 'discount' && (
                          <Tag className="h-4 w-4" strokeWidth={1.6} />
                        )}
                        {group.icon === 'star' && (
                          <Star className="h-4 w-4" strokeWidth={1.6} />
                        )}
                        {group.icon === 'budget' && (
                          <BedDouble className="h-4 w-4" strokeWidth={1.6} />
                        )}
                        {group.icon === 'groups' && (
                          <Home className="h-4 w-4" strokeWidth={1.6} />
                        )}
                      </span>
                      <div>
                        <span className="block font-body-editorial text-lg font-medium text-[#24313E] sm:text-xl">
                          {group.label}
                        </span>
                        <span className="block font-body-editorial text-sm italic text-[#526A7D]">
                          {group.subtitle}
                        </span>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#526A7D] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.6}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`grid gap-5 border-t border-[#8CA5B8]/25 bg-[#FAF4EC]/85 p-5 sm:p-7 ${
                            items.length > 1 ? 'sm:grid-cols-2' : ''
                          }`}
                        >
                          {items.map((hotel) => (
                            <article
                              key={hotel.name}
                              className="flex flex-col justify-between border border-[#8CA5B8]/35 bg-[#F5EDE2]/55 p-6 text-center"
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
                                      onClick={() =>
                                        handleCopyCode(hotel.discountCode!)
                                      }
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
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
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
