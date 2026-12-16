import React, { useMemo, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Check, Footprints, MapPin } from 'lucide-react';

const WALKING_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&origin=Catedral+del+Salvador+La+Seo+Zaragoza&destination=NH+Collection+Gran+Hotel+Calle+Joaquin+Costa+5+Zaragoza&travelmode=walking';

interface Point {
  x: number;
  y: number;
}

/**
 * Trazado fiel a las capturas reales de Zaragoza:
 * La Seo -> giro NW rodeando Plaza de la Seo -> bajada recta SW por C/ Don Jaime I
 * (cruzando C/ Mayor y C/ San Jorge) -> pequeño quiebro en El Coso (Pza. España) ->
 * bajada por C/ Joaquín Costa (paralela a P.º Independencia) hasta NH Collection Gran Hotel.
 */
const ROUTE_POINTS: Point[] = [
  { x: 598, y: 112 }, // Salida junto a La Seo del Salvador
  { x: 576, y: 88 },  // Esquina NW de Plaza de la Seo
  { x: 548, y: 108 }, // Incorporación a C/ Don Jaime I
  { x: 486, y: 168 }, // Cruce con C/ Mayor
  { x: 422, y: 230 }, // Cruce con C/ de San Jorge
  { x: 344, y: 306 }, // Llegada a El Coso (altura Hotel Silken)
  { x: 326, y: 326 }, // Quiebro suave hacia Coso / Pza. España
  { x: 338, y: 346 }, // Enlace hacia C/ de Joaquín Costa
  { x: 274, y: 416 }, // Paseo por C/ Joaquín Costa
  { x: 214, y: 482 }, // Llegada a NH Collection Gran Hotel
];

function buildPolylineMetrics(points: Point[]) {
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  return { segLengths, total };
}

function getPointAtProgress(
  points: Point[],
  segLengths: number[],
  total: number,
  progress: number
): Point {
  const target = Math.max(0, Math.min(1, progress)) * total;
  let acc = 0;
  for (let i = 0; i < segLengths.length; i++) {
    const segLen = segLengths[i];
    if (acc + segLen >= target || i === segLengths.length - 1) {
      const localT = segLen > 0 ? Math.min(1, (target - acc) / segLen) : 0;
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * localT,
        y: points[i].y + (points[i + 1].y - points[i].y) * localT,
      };
    }
    acc += segLen;
  }
  return points[points.length - 1];
}

function getStageLabel(progress: number): string {
  if (progress < 0.08) return 'Salida en Plaza de la Seo · Haz scroll para recorrer el paseo';
  if (progress < 0.42) return 'Bajando por C/ Don Jaime I (cruzando C/ Mayor)';
  if (progress < 0.68) return 'Cruzando C/ de San Jorge hacia El Coso';
  if (progress < 0.96) return 'Por C/ de Joaquín Costa junto a Plaza de los Sitios';
  return '¡Llegada al cóctel en NH Collection Gran Hotel! · 900 m';
}

// Manzanas reales del Casco Antiguo trazadas alrededor de las calles (sin solapar el camino)
const URBAN_BLOCKS: string[] = [
  // Zona norte junto al Pilar / La Lonja
  'M 120 18 L 280 18 L 245 78 L 88 78 Z',
  'M 304 18 L 468 18 L 434 80 L 270 80 Z',
  'M 494 18 L 560 18 L 534 74 L 462 76 Z',
  // Bloque de La Lonja
  'M 578 24 L 656 58 L 626 86 L 566 64 Z',
  // Bloque de La Seo del Salvador (destacado en crema cálida)
  // Se dibuja aparte para darle acento especial
  // Entre Plaza del Pilar / C/ Don Jaime I y C/ Mayor (Oeste)
  'M 46 98 L 228 98 L 194 152 L 24 140 Z',
  'M 252 98 L 418 98 L 382 152 L 220 152 Z',
  'M 444 98 L 526 98 L 472 152 L 408 152 Z',
  // Entre C/ Mayor y C/ de San Jorge (Oeste de Don Jaime I)
  'M 20 166 L 178 168 L 146 226 L 14 214 Z',
  'M 202 168 L 368 168 L 332 226 L 172 226 Z',
  'M 392 168 L 458 168 L 406 220 L 358 222 Z',
  // Entre C/ Mayor y C/ de San Jorge (Este de Don Jaime I)
  'M 504 176 L 598 232 L 552 284 L 452 226 Z',
  'M 618 244 L 748 318 L 708 358 L 574 294 Z',
  // Entre C/ de San Jorge y El Coso (Oeste de Don Jaime I)
  'M 18 240 L 148 246 L 116 306 L 12 292 Z',
  'M 172 246 L 318 246 L 284 306 L 142 306 Z',
  'M 342 246 L 392 246 L 342 294 L 306 296 Z',
  // Entre C/ de San Jorge y El Coso (Este de Don Jaime I)
  'M 436 244 L 538 302 L 486 364 L 366 306 Z',
  'M 556 314 L 686 378 L 648 416 L 508 372 Z',
  // Sur de El Coso / Oeste de Joaquín Costa (Paseo de la Independencia)
  'M 18 328 L 166 346 L 128 408 L 14 392 Z',
  'M 188 348 L 306 348 L 254 408 L 154 408 Z',
  'M 18 416 L 114 426 L 82 498 L 12 486 Z',
  'M 136 426 L 238 426 L 188 492 L 106 496 Z',
  // Sur de El Coso / Este de Joaquín Costa (zona centro / C. Asalto)
  'M 366 360 L 494 402 L 454 468 L 318 414 Z',
  'M 516 408 L 694 452 L 664 504 L 478 474 Z',
  'M 382 464 L 542 504 L 520 516 L 364 516 Z',
];

