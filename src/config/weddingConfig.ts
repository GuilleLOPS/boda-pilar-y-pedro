export interface TimelineEvent {
  time: string;
  title: string;
  venue: string;
  description: string;
  address?: string;
  mapsUrl?: string;
}

export interface StayOption {
  name: string;
  note: string;
  distance: string;
  tag: string;
  category: 'discount' | '5star' | '4star' | 'budget' | 'groups';
  discountCode?: string;
  url?: string;
  ctaLabel?: string;
}

export interface CitySpot {
  title: string;
  subtitle: string;
  description: string;
}

export const weddingConfig = {
  couple: {
    bride: 'Pilar',
    groom: 'Pedro',
    monogram: 'P&P',
    headline: 'Pilar & Pedro',
  },
  date: {
    eyebrow: 'Sábado, 9 de octubre de 2027',
    display: '9 de octubre de 2027',
    short: '09 · 10 · 2027',
    roman: 'IX · X · MMXXVII',
    iso: '2027-10-09T13:00:00+02:00',
  },
  location: {
    city: 'Zaragoza',
    ceremony: 'La Seo',
    ceremonyFull: 'Catedral del Salvador (La Seo)',
    ceremonyAddress: 'Plaza de la Seo, 4 · 50001 Zaragoza',
    ceremonyMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Catedral+del+Salvador+La+Seo+Plaza+de+la+Seo+4+Zaragoza',
    reception: 'Gran Hotel',
    receptionFull: 'NH Collection Gran Hotel de Zaragoza',
    receptionAddress: 'Calle de Joaquín Costa, 5 · 50001 Zaragoza',
    receptionMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=NH+Collection+Gran+Hotel+Calle+de+Joaquin+Costa+5+Zaragoza',
    subtitle: 'La Seo · Gran Hotel · Zaragoza',
  },
  audio: {
    src: `${import.meta.env.BASE_URL}audio/wedding-theme.wav`,
    defaultVolume: 0.36,
  },
  story: {
    eyebrow: 'NUESTRA HISTORIA',
    title: 'El camino hasta aquí',
    chapters: [
      {
        heading: 'Cómo empezó todo',
        text: 'Lo que comenzó como una coincidencia cualquiera se convirtió en nuestra historia favorita: años de viajes improvisados, cafés largos, veranos sin reloj y la certeza de que cualquier lugar es casa cuando estamos juntos.',
      },
      {
        heading: 'Nos vemos en Zaragoza',
        text: 'El próximo 9 de octubre reunimos a las personas que más queremos bajo las bóvedas de La Seo y entre los salones del Gran Hotel para celebrar el comienzo de nuestra vida juntos.',
      },
    ],
  },
  preWedding: {
    eyebrow: 'LA VÍSPERA · VIERNES 8 DE OCTUBRE',
    title: 'Copa de bienvenida',
    time: '20:00 h',
    venue: 'Centro de Zaragoza (lugar por confirmar)',
    address: 'Casco Histórico · 50001 Zaragoza',
    description:
      'Para ir rompiendo el hielo y abrazarnos antes del gran día, nos encantaría brindar con todos los que ya estéis en la ciudad el viernes por la tarde.',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Plaza+del+Pilar+Zaragoza',
  },
  schedule: {
    eyebrow: 'EL GRAN DÍA · SÁBADO 9 DE OCTUBRE',
    title: 'Itinerario',
    subtitle: 'Horarios orientativos de una boda de día pensada para disfrutar sin prisas',
    events: [
      {
        time: '13:00',
        title: 'Ceremonia religiosa',
        venue: 'Catedral del Salvador (La Seo)',
        address: 'Plaza de la Seo, 4 · Zaragoza',
        description:
          'Os esperamos quince minutos antes para acompañarnos en el altar mayor.',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=Catedral+del+Salvador+La+Seo+Plaza+de+la+Seo+4+Zaragoza',
      },
      {
        time: '14:30',
        title: 'Cóctel de bienvenida',
        venue: 'NH Collection Gran Hotel de Zaragoza',
        address: 'Calle de Joaquín Costa, 5 · Zaragoza',
        description:
          'A 12 minutos caminando (900 m) desde La Seo por el centro histórico. Primer brindis, aperitivos y música en directo.',
        mapsUrl:
          'https://www.google.com/maps/search/?api=1&query=NH+Collection+Gran+Hotel+Calle+de+Joaquin+Costa+5+Zaragoza',
      },
      {
        time: '16:15',
        title: 'Banquete',
        venue: 'Salones del Gran Hotel',
        description: 'Comida tranquila, risas y sobremesa larga entre familia y amigos.',
      },
      {
        time: '19:00',
        title: 'Baile y barra libre',
        venue: 'Gran Hotel',
        description: 'Primer baile, música en vivo y copas hasta medianoche.',
      },
      {
        time: '00:00',
        title: 'Fin de fiesta',
        venue: 'Gran Hotel',
        description: 'Última canción y despedida de un día inolvidable.',
      },
    ] as TimelineEvent[],
  },
  zaragozaGuide: {
    eyebrow: 'PARA LOS QUE VIAJÁIS',
    title: 'Alojamiento y guía de Zaragoza',
    intro:
      'Tanto La Seo como el Gran Hotel están en pleno centro histórico, así que podéis moveros cómodamente caminando durante todo el fin de semana.',
    hotels: [
      {
        name: 'Palafox Hoteles',
        category: 'discount',
        tag: '10% dto · Invitados',
        distance: 'Válido para estancias de viernes a domingo',
        note: 'Para los que necesitéis alojamiento para nuestra boda, Palafox Hoteles nos ofrece un 10% de descuento reservando directamente en su web.',
        discountCode: 'WEDD2027',
        url: 'https://www.palafoxhoteles.com/',
        ctaLabel: 'Reservar en Palafox Hoteles',
      },
      {
        name: 'NH Collection Gran Hotel',
        category: '5star',
        tag: '5★ · Lugar del banquete',
        distance: 'Mismo edificio de la celebración',
        note: 'Calle Joaquín Costa, 5. Comodidad total al terminar la fiesta.',
        url: 'https://www.nh-collection.com/es/hotel/nh-collection-gran-hotel-de-zaragoza',
        ctaLabel: 'Ver hotel',
      },
      {
        name: 'Hotel Alfonso',
        category: '4star',
        tag: '4★ · Céntrico',
        distance: 'A 6 min a pie del Gran Hotel',
        note: 'En pleno Coso, ideal para combinar preboda, ceremonia y paseo por el centro.',
      },
      {
        name: 'Catalonia El Pilar',
        category: '4star',
        tag: '4★ · Casco histórico',
        distance: 'A 3 min a pie de La Seo',
        note: 'Junto a la Plaza del Pilar, perfecto si priorizáis estar a un paso de la iglesia.',
      },
      {
        name: 'B&B HOTEL Zaragoza Centro',
        category: 'budget',
        tag: 'Práctico y cómodo',
        distance: 'Junto al Puente de Piedra · ~7 min de La Seo',
        note: 'Calle de Sobrarbe, 2. Buena opción práctica y económica a un paseo del casco histórico.',
        url: 'https://www.hotel-bb.com/es/hotel/zaragoza-centro',
        ctaLabel: 'Ver hotel',
      },
      {
        name: 'Apartamentos turísticos Almada',
        category: 'groups',
        tag: 'Apartamentos · Grupos',
        distance: 'Zaragoza centro',
        note: 'Apartamentos turísticos recomendados si venís en grupo o familia y preferís compartir estancia.',
        url: 'https://share.google/FkvgBCnPxzBspvQGU',
        ctaLabel: 'Ver apartamentos Almada',
      },
      {
        name: 'Apartamentos en Airbnb para grupos',
        category: 'groups',
        tag: 'Grupos y familias',
        distance: 'Del 8 al 10 de octubre de 2027',
        note: 'Si venís varios amigos o en familia y preferís buscar piso en el centro o junto a la Plaza del Pilar.',
        url: 'https://www.airbnb.es/s/Zaragoza--Espa%C3%B1a/homes?checkin=2027-10-08&checkout=2027-10-10&adults=4',
        ctaLabel: 'Buscar pisos en Airbnb',
      },
    ] as StayOption[],
    spots: [
      {
        title: 'El Tubo y Plaza Santa Marta',
        subtitle: 'Tapas imprescindibles',
        description:
          'Callejuelas históricas llenas de barras clásicas para tapear el viernes o el domingo.',
      },
      {
        title: 'Basílica del Pilar y Puente de Piedra',
        subtitle: 'Paseo clásico',
        description:
          'A dos minutos de La Seo, con las mejores vistas del Ebro al atardecer.',
      },
      {
        title: 'Cómo moverse',
        subtitle: 'A pie o en taxi',
        description:
          'Desde la estación Zaragoza-Delicias (AVE) hay ~12 minutos en taxi al centro.',
      },
    ] as CitySpot[],
  },
  rsvp: {
    eyebrow: 'CONFIRMACIÓN DE ASISTENCIA',
    title: '¿Nos acompañas?',
    deadline: 'Te agradecemos confirmar antes del 1 de septiembre de 2027',
  },
  gifts: {
    eyebrow: 'NUESTRO MEJOR REGALO',
    title: 'Vuestra compañía',
    message:
      'Vuestra presencia en Zaragoza es lo más importante para nosotros. Si aun así queréis tener un detalle para ayudarnos con nuestro próximo gran viaje, os dejamos nuestro número de cuenta.',
    holder: 'Pilar y Pedro',
    iban: 'ES50 0049 7445 1120 1007 6722',
  },
} as const;
