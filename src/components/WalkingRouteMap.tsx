import React, { useEffect, useMemo, useRef } from 'react';
import { MapPin } from 'lucide-react';
import {
  BUILDINGS_PATH,
  LANDMARK_COORDS,
  LANDMARK_PATHS,
  MAIN_ROUTE_POINTS,
  MAP_VIEWBOX,
  PARK_PATH,
  PARK_WALKWAYS_PATH,
  PEDESTRIAN_ZONES_PATH,
  ROADS_MAJOR_PATH,
  ROADS_MEDIUM_PATH,
  ROADS_MINOR_PATH,
  ROADS_PEDESTRIAN_PATH,
  WATER_PATH,
  type MapPoint,
} from '../data/zaragozaMapData';

const WALKING_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&origin=Catedral+del+Salvador+La+Seo+Zaragoza&destination=NH+Collection+Gran+Hotel+Calle+Joaquin+Costa+5+Zaragoza&travelmode=walking';

const STEP_DOT_COUNT = 26;

interface PolylineMetrics {
  segLengths: number[];
  total: number;
}

function buildPolylineMetrics(points: MapPoint[]): PolylineMetrics {
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const len = Math.hypot(
      points[i + 1].x - points[i].x,
      points[i + 1].y - points[i].y
    );
    segLengths.push(len);
    total += len;
  }
  return { segLengths, total };
}

function getPointAtProgress(
  points: MapPoint[],
  metrics: PolylineMetrics,
  progress: number
): MapPoint {
  if (points.length === 0) return { x: 0, y: 0 };
  const target = Math.max(0, Math.min(1, progress)) * metrics.total;
  let acc = 0;
  for (let i = 0; i < metrics.segLengths.length; i++) {
    const segLen = metrics.segLengths[i];
    if (acc + segLen >= target || i === metrics.segLengths.length - 1) {
      const t = segLen > 0 ? Math.min(1, (target - acc) / segLen) : 0;
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * t,
        y: points[i].y + (points[i + 1].y - points[i].y) * t,
      };
    }
    acc += segLen;
  }
  return points[points.length - 1];
}

function toPathD(points: MapPoint[]): string {
  return points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
}

const labelHaloStyle: React.CSSProperties = {
  paintOrder: 'stroke',
  pointerEvents: 'none',
};

/**
 * Base cartográfica estática de Zaragoza (1.543 edificios reales + red viaria + etiquetas).
 * Memorizada para que React no vuelva a reconciliarla nunca tras el montaje inicial.
 * Usa `paint-order: stroke` nativo en vez de filtros SVG pesados para fluidez a 60 fps.
 */
