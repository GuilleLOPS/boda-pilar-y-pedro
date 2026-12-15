import React from 'react';
import { motion } from 'framer-motion';
import story1 from '../assets/story-1.jpg';
import story2 from '../assets/story-2.jpg';
import story3 from '../assets/story-3.jpg';
import { weddingConfig } from '../config/weddingConfig';

const GALLERY_PHOTOS = [
  { src: story1, caption: 'Cada paso juntos' },
  { src: story2, caption: 'Nuestros atardeceres favoritos' },
  { src: story3, caption: 'Por todo lo que viene' },
];

// Dos bloques de 6 tarjetas por mitad para que el bucle infinito izquierda→derecha no tenga huecos ni en monitores anchos
const MARQUEE_HALF = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];

export const OurStorySection: React.FC = () => {
  const { story } = weddingConfig;

  return (
    <section
      id="historia"
      aria-labelledby="historia-title"
      className="relative w-full overflow-hidden bg-[#FAF4EC] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
            {story.eyebrow}
          </p>
          <h2
            id="historia-title"
            className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
          >
            {story.title}
          </h2>
        </motion.div>

        {/* Dos capítulos editoriales con letra capitular */}
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
          {story.chapters.map((chapter, idx) => (
            <motion.article
              key={chapter.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: idx * 0.12 }}
            >
              <h3 className="font-body-editorial text-sm uppercase tracking-[0.3em] text-[#9D7B56]">
                {chapter.heading}
              </h3>
              <p className="font-body-editorial mt-3 text-lg leading-relaxed text-[#2F3F4F] sm:text-[1.2rem]">
                <span className="font-script float-left mr-3 pt-1 text-5xl leading-[0.78] text-[#526A7D]">
                  {chapter.text.charAt(0)}
                </span>
                {chapter.text.slice(1)}
              </p>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Galería dinámica continua pasando de izquierda a derecha */}
      <div
        className="marquee-wrapper relative mt-14 w-full overflow-hidden py-4"
        aria-label="Galería de fotografías de Pilar y Pedro"
      >
        {/* Difuminado sutil en bordes izquierdo y derecho */}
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
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
            >
              {MARQUEE_HALF.map((photo, idx) => (
                <figure
                  key={`${dupIndex}-${idx}-${photo.caption}`}
                  className={`group w-[235px] shrink-0 border border-[#8CA5B8]/35 bg-[#F5EDE2] p-2.5 shadow-[0_14px_34px_rgba(36,49,62,0.08)] transition-transform duration-500 hover:-translate-y-1.5 sm:w-[275px] md:w-[300px] ${
                    idx % 2 === 1 ? 'sm:translate-y-3' : ''
                  }`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBF0F4]">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center font-body-editorial text-sm italic text-[#526A7D]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
