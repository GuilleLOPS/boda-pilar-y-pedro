import React from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Compass, ExternalLink, Home } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const ZaragozaGuideSection: React.FC = () => {
  const { zaragozaGuide } = weddingConfig;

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

        {/* Bloque de Alojamiento (4 hoteles en 2x2 + tarjeta Airbnb grupos) */}
        <div className="mt-14">
          <div className="mb-6 flex items-center justify-center gap-2 text-[#526A7D]">
            <BedDouble className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.6} />
            <h3 className="font-body-editorial text-xs uppercase tracking-[0.34em]">
              Alojamiento recomendado
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {zaragozaGuide.hotels.map((hotel, idx) => (
              <motion.article
                key={hotel.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.07 }}
                className="flex flex-col justify-between border border-[#8CA5B8]/35 bg-[#F5EDE2]/55 p-6 text-center"
              >
                <div>
                  <span className="font-body-editorial inline-block rounded-full border border-[#9D7B56]/40 px-3 py-0.5 text-[10px] uppercase tracking-[0.24em] text-[#9D7B56]">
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
                </div>

                {hotel.url && (
                  <a
                    href={hotel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-1.5 font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D] underline decoration-[#8CA5B8]/60 underline-offset-4 transition hover:text-[#24313E]"
                  >
                    <span>Ver hotel</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>

          {/* Enlace Airbnb para grupos y familias */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-6 flex flex-col items-center justify-between gap-5 border border-[#8CA5B8]/40 bg-[#EBF0F4]/55 p-6 text-center sm:flex-row sm:px-8 sm:text-left"
          >
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 font-body-editorial text-[10px] uppercase tracking-[0.26em] text-[#9D7B56]">
                <Home className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{zaragozaGuide.airbnbGroups.tag}</span>
              </div>
              <h4 className="font-body-editorial mt-1.5 text-xl font-medium text-[#24313E]">
                {zaragozaGuide.airbnbGroups.title}
              </h4>
              <p className="font-body-editorial mt-1.5 text-base leading-relaxed text-[#384959]">
                {zaragozaGuide.airbnbGroups.description}
              </p>
            </div>

            <a
              href={zaragozaGuide.airbnbGroups.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-6 py-2.5 font-body-editorial text-xs uppercase tracking-[0.24em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#FAF4EC]/80"
            >
              <span>{zaragozaGuide.airbnbGroups.cta}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#9D7B56]" />
            </a>
          </motion.article>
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
