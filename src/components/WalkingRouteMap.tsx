import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Footprints, MapPin, Play, RotateCcw } from 'lucide-react';
import {
  ALT_ROUTE_POINTS,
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

const TOTAL_METERS = 900;
const TOTAL_MINUTES = 12;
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

function getStageLabel(progress: number): string {
  if (progress < 0.06) return 'Salida en Plaza de la Seo · Haz scroll para recorrer el paseo';
  if (progress < 0.24) return 'Dejando atrás La Seo hacia C/ de Don Jaime I';
  if (progress < 0.48) return 'Bajando por C/ de Don Jaime I junto a Cl. Mayor';
  if (progress < 0.66) return 'Cruzando C/ de San Jorge hacia El Coso';
  if (progress < 0.96) return 'Por C/ Isaac Peral y C/ Joaquín Costa junto a Plaza de los Sitios';
  return '¡Llegada al cóctel en NH Collection Gran Hotel! · 900 m';
}

export const WalkingRouteMap: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const maxProgressRef = useRef(0);
  const isReplayingRef = useRef(false);
  const replayRafRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [isReplaying, setIsReplaying] = useState(false);

  // Native getBoundingClientRect() scroll tracking — immune to lazy images,
  // dynamic mobile viewports, and cached Framer Motion offsets.
  useEffect(() => {
    let rafId: number | null = null;

    const measure = () => {
      rafId = null;
      const track = trackRef.current;
      if (!track || isReplayingRef.current) return;

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const stickyTravel = Math.max(1, rect.height - vh);
      const leadIn = vh * 0.08;
      const finishDistance = stickyTravel * 0.86 + leadIn;
      const raw = Math.max(0, Math.min(1, (leadIn - rect.top) / finishDistance));

      if (raw > maxProgressRef.current) {
        maxProgressRef.current = raw;
        setProgress(raw);
      }
    };

    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    scheduleMeasure();

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (replayRafRef.current !== null) window.cancelAnimationFrame(replayRafRef.current);
    };
  }, []);

  const handleReplay = useCallback(() => {
    if (replayRafRef.current !== null) {
      window.cancelAnimationFrame(replayRafRef.current);
      replayRafRef.current = null;
    }

    isReplayingRef.current = true;
    setIsReplaying(true);
    setProgress(0);
    const startTime = performance.now();
    const durationMs = 3200;

    const tick = (now: number) => {
      const linearT = Math.min(1, (now - startTime) / durationMs);
      // Smooth ease-in-out cubic
      const eased =
        linearT < 0.5
          ? 4 * linearT * linearT * linearT
          : 1 - Math.pow(-2 * linearT + 2, 3) / 2;

      setProgress(eased);
      if (linearT < 1) {
        replayRafRef.current = window.requestAnimationFrame(tick);
      } else {
        replayRafRef.current = null;
        isReplayingRef.current = false;
        maxProgressRef.current = 1;
        setIsReplaying(false);
        setProgress(1);
      }
    };

    replayRafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const mainMetrics = useMemo(() => buildPolylineMetrics(MAIN_ROUTE_POINTS), []);
  const mainPathD = useMemo(() => toPathD(MAIN_ROUTE_POINTS), []);
  const altPathD = useMemo(() => toPathD(ALT_ROUTE_POINTS), []);

  // Google-Maps-style stepping dots evenly spaced along the real walking polyline
  const stepDots = useMemo(() => {
    const dots: Array<{ x: number; y: number; threshold: number }> = [];
    for (let i = 1; i <= STEP_DOT_COUNT; i++) {
      const threshold = i / (STEP_DOT_COUNT + 1);
      const pt = getPointAtProgress(MAIN_ROUTE_POINTS, mainMetrics, threshold);
      dots.push({ x: pt.x, y: pt.y, threshold });
    }
    return dots;
  }, [mainMetrics]);

  const walkerPos = useMemo(
    () => getPointAtProgress(MAIN_ROUTE_POINTS, mainMetrics, progress),
    [mainMetrics, progress]
  );

  const metersWalked = Math.round(progress * TOTAL_METERS);
  const minsWalked = Math.round(progress * TOTAL_MINUTES);
  const isCompleted = progress >= 0.97;
  const pct = Math.round(progress * 100);

  return (
    <div
      ref={trackRef}
      className="relative mx-auto mt-16 h-[250vh] w-full max-w-6xl sm:h-[265vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center py-2.5 supports-[height:100svh]:h-[100svh] sm:py-5">
        <div className="mx-auto w-full border border-[#8CA5B8]/40 bg-[#F5EDE2]/95 p-3 shadow-[0_22px_58px_rgba(36,49,62,0.11)] sm:p-5 lg:grid lg:w-fit lg:max-w-full lg:grid-cols-[300px_auto] lg:items-center lg:gap-8 lg:p-6">
          {/* Columna izquierda en escritorio / cabecera compacta en móvil */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="font-body-editorial text-[10px] uppercase tracking-[0.34em] text-[#526A7D] sm:text-[11px]">
              Del altar al cóctel · Zaragoza
            </p>
            <h3 className="font-script mt-0.5 text-[1.95rem] leading-tight font-light text-[#24313E] sm:text-4xl lg:text-[2.65rem]">
              El paseo desde La Seo al Gran Hotel
            </h3>
            <p className="font-body-editorial mt-2 hidden text-base leading-relaxed text-[#384959] lg:block">
              Un paseo llano de 12 minutos por el corazón del Casco Antiguo:
              salimos de la Plaza de la Seo, bajamos por la calle de Don Jaime I
              y llegamos directos al cóctel en el Gran Hotel.
            </p>

            {/* Indicador de distancia y tiempo en vivo */}
            <div className="mt-2 inline-flex shrink-0 items-center gap-2 rounded-full border border-[#9D7B56]/45 bg-[#FAF4EC] px-3.5 py-1 font-body-editorial text-[11px] uppercase tracking-[0.18em] text-[#24313E] sm:text-xs lg:mt-5 lg:px-4 lg:py-1.5">
              {isCompleted ? (
                <Check className="h-3.5 w-3.5 text-[#35598F]" strokeWidth={2.2} />
              ) : (
                <Footprints className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.75} />
              )}
              <span className="tabular-nums">
                {metersWalked} / 900 m · {minsWalked} / 12 min
              </span>
            </div>

            {/* Barra de progreso y etapa (solo escritorio aquí; en móvil va abajo) */}
            <div className="mt-5 hidden w-full lg:block">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#8CA5B8]/25">
                <div
                  className="h-full rounded-full bg-[#35598F]"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-2 min-h-[2.6rem] font-body-editorial text-sm italic text-[#526A7D]">
                {getStageLabel(progress)}
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleReplay}
                  disabled={isReplaying}
                  className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#9D7B56]/50 bg-[#FAF4EC] px-4 py-2 font-body-editorial text-[11px] uppercase tracking-[0.22em] text-[#24313E] transition hover:border-[#9D7B56] hover:bg-[#EFE4D5] disabled:cursor-default disabled:opacity-65"
                >
                  {isCompleted ? (
                    <RotateCcw className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.8} />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-[#9D7B56]" strokeWidth={1.8} />
                  )}
                  <span>{isCompleted ? 'Repetir paseo' : 'Ver animación'}</span>
                </button>

                <a
                  href={WALKING_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-4 py-2 font-body-editorial text-[11px] uppercase tracking-[0.22em] text-[#24313E] transition hover:border-[#526A7D] hover:bg-[#EBF0F4]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#35598F]" strokeWidth={1.8} />
                  <span>Abrir en Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Plano cartográfico REAL de Zaragoza (OpenStreetMap) */}
          <div className="relative mx-auto mt-2.5 flex w-full max-w-[calc((100svh-195px)*760/820)] items-center justify-center overflow-hidden border border-[#8CA5B8]/40 bg-[#F7F3EC] shadow-inner lg:mx-0 lg:mt-0 lg:w-[min(calc(100vw-410px),calc((100svh-86px)*760/820))] lg:max-w-none lg:justify-self-center">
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
                <filter id="calloutShadow" x="-15%" y="-15%" width="130%" height="145%">
                  <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3.5"
                    floodColor="#24313E"
                    floodOpacity="0.18"
                  />
                </filter>
                <filter id="textHalo" x="-10%" y="-10%" width="120%" height="120%">
                  <feMorphology operator="dilate" radius="1.6" in="SourceAlpha" result="dilated" />
                  <feFlood floodColor="#FAF4EC" floodOpacity="0.92" result="bg" />
                  <feComposite in="bg" in2="dilated" operator="in" result="halo" />
                  <feMerge>
                    <feMergeNode in="halo" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Fondo mapa base */}
              <rect
                width={MAP_VIEWBOX.width}
                height={MAP_VIEWBOX.height}
                fill="#F7F3EC"
              />

              {/* Zonas peatonales y plazas históricas (crema suave como Google Maps) */}
              <path d={PEDESTRIAN_ZONES_PATH} fill="#F2E6CB" fillOpacity="0.88" />

              {/* Parques verdes (Plaza de los Sitios, ribera del Ebro, Parque Bruil) */}
              <path d={PARK_PATH} fill="#CFE2CE" stroke="#B7CEB6" strokeWidth="0.6" />
              <path
                d={PARK_WALKWAYS_PATH}
                fill="none"
                stroke="#EDF3EC"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Río Ebro y fuentes/estanques */}
              <path d={WATER_PATH} fill="#9BC0D6" stroke="#85AEC7" strokeWidth="0.8" />

              {/* 1.543 edificios reales del centro de Zaragoza (incl. multipolígonos OSM) */}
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

              {/* Red viaria real con doble pasada (borde gris suave + relleno marfil blanco) */}
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={ROADS_PEDESTRIAN_PATH} stroke="#FAF7F1" strokeWidth="2.6" />
                <path d={ROADS_MINOR_PATH} stroke="#DED7CB" strokeWidth="4.6" />
                <path d={ROADS_MINOR_PATH} stroke="#FFFFFF" strokeWidth="3.2" />
                <path d={ROADS_MEDIUM_PATH} stroke="#D4CCC0" strokeWidth="7.4" />
                <path d={ROADS_MEDIUM_PATH} stroke="#FFFFFF" strokeWidth="5.4" />
                <path d={ROADS_MAJOR_PATH} stroke="#C7BEB1" strokeWidth="10.8" />
                <path d={ROADS_MAJOR_PATH} stroke="#FFFFFF" strokeWidth="8.2" />
              </g>

              {/* Ruta alternativa real (15 min · 1,1 km) muy sutil */}
              <path
                d={altPathD}
                fill="none"
                stroke="#7B9EC4"
                strokeOpacity="0.34"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Guía base de la ruta principal (12 min · 900 m) */}
              <path
                d={mainPathD}
                fill="none"
                stroke="#35598F"
                strokeOpacity="0.18"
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

              {/* Trazo continuo que avanza con el scroll y permanece guardado */}
              <path
                d={mainPathD}
                fill="none"
                stroke="#21447A"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={mainMetrics.total}
                strokeDashoffset={mainMetrics.total * (1 - progress)}
                strokeOpacity="0.35"
              />

              {/* Puntos paso a paso estilo Google Maps que se encienden progresivamente */}
              <g>
                {stepDots.map((dot, idx) => {
                  const isActive = progress >= dot.threshold - 0.012;
                  return (
                    <circle
                      key={idx}
                      cx={dot.x}
                      cy={dot.y}
                      r={isActive ? 5.6 : 4.2}
                      fill={isActive ? '#35598F' : '#FAF4EC'}
                      stroke={isActive ? '#172E52' : '#8CA5B8'}
                      strokeWidth={isActive ? 2 : 1.3}
                      fillOpacity={isActive ? 1 : 0.72}
                    />
                  );
                })}
              </g>

              {/* Etiquetas reales del callejero alineadas con el ángulo de cada calle */}
              <g
                fontFamily="'Cormorant Infant', Georgia, serif"
                fill="#4C5D6C"
                filter="url(#textHalo)"
                style={{ pointerEvents: 'none' }}
              >
                <text
                  x={LANDMARK_COORDS.cascoAntiguo.x}
                  y={LANDMARK_COORDS.cascoAntiguo.y}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="600"
                  letterSpacing="3.2"
                  fill="#2C3D4D"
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

              {/* Bocadillo flotante "12 min · 900 m" como en la captura de Google Maps */}
              <g
                transform="translate(465, 345)"
                filter="url(#calloutShadow)"
                style={{ opacity: progress > 0.08 ? 1 : 0.78 }}
              >
                <path
                  d="M 10 0 H 116 Q 124 0 124 8 V 44 Q 124 52 116 52 H 10 Q 2 52 2 44 V 20 L -9 10 L 2 8 Q 2 0 10 0 Z"
                  fill="#FAF4EC"
                  stroke="#8CA5B8"
                  strokeWidth="1.2"
                />
                <text
                  x="63"
                  y="22"
                  textAnchor="middle"
                  fontFamily="'Cormorant Infant', Georgia, serif"
                  fontSize="15"
                  fontWeight="700"
                  fill="#24313E"
                >
                  12 min
                </text>
                <text
                  x="63"
                  y="40"
                  textAnchor="middle"
                  fontFamily="'Cormorant Infant', Georgia, serif"
                  fontSize="13.5"
                  fill="#526A7D"
                >
                  900 m a pie
                </text>
              </g>

              {/* Marcador origen: La Seo del Salvador */}
              <g transform={`translate(${LANDMARK_COORDS.laSeo.x}, ${LANDMARK_COORDS.laSeo.y})`}>
                <circle r="13" fill="#21447A" fillOpacity="0.16" />
                <circle r="7.5" fill="#FFFFFF" stroke="#24313E" strokeWidth="2.6" />
                <g transform="translate(-8, 18)" filter="url(#calloutShadow)">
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
                  r={isCompleted ? 21 : 13}
                  fill="#9D7B56"
                  fillOpacity={isCompleted ? 0.3 : 0.16}
                />
                <circle r="9" fill="#B65341" stroke="#FFFFFF" strokeWidth="2.6" />
                <circle r="3" fill="#FFFFFF" />
                <g transform="translate(18, -28)" filter="url(#calloutShadow)">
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

              {/* Pin animado sincronizado con el scroll */}
              <g transform={`translate(${walkerPos.x}, ${walkerPos.y})`}>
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

          {/* Barra inferior compacta en móvil / tablet */}
          <div className="mt-2.5 flex flex-col gap-2 lg:hidden">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#8CA5B8]/25">
              <div
                className="h-full rounded-full bg-[#35598F]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-center font-body-editorial text-xs italic text-[#526A7D] sm:text-sm">
              {getStageLabel(progress)}
            </p>
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleReplay}
                disabled={isReplaying}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#9D7B56]/50 bg-[#FAF4EC] px-3.5 py-1.5 font-body-editorial text-[10px] uppercase tracking-[0.2em] text-[#24313E] transition hover:bg-[#EFE4D5] disabled:opacity-65 sm:text-[11px]"
              >
                {isCompleted ? (
                  <RotateCcw className="h-3 w-3 text-[#9D7B56]" strokeWidth={1.8} />
                ) : (
                  <Play className="h-3 w-3 text-[#9D7B56]" strokeWidth={1.8} />
                )}
                <span>{isCompleted ? 'Repetir' : 'Animar'}</span>
              </button>
              <a
                href={WALKING_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#526A7D]/45 bg-[#FAF4EC] px-3.5 py-1.5 font-body-editorial text-[10px] uppercase tracking-[0.2em] text-[#24313E] transition hover:bg-[#EBF0F4] sm:text-[11px]"
              >
                <MapPin className="h-3 w-3 text-[#35598F]" strokeWidth={1.8} />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
