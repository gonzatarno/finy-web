"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { StoreBadges } from "./store-badges"
import { pantalla } from "./nativa"
import { useT } from "@/hooks/use-t"
import { useLanguage } from "@/contexts/language-context"

/**
 * El cierre de la página invita a empezar por el mes que acaba de terminar.
 * El nombre del mes se calcula solo: en enero dice "diciembre".
 */
const COPY = {
  es: {
    pill: "Empieza hoy",
    titulo: "Empieza por el mes pasado.",
    cuerpoA: "Descarga Finy, sube el resumen bancario de",
    cuerpoB: "y mira cómo cerró.",
    cuerpoBold: "Sin tarjeta, con 14 días de PRO gratis.",
    note: "Disponible para iPhone (iOS 15+) y Android (12+).",
    alt: "El análisis del mes en Finy",
    locale: "es-AR",
  },
  en: {
    pill: "Start today",
    titulo: "Start with last month.",
    cuerpoA: "Get Finy, upload your bank statement for",
    cuerpoB: "and see how it closed.",
    cuerpoBold: "No credit card, 14-day PRO trial.",
    note: "Available on iPhone (iOS 15+) and Android (12+).",
    alt: "Finy's monthly analysis",
    locale: "en-US",
  },
}

function mesPasado(locale: string, hoy = new Date()) {
  return new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1).toLocaleDateString(locale, { month: "long" })
}

export function CTAFinal() {
  const t = useT(COPY)
  const { language } = useLanguage()
  // Se calcula en el cliente para que el mes sea el de quien mira, no el del día
  // en que se generó la página.
  const [mes, setMes] = useState(() => mesPasado(t.locale))
  useEffect(() => setMes(mesPasado(t.locale)), [t.locale])

  return (
    <section id="descargar" className="relative bg-zinc-950 text-white py-24 sm:py-32 px-5 sm:px-6 lg:px-8 overflow-hidden scroll-mt-20">
      <div
        className="pointer-events-none absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(206,253,85,0.7), transparent 70%)" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-grid-dark opacity-40 pointer-events-none" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#CEFD55]/10 ring-1 ring-[#CEFD55]/30 px-3.5 py-1.5 text-[12px] font-semibold tracking-wider uppercase text-[#CEFD55]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.pill}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-5 text-[44px] sm:text-[64px] lg:text-[76px] font-extrabold tracking-[-0.04em] leading-[0.96] text-balance"
            >
              {t.titulo}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 text-[18px] text-zinc-300 max-w-md leading-relaxed"
            >
              {t.cuerpoA} <span suppressHydrationWarning className="font-semibold text-[#CEFD55]">{mes}</span> {t.cuerpoB}{" "}
              <span className="font-semibold text-white">{t.cuerpoBold}</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-9"
            >
              <StoreBadges onDark />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 text-[12px] text-zinc-500"
            >
              {t.note}
            </motion.p>
          </div>

          {/* El teléfono flota lento; con movimiento reducido queda quieto */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-full max-w-[300px] motion-safe:animate-[float_6s_ease-in-out_infinite]">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-12 rounded-[60px] opacity-60 blur-3xl"
                style={{ background: "radial-gradient(closest-side, rgba(206,253,85,0.35), rgba(206,253,85,0) 70%)" }}
              />
              <div className="relative w-full" style={{ aspectRatio: "393 / 852" }}>
                <div className="absolute inset-0 rounded-[50px] bg-[#050604] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10" />
                <div className="absolute inset-[10px] overflow-hidden rounded-[42px] bg-white">
                  <Image src={pantalla(language, "6-analisis")} alt={t.alt} fill sizes="300px" className="object-cover" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
