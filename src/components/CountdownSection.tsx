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
    { label: 'Minutos', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Segundos', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="cuenta-atras"
      aria-label="Cuenta atrás para la boda"
      className="relative w-full bg-[#526A7D] px-6 py-20 text-[#FAF4EC] sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.02 }}
        transition={{ duration: 0.65 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="font-body-editorial text-[11px] uppercase tracking-[0.4em] text-[#FAF4EC]/75 sm:text-xs">
          Cuenta atrás
        </p>
        <p className="font-script mt-2 text-4xl font-light text-[#FAF4EC] sm:text-5xl">
          Hasta el {weddingConfig.date.display}
        </p>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center border border-[#FAF4EC]/20 bg-[#FAF4EC]/5 px-4 py-6"
            >
              <span className="font-body-editorial text-4xl font-light tracking-[0.06em] tabular-nums sm:text-5xl">
                {unit.value}
              </span>
              <span className="font-body-editorial mt-2 text-[11px] uppercase tracking-[0.34em] text-[#FAF4EC]/75">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <AddToCalendarButton variant="dark" />
        </div>
      </motion.div>
    </section>
  );
};
