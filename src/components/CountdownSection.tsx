import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { AddToCalendarButton } from './AddToCalendarButton';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const CountdownSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(weddingConfig.date.iso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(weddingConfig.date.iso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: 'Días', value: String(timeLeft.days) },
    { label: 'Horas', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Min', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seg', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="cuenta-atras"
      aria-label="Cuenta atrás para la boda"
      className="relative w-full bg-[#526A7D] px-4 py-14 text-[#FAF4EC] sm:px-6 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.65 }}
        className="mx-auto max-w-2xl text-center"
      >
        <p className="font-body-editorial text-[11px] uppercase tracking-[0.4em] text-[#FAF4EC]/80 sm:text-xs">
          Cuenta atrás
        </p>

        {/* Siempre en una sola fila (4 columnas incluso en móvil) */}
        <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center border border-[#FAF4EC]/22 bg-[#FAF4EC]/6 px-1.5 py-3.5 sm:px-4 sm:py-5"
            >
              <span className="font-body-editorial text-2xl font-light tracking-[0.04em] tabular-nums sm:text-5xl">
                {unit.value}
              </span>
              <span className="font-body-editorial mt-1 text-[9px] uppercase tracking-[0.22em] text-[#FAF4EC]/75 sm:mt-1.5 sm:text-[11px] sm:tracking-[0.32em]">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <AddToCalendarButton variant="dark" />
        </div>
      </motion.div>
    </section>
  );
};
