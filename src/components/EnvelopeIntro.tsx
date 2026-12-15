import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WaxSeal } from './WaxSeal';
import { weddingConfig } from '../config/weddingConfig';

export type EnvelopeState = 'closed' | 'opening' | 'opened';

interface EnvelopeIntroProps {
  state: EnvelopeState;
  onOpen: () => void;
}

/**
 * Sobre interactivo a pantalla completa en azul empolvado de papel algodón
 * con solapa superior festoneada (scalloped) y sello perlado P&P.
 */
export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({ state, onOpen }) => {
  const [phase, setPhase] = useState<'idle' | 'flap' | 'card' | 'fade'>('idle');

  useEffect(() => {
    if (state === 'closed') {
      setPhase('idle');
      return;
    }

    if (state === 'opening') {
      setPhase('flap');
      const cardTimer = window.setTimeout(() => setPhase('card'), 780);
      const fadeTimer = window.setTimeout(() => setPhase('fade'), 1550);
      return () => {
        window.clearTimeout(cardTimer);
        window.clearTimeout(fadeTimer);
      };
    }
  }, [state]);

  if (state === 'opened') {
    return null;
  }

  const isOpening = state === 'opening';
  const isCardRising = phase === 'card' || phase === 'fade';
  const isFadingOut = phase === 'fade';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isOpening) {
        onOpen();
      }
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`Abrir invitación de ${weddingConfig.couple.headline}`}
      onClick={() => {
        if (!isOpening) {
          onOpen();
        }
      }}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: isFadingOut ? 0 : 1,
        scale: isFadingOut ? 1.035 : 1,
      }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      className="perspective-envelope fixed inset-0 z-50 cursor-pointer select-none overflow-hidden bg-[#7D97AB] focus:outline-none"
    >
      {/* Fondo interior del sobre (visible al levantarse la solapa superior) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, #6A859B 0%, #567085 65%, #465E72 100%)',
        }}
      />

      {/* Tarjeta de papelería interior que asoma brevemente al abrirse */}
      <motion.div
        initial={{ y: 24, opacity: 0.85, scale: 0.97 }}
        animate={{
          y: isCardRising ? -44 : 18,
          opacity: isCardRising ? 1 : 0.9,
          scale: isCardRising ? 1.01 : 0.97,
        }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-[14%] z-10 mx-auto flex w-[84%] max-w-[540px] flex-col items-center justify-center rounded-sm bg-[#FAF4EC] px-8 py-16 text-center shadow-[0_18px_50px_rgba(25,40,55,0.35)] sm:py-20"
      >
        <div className="pointer-events-none absolute inset-3 border border-[#C6B8A3]/60" />
        <p className="font-sans-tracking text-[10px] uppercase tracking-[0.28em] text-[#5B7488] sm:text-xs">
          {weddingConfig.location.city} · {weddingConfig.date.short}
        </p>
        <p className="font-serif-editorial mt-3 text-4xl font-light tracking-[0.18em] text-[#2B3642] sm:text-5xl">
          {weddingConfig.couple.monogram}
        </p>
        <p className="font-serif-editorial mt-2 text-sm italic tracking-[0.14em] text-[#5B7488] sm:text-base">
          {weddingConfig.location.subtitle}
        </p>
      </motion.div>

      {/* Cuerpo frontal del sobre (bolsillo y pliegues laterales en papel algodón azul empolvado) */}
      <div className="pointer-events-none absolute inset-0 z-20">
        {/* Textura de papel algodón azul empolvado en el cuerpo inferior */}
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="leftFoldGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#7C96AA" />
              <stop offset="75%" stopColor="#8CA5B8" />
              <stop offset="100%" stopColor="#99B0C2" />
            </linearGradient>
            <linearGradient id="rightFoldGrad" x1="100%" y1="50%" x2="0%" y2="50%">
              <stop offset="0%" stopColor="#758FA3" />
              <stop offset="75%" stopColor="#89A2B5" />
              <stop offset="100%" stopColor="#95ACC0" />
            </linearGradient>
            <linearGradient id="bottomPocketGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#94ABC0" />
              <stop offset="35%" stopColor="#88A1B5" />
              <stop offset="100%" stopColor="#718BA0" />
            </linearGradient>
            <filter id="pocketShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow
                dx="0"
                dy="-4"
                stdDeviation="10"
                floodColor="#243848"
                floodOpacity="0.22"
              />
            </filter>
          </defs>

          {/* Pliegue izquierdo */}
          <path
            d="M 0 120 L 505 520 L 0 980 Z"
            fill="url(#leftFoldGrad)"
          />
          {/* Pliegue derecho */}
          <path
            d="M 1000 120 L 495 520 L 1000 980 Z"
            fill="url(#rightFoldGrad)"
          />
          {/* Bolsillo inferior con suave curvatura central */}
          <path
            d="M -10 1010 L -10 885 Q 310 560 500 475 Q 690 560 1010 885 L 1010 1010 Z"
            fill="url(#bottomPocketGrad)"
            filter="url(#pocketShadow)"
          />
          {/* Bisel claro sutil en el borde del bolsillo inferior */}
          <path
            d="M -10 885 Q 310 560 500 475 Q 690 560 1010 885"
            fill="none"
            stroke="#CEDCE7"
            strokeOpacity="0.45"
            strokeWidth="2.2"
          />
        </svg>

        {/* Capa sutil de fibras de papel algodón sobre todo el bolsillo */}
        <div
          className="cotton-paper-surface pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay"
        />
      </div>

      {/* Sombra proyectada dinámica de la solapa superior sobre el bolsillo */}
      <motion.div
        initial={{ opacity: 0.48, y: 0, scaleY: 1 }}
        animate={{
          opacity: isOpening ? 0 : 0.48,
          y: isOpening ? -36 : 0,
          scaleY: isOpening ? 0.7 : 1,
        }}
        transition={{ duration: 0.85, ease: [0.32, 0.72, 0.25, 1] }}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[62vh]"
      >
        <svg
          viewBox="0 0 1000 620"
          preserveAspectRatio="none"
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="flapCastBlur" x="-10%" y="-10%" width="120%" height="140%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          <path
            d="M 0 0 L 1000 0 L 1000 185
               C 900 225, 845 305, 765 345
               C 690 385, 625 470, 560 520
               Q 500 568 440 520
               C 375 470, 310 385, 235 345
               C 155 305, 100 225, 0 185 Z"
            fill="#1D2F3F"
            fillOpacity="0.42"
            transform="translate(0, 18)"
            filter="url(#flapCastBlur)"
          />
        </svg>
      </motion.div>

      {/* Solapa superior festoneada (scalloped flap) con giro CSS 3D + Sello de Lacre */}
      <motion.div
        initial={{ rotateX: 0 }}
        animate={{ rotateX: isOpening ? 176 : 0 }}
        transition={{ duration: 1.12, ease: [0.32, 0.72, 0.25, 1] }}
        style={{ transformOrigin: 'top center' }}
        className={`preserve-3d pointer-events-none absolute inset-x-0 top-0 h-[59vh] ${
          isCardRising ? 'z-10' : 'z-30'
        }`}
      >
        {/* Cara frontal de la solapa festoneada */}
        <div className="backface-hidden relative h-full w-full">
          <svg
            viewBox="0 0 1000 590"
            preserveAspectRatio="none"
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#7C96AA" />
                <stop offset="45%" stopColor="#8CA5B8" />
                <stop offset="88%" stopColor="#9AB1C3" />
                <stop offset="100%" stopColor="#859FB3" />
              </linearGradient>
            </defs>

            {/* Forma festoneada suave inspirada en The Digital Yes (Africa) */}
            <path
              d="M -10 -10 L 1010 -10 L 1010 175
                 C 905 215, 845 295, 765 335
                 C 690 373, 625 458, 560 508
                 Q 500 554 440 508
                 C 375 458, 310 373, 235 335
                 C 155 295, 95 215, -10 175 Z"
              fill="url(#topFlapGrad)"
            />

            {/* Bisel / canto más oscuro de papel artesanal en el borde festoneado */}
            <path
              d="M -10 175
                 C 95 215, 155 295, 235 335
                 C 310 373, 375 458, 440 508
                 Q 500 554 560 508
                 C 625 458, 690 373, 765 335
                 C 845 295, 905 215, 1010 175"
              fill="none"
              stroke="#5A7387"
              strokeOpacity="0.65"
              strokeWidth="4"
            />
            <path
              d="M -10 171
                 C 95 211, 155 291, 235 331
                 C 310 369, 375 454, 440 504
                 Q 500 550 560 504
                 C 625 454, 690 369, 765 331
                 C 845 291, 905 211, 1010 171"
              fill="none"
              stroke="#DCE7F0"
              strokeOpacity="0.38"
              strokeWidth="1.5"
            />
          </svg>

          {/* Grano de papel algodón sobre la solapa */}
          <div
            className="cotton-paper-surface pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, black 0%, black 60%, transparent 98%)',
              maskImage:
                'linear-gradient(to bottom, black 0%, black 60%, transparent 98%)',
            }}
          />

          {/* Sello de lacre blanco perlado P&P centrado en la punta de la solapa */}
          <div className="pointer-events-none absolute bottom-[2%] left-1/2 -translate-x-1/2 translate-y-[18%]">
            <WaxSeal
              monogram={weddingConfig.couple.monogram}
              className={`h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 ${
                !isOpening ? 'seal-breathe' : ''
              }`}
            />
          </div>
        </div>

        {/* Cara trasera (forro interior marfil perlado) al girar más de 90° */}
        <div
          className="backface-hidden absolute inset-0"
          style={{ transform: 'rotateX(180deg)' }}
        >
          <svg
            viewBox="0 0 1000 590"
            preserveAspectRatio="none"
            className="h-full w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M -10 -10 L 1010 -10 L 1010 175
                 C 905 215, 845 295, 765 335
                 C 690 373, 625 458, 560 508
                 Q 500 554 440 508
                 C 375 458, 310 373, 235 335
                 C 155 295, 95 215, -10 175 Z"
              fill="#EFEBE3"
            />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
};
