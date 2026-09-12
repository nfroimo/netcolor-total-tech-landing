/**
 * Copy y datos de la landing.
 * TODO el contenido técnico proviene de la ficha técnica oficial de Total Tech
 * y del material comercial entregado. No agregar claims no documentados.
 */

export const HERO = {
  eyebrow: 'Netcolor presenta',
  claimLine1: 'Más fresco en verano.',
  claimLine2: 'Más cálido en invierno.',
  tagline: 'No es pintura. Es tecnología.',
  lead: 'Recubrimiento reflectivo e impermeable para techos y muros. Un escudo térmico total para tu casa, todo el año.',
  ctaPrimary: 'Dónde comprar',
  ctaSecondary: 'Ver cómo se aplica',
  videoTitle: 'Video de lanzamiento',
  videoHint: 'Tocá para ver con sonido',
} as const

export const TECHNOLOGY = {
  eyebrow: 'Tecnología',
  title: 'No es pintura.',
  titleAccent: 'Es tecnología.',
  intro:
    'Total Tech es un recubrimiento reflectivo e impermeable para techos y muros. Su formulación combina dióxido de titanio, polímeros elastoméricos y microesferas de EPS, que trabajan juntos sobre la superficie.',
  pillars: [
    {
      key: 'reflexion',
      title: 'Reflexión',
      text: 'El dióxido de titanio forma una película reflectiva de los rayos infrarrojos.',
    },
    {
      key: 'impermeabilidad',
      title: 'Impermeabilidad',
      text: 'Los polímeros elastoméricos forman una película elástica e impermeable.',
    },
    {
      key: 'aislacion',
      title: 'Aislación',
      text: 'Las microesferas de EPS aportan aislación térmica gracias a su baja conductividad del calor.',
    },
  ],
  note: 'Permite reducir hasta un 20 % la temperatura interior, generando mayor confort y ahorro de energía eléctrica.',
  extras: ['Cobertura acústica', 'Efecto anticondensante', 'Alta resistencia a hongos y algas'],
} as const

export type BenefitTone = 'yellow' | 'green' | 'blue' | 'orange' | 'red' | 'crimson'

export const BENEFITS: { key: string; title: string; line1: string; line2: string; tone: BenefitTone }[] = [
  { key: 'barrera-solar', title: 'Barrera solar', line1: 'Barrera', line2: 'solar', tone: 'yellow' },
  { key: 'ahorra-energia', title: 'Ahorra energía', line1: 'Ahorra', line2: 'energía', tone: 'green' },
  { key: 'techos-y-muros', title: 'Techos y muros', line1: 'Techos', line2: 'y muros', tone: 'blue' },
  { key: 'confort-termico', title: 'Confort térmico', line1: 'Confort', line2: 'térmico', tone: 'orange' },
  { key: 'aislante-acustico', title: 'Aislante acústico', line1: 'Aislante', line2: 'acústico', tone: 'red' },
  { key: 'anti-granizo', title: 'Anti granizo', line1: 'Anti', line2: 'granizo', tone: 'crimson' },
]

export const APPLICATION = {
  eyebrow: 'Aplicación',
  title: 'Tecnología que se ve en la aplicación',
  intro: 'Se aplica con las herramientas de siempre: pincel, rodillo o soplete tolva. Mezclar bien el producto antes de la aplicación.',
  videoTitle: 'Video de aplicación Total Tech',
  methods: [
    { key: 'pincel', title: 'Aplicación con pincel', photo: 'pincel', icon: 'icono-pincel' },
    { key: 'rodillo', title: 'Aplicación con rodillo', photo: 'rodillo', icon: 'icono-rodillo' },
    { key: 'soplete-tolva', title: 'Aplicación con soplete tolva', photo: 'soplete-tolva', icon: 'icono-soplete-tolva' },
  ],
  quickFacts: [
    { value: '2 – 3', label: 'manos' },
    { value: '1 – 2 h', label: 'secado' },
    { value: '6 – 8 h', label: 'entre manos aprox.' },
    { value: '1,5 – 2 L/m²', label: 'consumo general' },
    { value: '2 L/m²', label: 'para óptima aislación térmica' },
  ],
} as const

export const SURFACES = {
  eyebrow: 'Superficies',
  title: '¿Dónde se aplica?',
  intro: 'Diseñado como aislante térmico para techos y también recomendado en muros y paredes expuestas al sol.',
  items: [
    { key: 'chapa-galvanizada-cincalum', label: 'Chapa galvanizada / cincalum' },
    { key: 'fibrocemento', label: 'Fibrocemento' },
    { key: 'concreto', label: 'Concreto' },
    { key: 'mamposteria', label: 'Mampostería' },
    { key: 'baldosas', label: 'Baldosas' },
    { key: 'superficies-con-asfalto', label: 'Superficies con asfalto' },
  ],
  wide: { key: 'muros-paredes-expuestas-al-sol', label: 'Muros / paredes expuestas al sol' },
} as const

export const TECHNICAL = {
  eyebrow: 'Información técnica',
  title: 'Todo lo que necesitás saber, en la ficha oficial.',
  intro: 'Preparación de la superficie, métodos de aplicación, rendimiento y recomendaciones, documentados por Netcolor.',
  specs: [
    { label: 'Presentación', value: '4 L y 20 L' },
    { label: 'Color', value: 'Blanco' },
    { label: 'Terminación', value: 'Semi mate' },
    { label: 'Base', value: 'Pintura al agua' },
    { label: 'Rendimiento', value: '1,5 a 2 L/m²' },
    { label: 'Aplicación', value: 'Pincel, rodillo, llana, tolva o air-less' },
  ],
  ctaView: 'Ver ficha técnica',
  ctaDownload: 'Descargar PDF',
} as const

export const FINAL = {
  title: 'Protección todo el año.',
  claimLine1: 'Más fresco en verano.',
  claimLine2: 'Más cálido en invierno.',
  ctaPrimary: 'Dónde comprar',
  ctaSecondary: 'Ficha técnica',
  contactLabel: 'Contacto institucional',
} as const
