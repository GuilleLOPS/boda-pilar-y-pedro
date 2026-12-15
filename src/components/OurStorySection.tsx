import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import story1 from '../assets/story-1.jpg';
import story2 from '../assets/story-2.jpg';
import story3 from '../assets/story-3.jpg';
import { weddingConfig } from '../config/weddingConfig';

const GALLERY_PHOTOS = [
  { src: story1, caption: 'Cada paso juntos' },
  { src: story2, caption: 'Nuestros atardeceres favoritos' },
  { src: story3, caption: 'Por todo lo que viene' },
];

export const OurStorySection: React.FC = () => {
  const { story } = weddingConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);

  return (
    <section
      id="historia"
      aria-labelledby="historia-title"
      className="relative w-full bg-[#FAF4EC] px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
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

        <div className="mt-14 grid items-center gap-12 md:grid-cols-12 md:gap-14">
          {/* Capítulos editoriales con capitular */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="space-y-10 md:col-span-6"
          >
            {story.chapters.map((chapter) => (
              <article key={chapter.heading}>
                <h3 className="font-body-editorial text-sm uppercase tracking-[0.3em] text-[#9D7B56]">
                  {chapter.heading}
                </h3>
                <p className="font-body-editorial mt-3 text-lg leading-relaxed text-[#2F3F4F] sm:text-[1.2rem]">
                  <span className="font-script float-left mr-3 pt-1 text-5xl leading-[0.78] text-[#526A7D]">
                    {chapter.text.charAt(0)}
                  </span>
                  {chapter.text.slice(1)}
                </p>
              </article>
            ))}
          </motion.div>

          {/* Carrusel editorial de fotografías */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="md:col-span-6"
          >
            <div className="relative mx-auto max-w-sm border border-[#8CA5B8]/35 bg-[#F5EDE2] p-3 shadow-[0_14px_40px_rgba(36,49,62,0.08)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EBF0F4]">
                {GALLERY_PHOTOS.map((photo, idx) => (
                  <img
                    key={photo.caption}
                    src={photo.src}
                    alt={photo.caption}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                      idx === activeIndex
                        ? 'scale-100 opacity-100'
                        : 'pointer-events-none scale-105 opacity-0'
                    }`}
                  />
                ))}

                {/* Controles sutiles de carrusel */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Foto anterior"
                  className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF4EC]/60 bg-[#FAF4EC]/75 text-[#24313E] backdrop-blur-sm transition hover:bg-[#FAF4EC]"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Foto siguiente"
                  className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FAF4EC]/60 bg-[#FAF4EC]/75 text-[#24313E] backdrop-blur-sm transition hover:bg-[#FAF4EC]"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <p className="font-body-editorial text-sm italic text-[#526A7D]">
                  {GALLERY_PHOTOS[activeIndex].caption}
                </p>
                <div className="flex items-center gap-1.5">
                  {GALLERY_PHOTOS.map((photo, idx) => (
                    <button
                      key={photo.caption}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Ver foto ${idx + 1}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-5 bg-[#526A7D]'
                          : 'w-1.5 bg-[#8CA5B8]/50 hover:bg-[#8CA5B8]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