const ZaragozaStaticBase = React.memo(() => (
  <>
    <rect width={MAP_VIEWBOX.width} height={MAP_VIEWBOX.height} fill="#F7F3EC" />

    {/* Zonas peatonales y plazas históricas */}
    <path d={PEDESTRIAN_ZONES_PATH} fill="#F2E6CB" fillOpacity="0.88" />

    {/* Parques verdes */}
    <path d={PARK_PATH} fill="#CFE2CE" stroke="#B7CEB6" strokeWidth="0.6" />
    <path
      d={PARK_WALKWAYS_PATH}
      fill="none"
      stroke="#EDF3EC"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Río Ebro y fuentes */}
    <path d={WATER_PATH} fill="#9BC0D6" stroke="#85AEC7" strokeWidth="0.8" />

    {/* Edificios reales del centro de Zaragoza */}
    <path
      d={BUILDINGS_PATH}
      fill="#E8E1D4"
      stroke="#D6CCB9"
      strokeWidth="0.55"
      strokeLinejoin="round"
    />

    {/* Edificios emblemáticos resaltados */}
    {LANDMARK_PATHS.laLonja && (
      <path
        d={LANDMARK_PATHS.laLonja}
        fill="#DFCFAF"
        stroke="#AE9268"
        strokeWidth="1.2"
      />
    )}
    {LANDMARK_PATHS.laSeo && (
      <path
        d={LANDMARK_PATHS.laSeo}
        fill="#E0CBA8"
        stroke="#9D7B56"
        strokeWidth="1.5"
      />
    )}
    {LANDMARK_PATHS.granHotel && (
      <path
        d={LANDMARK_PATHS.granHotel}
        fill="#E4CEC4"
        stroke="#A87260"
        strokeWidth="1.4"
      />
    )}

    {/* Red viaria real con doble pasada */}
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={ROADS_PEDESTRIAN_PATH} stroke="#FAF7F1" strokeWidth="2.6" />
      <path d={ROADS_MINOR_PATH} stroke="#DED7CB" strokeWidth="4.6" />
      <path d={ROADS_MINOR_PATH} stroke="#FFFFFF" strokeWidth="3.2" />
      <path d={ROADS_MEDIUM_PATH} stroke="#D4CCC0" strokeWidth="7.4" />
      <path d={ROADS_MEDIUM_PATH} stroke="#FFFFFF" strokeWidth="5.4" />
      <path d={ROADS_MAJOR_PATH} stroke="#C7BEB1" strokeWidth="10.8" />
      <path d={ROADS_MAJOR_PATH} stroke="#FFFFFF" strokeWidth="8.2" />
    </g>

    {/* Etiquetas del callejero con halo vectorial ligero */}
    <g
      fontFamily="'Cormorant Infant', Georgia, serif"
      fill="#4C5D6C"
      stroke="#FAF4EC"
      strokeWidth="3.2"
      strokeLinejoin="round"
      style={labelHaloStyle}
    >
      <text
        x={LANDMARK_COORDS.cascoAntiguo.x}
        y={LANDMARK_COORDS.cascoAntiguo.y}
        textAnchor="middle"
        fontSize="16"
        fontWeight="600"
        letterSpacing="3.2"
        fill="#2C3D4D"
        strokeWidth="3.6"
      >
        CASCO ANTIGUO
      </text>

      <text
        x="706"
        y="14"
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="1.6"
        fill="#406E8B"
      >
        RÍO EBRO
      </text>

      <text
        x={LANDMARK_COORDS.laLonja.x - 10}
        y={LANDMARK_COORDS.laLonja.y - 16}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="#6E583D"
      >
        La Lonja
      </text>

      <text
        x={LANDMARK_COORDS.donJaime.x - 24}
        y={LANDMARK_COORDS.donJaime.y}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="#21447A"
        transform={`rotate(-59 ${LANDMARK_COORDS.donJaime.x - 24} ${LANDMARK_COORDS.donJaime.y})`}
      >
        C. Don Jaime I
      </text>

      <text
        x={LANDMARK_COORDS.mayor.x}
        y={LANDMARK_COORDS.mayor.y}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        transform={`rotate(35 ${LANDMARK_COORDS.mayor.x} ${LANDMARK_COORDS.mayor.y})`}
      >
        Cl. Mayor
      </text>

      <text
        x={LANDMARK_COORDS.sanJorge.x + 14}
        y={LANDMARK_COORDS.sanJorge.y + 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        transform={`rotate(34 ${LANDMARK_COORDS.sanJorge.x + 14} ${LANDMARK_COORDS.sanJorge.y + 4})`}
      >
        C. de San Jorge
      </text>

      <text
        x={LANDMARK_COORDS.coso.x + 18}
        y={LANDMARK_COORDS.coso.y + 4}
        textAnchor="middle"
        fontSize="12.5"
        fontWeight="600"
        transform={`rotate(-55 ${LANDMARK_COORDS.coso.x + 18} ${LANDMARK_COORDS.coso.y + 4})`}
      >
        C. del Coso
      </text>

      <text
        x={LANDMARK_COORDS.independencia.x - 42}
        y={LANDMARK_COORDS.independencia.y + 20}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        transform={`rotate(-51 ${LANDMARK_COORDS.independencia.x - 42} ${LANDMARK_COORDS.independencia.y + 20})`}
      >
        P.º Independencia
      </text>

      <text
        x={LANDMARK_COORDS.asalto.x}
        y={LANDMARK_COORDS.asalto.y + 8}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        transform={`rotate(8 ${LANDMARK_COORDS.asalto.x} ${LANDMARK_COORDS.asalto.y + 8})`}
      >
        C. Asalto
      </text>

      <text
        x={LANDMARK_COORDS.plazaSitios.x}
        y={LANDMARK_COORDS.plazaSitios.y + 46}
        textAnchor="middle"
        fontSize="11.5"
        fontWeight="600"
        fill="#4B6E4E"
      >
        Plaza de los Sitios
      </text>
    </g>
  </>
));

ZaragozaStaticBase.displayName = 'ZaragozaStaticBase';

