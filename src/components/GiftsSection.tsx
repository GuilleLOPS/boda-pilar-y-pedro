import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Gift } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export const GiftsSection: React.FC = () => {
  const { gifts } = weddingConfig;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(gifts.iban.replace(/\s+/g, ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback silencioso si el navegador restringe clipboard
    }
  };

  return (
    <section
      id="regalos"
      aria-labelledby="regalos-title"
      className="relative w-full bg-[#FAF4EC] px-6 py-20 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-xl text-center"
      >
        <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#8CA5B8]/50 bg-[#EBF0F4]/60 text-[#526A7D]">
          <Gift className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.5} />
        </div>

        <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
          {gifts.eyebrow}
        </p>

        <h2
          id="regalos-title"
          className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
        >
          {gifts.title}
        </h2>

        <p className="font-body-editorial mt-5 text-lg leading-relaxed text-[#384959] sm:text-xl">
          {gifts.message}
        </p>

        <div className="mt-8 border border-[#8CA5B8]/35 bg-[#F5EDE2]/60 px-6 py-6">
          <p className="font-body-editorial text-xs uppercase tracking-[0.28em] text-[#526A7D]">
            Titulares: {gifts.holder}
          </p>
          <p className="font-body-editorial mt-2 text-lg tracking-[0.12em] text-[#24313E] sm:text-xl">
            {gifts.iban}
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-5 py-2 font-body-editorial text-xs uppercase tracking-[0.26em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#EBF0F4]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#526A7D]" />
                <span>IBAN copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#9D7B56]" />
                <span>Copiar número de cuenta</span>
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  );
};
