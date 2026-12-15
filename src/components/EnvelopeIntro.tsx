import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

export type EnvelopeState = 'closed' | 'opening' | 'fading' | 'opened';

interface EnvelopeIntroProps {
  state: EnvelopeState;
  onStartOpening: () => void;
  onStartFading: () => void;
  onOpened: () => void;
}

const POSTER_SRC = `${import.meta.env.BASE_URL}media/envelope-poster.jpg`;
const VIDEO_SRC = `${import.meta.env.BASE_URL}media/envelope-video.mp4`;

/**
 * Apertura fotográfica por vídeo MP4 (1080×1920) fiel al motor de The Digital Yes:
 * muestra el póster macro en azul empolvado con sello real P&P, al pulsar inicia
 * el vídeo en 50ms sin parpadeo y, a 0.8s del final, ejecuta un cross-fade de 0.8s
 * directo hacia la portada Hero.
 */
export const EnvelopeIntro: React.FC<EnvelopeIntroProps> = ({
  state,
  onStartOpening,
  onStartFading,
  onOpened,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasTriggeredFadeRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const [showVideo, setShowVideo] = useState(false);

  const beginFade = useCallback(() => {
    if (hasTriggeredFadeRef.current) return;
    hasTriggeredFadeRef.current = true;
    onStartFading();

    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
    }
    fadeTimerRef.current = window.setTimeout(() => {
      onOpened();
    }, 800);
  }, [onOpened, onStartFading]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) window.clearTimeout(fadeTimerRef.current);
      if (safetyTimerRef.current !== null) window.clearTimeout(safetyTimerRef.current);
    };
  }, []);

  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (!showVideo && video.currentTime > 0.05) {
      setShowVideo(true);
    }

    if (
      video.duration > 0 &&
      !Number.isNaN(video.duration) &&
      video.duration - video.currentTime <= 0.8
    ) {
      beginFade();
    }
  }, [beginFade, showVideo]);

  const handleOpenClick = useCallback(() => {
    if (state !== 'closed') return;

    onStartOpening();

    const video = videoRef.current;
    if (!video) {
      beginFade();
      return;
    }

    // Respaldo de seguridad por si un navegador móvil retrasa timeupdate
    safetyTimerRef.current = window.setTimeout(() => {
      beginFade();
    }, 2900);

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          // Si ya avanzó el vídeo, mostramos de inmediato
          if (video.currentTime > 0.05) {
            setShowVideo(true);
          }
        })
        .catch(() => {
          // Fallback elegante si el dispositivo bloquea reproducción de vídeo
          window.setTimeout(beginFade, 180);
        });
    }
  }, [beginFade, onStartOpening, state]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenClick();
    }
  };

  if (state === 'opened') {
    return null;
  }

  const isFading = state === 'fading';

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label={`Abrir invitación de ${weddingConfig.couple.headline}`}
      onClick={handleOpenClick}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 1 }}
      animate={{ opacity: isFading ? 0 : 1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 cursor-pointer select-none overflow-hidden bg-[#FAF4EC] focus:outline-none"
    >
      <img
        src={POSTER_SRC}
        alt={`Sobre azul empolvado con sello ${weddingConfig.couple.monogram}`}
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-75 ease-out"
        style={{ opacity: showVideo ? 0 : 1 }}
      />

      <video
        ref={videoRef}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        playsInline
        muted
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onEnded={beginFade}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-75 ease-out"
        style={{ opacity: showVideo ? 1 : 0 }}
      />
    </motion.div>
  );
};