export const WalkingRouteMap: React.FC = () => {
  const mapBoxRef = useRef<HTMLDivElement | null>(null);
  const activeLineRef = useRef<SVGPathElement | null>(null);
  const walkerRef = useRef<SVGGElement | null>(null);
  const destHaloRef = useRef<SVGCircleElement | null>(null);
  const dotRefs = useRef<Array<SVGCircleElement | null>>([]);
  const dotActiveStateRef = useRef<boolean[]>(
    Array.from({ length: STEP_DOT_COUNT }, () => false)
  );
  const maxProgressRef = useRef(0);
  const destCompletedRef = useRef(false);

  const mainMetrics = useMemo(() => buildPolylineMetrics(MAIN_ROUTE_POINTS), []);
  const mainPathD = useMemo(() => toPathD(MAIN_ROUTE_POINTS), []);

  const stepDots = useMemo(() => {
    const dots: Array<{ x: number; y: number; threshold: number }> = [];
    for (let i = 1; i <= STEP_DOT_COUNT; i++) {
      const threshold = i / (STEP_DOT_COUNT + 1);
      const pt = getPointAtProgress(MAIN_ROUTE_POINTS, mainMetrics, threshold);
      dots.push({ x: pt.x, y: pt.y, threshold });
    }
    return dots;
  }, [mainMetrics]);

  // Actualización directa sobre el DOM del SVG dentro de rAF:
  // cero bloqueo sticky y cero re-renderizados de React al hacer scroll.
  useEffect(() => {
    let rafId: number | null = null;

    const applyProgress = (p: number) => {
      if (activeLineRef.current) {
        activeLineRef.current.style.strokeDashoffset = `${mainMetrics.total * (1 - p)}`;
      }

      const pt = getPointAtProgress(MAIN_ROUTE_POINTS, mainMetrics, p);
      if (walkerRef.current) {
        walkerRef.current.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
        );
      }

      for (let i = 0; i < stepDots.length; i++) {
        const shouldBeActive = p >= stepDots[i].threshold - 0.012;
        if (shouldBeActive !== dotActiveStateRef.current[i]) {
          dotActiveStateRef.current[i] = shouldBeActive;
          const el = dotRefs.current[i];
          if (el) {
            el.setAttribute('r', shouldBeActive ? '5.6' : '4.2');
            el.setAttribute('fill', shouldBeActive ? '#35598F' : '#FAF4EC');
            el.setAttribute('stroke', shouldBeActive ? '#172E52' : '#8CA5B8');
            el.setAttribute('stroke-width', shouldBeActive ? '2' : '1.3');
            el.setAttribute('fill-opacity', shouldBeActive ? '1' : '0.72');
          }
        }
      }

      const completed = p >= 0.97;
      if (completed !== destCompletedRef.current) {
        destCompletedRef.current = completed;
        if (destHaloRef.current) {
          destHaloRef.current.setAttribute('r', completed ? '20' : '13');
          destHaloRef.current.setAttribute(
            'fill-opacity',
            completed ? '0.28' : '0.16'
          );
        }
      }
    };

    const measure = () => {
      rafId = null;
      const el = mapBoxRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Empieza a dibujarse cuando entra el mapa por abajo y se completa al quedar centrado
      const startTop = vh * 0.82;
      const endTop = Math.max(vh * 0.12, (vh - rect.height) * 0.45);
      const distance = Math.max(120, startTop - endTop);
      const raw = Math.max(0, Math.min(1, (startTop - rect.top) / distance));

      if (raw > maxProgressRef.current) {
        maxProgressRef.current = raw;
        applyProgress(raw);
      }
    };

    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(measure);
    };

    applyProgress(0);
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    scheduleMeasure();

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [mainMetrics, stepDots]);

  const startPoint = MAIN_ROUTE_POINTS[0] ?? { x: 0, y: 0 };

  return (
    <div className="relative mx-auto mt-16 w-full max-w-4xl">
      <div className="border border-[#8CA5B8]/35 bg-[#F5EDE2]/85 p-4 shadow-[0_18px_48px_rgba(36,49,62,0.08)] sm:p-7">
        {/* Cabecera minimalista */}
        <div className="text-center">
          <p className="font-body-editorial text-[10px] uppercase tracking-[0.34em] text-[#526A7D] sm:text-[11px]">
            Del altar al cóctel · Zaragoza
          </p>
          <h3 className="font-script mt-1 text-3xl font-light text-[#24313E] sm:text-4xl lg:text-[2.65rem]">
            El paseo desde La Seo al Gran Hotel
          </h3>
        </div>

        {/* Plano cartográfico real sin bloqueo de scroll */}
        <div
          ref={mapBoxRef}
          className="relative mx-auto mt-5 w-full max-w-[640px] overflow-hidden border border-[#8CA5B8]/35 bg-[#F7F3EC]"
        >
          <svg
            viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
            role="img"
            aria-label="Mapa real de Zaragoza mostrando el recorrido a pie desde La Seo hasta el NH Collection Gran Hotel"
            className="block aspect-[760/820] w-full select-none"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <radialGradient id="walkerGlowReal" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#35598F" stopOpacity="0.46" />
                <stop offset="100%" stopColor="#35598F" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ZaragozaStaticBase />

            {/* Guía base del recorrido principal */}
            <path
              d={mainPathD}
              fill="none"
              stroke="#35598F"
              strokeOpacity="0.16"
              strokeWidth="9.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={mainPathD}
              fill="none"
              stroke="#35598F"
              strokeOpacity="0.28"
              strokeWidth="3.2"
              strokeDasharray="6 7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Trazo animado controlado directamente por ref */}
            <path
              ref={activeLineRef}
              d={mainPathD}
              fill="none"
              stroke="#21447A"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={mainMetrics.total}
              strokeDashoffset={mainMetrics.total}
              strokeOpacity="0.35"
            />

            {/* Puntos paso a paso que se encienden al bajar */}
            <g>
              {stepDots.map((dot, idx) => (
                <circle
                  key={idx}
                  ref={(node) => {
                    dotRefs.current[idx] = node;
                  }}
                  cx={dot.x}
                  cy={dot.y}
                  r="4.2"
                  fill="#FAF4EC"
                  stroke="#8CA5B8"
                  strokeWidth="1.3"
                  fillOpacity="0.72"
                />
              ))}
            </g>

            {/* Marcador origen: La Seo */}
            <g
              transform={`translate(${LANDMARK_COORDS.laSeo.x}, ${LANDMARK_COORDS.laSeo.y})`}
            >
              <circle r="13" fill="#21447A" fillOpacity="0.16" />
              <circle
                r="7.5"
                fill="#FFFFFF"
                stroke="#24313E"
                strokeWidth="2.6"
              />
              <g transform="translate(-8, 18)">
                <rect
                  x="-62"
                  y="2"
                  width="174"
                  height="30"
                  rx="15"
                  fill="#24313E"
                  fillOpacity="0.1"
                />
                <rect
                  x="-62"
                  y="0"
                  width="174"
                  height="30"
                  rx="15"
                  fill="#FAF4EC"
                  stroke="#526A7D"
                  strokeWidth="1.2"
                />
                <text
                  x="25"
                  y="19.5"
                  textAnchor="middle"
                  fill="#24313E"
                  fontFamily="'Cormorant Infant', Georgia, serif"
                  fontSize="13.5"
                  fontWeight="600"
                >
                  La Seo · 13:00 h
                </text>
              </g>
            </g>

            {/* Marcador destino: NH Collection Gran Hotel */}
            <g
              transform={`translate(${LANDMARK_COORDS.granHotel.x}, ${LANDMARK_COORDS.granHotel.y})`}
            >
              <circle
                ref={destHaloRef}
                r="13"
                fill="#9D7B56"
                fillOpacity="0.16"
              />
              <circle
                r="9"
                fill="#B65341"
                stroke="#FFFFFF"
                strokeWidth="2.6"
              />
              <circle r="3" fill="#FFFFFF" />
              <g transform="translate(18, -28)">
                <rect
                  x="0"
                  y="2"
                  width="184"
                  height="32"
                  rx="16"
                  fill="#24313E"
                  fillOpacity="0.1"
                />
                <rect
                  x="0"
                  y="0"
                  width="184"
                  height="32"
                  rx="16"
                  fill="#FAF4EC"
                  stroke="#9D7B56"
                  strokeWidth="1.3"
                />
                <text
                  x="92"
                  y="20.5"
                  textAnchor="middle"
                  fill="#24313E"
                  fontFamily="'Cormorant Infant', Georgia, serif"
                  fontSize="13.5"
                  fontWeight="600"
                >
                  Gran Hotel · 14:30 h
                </text>
              </g>
            </g>

            {/* Pin animado que recorre el camino */}
            <g
              ref={walkerRef}
              transform={`translate(${startPoint.x.toFixed(1)}, ${startPoint.y.toFixed(1)})`}
            >
              <circle r="19" fill="url(#walkerGlowReal)" />
              <circle
                r="7.5"
                fill="#FAF4EC"
                stroke="#21447A"
                strokeWidth="3.2"
              />
            </g>
          </svg>
        </div>

        {/* Único enlace inferior */}
        <div className="mt-5 text-center">
          <a
            href={WALKING_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-5 py-2 font-body-editorial text-[11px] uppercase tracking-[0.22em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#EBF0F4]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#35598F]" strokeWidth={1.8} />
            <span>Abrir en Google Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
};
