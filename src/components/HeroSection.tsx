import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import heroLaSeo from '../assets/hero-la-seo.png';
import { weddingConfig } from '../config/weddingConfig';

interface HeroSectionProps {
  isRevealed: boolean;
  onReplayEnvelope: () => void;
}

/**
 * Portada Hero editorial con la acuarela de La Seo a toda altura.
 * En escritorio difumina sus bordes hacia el marfil cálido; la tipografía
 * descansa en el halo luminoso de la bóveda superior dejando intactos el
 * retablo dorado central y a Pilar y Pedro ante el altar.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({
  isRevealed,
  onReplayEnvelope,
}) => {
  return (
    <section
      aria-label="Portada de la boda de Pilar y Pedro"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-hidden bg-[#FAF4EC]"
    >
      {/* Acuarela de La Seo integrada sobre el papel marfil */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.04, opacity: 0.92 }}
          animate={{
            scale: isRevealed ? 1 : 1.04,
            opacity: isRevealed ? 1 : 0.92,
          }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-[100dvh] w-full items-center justify-center md:w-auto"
        >
          <img
            src={heroLaSeo}
            alt="Acuarela de ceremonia nupcial frente al retablo de La Seo"
            className="hero-watercolor-mask h-[100dvh] w-full object-cover object-center md:aspect-[3/4] md:w-auto md:max-w-none md:object-contain"
          />

          {/* Halo superior suave sobre la bóveda para máxima legibilidad de texto */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[34%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(250,244,236,0.78) 0%, rgba(250,244,236,0.42) 56%, rgba(250,244,236,0) 100%)',
            }}
          />

          {/* Degradado inferior muy sutil para transición limpia al pie */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[12%]"
            style={{
              background:
                'linear-gradient(to top, rgba(250,244,236,0.72) 0%, rgba(250,244,236,0) 100%)',
            }}
          />
        </motion.div>
      </div>

      {/* Bloque tipográfico en el tercio superior (zona de la bóveda gótica) */}
      <header className="relative z-20 mt-6 flex w-full max-w-2xl flex-col items-center px-6 pt-3 text-center sm:mt-8 md:mt-7">
        {/* Halo radial translúcido focalizado detrás de los nombres */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(250,244,236,0.88) 0%, rgba(250,244,236,0.52) 54%, rgba(250,244,236,0) 82%)',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 12,
          }}
          transition={{ duration: 0.7, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
          className="font-sans-tracking text-[10px] font-medium uppercase tracking-[0.26em] text-[#4E677A] sm:text-[11px] sm:tracking-[0.3em]"
        >
          {weddingConfig.date.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 16,
          }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="font-script mt-2 text-5xl leading-[1.08] font-normal text-[#26323E] drop-shadow-[0_1px_10px_rgba(250,244,236,0.9)] sm:text-6xl md:text-[4.5rem]"
        >
          {weddingConfig.couple.bride}{' '}
          <span className="text-[#6B869B]">&amp;</span>{' '}
          {weddingConfig.couple.groom}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: isRevealed ? 1 : 0,
            y: isRevealed ? 0 : 10,
          }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-editorial mt-1.5 text-base italic tracking-[0.16em] text-[#4A5F71] sm:text-lg"
        >
          {weddingConfig.location.subtitle}
        </motion.p>
      </header>

      {/* Pie discreto inferior sin cubrir a la pareja */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isRevealed ? 1 : 0 }}
        transition={{ duration: 0.65, delay: 0.32 }}
        className="pointer-events-none relative z-20 mb-5 flex flex-col items-center gap-1.5 sm:mb-4"
      >
        <span className="font-sans-tracking rounded-full bg-[#FAF4EC]/80 px-3 py-0.5 text-[9px] uppercase tracking-[0.26em] text-[#4E677A] backdrop-blur-[2px]">
          {weddingConfig.date.short}
        </span>
        <span className="block h-5 w-px bg-gradient-to-b from-[#6B869B]/80 to-transparent" />
      </motion.div>

      {/* Botón discreto para volver a ver la apertura del sobre */}
      {isRevealed && (
        <motion.button
          type="button"
          onClick={onReplayEnvelope}
          aria-label="Ver sobre de nuevo"
          title="Ver sobre de nuevo"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="fixed bottom-5 left-5 z-40 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#8CA5B8]/60 bg-[#FAF4EC]/85 font-sans-tracking text-[10px] uppercase tracking-[0.18em] text-[#4B5F71] shadow-[0_6px_18px_rgba(43,54,66,0.12)] backdrop-blur-md transition-colors hover:border-[#5B7488] hover:bg-[#FAF4EC] hover:text-[#2B3642] sm:bottom-6 sm:left-6 sm:h-10 sm:w-auto sm:gap-1.5 sm:px-3.5"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span className="hidden sm:inline">Ver sobre</span>
        </motion.button>
      )}
    </section>
  );
};