export const WalkingRouteMap: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const maxProgressRef = useRef(0);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.18', 'end 0.86'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    if (clamped > maxProgressRef.current) {
      maxProgressRef.current = clamped;
      setProgress(clamped);
    }
  });

  const { segLengths, total } = useMemo(
    () => buildPolylineMetrics(ROUTE_POINTS),
    []
  );

  const pathD = useMemo(
    () =>
      ROUTE_POINTS.map(
        (pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`
      ).join(' '),
    []
  );

  const walkerPos = useMemo(
    () => getPointAtProgress(ROUTE_POINTS, segLengths, total, progress),
    [progress, segLengths, total]
  );

  const metersWalked = Math.round(progress * 900);
  const minsWalked = Math.round(progress * 12);
  const isCompleted = progress >= 0.97;

  return (
    <div ref={trackRef} className="relative mx-auto mt-16 h-[205vh] w-full max-w-5xl sm:h-[215vh]">
      <div className="sticky top-4 flex min-h-[calc(100dvh-2rem)] items-center justify-center sm:top-6">
        <div className="w-full border border-[#8CA5B8]/40 bg-[#F5EDE2]/85 p-4 shadow-[0_20px_55px_rgba(36,49,62,0.09)] backdrop-blur-sm sm:p-7">
          {/* Cabecera */}
          <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-body-editorial text-[10px] uppercase tracking-[0.36em] text-[#526A7D] sm:text-[11px]">
                Del altar al cóctel · Zaragoza
              </p>
              <h3 className="font-script mt-0.5 text-3xl font-light text-[#24313E] sm:text-4xl lg:text-[2.45rem]">
                El paseo desde La Seo al Gran Hotel
              </h3>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#9D7B56]/45 bg-[#FAF4EC] px-4 py-1.5 font-body-editorial text-xs uppercase tracking-[0.2em] text-[#24313E]">
              {isCompleted ? (
                <Check className="h-3.5 w-3.5 text-[#526A7D]" strokeWidth={2} />
              ) : (
                <Footprints className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.75} />
              )}
              <span className="tabular-nums">
                {metersWalked} / 900 m · {minsWalked} / 12 min
              </span>
            </div>
          </div>

          {/* Plano editorial SVG calcado del centro real de Zaragoza */}
          <div className="relative mt-4 overflow-hidden border border-[#8CA5B8]/35 bg-[#FAF4EC]">
            <svg
              viewBox="0 0 800 520"
              role="img"
              aria-label="Mapa real de Zaragoza mostrando el recorrido a pie desde La Seo hasta el NH Collection Gran Hotel"
              className="block max-h-[54dvh] w-full select-none object-contain sm:max-h-[58dvh]"
            >
              <defs>
                <radialGradient id="walkerGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#9D7B56" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#9D7B56" stopOpacity="0" />
                </radialGradient>
                <filter id="mapPillShadow" x="-15%" y="-15%" width="130%" height="145%">
                  <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#24313E"
                    floodOpacity="0.14"
                  />
                </filter>
              </defs>

              {/* Fondo calles */}
              <rect width="800" height="520" fill="#FAF4EC" />

              {/* Río Ebro arriba a la derecha */}
              <path
                d="M 555 -10 Q 675 45 815 112 L 815 -10 Z"
                fill="#8CA5B8"
                fillOpacity="0.28"
              />
              <path
                d="M 555 -10 Q 675 45 815 112"
                fill="none"
                stroke="#8CA5B8"
                strokeOpacity="0.55"
                strokeWidth="2"
              />

              {/* Manzanas del Casco Antiguo */}
              <g fill="#EFE6D8" stroke="#E2D6C3" strokeWidth="1" strokeLinejoin="round">
                {URBAN_BLOCKS.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>

              {/* Silueta destacada de La Seo del Salvador */}
              <path
                d="M 594 84 L 664 108 L 642 160 L 570 132 Z"
                fill="#E8DAC3"
                stroke="#C5AE8A"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              {/* Parque verde suave de Plaza de los Sitios (junto al Gran Hotel) */}
              <path
                d="M 278 440 L 348 472 L 324 516 L 236 516 Z"
                fill="#D7E3D7"
                stroke="#B9CCB9"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />

              {/* Trazado suave de calles clave */}
              <g fill="none" stroke="#D7CBB8" strokeWidth="1.6" strokeOpacity="0.85">
                {/* Cl. Mayor */}
                <line x1="224" y1="62" x2="686" y2="278" />
                {/* C. de San Jorge */}
                <line x1="164" y1="138" x2="636" y2="366" />
                {/* C. del Coso */}
                <path d="M 12 222 Q 250 288 338 332 Q 490 388 784 328" strokeWidth="2.4" />
                {/* P.º de la Independencia */}
                <line x1="126" y1="516" x2="316" y2="334" strokeWidth="2.6" />
                {/* C. Asalto */}
                <line x1="538" y1="472" x2="774" y2="496" />
              </g>

              {/* Etiquetas reales del callejero (de tus capturas) */}
              <g
                fill="#61788B"
                fontFamily="'Cormorant Infant', Georgia, serif"
                fontSize="11"
                letterSpacing="1.8"
              >
                <text x="694" y="34" fill="#526A7D" fontWeight="600">
                  RÍO EBRO
                </text>
                <text x="582" y="42" fontSize="10">
                  La Lonja
                </text>
                <text x="165" y="128" fontSize="12" letterSpacing="3">
                  CASCO ANTIGUO
                </text>
                <text x="562" y="198" transform="rotate(24 562 198)" fontSize="10.5">
                  Cl. Mayor
                </text>
                <text x="488" y="280" transform="rotate(25 488 280)" fontSize="10.5">
                  C. de San Jorge
                </text>
                <text x="556" y="352" transform="rotate(-10 556 352)" fontSize="11">
                  C. del Coso
                </text>
                <text x="415" y="218" transform="rotate(-44 415 218)" fontSize="10.5" fill="#7D6243">
                  C. Don Jaime I
                </text>
                <text x="108" y="424" transform="rotate(-45 108 424)" fontSize="10.5">
                  P.º Independencia
                </text>
                <text x="292" y="492" fontSize="9.5" fill="#5C755E">
                  Pza. Sitios
                </text>
              </g>

              {/* Guía base sutil del recorrido real */}
              <path
                d={pathD}
                fill="none"
                stroke="#8CA5B8"
                strokeOpacity="0.38"
                strokeWidth="4"
                strokeDasharray="6 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Camino que se va dibujando al hacer scroll y se queda guardado */}
              <path
                d={pathD}
                fill="none"
                stroke="#9D7B56"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={total}
                strokeDashoffset={total * (1 - progress)}
              />

              {/* Hito de origen: La Seo */}
              <g transform="translate(598, 112)">
                <circle r="13" fill="#526A7D" fillOpacity="0.18" />
                <circle r="7" fill="#526A7D" stroke="#FAF4EC" strokeWidth="2.5" />
                <g transform="translate(14, -14)" filter="url(#mapPillShadow)">
                  <rect
                    x="0"
                    y="0"
                    width="148"
                    height="30"
                    rx="15"
                    fill="#FAF4EC"
                    stroke="#8CA5B8"
                    strokeOpacity="0.7"
                  />
                  <text
                    x="74"
                    y="19"
                    textAnchor="middle"
                    fill="#24313E"
                    fontFamily="'Cormorant Infant', Georgia, serif"
                    fontSize="12.5"
                    fontWeight="600"
                  >
                    La Seo · 13:00 h
                  </text>
                </g>
              </g>

              {/* Hito de destino: NH Collection Gran Hotel */}
              <g transform="translate(214, 482)">
                <circle
                  r={isCompleted ? 17 : 13}
                  fill="#9D7B56"
                  fillOpacity={isCompleted ? 0.3 : 0.18}
                />
                <circle r="7.5" fill="#9D7B56" stroke="#FAF4EC" strokeWidth="2.5" />
                <g transform="translate(-168, -15)" filter="url(#mapPillShadow)">
                  <rect
                    x="0"
                    y="0"
                    width="154"
                    height="30"
                    rx="15"
                    fill="#FAF4EC"
                    stroke="#9D7B56"
                    strokeOpacity="0.75"
                  />
                  <text
                    x="77"
                    y="19"
                    textAnchor="middle"
                    fill="#24313E"
                    fontFamily="'Cormorant Infant', Georgia, serif"
                    fontSize="12.5"
                    fontWeight="600"
                  >
                    Gran Hotel · 14:30 h
                  </text>
                </g>
              </g>

              {/* Marcador vivo sincronizado con el scroll */}
              <g transform={`translate(${walkerPos.x}, ${walkerPos.y})`}>
                <circle r="16" fill="url(#walkerGlow)" />
                <circle
                  r="6"
                  fill="#FAF4EC"
                  stroke="#526A7D"
                  strokeWidth="2.8"
                />
              </g>
            </svg>
          </div>

          {/* Barra de progreso del tramo + botón Google Maps */}
          <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="w-full sm:w-auto sm:flex-1">
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#8CA5B8]/25">
                <div
                  className="h-full rounded-full bg-[#9D7B56] transition-[width] duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <p className="mt-1.5 font-body-editorial text-sm italic text-[#526A7D]">
                {getStageLabel(progress)}
              </p>
            </div>

            <a
              href={WALKING_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-5 py-2 font-body-editorial text-xs uppercase tracking-[0.22em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#EBF0F4]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.75} />
              <span>Abrir ruta en Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
