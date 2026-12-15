import React from 'react';

interface WaxSealProps {
  monogram?: string;
  className?: string;
}

/**
 * Sello de lacre blanco perlado / plata con contorno orgánico vertido a mano,
 * aro interior en relieve y monograma P&P grabado.
 */
export const WaxSeal: React.FC<WaxSealProps> = ({
  monogram = 'P&P',
  className = '',
}) => {
  return (
    <div className={`relative select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 180 180"
        className="h-full w-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradiente principal nacarado / blanco perlado */}
          <radialGradient id="pearlWaxBase" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="35%" stopColor="#F5F3EE" />
            <stop offset="72%" stopColor="#E1E0DC" />
            <stop offset="92%" stopColor="#C8CAD0" />
            <stop offset="100%" stopColor="#B2B6BE" />
          </radialGradient>

          {/* Gradiente del cuenco interior hundido */}
          <radialGradient id="pearlWaxInner" cx="55%" cy="58%" r="60%">
            <stop offset="0%" stopColor="#F8F6F2" />
            <stop offset="55%" stopColor="#EAE8E2" />
            <stop offset="88%" stopColor="#D4D5DA" />
            <stop offset="100%" stopColor="#BFC2C9" />
          </radialGradient>

          {/* Bisel plateado sutil para el borde del aro */}
          <linearGradient id="pearlRimBevel" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="48%" stopColor="#D7D8DD" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9EA4AE" stopOpacity="0.85" />
          </linearGradient>

          {/* Brillo especular de cera nacarada */}
          <radialGradient id="pearlSpecular" cx="32%" cy="26%" r="36%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Sombra realista proyectada sobre el sobre */}
          <filter id="sealShadow" x="-25%" y="-25%" width="150%" height="160%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="6.5"
              floodColor="#243747"
              floodOpacity="0.34"
            />
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2"
              floodColor="#1D2E3C"
              floodOpacity="0.22"
            />
          </filter>

          {/* Relieve sutil de cera en el borde */}
          <filter id="waxTexture" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.06"
              numOctaves="2"
              seed="14"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.06 0"
              in="noise"
              result="softNoise"
            />
            <feComposite in="softNoise" in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>

        {/* Contorno orgánico de cera vertida a mano */}
        <g filter="url(#sealShadow)">
          <path
            d="M 91 12
               C 110 11, 128 16, 141 26
               C 155 37, 165 52, 167 71
               C 169 89, 167 109, 158 126
               C 149 144, 134 159, 114 165
               C 96 170, 75 169, 57 161
               C 38 152, 23 138, 17 119
               C 10 99, 11 76, 19 57
               C 27 38, 43 24, 62 17
               C 72 13, 81 12, 91 12 Z"
            fill="url(#pearlWaxBase)"
            stroke="url(#pearlRimBevel)"
            strokeWidth="1.4"
          />

          {/* Segundo reborde orgánico irregular para dar grosor a la cera */}
          <path
            d="M 90 19
               C 108 18, 124 24, 136 33
               C 148 43, 157 57, 159 74
               C 161 91, 158 109, 150 124
               C 141 140, 127 152, 109 157
               C 92 162, 74 161, 58 153
               C 42 145, 30 132, 24 115
               C 18 97, 19 77, 26 60
               C 34 43, 49 30, 66 23
               C 74 20, 82 19, 90 19 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />

          {/* Aro interior estampado */}
          <circle
            cx="90"
            cy="90"
            r="53"
            fill="url(#pearlWaxInner)"
            stroke="#B4B8C2"
            strokeOpacity="0.7"
            strokeWidth="2.2"
          />
          <circle
            cx="90"
            cy="90"
            r="51.2"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.82"
            strokeWidth="1.2"
          />

          {/* Doble filigrana sutil interior */}
          <circle
            cx="90"
            cy="90"
            r="46"
            fill="none"
            stroke="#C5C8D0"
            strokeOpacity="0.55"
            strokeWidth="0.7"
          />

          {/* Brillo nacarado superior izquierdo */}
          <ellipse cx="74" cy="64" rx="44" ry="34" fill="url(#pearlSpecular)" />

          {/* Monograma P&P grabado en relieve */}
          <g transform="translate(90, 93)" textAnchor="middle">
            {/* Sombra superior (hundido/embossed) */}
            <text
              x="-0.8"
              y="-1"
              fill="#8E94A0"
              fillOpacity="0.65"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="35"
              fontWeight="600"
              letterSpacing="2"
            >
              {monogram}
            </text>
            {/* Luz inferior */}
            <text
              x="0.9"
              y="1"
              fill="#FFFFFF"
              fillOpacity="0.92"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="35"
              fontWeight="600"
              letterSpacing="2"
            >
              {monogram}
            </text>
            {/* Trazo principal perlado */}
            <text
              x="0"
              y="0"
              fill="#D9DBD9"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="35"
              fontWeight="600"
              letterSpacing="2"
            >
              {monogram}
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
