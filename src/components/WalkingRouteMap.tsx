import React from 'react';
import { motion } from 'framer-motion';
import { Footprints, MapPin } from 'lucide-react';

const WALKING_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&origin=Catedral+del+Salvador+La+Seo+Zaragoza&destination=NH+Collection+Gran+Hotel+Calle+Joaquin+Costa+5+Zaragoza&travelmode=walking';

// Trazado real aproximado: Plaza de la Seo -> C/ Don Jaime I -> Coso / Pza. España -> C/ Joaquín Costa (Gran Hotel)
const WALK_PATH_D =
  'M 492 104 L 462 94 L 404 156 L 340 222 L 292 272 L 244 314 L 198 358';

const CITY_BLOCKS = [
  'M 22 68 L 132 58 L 144 128 L 32 138 Z',
  'M 158 56 L 315 44 L 325 112 L 166 124 Z',
  'M 342 48 L 444 44 L 448 92 L 350 104 Z',
  'M 48 158 L 196 146 L 208 214 L 58 228 Z',
  'M 222 144 L 368 132 L 380 198 L 234 210 Z',
  'M 412 162 L 548 148 L 566 218 L 424 232 Z',
  'M 54 248 L 204 234 L 216 292 L 66 308 Z',
  'M 248 226 L 382 214 L 392 278 L 260 288 Z',
  'M 418 248 L 574 234 L 588 310 L 430 322 Z',
  'M 68 326 L 168 316 L 178 386 L 78 394 Z',
  'M 242 328 L 372 316 L 384 388 L 254 398 Z',
  'M 404 338 L 562 326 L 574 392 L 414 402 Z',
];

/**
 * Mapa editorial ilustrado del Casco Antiguo de Zaragoza que anima el paseo real
 * de 12 minutos (900 m) caminando desde La Seo hasta el NH Collection Gran Hotel.
 */
