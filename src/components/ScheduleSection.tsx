import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import itinCeremonia from '../assets/itin-ceremonia.jpg';
import itinCoctel from '../assets/itin-coctel.jpg';
import itinBanquete from '../assets/itin-banquete.jpg';
import itinBaile from '../assets/itin-baile.jpg';
import itinFiesta from '../assets/itin-fiesta.jpg';
import itinFinFiesta from '../assets/itin-fin-fiesta.jpg';
import { weddingConfig } from '../config/weddingConfig';
import { WalkingRouteMap } from './WalkingRouteMap';

const EVENT_WATERCOLORS = [
  itinCeremonia,
  itinCoctel,
  itinBanquete,
  itinBaile,
  itinFiesta,
  itinFinFiesta,
];

export const ScheduleSection: React.FC = () => {
  const { schedule } = weddingConfig;

  return (
    <section
      id="itinerario"
      aria-labelledby="itinerario-title"
      className="relative w-full bg-[#FAF4EC] px-4 py-24 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
            {schedule.eyebrow}
          </p>
          <h2
            id="itinerario-title"
            className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
          >
            {schedule.title}
          </h2>
        </motion.div>

        {/* Línea temporal minimalista con acuarelas editoriales */}
        <div className="relative mx-auto mt-14 max-w-2xl">
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute top-6 bottom-6 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#8CA5B8]/65 to-transparent sm:block"
          />

          <ol className="space-y-10 sm:space-y-8">
            {schedule.events.map((event, idx) => {
              const isLeftDesktop = idx % 2 === 0;
              const imgSrc = EVENT_WATERCOLORS[idx] ?? itinCeremonia;

              return (
                <li
                  key={`${event.time}-${event.title}`}
                  className="relative flex flex-col items-center text-center sm:grid sm:grid-cols-2 sm:items-center sm:gap-12"
                >
                  {/* Punto dorado central en escritorio */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 18,
                      delay: 0.08 + idx * 0.06,
                    }}
                    className="absolute top-1/2 left-1/2 z-10 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#9D7B56] bg-[#FAF4EC] shadow-[0_0_0_4px_rgba(250,244,236,0.95)] sm:block"
                  />

                  {/* Acuarela minimalista */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 12 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.06 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex justify-center ${
                      isLeftDesktop
                        ? 'sm:justify-end sm:pr-4'
                        : 'sm:order-2 sm:justify-start sm:pl-4'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={event.title}
                      loading="lazy"
                      className="h-32 w-32 object-contain sm:h-40 sm:w-40"
                    />
                  </motion.div>

                  {/* Hora + título corto + lugar */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeftDesktop ? 18 : -18, y: 8 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.1 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`mt-1 flex flex-col items-center sm:mt-0 ${
                      isLeftDesktop
                        ? 'sm:items-start sm:pl-4 sm:text-left'
                        : 'sm:order-1 sm:items-end sm:pr-4 sm:text-right'
                    }`}
                  >
                    <span className="font-body-editorial text-2xl font-medium tracking-[0.14em] text-[#9D7B56] sm:text-3xl">
                      {event.time}
                    </span>
                    <h3 className="font-body-editorial mt-0.5 text-2xl font-medium text-[#24313E] sm:text-[1.7rem]">
                      {event.title}
                    </h3>
                    <p className="font-body-editorial text-base italic text-[#526A7D]">
                      {event.venue}
                    </p>
                    {event.mapsUrl && (
                      <a
                        href={event.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#8CA5B8]/55 bg-[#EBF0F4]/60 px-3.5 py-1 font-body-editorial text-[10px] uppercase tracking-[0.22em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#EBF0F4]"
                      >
                        <MapPin className="h-3 w-3 text-[#9D7B56]" strokeWidth={1.75} />
                        <span>Cómo llegar</span>
                      </a>
                    )}
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <WalkingRouteMap />
    </section>
  );
};
