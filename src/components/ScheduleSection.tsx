import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const ScheduleSection: React.FC = () => {
  const { schedule } = weddingConfig;

  return (
    <section
      id="itinerario"
      aria-labelledby="itinerario-title"
      className="relative w-full bg-[#FAF4EC] px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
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
          <p className="font-body-editorial mt-2 text-base italic text-[#526A7D] sm:text-lg">
            {schedule.subtitle}
          </p>
        </motion.div>

        {/* Línea temporal vertical */}
        <div className="relative mx-auto mt-14 max-w-xl">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[19px] w-px bg-gradient-to-b from-transparent via-[#8CA5B8]/65 to-transparent sm:left-1/2 sm:-translate-x-1/2"
          />

          <ol className="space-y-12">
            {schedule.events.map((event, idx) => {
              const isLeftDesktop = idx % 2 === 0;
              return (
                <motion.li
                  key={`${event.time}-${event.title}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: idx * 0.06 }}
                  className="relative pl-12 sm:grid sm:grid-cols-2 sm:gap-10 sm:pl-0"
                >
                  {/* Marcador circular */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 left-[13px] z-10 h-3 w-3 rounded-full border-2 border-[#9D7B56] bg-[#FAF4EC] sm:left-1/2 sm:-translate-x-1/2"
                  />

                  {/* Columna de hora y título */}
                  <div
                    className={
                      isLeftDesktop
                        ? 'sm:pr-4 sm:text-right'
                        : 'sm:order-2 sm:pl-4 sm:text-left'
                    }
                  >
                    <span className="font-body-editorial inline-block text-2xl font-medium tracking-[0.12em] text-[#9D7B56]">
                      {event.time}
                    </span>
                    <h3 className="font-body-editorial mt-0.5 text-xl font-medium text-[#24313E] sm:text-2xl">
                      {event.title}
                    </h3>
                    <p className="font-body-editorial text-base italic text-[#526A7D]">
                      {event.venue}
                    </p>
                  </div>

                  {/* Columna de detalle y mapa */}
                  <div
                    className={
                      isLeftDesktop
                        ? 'mt-2 sm:mt-0 sm:pl-4 sm:text-left'
                        : 'mt-2 sm:order-1 sm:mt-0 sm:pr-4 sm:text-right'
                    }
                  >
                    <p className="font-body-editorial text-base leading-relaxed text-[#384959] sm:text-lg">
                      {event.description}
                    </p>
                    {event.address && (
                      <p className="font-body-editorial mt-1 text-xs uppercase tracking-[0.2em] text-[#526A7D]/80">
                        {event.address}
                      </p>
                    )}
                    {event.mapsUrl && (
                      <div className="mt-3">
                        <a
                          href={event.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#8CA5B8]/60 bg-[#EBF0F4]/60 px-4 py-1.5 font-body-editorial text-[11px] uppercase tracking-[0.24em] text-[#24313E] transition-colors hover:border-[#526A7D] hover:bg-[#EBF0F4]"
                        >
                          <MapPin className="h-3 w-3 text-[#9D7B56]" strokeWidth={1.75} />
                          <span>Cómo llegar</span>
                        </a>
                      </div>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