export const WalkingRouteMap: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-16 max-w-2xl border border-[#8CA5B8]/35 bg-[#F5EDE2]/60 p-6 shadow-[0_14px_40px_rgba(36,49,62,0.06)] sm:p-8"
    >
      {/* Cabecera */}
      <div className="text-center">
        <p className="font-body-editorial text-[10px] uppercase tracking-[0.36em] text-[#526A7D] sm:text-[11px]">
          Del altar al cóctel
        </p>
        <h3 className="font-script mt-1.5 text-4xl font-light text-[#24313E] sm:text-5xl">
          Un paseo por el centro histórico
        </h3>
        <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#9D7B56]/40 bg-[#FAF4EC] px-4 py-1 font-body-editorial text-xs uppercase tracking-[0.22em] text-[#526A7D]">
          <Footprints className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.75} />
          <span>12 min caminando · 900 m</span>
        </div>
      </div>

      {/* Plano editorial SVG con ruta animada */}
      <div className="relative mt-6 overflow-hidden border border-[#8CA5B8]/30 bg-[#FAF4EC]">
        <svg
          viewBox="0 0 640 420"
          role="img"
          aria-label="Mapa animado del recorrido a pie desde La Seo hasta el Gran Hotel de Zaragoza (12 minutos, 900 metros)"
          className="block h-auto w-full select-none"
        >
          <defs>
            <radialGradient id="routeHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#9D7B56" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#9D7B56" stopOpacity="0" />
            </radialGradient>
            <filter id="pillShadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="3"
                floodColor="#24313E"
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          {/* Fondo papel marfil */}
          <rect width="640" height="420" fill="#FAF4EC" />

          {/* Río Ebro en la parte superior derecha */}
          <path
            d="M 435 -10 Q 525 32 655 58 L 655 -10 Z"
            fill="#8CA5B8"
            fillOpacity="0.24"
          />
          <path
            d="M 435 -10 Q 525 32 655 58"
            fill="none"
            stroke="#8CA5B8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          {/* Puente de Piedra */}
          <line
            x1="498"
            y1="4"
            x2="518"
            y2="46"
            stroke="#C8B9A6"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Manzanas del Casco Antiguo */}
          <g fill="#EFE6D8" stroke="#E4D9C8" strokeWidth="1" strokeLinejoin="round">
            {CITY_BLOCKS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>

          {/* Trazado sutil de calles principales (El Coso y P.º Independencia) */}
          <path
            d="M 24 238 Q 290 218 595 232"
            fill="none"
            stroke="#DED2C1"
            strokeWidth="2.2"
          />
          <path
            d="M 62 396 L 245 314"
            fill="none"
            stroke="#DED2C1"
            strokeWidth="2.5"
          />

          {/* Etiquetas cartográficas discretas */}
          <g
            fill="#6E8598"
            fontFamily="'Cormorant Infant', Georgia, serif"
            fontSize="10"
            letterSpacing="2.4"
          >
            <text x="530" y="22">
              RÍO EBRO
            </text>
            <text x="218" y="34">
              BASÍLICA DEL PILAR
            </text>
            <text x="86" y="196">
              CASCO ANTIGUO
            </text>
            <text x="454" y="218">
              EL COSO
            </text>
            <text x="68" y="354" transform="rotate(-24 68 354)">
              P.º INDEPENDENCIA
            </text>
          </g>

          {/* Guía base punteada del recorrido */}
          <path
            d={WALK_PATH_D}
            fill="none"
            stroke="#8CA5B8"
            strokeOpacity="0.4"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Trazado animado champagne-dorado al entrar en pantalla */}
          <motion.path
            id="walk-route"
            d={WALK_PATH_D}
            fill="none"
            stroke="#9D7B56"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Marcador móvil animado recorriendo la ruta real en bucle */}
          <g>
            <circle r="15" fill="url(#routeHalo)">
              <animateMotion dur="5.2s" repeatCount="indefinite" path={WALK_PATH_D} />
            </circle>
            <circle
              r="5.5"
              fill="#FAF4EC"
              stroke="#526A7D"
              strokeWidth="2.5"
            >
              <animateMotion dur="5.2s" repeatCount="indefinite" path={WALK_PATH_D} />
            </circle>
          </g>

          {/* Hito de origen: La Seo */}
          <g transform="translate(492, 104)">
            <circle r="13" fill="#526A7D" fillOpacity="0.16" />
            <circle r="7" fill="#526A7D" stroke="#FAF4EC" strokeWidth="2.5" />
            <g transform="translate(-52, 18)" filter="url(#pillShadow)">
              <rect
                x="0"
                y="0"
                width="106"
                height="28"
                rx="14"
                fill="#FAF4EC"
                stroke="#8CA5B8"
                strokeOpacity="0.6"
              />
              <text
                x="53"
                y="18"
                textAnchor="middle"
                fill="#24313E"
                fontFamily="'Cormorant Infant', Georgia, serif"
                fontSize="12"
                fontWeight="600"
              >
                La Seo · 13:00
              </text>
            </g>
          </g>

          {/* Hito de destino: Gran Hotel */}
          <g transform="translate(198, 358)">
            <circle r="14" fill="#9D7B56" fillOpacity="0.2" />
            <circle r="7.5" fill="#9D7B56" stroke="#FAF4EC" strokeWidth="2.5" />
            <g transform="translate(-62, 16)" filter="url(#pillShadow)">
              <rect
                x="0"
                y="0"
                width="126"
                height="28"
                rx="14"
                fill="#FAF4EC"
                stroke="#9D7B56"
                strokeOpacity="0.65"
              />
              <text
                x="63"
                y="18"
                textAnchor="middle"
                fill="#24313E"
                fontFamily="'Cormorant Infant', Georgia, serif"
                fontSize="12"
                fontWeight="600"
              >
                Gran Hotel · 14:30
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Acción a Google Maps a pie */}
      <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-body-editorial text-sm italic text-[#526A7D]">
          Por C/ Don Jaime I, El Coso y P.º de la Independencia
        </p>
        <a
          href={WALKING_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-5 py-2 font-body-editorial text-xs uppercase tracking-[0.22em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#EBF0F4]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.75} />
          <span>Abrir ruta a pie en Google Maps</span>
        </a>
      </div>
    </motion.div>
  );
};
