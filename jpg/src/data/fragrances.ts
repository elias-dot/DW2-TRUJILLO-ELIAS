export type GenderCategory = 'mujer' | 'hombre';

export type CollectionName =
  | 'Le Male'
  | 'Le Beau'
  | 'Scandal'
  | 'Classique'
  | 'La Belle'
  | 'Gaultier Divine';

export type FragranceStyleTag =
  | 'dulce-seductor'
  | 'fresco-tropical'
  | 'elegante-intenso'
  | 'floral-solar';

export type DayTimeTag = 'día' | 'noche';

export type BottleSilhouette =
  | 'torso-ribbed'
  | 'torso-paradise'
  | 'scandal-crown'
  | 'corset-divine'
  | 'pear-belle'
  | 'scandal-femme';

export interface AccordItem {
  name: string;
  level: number; // 0-100
}

export interface FragranceTheme {
  bgHex: string;
  haloPrimary: string;
  haloSecondary: string;
  accentHex: string;
  glassHex: string;
  liquidHex: string;
  metalHex: string;
  stripeHex: string;
}

export interface FragranceItem {
  id: string;
  index: string;
  gender: GenderCategory;
  collection: CollectionName;
  name: string;
  shortName: string;
  year: string;
  concentration: string;
  family: string;
  perfumer: string;
  tagline: string;
  narrative: string;
  styleTag: FragranceStyleTag;
  styleLabel: string;
  dayTime: DayTimeTag[];
  dayTimeLabel: string;
  season: string;
  occasion: string;
  intensity: number; // 1-100
  sillage: number; // 1-100
  longevityHours: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  accords: AccordItem[];
  keywords: string[];
  featuredSpotlight: boolean;
  imageUrl?: string;
  bottleSilhouette: BottleSilhouette;
  theme: FragranceTheme;
}

export const HERO_MEDIA = {
  mujer: '/src/assets/images/Gaultier_Divine_Eau_de_Parfum.jpeg',
  hombre: '/src/assets/images/Le_male_elixir.jpeg',
};

export const CAMPAIGN_REEL_SLIDES = [
  {
    id: 'reel-1',
    title: 'L’Atelier de Haute Parfumerie',
    subtitle: 'Escultura, deseo y oro líquido en movimiento continuo',
    collection: 'Colección Masculina & Femenina',
    imageUrl: '/src/assets/images/Le_male_elixir.jpeg',
    accentHex: '#E8B04B',
  },
  {
    id: 'reel-2',
    title: 'Corsé Dorado & Luminosidad Solar',
    subtitle: 'El esplendor floral marino de Gaultier Divine y La Belle',
    collection: 'Universo Mujer',
    imageUrl: '/src/assets/images/Gaultier_Divine_Eau_de_Parfum.jpeg',
    accentHex: '#E6BD74',
  },
  {
    id: 'reel-3',
    title: 'Elixir Ámbar · Jardín Esmeralda · Corona Real',
    subtitle: 'Tres visiones intensas de la perfumería nocturna y tropical',
    collection: 'Le Male · Le Beau · Scandal',
    imageUrl: '/src/assets/images/Scandal_Pour_Homme_Absolu.jpeg',
    accentHex: '#E8B04B',
  },
  {
    id: 'reel-4',
    title: 'Paradise Garden & Scandal Absolu',
    subtitle: 'Contrastes botánicos frente al lujo nocturno coronado',
    collection: 'Ediciones Icónicas 2024',
    imageUrl: '/src/assets/images/le_beau_paradise_garden.jpeg',
    accentHex: '#2CD4B0',
  },
];

export const COLLECTIONS: CollectionName[] = [
  'Le Male',
  'Le Beau',
  'Scandal',
  'Gaultier Divine',
  'La Belle',
  'Classique',
];

