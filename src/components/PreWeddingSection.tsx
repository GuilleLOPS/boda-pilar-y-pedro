import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Wine } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const PreWeddingSection: React.FC = () => {
  const { preWedding } = weddingConfig;

  return (
    <section
      id="preboda"
      aria-labelledby="preboda-title"
      className="relative w-full border-y border-[#8CA5B8]/25 bg-[#EBF0F4] px-6 py-20 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl text-center"
      >
        <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#8CA5B8]/50 bg-[#FAF4EC]/80 text-[#526A7D]">
          <Wine className="h-4 w-4" strokeWidth={1.5} />
        </div>

        <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
          {preWedding.eyebrow}
        </p>

        <h2
          id="preboda-title"
          className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
        >
          {preWedding.title}
        </h2>

        <p className="font-body-editorial mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#384959] sm:text-xl">
          {preWedding.description}
        </p>

        <div className="mx-auto mt-8 inline-flex flex-col items-center gap-1.5 border-y border-[#8CA5B8]/35 px-8 py-5">
          <span className="font-body-editorial text-2xl font-medium tracking-[0.06em] text-[#24313E]">
            {preWedding.time}
          </span>
          <span className="font-body-editorial text-base italic text-[#526A7D] sm:text-lg">
            {preWedding.venue}
          </span>
          <span className="font-body-editorial text-xs uppercase tracking-[0.26em] text-[#526A7D]/80">
            {preWedding.address}
          </span>
        </div>

        <div className="mt-7">
          <a
            href={preWedding.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC]/85 px-6 py-2.5 font-body-editorial text-xs uppercase tracking-[0.28em] text-[#24313E] transition-colors hover:border-[#526A7D] hover:bg-[#FAF4EC]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.75} />
            <span>Ver zona en el mapa</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
};
