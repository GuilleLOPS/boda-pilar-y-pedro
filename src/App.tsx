import { useCallback, useState } from 'react';
import { EnvelopeIntro, type EnvelopeState } from './components/EnvelopeIntro';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { OurStorySection } from './components/OurStorySection';
import { PreWeddingSection } from './components/PreWeddingSection';
import { ScheduleSection } from './components/ScheduleSection';
import { ZaragozaGuideSection } from './components/ZaragozaGuideSection';
import { RsvpSection } from './components/RsvpSection';
import { GiftsSection } from './components/GiftsSection';
import { FooterSection } from './components/FooterSection';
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

      {/* Portada Hero con acuarela de La Seo (9 de octubre de 2027) */}
      <HeroSection isRevealed={isHeroRevealed} />

      {/* Cuenta atrás justo encima de Nuestra Historia */}
      <CountdownSection />
      <OurStorySection />
      <PreWeddingSection />
      <ScheduleSection />
      <ZaragozaGuideSection />
      <RsvpSection />
      <GiftsSection />
      <FooterSection />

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
