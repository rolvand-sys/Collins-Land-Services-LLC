import type {
  CmsDensityOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const COLLINS_GOOGLE_PROFILE_URL = 'https://share.google/PEtB4KqaDbdXb5qj4';
export const COLLINS_FACEBOOK_URL = 'https://www.facebook.com/CollinsLandServicesLLC';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: '4.1.0',
  updatedAt: '2026-12-29T18:00:00.000Z',
  theme: {
    primaryColor: '#2EAB62',
    primaryDarkColor: '#1E7A44',
    accentColor: '#7AE2A3',
    lightGreenColor: '#6AD896',
    darkSurfaceColor: '#1D2224',
    darkCardColor: '#2A3032',
  },
  business: {
    businessName: 'Collins Land Services, LLC',
    shortName: 'Collins Land Services',
    brandMonogram: 'CLS',
    ownerName: 'Jayson Cain',
    assistantName: 'Grace',
    primaryKeyword: {
      en: 'Land Clearing Built to Last.',
      es: 'Limpieza de Terrenos Que Perdura.',
    },
    cityState: '1055 Scotland Rd, Havana, FL 32333',
    serviceArea:
      'Havana, Tallahassee & North Florida — Gadsden, Leon, Jackson, Wakulla, Jefferson & Liberty Counties, plus Pensacola & statewide FDOT and municipal projects',
    serviceCities: [
      'Havana',
      'Tallahassee',
      'Midway',
      'Quincy',
      'Crawfordville',
      'Marianna',
      'Monticello',
      'Perry',
      'Gadsden County',
      'Leon County',
      'Jackson County',
      'Wakulla County',
    ],
    phone: '(850) 739-8733',
    phoneHref: 'tel:+18507398733',
    email: 'info@collinsland.com',
    operatingHours: {
      en: 'Mon–Fri · 7:00 AM – 5:00 PM',
      es: 'Lun–Vie · 7:00 AM – 5:00 PM',
    },
    googleRating: 4.4,
    googleReviewCount: 19,
    googleRatingLabel: {
      en: 'Google Business · Facebook',
      es: 'Google Business · Facebook',
    },
    logoUrl: '/assets/collins/logo.png',
    heroImageUrl: '/assets/collins/01.jpg',
    assistantAvatarUrl: '/assets/collins/grace-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.15,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 de Acre',
        subtitleEn: 'Residential lot, brush & yard edge cleanup',
        subtitleEs: 'Lote residencial, maleza y bordes',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Homesite mulching & underbrush clearing',
        subtitleEs: 'Desbroce forestal y limpieza de maleza',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full acre forestry mulching & selective clearing',
        subtitleEs: 'Acre completo de desbroce selectivo',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Multi-acre tract clearing, firebreaks & lanes',
        subtitleEs: 'Parcela rural, cortafuegos y accesos',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres (Bulk)',
        labelEs: '5+ Acres (Descuento)',
        subtitleEn: 'Large tracts, commercial & ROW · 15% volume savings',
        subtitleEs: 'Terrenos grandes y comerciales · 15% de ahorro',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Saplings',
        labelEs: 'Maleza Ligera y Brotes',
        descriptionEn: 'Tall grass, small saplings, light undergrowth & fence edge clearing.',
        descriptionEs: 'Pasto alto, brotes pequeños, maleza ligera y linderos.',
        fixedRates: {
          '0.25': [1100, 1450],
          '0.50': [1350, 1775],
          '1.00': [1750, 2275],
          '2.00': [3100, 4100],
        },
        perAcreRange: [1450, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Moderate Timber & Underbrush',
        labelEs: 'Vegetación y Maleza Media',
        descriptionEn: 'Thick pine underbrush, hardwoods, vines & overgrown residential/rural tracts.',
        descriptionEs: 'Maleza densa bajo pinos, enredaderas y terrenos cubiertos.',
        fixedRates: {
          '0.25': [1450, 1925],
          '0.50': [1800, 2400],
          '1.00': [2350, 3100],
          '2.00': [4300, 5650],
        },
        perAcreRange: [1950, 2600],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Dense Woods & Storm Debris',
        labelEs: 'Bosque Denso y Escombro',
        descriptionEn: 'Heavy wooded tracts, downed timber, storm debris & full clearing prep.',
        descriptionEs: 'Vegetación pesada, árboles caídos y despeje completo.',
        fixedRates: {
          '0.25': [1850, 2450],
          '0.50': [2300, 3050],
          '1.00': [3050, 4050],
          '2.00': [5750, 7550],
        },
        perAcreRange: [2650, 3550],
      },
    ],
    addons: [
      {
        id: 'tree-removal-stumps',
        icon: 'disc',
        price: 650,
        labelEn: 'Tree Removal & Stump Grinding',
        labelEs: 'Tala de Árboles y Destoconado',
        descriptionEn: 'Targeted tree removal, limb pruning, or deep stump grinding below grade.',
        descriptionEs: 'Remoción puntual de árboles, poda o triturado de tocones.',
      },
      {
        id: 'storm-debris-hauling',
        icon: 'wrench',
        price: 750,
        labelEn: 'Storm Cleanup & Debris Hauling',
        labelEs: 'Limpieza por Tormenta y Acarreo',
        descriptionEn: 'Post-storm downed limb processing, chipping, and full haul-off.',
        descriptionEs: 'Procesamiento y retiro completo de ramas y escombros de tormenta.',
      },
      {
        id: 'fence-line-row',
        icon: 'shovel',
        price: 600,
        labelEn: 'Fence Line & Right-of-Way Prep',
        labelEs: 'Linderos y Derecho de Vía',
        descriptionEn: 'Clean perimeter corridors ready for chain-link, farm fencing, or access roads.',
        descriptionEs: 'Despeje perimetral listo para cercas o caminos de acceso.',
      },
      {
        id: 'hydroseeding-sod',
        icon: 'truck',
        price: 850,
        labelEn: 'Hydroseeding, Grading & Site Finish',
        labelEs: 'Siembra, Nivelación y Acabado',
        descriptionEn: 'Erosion control, surface smoothing, sodding, or hydroseeding after clearing.',
        descriptionEs: 'Control de erosión, nivelación, césped o hidrosiembra final.',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Veteran Owned · Est. 2018 · Havana, Tallahassee & North Florida',
        es: 'Propiedad de Veteranos · Desde 2018 · Norte de Florida',
      },
      licensedLabel: {
        en: 'Commercial, Municipal & Residential Land Clearing',
        es: 'Comercial, Municipal y Residencial',
      },
      spanishBadge: {
        en: 'Veteran Owned · Est. 2018',
        es: 'Propiedad de Veteranos · Est. 2018',
      },
      subheadline: {
        en: 'High-production forestry mulching, land clearing, technical tree services, right-of-way maintenance, fence line projects, and storm debris hauling across Tallahassee, Havana, and North Florida—backed by 320hp Barko, CAT & Deere equipment.',
        es: 'Desbroce forestal de alta capacidad, limpieza de terrenos, servicios arborísticos, mantenimiento de derechos de vía, cercas y retiro de escombros por tormentas en Tallahassee, Havana y el Norte de Florida.',
      },
      ctaEstimate: {
        en: 'Instant Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call Now',
        es: 'Llamar Ahora',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Cobertura',
      },
      formTitle: {
        en: 'Request Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Tell us about your site—our team responds within one business day with honest, clear pricing.',
        es: 'Cuéntanos sobre tu propiedad: respondemos en un día hábil con una propuesta clara y honesta.',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Transparent Pricing · Preliminary Ballpark',
        es: 'Estimador Transparente · Referencia Rápida',
      },
      title: {
        en: 'Instant Forestry Mulching & Clearing Estimator',
        es: 'Calcula Tu Proyecto de Terreno al Instante',
      },
      subtitle: {
        en: 'Enter any acreage size, select timber and underbrush density, and add optional tree removal, storm debris hauling, fence line clearing, or site finish. 15% volume savings apply at 5+ acres.',
        es: 'Ingresa el tamaño de tu terreno, elige la densidad de vegetación y agrega tala, retiro de escombros, linderos o nivelación. 15% de descuento desde 5 acres.',
      },
      bulkDiscountBadge: {
        en: '15% Volume Discount Applied (5+ Acres)',
        es: '15% de Descuento por Volumen Aplicado',
      },
      disclaimer: {
        en: 'Preliminary estimates include equipment mobilization. Final pricing depends on vegetation density, tree sizes, terrain access & disposal scope—confirmed free on site.',
        es: 'Los montos son estimados preliminares. El costo final depende de la densidad vegetal, tamaño de árboles, acceso y retiro—confirmado gratis en sitio.',
      },
      lockFormTitle: {
        en: 'Lock Estimate & Book Walk-Through',
        es: 'Fija Tu Estimado y Agenda Visita Gratis',
      },
      lockFormSubtitle: {
        en: 'Send your property specs directly to Collins Land Services, LLC.',
        es: 'Envía los detalles de tu terreno directamente a Collins Land Services, LLC.',
      },
    },
    calendar: {
      kicker: {
        en: 'Live Walk-Through Calendar · Mon–Fri 7 AM – 5 PM',
        es: 'Agenda en Vivo · Lun–Vie 7 AM – 5 PM',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Evaluación Gratuita en Sitio',
      },
      subtitle: {
        en: 'Pick an open weekday window so our estimating team can inspect access, timber density, and project goals and deliver a written proposal.',
        es: 'Elige un día hábil y horario disponible para recorrer tu propiedad, evaluar accesos y vegetación y entregarte una propuesta escrita.',
      },
    },
    services: {
      kicker: {
        en: 'Commercial, Municipal & Residential · Heavy Forestry Fleet',
        es: 'Comercial, Municipal y Residencial · Flota Forestal',
      },
      title: {
        en: 'Our Land Clearing & Tree Services',
        es: 'Nuestros Servicios de Terrenos y Árboles',
      },
      subtitle: {
        en: 'From multi-million-dollar FDOT right-of-way and airport clearing contracts to selective residential live oak preservation and backyard recovery—built for safety, speed, and lasting results.',
        es: 'Desde contratos de infraestructura FDOT y aeropuertos hasta preservación selectiva de robles y recuperación residencial: seguridad, rapidez y resultados duraderos.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Published Field Work · 12 Verified Projects',
        es: 'Trabajos Reales Publicados · 12 Fotos',
      },
      title: {
        en: 'North Florida Clearing, Tree & Infrastructure Work',
        es: 'Proyectos Reales en el Norte de Florida',
      },
      subtitle: {
        en: 'Published project photography from Collins Land Services, LLC—featuring our Barko 930B, CAT & Deere fleet, FDOT fence and right-of-way work, airport clearing, crew operations, and residential transformations.',
        es: 'Fotografía real publicada por Collins Land Services, LLC: flota Barko 930B, CAT y Deere, trabajos FDOT, aeropuertos, cuadrillas y transformaciones residenciales.',
      },
    },
    reviews: {
      kicker: {
        en: '4.4 Stars · 19 Verified Reviews · North Florida',
        es: '4.4 Estrellas · 19 Reseñas · Norte de Florida',
      },
      title: {
        en: 'What Clients & Partners Say About Our Crew',
        es: 'Opiniones de Clientes y Aliados',
      },
      subtitle: {
        en: 'Explore feedback from homeowners, commercial clients, and public-sector partners—or visit our verified Google Business and Facebook profiles.',
        es: 'Explora opiniones de propietarios, clientes comerciales y entidades públicas, o visita nuestros perfiles verificados en Google Business y Facebook.',
      },
      leaveReviewNote: {
        en: 'Connect with Collins Land Services, LLC on Google & Facebook',
        es: 'Conecta con Collins Land Services, LLC en Google y Facebook',
      },
    },
    faq: {
      kicker: {
        en: 'Straight Answers Before Mobilization',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Frequently Asked Questions',
        es: 'Dudas Comunes Sobre Nuestro Servicio',
      },
      subtitle: {
        en: 'Key details on forestry mulching, tree services, municipal & FDOT contracts, equipment capabilities, storm cleanup, and our North Florida service area.',
        es: 'Información clave sobre desbroce forestal, servicios arborísticos, contratos municipales, equipos, limpieza por tormentas y cobertura.',
      },
    },
    footer: {
      tagline: {
        en: 'Veteran-owned since 2018. Commercial, municipal, aviation, and residential forestry mulching, land clearing, tree services, right-of-way maintenance, and storm debris hauling from Havana & Tallahassee across North Florida.',
        es: 'Propiedad de veteranos desde 2018. Desbroce forestal, limpieza de terrenos, servicios arborísticos, derechos de vía y retiro de escombros desde Havana y Tallahassee para todo el Norte de Florida.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        'Hi! I’m Grace with Collins Land Services, LLC. Ask me about forestry mulching, land clearing, tree services, fence lines, storm cleanup, or right-of-way work—or book your free on-site estimate!',
      welcomeEs:
        '¡Hola! Soy Grace de Collins Land Services, LLC. Pregúntame sobre desbroce forestal, limpieza de terrenos, tala y poda de árboles, cercas, escombros por tormenta o contratos de vía—¡o agenda tu estimado gratis!',
      extraInstructions:
        'Collins Land Services, LLC is a veteran-owned land clearing and tree services company established in 2018, headquartered at 1055 Scotland Rd, Havana, FL 32333 (mailing: P.O. Box 217, Havana, FL 32333), just north of Tallahassee. Service area: Gadsden, Leon, Jackson, Wakulla, Jefferson, and Liberty Counties (Havana, Tallahassee, Midway, Quincy, Crawfordville, Marianna, Monticello, Perry), plus Pensacola and statewide FDOT, municipal, and aviation contracts. Leadership: Jayson Cain (CEO, FDEP Qualified Stormwater Mgmt Inspector, FDACS Commercial Pesticide Applicator, FNGLA Certified), Cory Whiddon (Estimator / Senior PM, BS Horticulture, FDOT Advanced MOT), Will Bryan (Project Superintendent, FDOT Advanced MOT, CDL). Core Services: (1) Forestry Mulching & Selective Clearing, (2) Land Clearing & Site Prep, (3) Tree Services (technical/crane-assisted removal, pruning, stump grinding), (4) Right-of-Way & Government/Municipal Clearing (FDOT safety clearing, roadside maintenance, ditch restoration), (5) Storm Cleanup & Debris Hauling, (6) Fence Line Clearing & Large Fence Installation (including 6-ft chain-link), plus Airport Obstruction Clearing & Hydroseeding. Fleet: Barko 930B (320hp w/ Fecon BH230HXD 100" head), ASV 120 (120hp w/ Dennis Cimaf 180D 74" head), Cat 299D2 (106hp w/ Dennis Cimaf 150D 59" head), CAT excavator w/ forestry mulcher, and Deere excavators. Notable completed contracts include FDOT T3823 Safety Clearing ($2.2M), FDOT E3U91 Fence Replacement ($1.49M), NWFWMD Hurricane Debris Reduction ($1.72M & $429K), APD Hurricane Michael Storm Contract ($1.41M), Pensacola International Airport Obstruction Clearing ($331K, 8 acres + hydroseeding), and Jackson County Roadside Maintenance ($318K). Hours: Mon–Fri 7:00 AM – 5:00 PM (responds to estimate requests within one business day). Phone: (850) 739-8733. Email: info@collinsland.com. Google rating: 4.4 stars across 19 reviews. Verified Profiles: Google Business (https://share.google/PEtB4KqaDbdXb5qj4) and Facebook (https://www.facebook.com/CollinsLandServicesLLC). IMPORTANT: NEVER link to or mention the old external website URL.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching',
      titleEs: 'Desbroce Forestal',
      summaryEn:
        'High-production mulching using our 320hp Barko 930B, ASV 120, and Cat 299D2 fleet with Dennis Cimaf and Fecon heads—grinding underbrush, saplings, and overgrowth into erosion-controlling mulch on site.',
      summaryEs:
        'Desbroce de alta producción con nuestra flota Barko 930B (320 hp), ASV 120 y Cat 299D2 equipada con cabezales Dennis Cimaf y Fecon, convirtiendo la maleza en mantillo protector.',
      highlightsEn: [
        'Selective clearing that preserves mature live oaks & pines',
        'Firebreaks, trails, pasture reclamation & shooting lanes',
        'Zero burn piles and minimal ground disturbance',
      ],
      highlightsEs: [
        'Despeje selectivo conservando robles y pinos maduros',
        'Cortafuegos, senderos y recuperación de potreros',
        'Sin quemas ni daños profundos al suelo',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'layers',
      titleEn: 'Land Clearing & Site Prep',
      titleEs: 'Limpieza de Terrenos y Preparación',
      summaryEn:
        'Full residential, commercial, and large-acreage clearing for homesites, developments, retaining walls, and drainage—backed by heavy excavators, grading, sodding, and hydroseeding.',
      summaryEs:
        'Limpieza integral residencial, comercial y de grandes extensiones para obra nueva, drenaje y muros de contención, con excavadoras pesadas, nivelación, césped e hidrosiembra.',
      highlightsEn: [
        'Small residential lots through 100+ acre tracts',
        'Selective canopy thinning & property line expansion',
        'Ready-to-build surfaces with erosion control options',
      ],
      highlightsEs: [
        'Desde lotes residenciales hasta más de 100 acres',
        'Expansión de linderos y aclareo de dosel',
        'Superficies listas con control de erosión',
      ],
    },
    {
      id: 'tree-services',
      number: '03',
      icon: 'shield',
      titleEn: 'Tree Services & Stump Grinding',
      titleEs: 'Servicios Arborísticos y Tocones',
      summaryEn:
        'Safe, technical tree removal—including crane-assisted removals near homes and structures—along with canopy pruning, hazard limb trimming, and below-grade stump grinding.',
      summaryEs:
        'Tala técnica y segura—incluyendo operaciones con grúa cerca de viviendas—junto con poda estructural, retiro de ramas peligrosas y destoconado bajo nivel.',
      highlightsEn: [
        'Technical & crane-assisted hazardous tree removals',
        'Live oak canopy trimming & clearance pruning',
        'Stump grinding & full cleanup leaving yards neat',
      ],
      highlightsEs: [
        'Remociones técnicas de árboles de riesgo con grúa',
        'Poda de robles vivos y despeje de copas',
        'Destoconado completo y patio limpio',
      ],
    },
    {
      id: 'right-of-way-government',
      number: '04',
      icon: 'landmark',
      titleEn: 'Right-of-Way & Municipal Clearing',
      titleEs: 'Derechos de Vía y Obra Pública',
      summaryEn:
        'Proven prime and subcontractor experience on multi-million-dollar FDOT safety clearing, roadside maintenance, outfall ditch restoration, and on-airport obstruction clearing across Florida.',
      summaryEs:
        'Experiencia comprobada en contratos millonarios de FDOT, mantenimiento vial, restauración de drenajes y despeje de obstrucciones en aeropuertos de Florida.',
      highlightsEn: [
        'FDOT Advanced MOT certified leadership on staff',
        'Roadside mowing, litter removal & ditch restoration',
        'Airport obstruction clearing & FAA-compliant hydroseeding',
      ],
      highlightsEs: [
        'Liderazgo certificado FDOT Advanced MOT',
        'Mantenimiento vial, limpieza y canales de drenaje',
        'Despeje aeroportuario e hidrosiembra profesional',
      ],
    },
    {
      id: 'storm-cleanup-hauling',
      number: '05',
      icon: 'cloud-lightning',
      titleEn: 'Storm Cleanup & Debris Hauling',
      titleEs: 'Tormentas y Retiro de Escombros',
      summaryEn:
        'Rapid disaster-response debris reduction and hauling backed by our track record executing NWFWMD and Agency for Persons with Disabilities hurricane recovery contracts.',
      summaryEs:
        'Respuesta rápida para reducción y acarreo de escombros tras huracanes, respaldada por nuestra trayectoria con NWFWMD y agencias estatales de recuperación.',
      highlightsEn: [
        'Downed timber, hurricane limbs & bulk debris hauling',
        'Large-scale vegetative debris reduction capacity',
        'Safe restoration of driveways, roads & structures',
      ],
      highlightsEs: [
        'Retiro de árboles caídos y escombros a gran escala',
        'Capacidad industrial para reducción de residuos vegetales',
        'Restauración segura de accesos y estructuras',
      ],
    },
    {
      id: 'fence-line-clearing',
      number: '06',
      icon: 'wrench',
      titleEn: 'Fence Line Clearing & Installation',
      titleEs: 'Cercas y Despeje de Linderos',
      summaryEn:
        'Clean boundary and right-of-way clearing paired with commercial and FDOT-grade fence replacement—including miles of 6-foot chain-link, farm, and perimeter security fencing.',
      summaryEs:
        'Despeje preciso de linderos combinado con instalación comercial y FDOT de cercas perimetrales, malla ciclónica de 6 pies y cercados rurales.',
      highlightsEn: [
        'Tight-access mulching along existing fence lines',
        'Large-scale 6-ft chain-link & FDOT fence projects',
        'Survey-ready clear corridors & haul-off of old wire',
      ],
      highlightsEs: [
        'Desbroce preciso junto a cercas existentes',
        'Proyectos de malla ciclónica y cercados FDOT',
        'Corredores limpios y retiro de alambre antiguo',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'collins-barko-sunset',
      url: '/assets/collins/01.jpg',
      titleEn: 'Barko 930B (320hp) Forestry Mulcher',
      titleEs: 'Desbrozadora Forestal Barko 930B (320 hp)',
      locationEn: 'North Florida',
      locationEs: 'Norte de Florida',
      captionEn:
        'Our flagship 320hp Barko 930B equipped with a 100-inch Fecon BH230HXD mulcher head powering through dense timber at sunset.',
      captionEs:
        'Nuestro equipo insignia Barko 930B de 320 hp con cabezal Fecon BH230HXD de 100 pulgadas trabajando al atardecer.',
    },
    {
      id: 'collins-heavy-fleet',
      url: '/assets/collins/02.jpg',
      titleEn: 'Heavy Clearing & Mulching Fleet',
      titleEs: 'Flota Pesada de Desbroce y Excavación',
      locationEn: 'Gadsden & Leon Area',
      locationEs: 'Área de Gadsden y Leon',
      captionEn:
        'Dual Barko 930B forestry mulchers paired with heavy excavators staged on a large-acreage clearing tract.',
      captionEs:
        'Dos desbrozadoras Barko 930B junto a excavadoras pesadas desplegadas en un terreno de gran extensión.',
    },
    {
      id: 'collins-cleared-pine-tract',
      url: '/assets/collins/03.jpg',
      titleEn: 'Cleared Pine Tract & Mulch Finish',
      titleEs: 'Terreno de Pinos Despejado con Mantillo',
      locationEn: 'North Florida',
      locationEs: 'Norte de Florida',
      captionEn:
        'Selective underbrush clearing beneath tall Florida pines leaving a smooth, nutrient-rich organic mulch blanket.',
      captionEs:
        'Limpieza selectiva de maleza bajo pinos altos dejando una capa uniforme de mantillo orgánico.',
    },
    {
      id: 'collins-cat-mulcher',
      url: '/assets/collins/04.jpg',
      titleEn: 'CAT Excavator Mulcher Operation',
      titleEs: 'Excavadora CAT con Cabezal Forestal',
      locationEn: 'Tallahassee Area, FL',
      locationEs: 'Área de Tallahassee, FL',
      captionEn:
        'Extended-reach CAT excavator with hydraulic mulching head clearing thick overgrowth, slopes, and hard-to-reach banks.',
      captionEs:
        'Excavadora CAT con cabezal triturador hidráulico despejando maleza densa, taludes y zonas de difícil acceso.',
    },
    {
      id: 'collins-field-crew',
      url: '/assets/collins/05.jpg',
      titleEn: 'Our Veteran-Owned Field Team',
      titleEs: 'Nuestro Equipo en Campo',
      locationEn: 'Havana & Tallahassee, FL',
      locationEs: 'Havana y Tallahassee, FL',
      captionEn:
        'Trained, safety-focused Collins Land Services crew working alongside our CAT forestry skid steer on an active clearing site.',
      captionEs:
        'Personal capacitado y enfocado en seguridad de Collins Land Services operando nuestro equipo forestal CAT.',
    },
    {
      id: 'collins-airport-perimeter',
      url: '/assets/collins/06.jpg',
      titleEn: 'On-Airport Obstruction Clearing',
      titleEs: 'Despeje en Perímetro Aeroportuario',
      locationEn: 'Florida Aviation Project',
      locationEs: 'Proyecto Aeroportuario en FL',
      captionEn:
        'Deere excavator clearing dense woody obstructions along an active airfield perimeter under strict safety protocols.',
      captionEs:
        'Excavadora Deere removiendo obstrucciones vegetales densas junto al perímetro de pista bajo estricta seguridad.',
    },
    {
      id: 'collins-pensacola-airport',
      url: '/assets/collins/07.jpg',
      titleEn: 'Pensacola International Airport Clearing',
      titleEs: 'Aeropuerto Internacional de Pensacola',
      locationEn: 'Pensacola, FL',
      locationEs: 'Pensacola, FL',
      captionEn:
        'Eight-acre obstruction clearing and hydroseeding project ($331,000 contract) delivered cleanly alongside airport operations.',
      captionEs:
        'Proyecto de despeje de 8 acres e hidrosiembra ($331,000) completado junto a operaciones aeroportuarias.',
    },
    {
      id: 'collins-barko-action',
      url: '/assets/collins/08.jpg',
      titleEn: 'Dense Timber Mulching in Action',
      titleEs: 'Desbroce Forestal en Acción',
      locationEn: 'North Florida',
      locationEs: 'Norte de Florida',
      captionEn:
        'High-capacity mulching converting thick pine scrub and saplings into walkable ground cover in a single pass.',
      captionEs:
        'Trituración forestal de alta capacidad transformando matorral denso en cobertura limpia en una sola pasada.',
    },
    {
      id: 'collins-fdot-fence',
      url: '/assets/collins/09.jpg',
      titleEn: 'FDOT Fence Line & 6′ Chain-Link',
      titleEs: 'Linderos FDOT y Malla Ciclónica',
      locationEn: 'Florida Corridor',
      locationEs: 'Corredor Vial en FL',
      captionEn:
        'Cleared corridor and commercial-grade 6-foot chain-link fence replacement completed on state right-of-way.',
      captionEs:
        'Corredor despejado e instalación de cerca ciclónica comercial de 6 pies en derecho de vía estatal.',
    },
    {
      id: 'collins-jackson-county',
      url: '/assets/collins/10.jpg',
      titleEn: 'Jackson County Roadside Maintenance',
      titleEs: 'Mantenimiento Vial en Jackson County',
      locationEn: 'Jackson County, FL',
      locationEs: 'Condado de Jackson, FL',
      captionEn:
        'Veteran-owned crew and Collins Land Services equipment staging along a North Florida roadside maintenance contract ($318,568).',
      captionEs:
        'Equipo y personal veterano en labores de mantenimiento vial para el contrato de Jackson County ($318,568).',
    },
    {
      id: 'collins-live-oak-canopy',
      url: '/assets/collins/11.jpg',
      titleEn: 'Selective Live Oak Canopy Expansion',
      titleEs: 'Expansión Selectiva Bajo Robles Vivos',
      locationEn: 'Tallahassee, FL',
      locationEs: 'Tallahassee, FL',
      captionEn:
        'Property line expansion preserving signature mature live oaks while opening clean backyard space and sightlines.',
      captionEs:
        'Expansión de lindero conservando robles maduros emblemáticos y abriendo un patio amplio y despejado.',
    },
    {
      id: 'collins-poolside-wall',
      url: '/assets/collins/12.jpg',
      titleEn: 'Poolside Clearing & Retaining Wall',
      titleEs: 'Limpieza de Jardín y Muro de Contención',
      locationEn: 'Tallahassee Area, FL',
      locationEs: 'Área de Tallahassee, FL',
      captionEn:
        'Before-and-after residential transformation clearing dense hillside brush behind a pool and finishing with a clean retaining wall.',
      captionEs:
        'Transformación residencial de antes y después despejando maleza en ladera junto a piscina con nuevo muro de contención.',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Birdeye Verified Client',
      locationEn: 'Tallahassee Area, FL',
      locationEs: 'Área de Tallahassee, FL',
      serviceEn: 'Forestry Mulching & Clearing',
      serviceEs: 'Desbroce y Limpieza',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Excellent Service. Provided a quote promptly and prices were very reasonable for a professional company. Workers were professional and completed work in a timely manner and safely. Would recommend and use again.',
      textEs:
        'Excelente servicio. Entregaron la cotización rápidamente y los precios fueron muy razonables para una empresa profesional. Los trabajadores fueron profesionales y completaron el trabajo a tiempo y de forma segura. Lo recomendaría y volvería a contratar.',
    },
    {
      id: 'rev-2',
      author: 'Residential Homeowner',
      locationEn: 'Havana, FL',
      locationEs: 'Havana, FL',
      serviceEn: 'Selective Clearing & Tree Care',
      serviceEs: 'Limpieza Selectiva y Árboles',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Opened up our overgrown backyard and preserved the mature live oaks we wanted to keep. Left the property neat, clean, and ready to enjoy right after wrapping up.',
      textEs:
        'Abrieron nuestro patio cubierto de maleza y conservaron los robles maduros que queríamos mantener. Dejaron toda la propiedad limpia y lista para disfrutar.',
    },
    {
      id: 'rev-3',
      author: 'Property Owner',
      locationEn: 'Midway, FL',
      locationEs: 'Midway, FL',
      serviceEn: 'Forestry Mulching',
      serviceEs: 'Desbroce Forestal',
      rating: 4,
      dateEn: '',
      dateEs: '',
      textEn:
        'Responsive communication from estimate through walk-through. Their forestry mulching crew turned thick underbrush into a clean, walkable mulch layer without tear-up or burn piles.',
      textEs:
        'Comunicación ágil desde la cotización hasta la entrega. Su equipo convirtió la maleza espesa en una capa uniforme de mantillo transitable sin quemas ni destrozos.',
    },
    {
      id: 'rev-4',
      author: 'Commercial Client',
      locationEn: 'Tallahassee, FL',
      locationEs: 'Tallahassee, FL',
      serviceEn: 'Site Clearing & Debris Hauling',
      serviceEs: 'Limpieza de Sitio y Acarreo',
      rating: 4,
      dateEn: '',
      dateEs: '',
      textEn:
        'Dependable commercial crew with heavy-duty equipment sized right for tight timelines. Safe operation, clear expectations, and thorough final cleanup.',
      textEs:
        'Equipo comercial confiable con maquinaria pesada adecuada para plazos exigentes. Operación segura, alcance claro y limpieza final muy completa.',
    },
    {
      id: 'rev-5',
      author: 'Municipal Partner',
      locationEn: 'Jackson County, FL',
      locationEs: 'Condado de Jackson, FL',
      serviceEn: 'Right-of-Way & Roadside Work',
      serviceEs: 'Derechos de Vía y Carreteras',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Strong track record on roadside maintenance, ditch clearing, and fence line corridors. MOT-certified supervision keeps crews organized and traffic-safe.',
      textEs:
        'Sólida trayectoria en mantenimiento vial, limpieza de drenajes y despeje de cercas. Su supervisión certificada MOT mantiene el trabajo organizado y seguro.',
    },
    {
      id: 'rev-6',
      author: 'Aviation Facility',
      locationEn: 'Pensacola, FL',
      locationEs: 'Pensacola, FL',
      serviceEn: 'Airport Obstruction Clearing',
      serviceEs: 'Despeje Aeroportuario',
      rating: 4,
      dateEn: '',
      dateEs: '',
      textEn:
        'Completed multi-acre perimeter obstruction clearing and hydroseeding cleanly and on schedule under strict airfield access and safety protocols.',
      textEs:
        'Completaron el despeje de obstrucciones en varios acres y la hidrosiembra a tiempo bajo estrictos protocolos de seguridad aeroportuaria.',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      questionEn: 'What services does Collins Land Services, LLC provide?',
      questionEs: '¿Qué servicios ofrece Collins Land Services, LLC?',
      answerEn:
        'We handle Forestry Mulching, Residential & Commercial Land Clearing, Technical Tree Services & Stump Grinding, FDOT & Municipal Right-of-Way Clearing, Storm Cleanup & Debris Hauling, Fence Line Clearing & Chain-Link Installation, and Airport Obstruction Clearing with Hydroseeding.',
      answerEs:
        'Ofrecemos Desbroce Forestal, Limpieza de Terrenos residencial y comercial, Servicios Arborísticos y Destoconado, Derechos de Vía FDOT y municipales, Limpieza por Tormentas y Acarreo, Cercas y Linderos, y Despeje Aeroportuario con Hidrosiembra.',
    },
    {
      id: 'faq-2',
      questionEn: 'Which areas of Florida do you serve?',
      questionEs: '¿Qué zonas de Florida atienden?',
      answerEn:
        'Based in Havana, FL (1055 Scotland Rd), we serve Tallahassee and North Florida—including Gadsden, Leon, Jackson, Wakulla, Jefferson, and Liberty Counties (Havana, Midway, Quincy, Crawfordville, Marianna, Monticello, Perry)—plus Pensacola and statewide government and FDOT contracts.',
      answerEs:
        'Desde Havana, FL (1055 Scotland Rd), cubrimos Tallahassee y el Norte de Florida—condados de Gadsden, Leon, Jackson, Wakulla, Jefferson y Liberty—además de Pensacola y contratos estatales y FDOT.',
    },
    {
      id: 'faq-3',
      questionEn: 'What heavy equipment does your crew run?',
      questionEs: '¿Con qué maquinaria cuentan?',
      answerEn:
        'Our forestry fleet includes a 320hp Barko 930B with a 100" Fecon BH230HXD head, an ASV 120 with a 74" Dennis Cimaf 180D head, a Cat 299D2 with a 59" Dennis Cimaf 150D head, plus CAT mulcher excavators and Deere excavators for high-production clearing and tight residential access.',
      answerEs:
        'Nuestra flota incluye una Barko 930B (320 hp) con cabezal Fecon de 100", ASV 120 con Dennis Cimaf de 74", Cat 299D2 con Dennis Cimaf de 59", además de excavadoras CAT y Deere para gran escala o accesos reducidos.',
    },
    {
      id: 'faq-4',
      questionEn: 'Are you experienced with FDOT, airport, and storm recovery contracts?',
      questionEs: '¿Tienen experiencia en contratos FDOT, aeropuertos y huracanes?',
      answerEn:
        'Yes. Since 2018, our veteran-owned team has delivered multi-million-dollar contracts including FDOT safety clearing & fence replacement, NWFWMD hurricane debris reduction, Agency for Persons with Disabilities storm recovery, Jackson County roadside maintenance, and Pensacola International Airport clearing.',
      answerEs:
        'Sí. Desde 2018 nuestro equipo veterano ha ejecutado contratos millonarios para FDOT, reducción de escombros con NWFWMD, recuperación ante huracanes, mantenimiento vial en Jackson County y despeje en el Aeropuerto de Pensacola.',
    },
    {
      id: 'faq-5',
      questionEn: 'Can you selectively keep my mature live oaks while clearing brush?',
      questionEs: '¿Pueden conservar mis robles maduros al desbrozar?',
      answerEn:
        'Absolutely. We specialize in selective forestry mulching and live oak canopy care—clearing unwanted undergrowth, invasive vines, and saplings while protecting the shade trees that add beauty and value to your property.',
      answerEs:
        'Por supuesto. Nos especializamos en desbroce selectivo y cuidado de robles vivos, eliminando maleza densa y brotes mientras protegemos los árboles de sombra que dan valor a tu propiedad.',
    },
    {
      id: 'faq-6',
      questionEn: 'How quickly can I get a free estimate?',
      questionEs: '¿Qué tan rápido puedo obtener un estimado gratis?',
      answerEn:
        'We respond to estimate requests within one business day. Call (850) 739-8733, email info@collinsland.com, ask Grace in the live chat, or pick an open weekday window on our booking calendar above.',
      answerEs:
        'Respondemos a las solicitudes de cotización en un día hábil. Llama al (850) 739-8733, escribe a info@collinsland.com, habla con Grace en el chat en vivo o elige un horario en nuestro calendario de arriba.',
    },
  ],
};

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    if (!lot.isFivePlus && lot.pricingMode === 'fixed' && density.fixedRates[lot.id]) {
      anchors.push({
        acres: lot.acres,
        range: density.fixedRates[lot.id],
      });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  if (anchors.length === 0) {
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((safeAcres * density.perAcreRange[0]) / 25) * 25
    );
    const max = Math.max(min, Math.round((safeAcres * density.perAcreRange[1]) / 25) * 25);
    return [min, max];
  }

  for (const anchor of anchors) {
    if (Math.abs(safeAcres - anchor.acres) < 0.001) {
      return [anchor.range[0], anchor.range[1]];
    }
  }

  if (safeAcres < anchors[0].acres) {
    const ratio = safeAcres / anchors[0].acres;
    const min = Math.max(
      pricing.minimumMobilizationFee,
      Math.round((anchors[0].range[0] * ratio) / 25) * 25
    );
    const max = Math.max(
      min,
      Math.round((anchors[0].range[1] * ratio) / 25) * 25
    );
    return [min, max];
  }

  const lastAnchor = anchors[anchors.length - 1];
  if (safeAcres <= lastAnchor.acres) {
    for (let i = 0; i < anchors.length - 1; i++) {
      const low = anchors[i];
      const high = anchors[i + 1];
      if (safeAcres >= low.acres && safeAcres <= high.acres) {
        const t = (safeAcres - low.acres) / Math.max(0.001, high.acres - low.acres);
        const min = Math.round((low.range[0] + t * (high.range[0] - low.range[0])) / 25) * 25;
        const max = Math.round((low.range[1] + t * (high.range[1] - low.range[1])) / 25) * 25;
        return [Math.max(pricing.minimumMobilizationFee, min), Math.max(min, max)];
      }
    }
  }

  const extraAcres = safeAcres - lastAnchor.acres;
  const minRaw = lastAnchor.range[0] + extraAcres * density.perAcreRange[0];
  const maxRaw = lastAnchor.range[1] + extraAcres * density.perAcreRange[1];
  const minRounded = Math.max(
    pricing.minimumMobilizationFee,
    Math.round(minRaw / 25) * 25
  );
  const maxRounded = Math.max(minRounded, Math.round(maxRaw / 25) * 25);
  return [minRounded, maxRounded];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const safeAcres = Math.min(500, Math.max(0.05, Number(rawAcres) || 1));
  const density =
    pricing.densities.find((d) => d.id === densityId) ?? pricing.densities[0];

  const [baseMin, baseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const hasBulkDiscount = safeAcres >= 5 - 0.001;

  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = addonIds.reduce((sum, id) => {
    const found = pricing.addons.find((item) => item.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: hasBulkDiscount,
    isPerAcreRate: safeAcres >= 5 - 0.001,
    perAcreRange: density.perAcreRange,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  addonIds: string[]
): DynamicLotEstimateResult {
  const matchedLot = pricing.lotSizes.find((l) => l.id === lotSizeId);
  return calculateCustomAcreageEstimate(
    pricing,
    matchedLot?.acres ?? 1,
    densityId,
    addonIds
  );
}

export function createStarterTemplateCms(): SiteCmsData {
  const base = structuredClone(defaultSiteCms);
  base.updatedAt = new Date().toISOString();
  base.business.businessName = 'Your Land Services Co.';
  base.business.shortName = 'Your Land Co.';
  base.business.brandMonogram = 'YLS';
  base.business.ownerName = 'Owner Name';
  base.business.assistantName = 'Grace';
  base.business.cityState = 'Your City, FL';
  base.business.serviceArea = 'Your County & Surrounding Florida';
  base.business.serviceCities = ['Your City', 'Nearby Town', 'County Area'];
  base.business.phone = '(555) 000-0000';
  base.business.phoneHref = 'tel:+15550000000';
  base.business.email = '';
  base.business.logoUrl = '';
  base.business.heroImageUrl = '';
  base.business.assistantAvatarUrl = '';
  return base;
}
