"use client"

import { motion } from "framer-motion"
import { Spotlight } from "./spotlight"
import { SplitsDiorama } from "./splits-diorama"
import { Cuenta, pantalla } from "./nativa"
import { useT } from "@/hooks/use-t"
import { useLanguage } from "@/contexts/language-context"

/**
 * Estadísticas, Espacios y monedas.
 *
 * La primera ficha antes decía "Tu asesor financiero, no un chatbot". Se fue
 * por la CNV (Finy no puede presentarse como asesor financiero) y en su lugar
 * va una pantalla que existe: Estadísticas, con el mismo titular que la ficha
 * de la tienda.
 */
const MONEDAS = ["USD", "EUR", "ARS", "MXN", "BRL", "COP", "CLP", "UYU", "PEN", "GBP", "CAD", "PYG", "BOB", "GTQ", "DOP", "CRC"]

const COPY = {
  es: {
    a: {
      eyebrow: "Estadísticas",
      titleA: "Un veredicto,",
      titleB: "no sólo gráficos.",
      body: "Estadísticas abre con una frase: cuánto entró, cuánto salió y cuánto te quedó. Después, qué se llevó cada parte y lo que dice el Copiloto sobre el mes.",
      alt: "Estadísticas de noviembre en Finy",
      flota: "Salió en noviembre",
      flotaDetalle: "Te quedó el 36% de lo que entró",
      locale: "es-AR",
      total: 1605950,
    },
    c: {
      eyebrow: "40+ monedas · Mercado Pago",
      titleA: "Funciona en",
      titleHighlight: "tu moneda",
      titleEnd: ".",
      body: "Pesos y dólares por separado, en la misma app. Conecta Mercado Pago y tus pagos entran solos en Argentina, Brasil, México, Colombia, Chile, Perú y Uruguay.",
      alt: "Movimientos del mes en Finy",
    },
  },
  en: {
    a: {
      eyebrow: "Stats",
      titleA: "A verdict,",
      titleB: "not just charts.",
      body: "Stats opens with one sentence: what came in, what went out and what you kept. Then, what took each share and what the Copilot says about the month.",
      alt: "November stats in Finy",
      flota: "Spent in November",
      flotaDetalle: "You kept 36% of what came in",
      locale: "en-US",
      total: 2676,
    },
    c: {
      eyebrow: "40+ currencies · Mercado Pago",
      titleA: "Works in",
      titleHighlight: "your currency",
      titleEnd: ".",
      body: "Local currency and dollars kept apart, in the same app. Connect Mercado Pago and your payments come in on their own in Argentina, Brazil, Mexico, Colombia, Chile, Peru and Uruguay.",
      alt: "This month's transactions in Finy",
    },
  },
}

/** Una cinta lenta con las monedas. Con "reducir movimiento" queda quieta. */
function CintaMonedas() {
  const fila = MONEDAS.map((m) => (
    <span
      key={m}
      className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold tabular-nums text-zinc-700 sys-dark:border-white/10 sys-dark:bg-white/[0.04] sys-dark:text-zinc-300"
    >
      {m}
    </span>
  ))
  return (
    <div className="marquee mt-9 max-w-md" aria-hidden>
      <div className="marquee-track motion-reduce:[animation-play-state:paused]">{fila}</div>
      <div className="marquee-track motion-reduce:[animation-play-state:paused]">{fila}</div>
    </div>
  )
}

export function VentajasSections() {
  const t = useT(COPY)
  const { language } = useLanguage()
  const dinero = (n: number) =>
    new Intl.NumberFormat(t.a.locale, { style: "currency", currency: language === "en" ? "USD" : "ARS", maximumFractionDigits: 0 })
      .format(n)
      .replace("ARS", "$")
      .replace(/ /g, "")

  return (
    <div id="ventajas">
      <Spotlight
        id="estadisticas"
        variant="light"
        imagePosition="right"
        eyebrow={t.a.eyebrow}
        title={<>{t.a.titleA} <span className="text-zinc-400 sys-dark:text-zinc-500">{t.a.titleB}</span></>}
        body={t.a.body}
        image={pantalla(language, "5-estadisticas")}
        imageAlt={t.a.alt}
        flotante={
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-4 sm:-left-28 bottom-[3%] rounded-2xl border border-zinc-200 bg-white/95 px-4 py-3.5 shadow-2xl shadow-zinc-900/15 backdrop-blur sys-dark:border-[#2A2E1F] sys-dark:bg-[#181A10]/95 sys-dark:shadow-black/50"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-500 sys-dark:text-[#858A77]">{t.a.flota}</p>
            <Cuenta
              hasta={t.a.total}
              formato={(n) => dinero(Math.round(n))}
              className="mt-0.5 block text-[26px] font-extrabold tracking-tight tabular-nums text-zinc-950 sys-dark:text-white"
            />
            <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-zinc-600 sys-dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#55C77F]" />
              {t.a.flotaDetalle}
            </p>
          </motion.div>
        }
      />

      <SplitsDiorama />

      <Spotlight
        id="monedas"
        variant="light"
        imagePosition="right"
        eyebrow={t.c.eyebrow}
        title={<>{t.c.titleA} <span className="lime-underline">{t.c.titleHighlight}</span>{t.c.titleEnd}</>}
        body={t.c.body}
        image={pantalla(language, "4-movimientos")}
        imageAlt={t.c.alt}
        debajo={<CintaMonedas />}
      />
    </div>
  )
}
