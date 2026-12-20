import React from 'react';
import { motion } from 'framer-motion';
import real1 from '../assets/story-real-1.jpg';
import real2 from '../assets/story-real-2.jpg';
import real3 from '../assets/story-real-3.jpg';
import real4 from '../assets/story-real-4.jpg';
import real5 from '../assets/story-real-5.jpg';
import { weddingConfig } from '../config/weddingConfig';

const GALLERY_PHOTOS = [
  { src: real1, alt: 'Pilar y Pedro sonriendo frente al mirador' },
  { src: real4, alt: 'Pilar y Pedro en la bahía de La Concha' },
  { src: real2, alt: 'Pilar y Pedro de ruta entre la niebla' },
  { src: real5, alt: 'Pilar y Pedro brindando junto al mar' },
  { src: real3, alt: 'Pilar y Pedro al atardecer' },
];

export const OurStorySection: React.FC = () => {
  const { story } = weddingConfig;

  return (
    <section
      id="historia"
      aria-labelledby="historia-title"
      className="relative w-full overflow-hidden bg-[#FAF4EC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
            {story.eyebrow}
          </p>
          <h2
            id="historia-title"
            className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
          >
            Pilar &amp; Pedro
          </h2>
        </motion.div>
      </div>

      {/* Carrusel moderno animado con las 5 fotos reales de Pilar y Pedro (sin texto) */}
      <div
        className="marquee-wrapper relative mt-10 w-full overflow-hidden py-8"
        aria-label="Galería de fotografías de Pilar y Pedro"
      >
        {/* Difuminado suave en los extremos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FAF4EC] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FAF4EC] to-transparent sm:w-24"
        />

        <div className="marquee-track-ltr">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
            >
              {GALLERY_PHOTOS.map((photo, idx) => {
                const tiltClass =
                  idx % 3 === 0
                    ? '-rotate-[2deg] -translate-y-2'
                    : idx % 3 === 1
                      ? 'rotate-[1.6deg] translate-y-2.5'
                      : '-rotate-[1.2deg] translate-y-1';

                return (
                  <div
                    key={`${dupIndex}-${idx}-${photo.alt}`}
                    className={`group w-[220px] shrink-0 border border-[#8CA5B8]/30 bg-[#FAF4EC] p-2 shadow-[0_18px_42px_rgba(36,49,62,0.11)] transition-all duration-500 ease-out hover:z-20 hover:-translate-y-2 hover:rotate-0 hover:scale-[1.04] hover:shadow-[0_24px_54px_rgba(36,49,62,0.18)] sm:w-[265px] md:w-[295px] ${tiltClass}`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBF0F4]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
