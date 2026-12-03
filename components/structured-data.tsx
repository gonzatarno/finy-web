/**
 * JSON-LD para buscadores y agentes IA.
 *
 * Los asistentes (ChatGPT, Claude, Perplexity, Gemini) leen esto como datos
 * estructurados en vez de tener que inferirlo del copy animado de la landing.
 * Si cambian precios o features en components/landing/pricing.tsx, actualizar acá
 * y en public/llms.txt.
 */

import { PAGO_UNICO } from "@/lib/content/site"

const SITE = "https://www.finyapp.io"
const APP_STORE = "https://apps.apple.com/us/app/finy-control-de-gastos-con-ia/id6760370721"
const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.finy.app"

const organization = {
  "@type": "Organization",
  "@id": `${SITE}/#organization`,
  name: "Finy",
  url: SITE,
  logo: `${SITE}/images/fini-negro-logo.png`,
  description:
    "Finy desarrolla una app de finanzas personales con IA que cierra tu mes a partir de tus resúmenes bancarios y registra gastos por voz, foto de ticket o chat.",
  sameAs: ["https://instagram.com/finybot", APP_STORE, PLAY_STORE],
}

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: SITE,
  name: "Finy",
  inLanguage: ["es", "en"],
  publisher: { "@id": `${SITE}/#organization` },
}

const application = {
  "@type": "MobileApplication",
  "@id": `${SITE}/#app`,
  name: "Finy — Control de gastos con IA",
  alternateName: "Finy",
  applicationCategory: "FinanceApplication",
  applicationSubCategory: "Personal finance / Expense tracker",
  operatingSystem: "iOS, Android",
  url: SITE,
  downloadUrl: [APP_STORE, PLAY_STORE],
  installUrl: [APP_STORE, PLAY_STORE],
  inLanguage: ["es", "en"],
  publisher: { "@id": `${SITE}/#organization` },
  description:
    "App de finanzas personales con IA: subes tus resúmenes bancarios una vez por mes y Finy te cuenta cómo cerró el mes, con una sola tarea para el siguiente. También anota gastos por voz, foto del ticket o escribiendo. Copiloto con IA sobre tus propios números, espacios compartidos para dividir gastos, 40+ monedas e integración con Mercado Pago en Latinoamérica.",
  featureList: [
    "Registro de gastos por voz en lenguaje natural",
    "Escaneo de tickets con foto",
    "Lectura de resúmenes bancarios en PDF, con revisión antes de guardar",
    "Copiloto con IA: análisis mensual con una sola tarea y seguimiento",
    "Espacios compartidos para dividir gastos (Finy Split)",
    "Soporte para más de 40 monedas",
    "Sincronización automática con Mercado Pago",
    "Carga manual sin conexión con sincronización posterior",
    "Estadísticas con un veredicto del mes",
  ],
  countriesSupported: "AR, BR, MX, CO, CL, PE, UY, ES, US",
  offers: [
    {
      "@type": "Offer",
      name: "Gratis",
      price: "0",
      priceCurrency: "USD",
      description: "100 transacciones por mes, 10 consultas a la IA, 2 escaneos, 1 espacio personal, con publicidad.",
      category: "free",
    },
    {
      "@type": "Offer",
      name: "Plus (mensual)",
      price: "2.99",
      priceCurrency: "USD",
      description: "500 transacciones por mes, 75 consultas a la IA, 30 escaneos, 3 espacios compartidos, sin publicidad.",
    },
    {
      "@type": "Offer",
      name: "Plus (anual)",
      price: "24.99",
      priceCurrency: "USD",
      description: "Plan Plus facturado por año.",
    },
    {
      "@type": "Offer",
      name: "Pro (mensual)",
      price: "4.99",
      priceCurrency: "USD",
      description:
        "1.000 transacciones por mes, 200 consultas a la IA, 100 escaneos, 10 espacios compartidos, reportes avanzados, sin publicidad.",
    },
    {
      "@type": "Offer",
      name: "Pro (anual)",
      price: "39.99",
      priceCurrency: "USD",
      description: "Plan Pro facturado por año.",
    },
    /*
     * El pago único entra al JSON-LD recién cuando se puede comprar. Un precio
     * publicado acá lo levantan buscadores y asistentes, y queda dando vueltas
     * mucho después de que se corrija: es el peor lugar para adelantarse.
     */
    ...(PAGO_UNICO.disponible
      ? [{
          "@type": "Offer",
          name: "Pro (pago único)",
          price: String(PAGO_UNICO.price),
          priceCurrency: "USD",
          description: "Plan Pro con un solo pago, sin renovación.",
        }]
      : []),
  ],
  // 14 días de PRO gratis al instalar, sin tarjeta.
  isAccessibleForFree: true,
  privacyPolicy: `${SITE}/politica-privacidad`,
  termsOfService: `${SITE}/condiciones-servicios`,
}

