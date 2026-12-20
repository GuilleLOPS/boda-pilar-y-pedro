import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroLaSeo from '../assets/hero-la-seo-exterior.jpg';
import { weddingConfig } from '../config/weddingConfig';

interface HeroSectionProps {
  isRevealed: boolean;
}

/**
 * Portada Hero fiel al estilo editorial ligero de africa-demo.thedigitalyes.com:
 * acuarela exterior de La Seo a toda altura, bloque central con "¡Nos casamos!",
 * "Pilar & Pedro" en caligrafía ligera y flecha inferior sutil sin texto.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ isRevealed }) => {
  const scrollToNext = () => {
    const el =
      document.getElementById('cuenta-atras') ??
      document.getElementById('historia');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      aria-label="Portada de la boda de Pilar y Pedro"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#FAF4EC]"
    >
      {/* Acuarela exterior de La Seo integrada sobre el papel marfil */}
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

          {/* Velo sutil central para que los nombres destaquen con elegancia */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 68% 36% at 50% 48%, rgba(250,244,236,0.72) 0%, rgba(250,244,236,0.34) 55%, rgba(250,244,236,0) 100%)',
            }}
          />

          {/* Degradado inferior suave para transición natural hacia la cuenta atrás */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%]"
            style={{
              background:
                'linear-gradient(to top, rgba(250,244,236,0.92) 0%, rgba(250,244,236,0.38) 55%, rgba(250,244,236,0) 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* Bloque tipográfico centrado */}
      <header className="relative z-20 flex w-full max-w-2xl flex-col items-center px-6 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(250,244,236,0.86) 0%, rgba(250,244,236,0.46) 54%, rgba(250,244,236,0) 82%)',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 10,
          }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-body-editorial text-xs font-normal uppercase tracking-[0.42em] text-[#526A7D] sm:text-sm"
        >
          ¡Nos casamos!
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 14,
          }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="font-script mt-2 text-6xl leading-none font-light text-[#24313E] drop-shadow-[0_2px_10px_rgba(250,244,236,0.95)] sm:text-7xl md:text-[5.8rem]"
        >
          {weddingConfig.couple.bride}
          <span className="mx-2.5 text-4xl font-light text-[#9D7B56] sm:text-5xl md:mx-3.5 md:text-6xl">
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
          className="font-body-editorial mt-3 rounded-full bg-[#FAF4EC]/78 px-4 py-0.5 text-[11px] uppercase tracking-[0.3em] text-[#3B4F61]/90 backdrop-blur-[2px] sm:text-xs"
        >
          {weddingConfig.date.eyebrow}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 8,
          }}
          transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="font-body-editorial mt-1.5 rounded-full bg-[#FAF4EC]/72 px-3.5 py-0.5 text-[11px] italic tracking-[0.2em] text-[#24313E]/85 backdrop-blur-[2px] sm:text-sm"
        >
          {weddingConfig.location.subtitle}
        </motion.p>
      </header>

      {/* Flecha sutil animada hacia abajo (sin texto) */}
      <motion.button
        type="button"
        onClick={scrollToNext}
        aria-label="Ir a la siguiente sección"
        initial={{ opacity: 0, y: 6 }}
        animate={{
          opacity: isRevealed ? 1 : 0,
          y: isRevealed ? 0 : 6,
        }}
        transition={{ duration: 0.75, delay: 0.45 }}
        className="group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center focus:outline-none sm:bottom-8"
      >
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8CA5B8]/55 bg-[#FAF4EC]/75 text-[#24313E] shadow-[0_6px_18px_rgba(36,49,62,0.08)] backdrop-blur-[2px] transition-colors group-hover:border-[#9D7B56] group-hover:text-[#9D7B56]"
        >
          <ChevronDown className="h-5 w-5" strokeWidth={1.5} />
        </motion.span>
      </motion.button>
    </section>
  );
};
