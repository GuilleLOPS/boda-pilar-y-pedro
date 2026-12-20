import React, { useEffect, useRef, useState } from 'react';
import { Calendar, CalendarPlus, ChevronDown } from 'lucide-react';

interface AddToCalendarButtonProps {
  variant?: 'dark' | 'light';
}

const EVENT_TITLE = 'Boda de Pilar y Pedro';
const EVENT_LOCATION =
  'Catedral del Salvador (La Seo) y NH Collection Gran Hotel, Zaragoza';
const EVENT_DETAILS =
  'Ceremonia religiosa a las 13:00 en La Seo (Plaza de la Seo, 4). Cóctel, banquete y fiesta en NH Collection Gran Hotel (Calle de Joaquín Costa, 5), Zaragoza.';
// Sábado 9 de octubre de 2027, 13:00 a 00:00 CEST (UTC+2 -> 11:00Z a 22:00Z)
const START_UTC = '20271009T110000Z';
const END_UTC = '20271009T220000Z';

function buildGoogleCalendarUrl(): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: EVENT_TITLE,
    dates: `${START_UTC}/${END_UTC}`,
    location: EVENT_LOCATION,
    details: EVENT_DETAILS,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadAppleIcs(): void {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Boda Pilar y Pedro//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:boda-pilar-y-pedro-20271009@zaragoza',
    `DTSTAMP:20261215T120000Z`,
    `DTSTART:${START_UTC}`,
    `DTEND:${END_UTC}`,
    `SUMMARY:${EVENT_TITLE}`,
    `LOCATION:${EVENT_LOCATION}`,
    `DESCRIPTION:${EVENT_DETAILS}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'boda-pilar-y-pedro.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Botón desplegable para guardar la fecha de la boda en Apple Calendar (.ics)
 * o Google Calendar con un toque.
 */
export const AddToCalendarButton: React.FC<AddToCalendarButtonProps> = ({
  variant = 'dark',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const buttonClasses =
    variant === 'dark'
      ? 'border-[#FAF4EC]/40 bg-[#FAF4EC]/10 text-[#FAF4EC] hover:border-[#FAF4EC]/75 hover:bg-[#FAF4EC]/18'
      : 'border-[#526A7D]/45 bg-[#FAF4EC] text-[#24313E] hover:border-[#526A7D] hover:bg-[#EBF0F4]';

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-body-editorial text-[10px] uppercase tracking-[0.22em] transition sm:text-[11px] ${buttonClasses}`}
      >
        <CalendarPlus className="h-3 w-3" strokeWidth={1.6} />
        <span>Añadir al calendario</span>
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-1/2 z-30 mt-2.5 w-60 -translate-x-1/2 border border-[#8CA5B8]/40 bg-[#FAF4EC] py-1.5 text-[#24313E] shadow-[0_16px_38px_rgba(24,36,48,0.24)]"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              downloadAppleIcs();
              setOpen(false);
            }}
            className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left font-body-editorial text-base transition hover:bg-[#EBF0F4]"
          >
            <Calendar className="h-4 w-4 text-[#526A7D]" strokeWidth={1.6} />
            <span>Apple Calendar</span>
          </button>

          <a
            role="menuitem"
            href={buildGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-left font-body-editorial text-base transition hover:bg-[#EBF0F4]"
          >
            <Calendar className="h-4 w-4 text-[#9D7B56]" strokeWidth={1.6} />
            <span>Google Calendar</span>
          </a>
        </div>
      )}
    </div>
  );
};