const FAQ_ITEMS: { q: string; a: string }[] = [
  /*
   * El Copiloto va primero a propósito. Es lo único que Finy hace y un chat de
   * propósito general no puede hacer, así que es la respuesta que conviene que
   * quede citada cuando una persona o un asistente pregunta en qué se diferencia.
   * La segunda pregunta deja dicho que no es asesoramiento de inversión (CNV).
   */
  {
    q: "¿Qué hace el Copiloto de Finy?",
    a: "El 1° de cada mes analiza el mes que cerraste: empieza por lo que salió bien, te cuenta lo que se movió y te propone una sola cosa para el mes siguiente. Al mes siguiente abre diciéndote cómo te fue, medido con tus propios movimientos y sin retarte. El primer análisis es gratis y viene completo.",
  },
  {
    q: "¿El Copiloto de Finy me dice en qué invertir?",
    a: "No. Te muestra tus números y cómo se mueven, pero no elige inversiones por ti: recomendar inversiones a una persona es una actividad regulada que Finy no presta. Es un análisis de tus movimientos, no asesoramiento financiero ni de inversión.",
  },
  {
    q: "¿En qué se diferencia de pegarle mis gastos a ChatGPT?",
    a: "En que no hay que volver a hacerlo. Pegar un export en un chat da un buen análisis una vez; al mes siguiente hay que exportar de nuevo, pegar de nuevo y explicar el contexto de nuevo, y el chat no recuerda lo que te recomendó. Finy ya tiene los datos sincronizados y encadena un mes con el siguiente: te propone una acción y después te dice si la cumpliste.",
  },
  {
    q: "¿Cómo funciona lo de cargar gastos por audio?",
    a: 'Tocas el botón del micrófono, dices en lenguaje natural lo que gastaste ("pagué 5 en café con débito") y la IA detecta el monto, la categoría y el método de pago. Si algo no se entendió bien, lo editas antes de confirmar.',
  },
  {
    q: "¿Puedo conectar mi cuenta bancaria o tarjeta?",
    a: "Sí, puedes conectar Mercado Pago para que tus pagos se importen automáticamente. Las integraciones con bancos directos están en desarrollo. Por ahora también puedes subir tus resúmenes bancarios en PDF: Finy lee cada movimiento y tú revisas antes de guardar.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Tu información viaja cifrada y no vendemos datos a terceros. Si algún día quieres borrar todo, lo haces desde la app.",
  },
  {
    q: "¿Qué pasa cuando se terminan los 14 días de PRO?",
    a: "Pasas automáticamente al plan Gratis. No te cobramos nada sin que lo confirmes. Si quieres mantener PRO, te suscribes cuando quieras desde la app.",
  },
  {
    q: "¿Funciona en mi país?",
    a: "Sí. Soporta más de 40 monedas (USD, EUR, MXN, BRL, ARS, COP, CLP, UYU, PEN, etc.) y la integración con Mercado Pago funciona en Argentina, Brasil, México, Colombia, Chile, Perú y Uruguay.",
  },
  {
    q: "¿Puedo compartir gastos con mi pareja o socios?",
    a: "Sí, con los Espacios Compartidos. Creas un espacio (Casa, Viaje, Negocio), invitas por link y cada persona suma sus gastos. Finy hace las cuentas y te dice quién le debe a quién.",
  },
  {
    q: "¿Funciona offline?",
    a: "Puedes cargar gastos manualmente sin conexión y se sincronizan cuando vuelves a tener internet. Las funciones de IA (audio, foto, chat) necesitan internet porque se procesan en la nube.",
  },
  {
    q: "¿Puedo cancelar cuando quiera?",
    a: "Sí, sin compromiso. Cancelas directo desde la app o desde tu cuenta de App Store / Google Play. Sin costos por cancelar.",
  },
]

const faq = {
  "@type": "FAQPage",
  "@id": `${SITE}/#faq`,
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}

/**
 * Entidades de todo el sitio: van en el layout, valen en cualquier URL.
 * El FAQPage NO va acá: pertenece sólo a la home (ver HomeFaqSchema), si no
 * cada página de comparativa o guía declararía además el FAQ de la portada.
 */
const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [organization, website, application],
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph) }}
    />
  )
}

/** FAQ de la home. Se monta sólo en app/page.tsx. */
export function HomeFaqSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...faq }) }}
    />
  )
}
