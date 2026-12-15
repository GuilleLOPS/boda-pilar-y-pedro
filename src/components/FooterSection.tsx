import React from 'react';
import { weddingConfig } from '../config/weddingConfig';

export const FooterSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full border-t border-[#8CA5B8]/25 bg-[#EBF0F4]/65 px-6 py-16 text-center">
      <div className="mx-auto max-w-xl">
        <p className="font-script text-5xl font-light text-[#24313E] sm:text-6xl">
          {weddingConfig.couple.bride}
          <span className="mx-2 text-3xl text-[#9D7B56] sm:text-4xl">&amp;</span>
          {weddingConfig.couple.groom}
        </p>

        <p className="font-body-editorial mt-3 text-xs uppercase tracking-[0.38em] text-[#526A7D]">
          {weddingConfig.date.display} · {weddingConfig.location.city}
        </p>

        <div className="mt-8">
          <button
            type="button"
            onClick={scrollToTop}
            className="cursor-pointer font-body-editorial text-xs uppercase tracking-[0.28em] text-[#526A7D] underline decoration-[#8CA5B8]/60 underline-offset-4 transition hover:text-[#24313E]"
          >
            Volver arriba
          </button>
        </div>
      </div>
    </footer>
  );
};
