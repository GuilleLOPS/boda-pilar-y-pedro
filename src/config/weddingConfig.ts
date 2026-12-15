export const weddingConfig = {
  couple: {
    bride: 'Pilar',
    groom: 'Pedro',
    monogram: 'P&P',
    headline: 'Pilar & Pedro',
  },
  date: {
    eyebrow: 'VIERNES · 8 DE OCTUBRE DE 2027 · ZARAGOZA',
    display: '8 de octubre de 2027',
    short: '08 · 10 · 2027',
    roman: 'VIII · X · MMXXVII',
    iso: '2027-10-08T17:00:00+02:00',
  },
  location: {
    city: 'Zaragoza',
    ceremony: 'La Seo',
    ceremonyFull: 'Catedral del Salvador (La Seo)',
    reception: 'Gran Hotel',
    subtitle: 'La Seo  ·  Gran Hotel',
  },
  audio: {
    src: `${import.meta.env.BASE_URL}audio/wedding-theme.wav`,
    defaultVolume: 0.36,
  },
} as const;