export const FRAGRANCES: FragranceItem[] = [
  // ================= HOMBRE (7) =================
  {
    id: 'le-male-elixir',
    index: '01',
    gender: 'hombre',
    collection: 'Le Male',
    name: 'Le Male Elixir',
    shortName: 'Le Male Elixir',
    year: '2023',
    concentration: 'Parfum · Alta Concentración',
    family: 'Ámbar Aromático Amaderado',
    perfumer: 'Quentin Bisch',
    tagline: 'Oro fundido, miel narcótica y ardor nocturno sobre la piel.',
    narrative:
      'Una estela incandescente donde la lavanda aromática se sumerge en un baño espeso de benjuí, miel dorada y hoja de tabaco. Calidez opulenta de alta costura.',
    styleTag: 'dulce-seductor',
    styleLabel: 'Dulce & Seductor',
    dayTime: ['noche'],
    dayTimeLabel: 'Noche',
    season: 'Otoño · Invierno',
    occasion: 'Citas nocturnas, clubes exclusivos y veladas de invierno',
    intensity: 96,
    sillage: 94,
    longevityHours: '10–12 h',
    notes: {
      top: ['Lavanda fresca', 'Menta vibrante'],
      heart: ['Vainilla cremosa', 'Benjuí resinoso'],
      base: ['Miel dorada', 'Haba tonka', 'Tabaco rubio'],
    },
    accords: [
      { name: 'Vainilla Ámbar', level: 96 },
      { name: 'Miel Licorosa', level: 91 },
      { name: 'Tabaco Cálido', level: 74 },
    ],
    keywords: ['miel', 'vainilla', 'tabaco', 'lavanda', 'cita', 'fiesta', 'invierno', 'elixir'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/Le_male_elixir.jpeg',
    bottleSilhouette: 'torso-ribbed',
    theme: {
      bgHex: '#0A0704',
      haloPrimary: 'rgba(218, 152, 42, 0.24)',
      haloSecondary: 'rgba(138, 69, 14, 0.16)',
      accentHex: '#E8B04B',
      glassHex: '#F3C776',
      liquidHex: '#C77112',
      metalHex: '#E8C067',
      stripeHex: '#F5D487',
    },
  },
  {
    id: 'le-beau-paradise-garden',
    index: '02',
    gender: 'hombre',
    collection: 'Le Beau',
    name: 'Le Beau Paradise Garden',
    shortName: 'Paradise Garden',
    year: '2024',
    concentration: 'Eau de Parfum',
    family: 'Amaderado Acuático Verde',
    perfumer: 'Quentin Bisch',
    tagline: 'Un jardín prohibido bañado por agua de coco, higo verde y brisa salina.',
    narrative:
      'Exuberante, luminoso y exótico. Un contraste adictivo entre el frescor acuático de la hoja de higuera y la menta, suavizado por agua de coco sobre sándalo.',
    styleTag: 'fresco-tropical',
    styleLabel: 'Fresco & Tropical',
    dayTime: ['día', 'noche'],
    dayTimeLabel: 'Día · Atardecer',
    season: 'Primavera · Verano',
    occasion: 'Vacaciones, terrazas al sol, escapadas costeras y días cálidos',
    intensity: 82,
    sillage: 80,
    longevityHours: '7–9 h',
    notes: {
      top: ['Notas verdes', 'Acorde acuático', 'Menta', 'Jengibre'],
      heart: ['Agua de coco', 'Higo verde', 'Sal marina'],
      base: ['Sándalo cremoso', 'Haba tonka'],
    },
    accords: [
      { name: 'Coco & Higo', level: 94 },
      { name: 'Acuático Salino', level: 88 },
      { name: 'Verde Botánico', level: 84 },
    ],
    keywords: ['coco', 'higo', 'fresco', 'tropical', 'verano', 'playa', 'día', 'menta', 'paradise'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/le_beau_paradise_garden.jpeg',
    bottleSilhouette: 'torso-paradise',
    theme: {
      bgHex: '#040B0A',
      haloPrimary: 'rgba(18, 184, 154, 0.24)',
      haloSecondary: 'rgba(10, 108, 96, 0.18)',
      accentHex: '#2CD4B0',
      glassHex: '#5FE4C4',
      liquidHex: '#0F9D84',
      metalHex: '#92EED8',
      stripeHex: '#23A88D',
    },
  },
  {
    id: 'scandal-pour-homme-absolu',
    index: '03',
    gender: 'hombre',
    collection: 'Scandal',
    name: 'Scandal Pour Homme Absolu',
    shortName: 'Scandal Absolu',
    year: '2024',
    concentration: 'Parfum Concentré',
    family: 'Ámbar Amaderado Gourmand',
    perfumer: 'Natalie Gracia-Cetto · Quentin Bisch · Christophe Raynaud',
    tagline: 'Audacia real, ciruela mirabel dorada y castaña tostada en la penumbra.',
    narrative:
      'Irreverente y coronado en oro. Scandal Absolu eleva el lujo nocturno con una apertura jugosa de ciruela mirabel sobre un corazón adictivo de castaña y sándalo oscuro.',
    styleTag: 'dulce-seductor',
    styleLabel: 'Dulce & Seductor',
    dayTime: ['noche'],
    dayTimeLabel: 'Noche',
    season: 'Otoño · Invierno',
    occasion: 'Fiestas nocturnas, eventos audaces y salidas donde destacar',
    intensity: 94,
    sillage: 92,
    longevityHours: '10–12 h',
    notes: {
      top: ['Ciruela mirabel jugosa'],
      heart: ['Castaña tostada', 'Acorde ambarado'],
      base: ['Madera de sándalo', 'Resina dorada'],
    },
    accords: [
      { name: 'Frutal Licoroso', level: 95 },
      { name: 'Castaña Tostada', level: 90 },
      { name: 'Sándalo Opulento', level: 84 },
    ],
    keywords: ['ciruela', 'castaña', 'sándalo', 'fiesta', 'noche', 'corona', 'scandal', 'audaz'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/Scandal_Pour_Homme_Absolu.jpeg',
    bottleSilhouette: 'scandal-crown',
    theme: {
      bgHex: '#0C0406',
      haloPrimary: 'rgba(186, 36, 62, 0.25)',
      haloSecondary: 'rgba(212, 162, 54, 0.16)',
      accentHex: '#E04D64',
      glassHex: '#B8344B',
      liquidHex: '#7A0E22',
      metalHex: '#E6BD5A',
      stripeHex: '#D8A844',
    },
  },
  {
    id: 'le-male-le-parfum',
    index: '04',
    gender: 'hombre',
    collection: 'Le Male',
    name: 'Le Male Le Parfum',
    shortName: 'Le Male Le Parfum',
    year: '2020',
    concentration: 'Eau de Parfum Intense',
    family: 'Ámbar Especiado Elegante',
    perfumer: 'Quentin Bisch · Natalie Gracia-Cetto',
    tagline: 'Uniforme de gala en negro mate, cardamomo especiado e iris empolvado.',
    narrative:
      'El capitán de la noche. Viste un esmoquin olfativo de cardamomo picante, lavanda aristocrática e iris aterciopelado sobre vainilla oscura y maderas orientales.',
    styleTag: 'elegante-intenso',
    styleLabel: 'Elegante & Intenso',
    dayTime: ['noche', 'día'],
    dayTimeLabel: 'Noche · Tardes formales',
    season: 'Otoño · Invierno · Primavera fresca',
    occasion: 'Galas, cenas de etiqueta, citas formales y eventos nocturnos',
    intensity: 88,
    sillage: 85,
    longevityHours: '9–11 h',
    notes: {
      top: ['Cardamomo negro especiado'],
      heart: ['Lavanda real', 'Iris empolvado'],
      base: ['Vainilla oscura', 'Maderas orientales'],
    },
    accords: [
      { name: 'Especiado Cardamomo', level: 93 },
      { name: 'Iris Aterciopelado', level: 88 },
      { name: 'Vainilla Amaderada', level: 86 },
    ],
    keywords: ['cardamomo', 'iris', 'elegante', 'gala', 'traje', 'formal', 'intenso', 'madera'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/Le_Male_Le_Parfum.jpeg',
    bottleSilhouette: 'torso-ribbed',
    theme: {
      bgHex: '#07070A',
      haloPrimary: 'rgba(182, 158, 108, 0.20)',
      haloSecondary: 'rgba(64, 68, 86, 0.20)',
      accentHex: '#D8BE84',
      glassHex: '#2C2E38',
      liquidHex: '#4C3B22',
      metalHex: '#D5B874',
      stripeHex: '#15161C',
    },
  },
  {
    id: 'ultra-male',
    index: '05',
    gender: 'hombre',
    collection: 'Le Male',
    name: 'Ultra Male',
    shortName: 'Ultra Male',
    year: '2015',
    concentration: 'Eau de Toilette Intense',
    family: 'Ámbar Fougère Eléctrico',
    perfumer: 'Francis Kurkdjian',
    tagline: 'Zafiro eléctrico, pera jugosa y canela magnética bajo luces de neón.',
    narrative:
      'Icono de la energía nocturna creado por Francis Kurkdjian. Salida chispeante de pera negra y bergamota frente a canela especiada, salvia y vainilla negra.',
    styleTag: 'dulce-seductor',
    styleLabel: 'Dulce & Seductor',
    dayTime: ['noche'],
    dayTimeLabel: 'Noche',
    season: 'Otoño · Invierno · Noches frescas',
    occasion: 'Discotecas, conciertos, salidas urbanas y noches vibrantes',
    intensity: 93,
    sillage: 95,
    longevityHours: '9–11 h',
    notes: {
      top: ['Pera jugosa', 'Bergamota', 'Menta', 'Limón'],
      heart: ['Canela especiada', 'Salvia esclarea', 'Alcaravea'],
      base: ['Vainilla negra', 'Ámbar', 'Pachulí', 'Cedro'],
    },
    accords: [
      { name: 'Pera & Vainilla Negra', level: 96 },
      { name: 'Especiado Canela', level: 85 },
      { name: 'Ámbar Eléctrico', level: 79 },
    ],
    keywords: ['pera', 'canela', 'vainilla', 'fiesta', 'discoteca', 'club', 'noche', 'ultra'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/Ultra_Male.jpeg',
    bottleSilhouette: 'torso-ribbed',
    theme: {
      bgHex: '#040710',
      haloPrimary: 'rgba(48, 108, 224, 0.25)',
      haloSecondary: 'rgba(20, 44, 118, 0.20)',
      accentHex: '#5694FF',
      glassHex: '#2558C8',
      liquidHex: '#13358F',
      metalHex: '#8FB8FF',
      stripeHex: '#0C1324',
    },
  },
  {
    id: 'le-beau-le-parfum',
    index: '06',
    gender: 'hombre',
    collection: 'Le Beau',
    name: 'Le Beau Le Parfum',
    shortName: 'Le Beau Le Parfum',
    year: '2022',
    concentration: 'Eau de Parfum Intense',
    family: 'Ámbar Amaderado Tropical',
    perfumer: 'Quentin Bisch',
    tagline: 'Piña caramelizada, madera de coco y ámbar solar en degradado azul noche.',
    narrative:
      'La versión más carnal del jardín original: mezcla piña exótica y jengibre con madera de coco tostada, ciprés y un fondo intenso de haba tonka y sándalo.',
    styleTag: 'fresco-tropical',
    styleLabel: 'Fresco & Tropical',
    dayTime: ['noche', 'día'],
    dayTimeLabel: 'Tarde · Noche',
    season: 'Primavera · Verano · Otoño templado',
    occasion: 'Citas de verano, fiestas al aire libre y noches cálidas',
    intensity: 89,
    sillage: 87,
    longevityHours: '8–10 h',
    notes: {
      top: ['Piña exótica', 'Iris', 'Ciprés', 'Jengibre'],
      heart: ['Coco tostado', 'Notas amaderadas'],
      base: ['Haba tonka', 'Sándalo', 'Ámbar', 'Ámbar gris'],
    },
    accords: [
      { name: 'Coco & Piña', level: 92 },
      { name: 'Tonka Ámbar', level: 88 },
      { name: 'Madera Solar', level: 82 },
    ],
    keywords: ['piña', 'coco', 'tonka', 'verano', 'noche', 'tropical', 'cita'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/le_beau_paradise_garden.jpeg',
    bottleSilhouette: 'torso-paradise',
    theme: {
      bgHex: '#040911',
      haloPrimary: 'rgba(34, 142, 184, 0.22)',
      haloSecondary: 'rgba(18, 72, 126, 0.18)',
      accentHex: '#3EC2E6',
      glassHex: '#1E6E9E',
      liquidHex: '#0E4874',
      metalHex: '#E5BD64',
      stripeHex: '#15547E',
    },
  },
  {
    id: 'le-male-edt',
    index: '07',
    gender: 'hombre',
    collection: 'Le Male',
    name: 'Le Male Eau de Toilette',
    shortName: 'Le Male Clásico',
    year: '1995',
    concentration: 'Eau de Toilette',
    family: 'Ámbar Fougère Clásico',
    perfumer: 'Francis Kurkdjian',
    tagline: 'El mito marinero original de lavanda limpia, menta y vainilla reconfortante.',
    narrative:
      'La creación que redefinió la perfumería masculina en 1995. Equilibrio atemporal entre frescor de barbería, especias suaves y un fondo cálido de vainilla.',
    styleTag: 'elegante-intenso',
    styleLabel: 'Elegante & Intenso',
    dayTime: ['día', 'noche'],
    dayTimeLabel: 'Día · Noche',
    season: 'Todo el año',
    occasion: 'Uso diario distintivo, oficina elegante y encuentros casuales',
    intensity: 78,
    sillage: 79,
    longevityHours: '7–8 h',
    notes: {
      top: ['Lavanda', 'Menta', 'Cardamomo', 'Bergamota'],
      heart: ['Canela', 'Flor de azahar', 'Alcaravea'],
      base: ['Vainilla', 'Haba tonka', 'Sándalo', 'Cedro'],
    },
    accords: [
      { name: 'Lavanda Fougère', level: 92 },
      { name: 'Vainilla Cremosa', level: 85 },
      { name: 'Menta Especiada', level: 80 },
    ],
    keywords: ['clasico', 'lavanda', 'menta', 'vainilla', 'diario', 'oficina', 'barberia'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/Le_male_elixir.jpeg',
    bottleSilhouette: 'torso-ribbed',
    theme: {
      bgHex: '#040B0E',
      haloPrimary: 'rgba(64, 178, 198, 0.22)',
      haloSecondary: 'rgba(24, 92, 118, 0.18)',
      accentHex: '#5FD2E4',
      glassHex: '#48A9BD',
      liquidHex: '#25798C',
      metalHex: '#DCE5EC',
      stripeHex: '#F0F4F8',
    },
  },

  // ================= MUJER (7) =================
  {
    id: 'gaultier-divine-edp',
    index: '08',
    gender: 'mujer',
    collection: 'Gaultier Divine',
    name: 'Gaultier Divine Eau de Parfum',
    shortName: 'Divine EDP',
    year: '2023',
    concentration: 'Eau de Parfum',
    family: 'Floral Marino Gourmand',
    perfumer: 'Quentin Bisch',
    tagline: 'Corsé cónico de oro solar, lirio blanco y un suspiro salino de merengue.',
    narrative:
      'Celebración luminosa de la feminidad escultural. Un contraste inédito entre la flor de lirio bañada en sol, la brisa salada del océano y un merengue aireado irresistible.',
    styleTag: 'floral-solar',
    styleLabel: 'Floral & Solar',
    dayTime: ['día', 'noche'],
    dayTimeLabel: 'Día · Noche',
    season: 'Primavera · Verano · Otoño',
    occasion: 'Eventos luminosos, cenas especiales, citas y presencia cotidiana radiante',
    intensity: 86,
    sillage: 88,
    longevityHours: '8–10 h',
    notes: {
      top: ['Calypsone marino', 'Bayas rojas', 'Bergamota'],
      heart: ['Lirio blanco', 'Ylang-ylang', 'Jazmín'],
      base: ['Merengue aireado', 'Almizcle', 'Pachulí'],
    },
    accords: [
      { name: 'Floral Solar', level: 94 },
      { name: 'Merengue Dulce', level: 86 },
      { name: 'Marino Salado', level: 82 },
    ],
    keywords: ['lirio', 'merengue', 'sal', 'solar', 'mujer', 'dorado', 'divine', 'floral', 'boda'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/Gaultier_Divine_Eau_de_Parfum.jpeg',
    bottleSilhouette: 'corset-divine',
    theme: {
      bgHex: '#0B0805',
      haloPrimary: 'rgba(224, 182, 92, 0.24)',
      haloSecondary: 'rgba(164, 118, 54, 0.16)',
      accentHex: '#ECC775',
      glassHex: '#F2D99B',
      liquidHex: '#C7963A',
      metalHex: '#F3D283',
      stripeHex: '#E0B454',
    },
  },
  {
    id: 'la-belle-le-parfum',
    index: '09',
    gender: 'mujer',
    collection: 'La Belle',
    name: 'La Belle Le Parfum',
    shortName: 'La Belle Le Parfum',
    year: '2021',
    concentration: 'Eau de Parfum Intense',
    family: 'Ámbar Vainilla Frutal',
    perfumer: 'Quentin Bisch · Sonia Constant',
    tagline: 'Pera prohibida, vaina de vainilla negra y collar floral de oro en la noche.',
    narrative:
      'La tentación en su máxima intensidad. Una pera jugosa se funde con el haba tonka tostada y una vainilla oscura aterciopelada que deja una huella adictiva e hipnótica.',
    styleTag: 'dulce-seductor',
    styleLabel: 'Dulce & Seductor',
    dayTime: ['noche'],
    dayTimeLabel: 'Noche',
    season: 'Otoño · Invierno',
    occasion: 'Citas románticas, veladas nocturnas y eventos de gala',
    intensity: 92,
    sillage: 91,
    longevityHours: '10–12 h',
    notes: {
      top: ['Pera verde jugosa'],
      heart: ['Haba tonka tostada', 'Jazmín'],
      base: ['Vainilla negra intensa'],
    },
    accords: [
      { name: 'Vainilla Oscura', level: 96 },
      { name: 'Pera Caramelizada', level: 89 },
      { name: 'Tonka Sensual', level: 84 },
    ],
    keywords: ['pera', 'vainilla', 'tonka', 'mujer', 'cita', 'noche', 'sensual', 'belle'],
    featuredSpotlight: true,
    imageUrl: '/src/assets/images/La_Belle_Le_Parfum.jpeg',
    bottleSilhouette: 'pear-belle',
    theme: {
      bgHex: '#0C0407',
      haloPrimary: 'rgba(196, 54, 92, 0.24)',
      haloSecondary: 'rgba(218, 152, 68, 0.16)',
      accentHex: '#EA6B8A',
      glassHex: '#A62145',
      liquidHex: '#590A20',
      metalHex: '#EBC26E',
      stripeHex: '#D89E52',
    },
  },
  {
    id: 'scandal-le-parfum-mujer',
    index: '10',
    gender: 'mujer',
    collection: 'Scandal',
    name: 'Scandal Le Parfum',
    shortName: 'Scandal Le Parfum',
    year: '2022',
    concentration: 'Eau de Parfum Intense',
    family: 'Ámbar Floral Carmesí',
    perfumer: 'Ane Ayo · Fabrice Pellegrin · Daphné Bugey',
    tagline: 'Caramelo salado, jazmín nocturno y vainilla roja sin pedir permiso.',
    narrative:
      'Teatral, provocador y luminoso en rojo lacado. Su tríada minimalista de jazmín opulento, caramelo salado fundido y vainilla negra conquista la noche al instante.',
    styleTag: 'dulce-seductor',
    styleLabel: 'Dulce & Seductor',
    dayTime: ['noche'],
    dayTimeLabel: 'Noche',
    season: 'Otoño · Invierno',
    occasion: 'Fiestas de noche, celebraciones y salidas nocturnas audaces',
    intensity: 94,
    sillage: 93,
    longevityHours: '10–12 h',
    notes: {
      top: ['Jazmín sambac luminoso'],
      heart: ['Caramelo salado fundido'],
      base: ['Vainilla negra intensa'],
    },
    accords: [
      { name: 'Caramelo Salado', level: 95 },
      { name: 'Vainilla Roja', level: 92 },
      { name: 'Jazmín Blanco', level: 82 },
    ],
    keywords: ['caramelo', 'sal', 'jazmin', 'vainilla', 'mujer', 'fiesta', 'rojo', 'scandal'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/scandal_le_parfum.jpeg',
    bottleSilhouette: 'scandal-femme',
    theme: {
      bgHex: '#0D0406',
      haloPrimary: 'rgba(210, 34, 68, 0.25)',
      haloSecondary: 'rgba(130, 14, 38, 0.18)',
      accentHex: '#F2506E',
      glassHex: '#C21D3D',
      liquidHex: '#7A0A22',
      metalHex: '#F0C872',
      stripeHex: '#D93B58',
    },
  },
  {
    id: 'classique-edt',
    index: '11',
    gender: 'mujer',
    collection: 'Classique',
    name: 'Classique Eau de Toilette',
    shortName: 'Classique',
    year: '1993',
    concentration: 'Eau de Toilette',
    family: 'Ámbar Floral Empolvado',
    perfumer: 'Jacques Cavallier',
    tagline: 'Flor de azahar, jengibre picante y el corsé rosa empolvado de París.',
    narrative:
      'El icono eterno femenino de Jean Paul Gaultier. Un bouquet seductor de flor de azahar y rosa contrastado con jengibre afrodisíaco, vainilla y ámbar cálido.',
    styleTag: 'elegante-intenso',
    styleLabel: 'Elegante & Intenso',
    dayTime: ['día', 'noche'],
    dayTimeLabel: 'Día · Noche',
    season: 'Otoño · Invierno · Primavera',
    occasion: 'Cenas elegantes, teatro, eventos clásicos y uso firma todo el año',
    intensity: 80,
    sillage: 82,
    longevityHours: '8–9 h',
    notes: {
      top: ['Flor de azahar', 'Anís estrellado', 'Rosa', 'Mandarina'],
      heart: ['Jengibre', 'Iris empolvado', 'Orquídea', 'Ylang-ylang'],
      base: ['Vainilla cálida', 'Ámbar', 'Almizcle', 'Sándalo'],
    },
    accords: [
      { name: 'Flor de Azahar', level: 92 },
      { name: 'Vainilla Empolvada', level: 88 },
      { name: 'Especiado Jengibre', level: 78 },
    ],
    keywords: ['azahar', 'rosa', 'jengibre', 'iris', 'vainilla', 'clasico', 'mujer', 'elegante'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/Classique_Eau_de_Toilette.jpeg',
    bottleSilhouette: 'corset-divine',
    theme: {
      bgHex: '#0B0608',
      haloPrimary: 'rgba(218, 128, 154, 0.22)',
      haloSecondary: 'rgba(138, 72, 92, 0.16)',
      accentHex: '#EC9DB4',
      glassHex: '#E59BB0',
      liquidHex: '#B6637B',
      metalHex: '#E9C5B5',
      stripeHex: '#F3B8C8',
    },
  },
  {
    id: 'la-belle-edp',
    index: '12',
    gender: 'mujer',
    collection: 'La Belle',
    name: 'La Belle Eau de Parfum',
    shortName: 'La Belle EDP',
    year: '2019',
    concentration: 'Eau de Parfum',
    family: 'Ámbar Vainilla Verde',
    perfumer: 'Quentin Bisch · Sonia Constant',
    tagline: 'Pera crujiente, vetiver luminoso y vainilla sedosa de jardín secreto.',
    narrative:
      'Equilibrio radiante entre frescor frutal y sensualidad envolvente. La pera verde abre con brillo cristalino antes de fundirse con vetiver terroso y vainilla pura.',
    styleTag: 'fresco-tropical',
    styleLabel: 'Fresco & Tropical',
    dayTime: ['día', 'noche'],
    dayTimeLabel: 'Día · Atardecer',
    season: 'Primavera · Verano · Otoño',
    occasion: 'Citas de día, tardes en terraza y escapadas románticas',
    intensity: 85,
    sillage: 83,
    longevityHours: '8–10 h',
    notes: {
      top: ['Pera fresca', 'Bergamota'],
      heart: ['Vetiver limpio', 'Notas florales'],
      base: ['Vaina de vainilla dulce'],
    },
    accords: [
      { name: 'Pera Jugosa', level: 94 },
      { name: 'Vainilla Luminosa', level: 90 },
      { name: 'Vetiver Fresco', level: 72 },
    ],
    keywords: ['pera', 'vainilla', 'vetiver', 'mujer', 'dia', 'primavera', 'belle'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/La_Belle_Eau_de_Parfum.jpeg',
    bottleSilhouette: 'pear-belle',
    theme: {
      bgHex: '#0A0507',
      haloPrimary: 'rgba(198, 66, 98, 0.22)',
      haloSecondary: 'rgba(54, 134, 108, 0.14)',
      accentHex: '#E87492',
      glassHex: '#C9486B',
      liquidHex: '#8E2242',
      metalHex: '#E8C574',
      stripeHex: '#43B892',
    },
  },
  {
    id: 'scandal-edp-mujer',
    index: '13',
    gender: 'mujer',
    collection: 'Scandal',
    name: 'Scandal Eau de Parfum',
    shortName: 'Scandal EDP',
    year: '2017',
    concentration: 'Eau de Parfum',
    family: 'Chipre Miel Floral',
    perfumer: 'Daphné Bugey · Fabrice Pellegrin · Christophe Raynaud',
    tagline: 'Miel dorada parisina, gardenia cremosa y pachulí nocturno.',
    narrative:
      'Audaz y adictiva como una noche en Pigalle. De día despierta con naranja sanguina y gardenia; al caer la noche revela un néctar denso de miel y cera de abeja.',
    styleTag: 'dulce-seductor',
    styleLabel: 'Dulce & Seductor',
    dayTime: ['noche', 'día'],
    dayTimeLabel: 'Noche · Tardes frías',
    season: 'Otoño · Invierno',
    occasion: 'Salidas nocturnas, cócteles y eventos donde dejar rastro',
    intensity: 90,
    sillage: 92,
    longevityHours: '9–11 h',
    notes: {
      top: ['Naranja sanguina', 'Mandarina'],
      heart: ['Miel dorada', 'Gardenia', 'Flor de azahar', 'Jazmín'],
      base: ['Cera de abeja', 'Pachulí', 'Caramelo', 'Regaliz'],
    },
    accords: [
      { name: 'Miel Dorada', level: 96 },
      { name: 'Flores Blancas', level: 86 },
      { name: 'Pachulí Chipre', level: 79 },
    ],
    keywords: ['miel', 'gardenia', 'naranja', 'pachuli', 'mujer', 'scandal', 'noche'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/Scandal_Eau_de_Parfum.jpeg',
    bottleSilhouette: 'scandal-femme',
    theme: {
      bgHex: '#0B0608',
      haloPrimary: 'rgba(224, 114, 146, 0.23)',
      haloSecondary: 'rgba(218, 162, 62, 0.16)',
      accentHex: '#F08DA9',
      glassHex: '#DF7A98',
      liquidHex: '#C65678',
      metalHex: '#E8C16A',
      stripeHex: '#F2A4BC',
    },
  },
  {
    id: 'gaultier-divine-le-parfum',
    index: '14',
    gender: 'mujer',
    collection: 'Gaultier Divine',
    name: 'Gaultier Divine Le Parfum',
    shortName: 'Divine Le Parfum',
    year: '2024',
    concentration: 'Parfum',
    family: 'Ámbar Floral Solar Intenso',
    perfumer: 'Quentin Bisch',
    tagline: 'Frangipani ardiente, sal marina y benjuí dorado bajo el sol del ocaso.',
    narrative:
      'La faceta más opulenta de Divine. Envuelve el lirio original en flor de frangipani solar y resinas cálidas de benjuí y ámbar para noches inolvidables.',
    styleTag: 'floral-solar',
    styleLabel: 'Floral & Solar',
    dayTime: ['noche', 'día'],
    dayTimeLabel: 'Atardecer · Noche',
    season: 'Primavera · Verano · Otoño',
    occasion: 'Galas de verano, bodas nocturnas y celebraciones de etiqueta',
    intensity: 91,
    sillage: 90,
    longevityHours: '10–11 h',
    notes: {
      top: ['Lirio solar', 'Brisa salina'],
      heart: ['Flor de frangipani', 'Ylang-ylang'],
      base: ['Benjuí dorado', 'Ámbar cálido'],
    },
    accords: [
      { name: 'Floral Solar Ámbar', level: 95 },
      { name: 'Benjuí Resinoso', level: 88 },
      { name: 'Sal Marina', level: 80 },
    ],
    keywords: ['frangipani', 'lirio', 'benjui', 'ambar', 'solar', 'mujer', 'gala', 'divine'],
    featuredSpotlight: false,
    imageUrl: '/src/assets/images/Gaultier_Divine_Le_Parfum.jpeg',
    bottleSilhouette: 'corset-divine',
    theme: {
      bgHex: '#0A0704',
      haloPrimary: 'rgba(232, 174, 62, 0.26)',
      haloSecondary: 'rgba(154, 98, 28, 0.18)',
      accentHex: '#F4C15B',
      glassHex: '#D89B34',
      liquidHex: '#9C6214',
      metalHex: '#F8D77E',
      stripeHex: '#E5B24A',
    },
  },
];