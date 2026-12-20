import React from 'react';
import { motion } from 'framer-motion';
import heroLaSeo from '../assets/hero-la-seo-exterior.jpg';
import { weddingConfig } from '../config/weddingConfig';

interface HeroSectionProps {
  isRevealed: boolean;
}

/**
 * Portada Hero fiel al estilo editorial ligero de africa-demo.thedigitalyes.com:
 * acuarela de La Seo a toda altura (con bordes difuminados al marfil en PC),
 * fecha en Cormorant Infant con tracking amplio, nombres en caligrafía ligera
 * sobre la bóveda superior e indicador inferior que enlaza con la historia.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ isRevealed }) => {
  const scrollToNext = () => {
    const el = document.getElementById('cuenta-atras') ?? document.getElementById('historia');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      aria-label="Portada de la boda de Pilar y Pedro"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#FAF4EC]"
    >
      {/* Acuarela de La Seo integrada sobre el papel marfil */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.03, opacity: 0.94 }}
          animate={{
            scale: isRevealed ? 1 : 1.03,
            opacity: isRevealed ? 1 : 0.94,
          }}
          transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-[100dvh] w-full items-center justify-center md:w-auto"
        >
          <img
            src={heroLaSeo}
            alt="Acuarela de la fachada exterior y torre de La Seo del Salvador en Zaragoza"
            className="hero-watercolor-mask h-[100dvh] w-full object-cover object-bottom md:aspect-[3/4] md:w-auto md:max-w-none md:object-contain md:object-bottom"
          />

          {/* Halo superior suave sobre el cielo en acuarela para máxima legibilidad */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[34%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(250,244,236,0.72) 0%, rgba(250,244,236,0.34) 55%, rgba(250,244,236,0) 100%)',
            }}
          />

          {/* Degradado inferior suave para transición natural hacia Nuestra Historia */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%]"
            style={{
              background:
                'linear-gradient(to top, rgba(250,244,236,0.92) 0%, rgba(250,244,236,0.38) 55%, rgba(250,244,236,0) 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* Bloque tipográfico en la bóveda superior */}
      <header className="relative z-20 mt-6 flex w-full max-w-2xl flex-col items-center px-6 pt-3 text-center sm:mt-8 md:mt-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(250,244,236,0.86) 0%, rgba(250,244,236,0.48) 54%, rgba(250,244,236,0) 82%)',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 10,
          }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-body-editorial text-[11px] font-normal uppercase tracking-[0.38em] text-[#3B4F61]/85 sm:text-xs md:tracking-[0.44em]"
        >
          {weddingConfig.date.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 14,
          }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-script mt-2 text-6xl leading-none font-light text-[#24313E] drop-shadow-[0_2px_8px_rgba(250,244,236,0.88)] sm:text-7xl md:text-[5.5rem]"
        >
          {weddingConfig.couple.bride}
          <span className="mx-2 text-4xl font-light text-[#9D7B56] sm:text-5xl md:mx-3 md:text-6xl">
            &amp;
          </span>
          {weddingConfig.couple.groom}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 8,
          }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-body-editorial mt-2 rounded-full bg-[#FAF4EC]/78 px-4 py-0.5 text-[11px] italic tracking-[0.22em] text-[#24313E]/90 backdrop-blur-[2px] sm:text-sm"
        >
          {weddingConfig.location.subtitle}
        </motion.p>
      </header>

      {/* Indicador inferior interactivo para deslizar hacia las siguientes secciones */}
      <motion.button
        type="button"
        onClick={scrollToNext}
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: isRevealed ? 1 : 0,
          y: isRevealed ? 0 : 8,
        }}
        transition={{ duration: 0.75, delay: 0.42 }}
        className="group relative z-20 mb-2 flex cursor-pointer flex-col items-center gap-2 focus:outline-none"
      >
        <span className="font-body-editorial rounded-full bg-[#FAF4EC]/80 px-3.5 py-0.5 text-[10px] uppercase tracking-[0.38em] text-[#24313E]/85 backdrop-blur-[2px] transition-colors group-hover:text-[#9D7B56] md:text-xs">
          Desliza · {weddingConfig.date.short}
        </span>
        <span className="block h-10 w-px bg-[#24313E]/70 transition-all duration-300 group-hover:h-12 group-hover:bg-[#9D7B56] sm:h-12" />
      </motion.button>
    </section>
  );
};
