import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

type BinaryChoice = 'yes' | 'no';

export const RsvpSection: React.FC = () => {
  const { rsvp } = weddingConfig;

  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [weddingAttendance, setWeddingAttendance] = useState<BinaryChoice>('yes');
  const [preWeddingAttendance, setPreWeddingAttendance] =
    useState<BinaryChoice>('yes');
  const [hasPlusOne, setHasPlusOne] = useState<BinaryChoice>('no');
  const [plusOneName, setPlusOneName] = useState('');
  const [mainAllergies, setMainAllergies] = useState('');
  const [plusOneAllergies, setPlusOneAllergies] = useState('');
  const [song, setSong] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-title"
      className="relative w-full border-y border-[#8CA5B8]/25 bg-[#EBF0F4] px-6 py-24 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-xl"
      >
        <div className="text-center">
          <p className="font-body-editorial text-[11px] uppercase tracking-[0.38em] text-[#526A7D] sm:text-xs">
            {rsvp.eyebrow}
          </p>
          <h2
            id="rsvp-title"
            className="font-script mt-2 text-5xl font-light text-[#24313E] sm:text-6xl"
          >
            {rsvp.title}
          </h2>
          <p className="font-body-editorial mt-2 text-base italic text-[#526A7D]">
            {rsvp.deadline}
          </p>
        </div>

        <div className="mt-10 border border-[#8CA5B8]/40 bg-[#FAF4EC] p-7 shadow-[0_18px_48px_rgba(36,49,62,0.08)] sm:p-10">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#8CA5B8]/50 bg-[#EBF0F4] text-[#526A7D]">
                <Check className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="font-script text-4xl text-[#24313E]">
                ¡Gracias, {fullName.split(' ')[0]}!
              </h3>
              <p className="font-body-editorial mt-3 text-lg leading-relaxed text-[#384959]">
                {weddingAttendance === 'yes'
                  ? 'Hemos anotado tu confirmación para celebrar con nosotros el 9 de octubre en Zaragoza.'
                  : 'Sentimos mucho que no puedas venir. ¡Te tendremos muy presente ese día!'}
              </p>
              <div className="mt-5 space-y-1.5 border-y border-[#8CA5B8]/25 py-4 font-body-editorial text-sm text-[#526A7D]">
                <p>
                  Boda (Sábado 9):{' '}
                  <strong className="font-medium text-[#24313E]">
                    {weddingAttendance === 'yes'
                      ? hasPlusOne === 'yes'
                        ? `Sí, 2 personas${plusOneName.trim() ? ` (con ${plusOneName.trim()})` : ' (+1)'}`
                        : 'Sí, 1 persona'
                      : 'No podré asistir'}
                  </strong>
                </p>
                {weddingAttendance === 'yes' && (
                  <p>
                    Preboda (Viernes 8):{' '}
                    <strong className="font-medium text-[#24313E]">
                      {preWeddingAttendance === 'yes' ? 'Sí, nos vemos el viernes' : 'No'}
                    </strong>
                  </p>
                )}
              </div>
              <p className="font-body-editorial mt-4 text-xs italic text-[#526A7D]/85">
                (Modo vista previa: aún pendiente de conectar con envío por correo o Google Sheets.)
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 cursor-pointer rounded-full border border-[#526A7D]/45 px-6 py-2 font-body-editorial text-xs uppercase tracking-[0.26em] text-[#24313E] transition hover:bg-[#EBF0F4]"
              >
                Modificar respuesta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nombre y contacto */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                  >
                    Nombre y apellidos *
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Laura García"
                    className="mt-1.5 w-full border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rsvp-contact"
                    className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                  >
                    Email o teléfono *
                  </label>
                  <input
                    id="rsvp-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="nombre@ejemplo.com"
                    className="mt-1.5 w-full border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                  />
                </div>
              </div>

              {/* Asistencia Boda Sábado 9 */}
              <div>
                <span className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]">
                  Boda · Sábado 9 de octubre
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: 'yes', label: 'Sí, allí estaré' },
                      { id: 'no', label: 'No podré ir' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWeddingAttendance(opt.id)}
                      className={`cursor-pointer border px-4 py-2.5 font-body-editorial text-base transition ${
                        weddingAttendance === opt.id
                          ? 'border-[#526A7D] bg-[#526A7D] text-[#FAF4EC]'
                          : 'border-[#8CA5B8]/45 bg-transparent text-[#24313E] hover:border-[#526A7D]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {weddingAttendance === 'yes' && (
                <>
                  {/* Asistencia Preboda Viernes 8 */}
                  <div>
                    <span className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]">
                      Preboda · Viernes 8 de octubre (20:00 h)
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-3">
                      {(
                        [
                          { id: 'yes', label: 'Sí, me apunto' },
                          { id: 'no', label: 'Voy directo el sábado' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPreWeddingAttendance(opt.id)}
                          className={`cursor-pointer border px-3 py-2.5 font-body-editorial text-base transition ${
                            preWeddingAttendance === opt.id
                              ? 'border-[#9D7B56] bg-[#9D7B56]/15 text-[#24313E]'
                              : 'border-[#8CA5B8]/45 bg-transparent text-[#526A7D] hover:border-[#8CA5B8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* ¿Vienes con +1? (Sí / No, máximo 1 acompañante) */}
                  <div>
                    <span className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]">
                      ¿Vienes con +1?
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-3">
                      {(
                        [
                          { id: 'no', label: 'No' },
                          { id: 'yes', label: 'Sí' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setHasPlusOne(opt.id)}
                          className={`cursor-pointer border px-4 py-2.5 font-body-editorial text-base transition ${
                            hasPlusOne === opt.id
                              ? 'border-[#526A7D] bg-[#526A7D] text-[#FAF4EC]'
                              : 'border-[#8CA5B8]/45 bg-transparent text-[#24313E] hover:border-[#526A7D]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Alergias persona principal */}
                  <div>
                    <label
                      htmlFor="rsvp-main-allergies"
                      className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                    >
                      Alergias o menú especial (persona principal)
                    </label>
                    <input
                      id="rsvp-main-allergies"
                      type="text"
                      value={mainAllergies}
                      onChange={(e) => setMainAllergies(e.target.value)}
                      placeholder="Celíaco, vegetariano, intolerancias..."
                      className="mt-1.5 w-full border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                    />
                  </div>

                  {/* Campos del acompañante si clica en Sí (+1) */}
                  {hasPlusOne === 'yes' && (
                    <div className="grid gap-5 border-l-2 border-[#9D7B56]/45 pl-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="rsvp-plusone-name"
                          className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                        >
                          Nombre del acompañante
                        </label>
                        <input
                          id="rsvp-plusone-name"
                          type="text"
                          value={plusOneName}
                          onChange={(e) => setPlusOneName(e.target.value)}
                          placeholder="Nombre y apellidos"
                          className="mt-1.5 w-full border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="rsvp-plusone-allergies"
                          className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                        >
                          Alergias del acompañante
                        </label>
                        <input
                          id="rsvp-plusone-allergies"
                          type="text"
                          value={plusOneAllergies}
                          onChange={(e) => setPlusOneAllergies(e.target.value)}
                          placeholder="Celíaco, vegetariano, sin..."
                          className="mt-1.5 w-full border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* Canción para el baile */}
                  <div>
                    <label
                      htmlFor="rsvp-song"
                      className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                    >
                      Canción para el baile
                    </label>
                    <input
                      id="rsvp-song"
                      type="text"
                      value={song}
                      onChange={(e) => setSong(e.target.value)}
                      placeholder="¿Qué tema no puede faltar?"
                      className="mt-1.5 w-full border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                    />
                  </div>
                </>
              )}

              {/* Mensaje para los novios */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-body-editorial text-xs uppercase tracking-[0.24em] text-[#526A7D]"
                >
                  Mensaje para Pilar y Pedro
                </label>
                <textarea
                  id="rsvp-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Unas palabras o cualquier detalle que debamos saber..."
                  className="mt-1.5 w-full resize-none border-b border-[#8CA5B8]/60 bg-transparent py-2 font-body-editorial text-lg text-[#24313E] placeholder:text-[#8CA5B8]/70 focus:border-[#526A7D] focus:outline-none"
                />
              </div>

              <div className="pt-2 text-center">
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#526A7D] px-8 py-3.5 font-body-editorial text-xs uppercase tracking-[0.34em] text-[#FAF4EC] transition hover:bg-[#3F5566] sm:w-auto"
                >
                  Confirmar asistencia
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
};
