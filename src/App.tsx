import { useCallback, useEffect, useRef, useState } from 'react';
import { EnvelopeIntro, type EnvelopeState } from './components/EnvelopeIntro';
import { HeroSection } from './components/HeroSection';
import { AudioToggle } from './components/AudioToggle';
import { useWeddingAudio } from './hooks/useWeddingAudio';

export function App() {
  const [envelopeState, setEnvelopeState] = useState<EnvelopeState>('closed');
  const openTimerRef = useRef<number | null>(null);
  const { hasStarted, isMuted, startAudio, toggleMute } = useWeddingAudio();

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    if (envelopeState !== 'closed') return;

    startAudio();
    setEnvelopeState('opening');

    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }

    openTimerRef.current = window.setTimeout(() => {
      setEnvelopeState('opened');
    }, 2150);
  }, [envelopeState, startAudio]);

  const handleReplayEnvelope = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setEnvelopeState('closed');
  }, []);

  const isHeroRevealed = envelopeState === 'opened';

  return (
    <main className="relative min-h-[100dvh] w-full bg-[#FAF4EC]">
      {/* Textura global sutil de papel y viñeta cálida */}
      <div className="paper-grain-overlay" aria-hidden="true" />
      <div className="warm-vignette" aria-hidden="true" />

      {/* Fase 1: Portada Hero con acuarela de La Seo */}
      <HeroSection
        isRevealed={isHeroRevealed}
        onReplayEnvelope={handleReplayEnvelope}
      />

      {/*
        Fase 2 (próximamente):
        - Nuestra Historia & Galería de fotos
        - Itinerario & Mapas (La Seo · Gran Hotel)
        - Confirmación de asistencia (RSVP)
        - Dress Code & Cuenta atrás
        - Alojamiento, FAQ, Mesa de regalos & Footer
      */}

      {/* Sobre azul empolvado a pantalla completa */}
      <EnvelopeIntro state={envelopeState} onOpen={handleOpenEnvelope} />

      {/* Control flotante de música de fondo */}
      <AudioToggle
        visible={hasStarted && envelopeState === 'opened'}
        isMuted={isMuted}
        onToggle={toggleMute}
      />
    </main>
  );
}

export default App;
