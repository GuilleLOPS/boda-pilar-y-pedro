import { useCallback, useState } from 'react';
import { EnvelopeIntro, type EnvelopeState } from './components/EnvelopeIntro';
import { HeroSection } from './components/HeroSection';
import { AudioToggle } from './components/AudioToggle';
import { useWeddingAudio } from './hooks/useWeddingAudio';

export function App() {
  const [envelopeState, setEnvelopeState] = useState<EnvelopeState>('closed');
  const { hasStarted, isMuted, startAudio, toggleMute } = useWeddingAudio();

  const handleStartOpening = useCallback(() => {
    startAudio();
    setEnvelopeState('opening');
  }, [startAudio]);

  const handleStartFading = useCallback(() => {
    setEnvelopeState((prev) => (prev === 'opened' ? 'opened' : 'fading'));
  }, []);

  const handleOpened = useCallback(() => {
    setEnvelopeState('opened');
  }, []);

  const isHeroRevealed = envelopeState === 'fading' || envelopeState === 'opened';

  return (
    <main className="relative min-h-[100dvh] w-full bg-[#FAF4EC]">
      {/* Textura global sutil de papel y viñeta cálida */}
      <div className="paper-grain-overlay" aria-hidden="true" />
      <div className="warm-vignette" aria-hidden="true" />

      {/* Portada Hero con acuarela de La Seo */}
      <HeroSection isRevealed={isHeroRevealed} />

      {/*
        Fase 2 (próximamente):
        - Nuestra Historia & Galería de fotos
        - Itinerario & Mapas (La Seo · Gran Hotel)
        - Confirmación de asistencia (RSVP)
        - Dress Code & Cuenta atrás
        - Alojamiento, FAQ, Mesa de regalos & Footer
      */}

      {/* Sobre macro azul empolvado + sello real P&P (vídeo MP4) */}
      <EnvelopeIntro
        state={envelopeState}
        onStartOpening={handleStartOpening}
        onStartFading={handleStartFading}
        onOpened={handleOpened}
      />

      {/* Control flotante de música de fondo */}
      <AudioToggle
        visible={hasStarted && isHeroRevealed}
        isMuted={isMuted}
        onToggle={toggleMute}
      />
    </main>
  );
}

export default App;
