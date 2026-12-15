import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

export function useWeddingAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio(weddingConfig.audio.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const fadeToVolume = useCallback((target: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
    }

    const startVol = audio.volume;
    const steps = 20;
    const stepMs = 70;
    let currentStep = 0;

    fadeTimerRef.current = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * progress));
      if (progress >= 1 && fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    }, stepMs);
  }, []);

  const startAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasStarted(true);

    if (!audio.paused) {
      return;
    }

    audio.volume = 0.02;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          fadeToVolume(isMuted ? 0 : weddingConfig.audio.defaultVolume);
        })
        .catch(() => {
          // El navegador bloqueó el audio; el usuario podrá activarlo desde el botón flotante.
        });
    } else {
      fadeToVolume(isMuted ? 0 : weddingConfig.audio.defaultVolume);
    }
  }, [fadeToVolume, isMuted]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (nextMuted) {
      audio.muted = true;
    } else {
      audio.muted = false;
      if (audio.paused) {
        audio
          .play()
          .then(() => fadeToVolume(weddingConfig.audio.defaultVolume))
          .catch(() => {});
      } else {
        fadeToVolume(weddingConfig.audio.defaultVolume);
      }
    }
  }, [fadeToVolume, isMuted]);

  return {
    hasStarted,
    isMuted,
    startAudio,
    toggleMute,
  };
}
