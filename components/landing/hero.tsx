"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Check, Sparkles, ArrowDown } from "lucide-react"
import { Device } from "./device"
import { AuroraField } from "./aurora-field"
import { StoreBadges } from "./store-badges"
import { pantalla } from "./nativa"
import { useT } from "@/hooks/use-t"
import { useLanguage } from "@/contexts/language-context"

/**
 * El hero cuenta la tesis de la portada: Finy cierra tu mes, y para eso alcanza
 * con subir los resúmenes bancarios una vez por mes. Anotar al momento sigue
 * existiendo, pero va más abajo, como segundo argumento.
 *
 * Una sola secuencia al cargar, de unos dos segundos y medio: el teléfono sube,
 * un resumen bancario entra en la app, aparece la cuenta leída y la tarea que
 * propone el Copiloto sale del teléfono. No dice "verificado": la comparación contra el
 * total impreso del resumen todavía no existe.
 */
const COPY = {
  es: {
    pillNuevo: "Nuevo ·",
    pillNombre: "Copiloto de Finy",
    pillR: "14 días",
    pillRStrong: "PRO gratis",
    tituloA: "Cierra",
    tituloLima: "tu mes",
    tituloB: "sin anotar todos los días.",
    subA: "Subes tus resúmenes bancarios una vez por mes y",
    subBold: "Finy hace el resto:",
    subB: "te cuenta cómo cerró, sin retarte, y te propone una sola cosa para el mes que viene.",
    proof: "iPhone y Android · 40+ monedas · Mercado Pago",
    scrollHint: "Mira cómo funciona",
    alt: "Inicio de Finy: el saldo disponible del mes y la tarjeta del Copiloto",
    pdf: "VISA · NOV",
    leidoEyebrow: "Visa de noviembre",
    leido: "23 movimientos leídos",
    mp: "Mercado Pago al día",
    copEyebrow: "Tu única tarea del mes",
    cop: "Bajar a 22 pedidos de delivery",
  },
  en: {
    pillNuevo: "New ·",
    pillNombre: "Finy Copilot",
    pillR: "14-day",
    pillRStrong: "PRO trial",
    tituloA: "Close",
    tituloLima: "your month",
    tituloB: "without logging every day.",
    subA: "Upload your bank statements once a month and",
    subBold: "Finy does the rest:",
    subB: "it tells you how the month closed, without judging, and suggests one thing for next month.",
    proof: "iPhone & Android · 40+ currencies · Mercado Pago",
    scrollHint: "See how it works",
    alt: "Finy Home: this month's available balance and the Copilot card",
    pdf: "VISA · NOV",
    leidoEyebrow: "November Visa",
    leido: "23 transactions read",
    mp: "Mercado Pago up to date",
    copEyebrow: "Your one task this month",
    cop: "Get down to 22 takeout orders",
  },
}

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const t = useT(COPY)
  const { language } = useLanguage()
  const quieto = useReducedMotion()

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[#0A0B07] pt-28 sm:pt-36 pb-24 sm:pb-32"
    >
      {/* Luz interactiva, más tenue que antes: el protagonista es el titular */}
      <AuroraField className="-z-20 opacity-70" />
      {/* Grano: sin esto los degradés grandes hacen bandas en pantallas de 8 bit */}
      <div className="absolute inset-0 -z-10 opacity-[0.055] mix-blend-overlay bg-grain" aria-hidden />
      {/* Oscurecido arriba, para que el nav se despegue del fondo */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0A0B07] via-[#0A0B07]/70 to-transparent -z-10" aria-hidden />
      {/* La sección de abajo también es oscura: el fundido va a zinc-950 */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 items-center">
          {/* TEXTO */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 text-[12px] font-medium text-white/80"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#CEFD55]" />
              <span className="text-white/65">
                {t.pillNuevo} <span className="font-bold text-white">{t.pillNombre}</span>
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="text-white/65">{t.pillR} <span className="font-bold text-[#CEFD55]">{t.pillRStrong}</span></span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: EASE }}
              className="mt-6 text-[46px] sm:text-[68px] lg:text-[80px] font-extrabold tracking-[-0.045em] text-white leading-[0.95] text-balance"
            >
              {t.tituloA} <span className="text-[#CEFD55]">{t.tituloLima}</span>{" "}
              <span className="text-white/45">{t.tituloB}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
              className="mt-7 text-[18px] sm:text-[20px] leading-relaxed text-white/55 max-w-xl mx-auto lg:mx-0 text-pretty"
            >
              {t.subA} <span className="font-semibold text-white">{t.subBold}</span> {t.subB}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
              className="mt-9 flex flex-col items-center lg:items-start gap-5"
            >
              <StoreBadges onDark />
              <p className="text-[13px] text-white/35">{t.proof}</p>
            </motion.div>

            <motion.a
              href="#como-funciona"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="hidden lg:inline-flex items-center gap-2 mt-12 text-[12px] font-medium text-white/35 hover:text-white/60 transition-colors"
            >
              <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" />
              {t.scrollHint}
            </motion.a>
          </div>

          {/* TELÉFONO + la secuencia del cierre */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.15, ease: EASE }}
            className="lg:col-span-5 relative w-full max-w-[440px] mx-auto"
          >
            <Device screens={[{ src: pantalla(language, "1-inicio"), alt: t.alt }]} />

            {/* El resumen bancario entra al teléfono. Es decoración: con
                movimiento reducido no se dibuja. */}
            {!quieto && (
              <motion.div
                aria-hidden
                initial={{ opacity: 0, x: -90, y: 40, rotate: -10, scale: 1 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: [-90, -40, 60, 90],
                  y: [40, 20, 120, 150],
                  rotate: [-10, -5, 0, 0],
                  scale: [1, 1, 0.55, 0.3],
                }}
                transition={{ duration: 1.6, delay: 0.6, times: [0, 0.3, 0.8, 1], ease: "easeInOut" }}
                className="pointer-events-none absolute left-0 top-[14%] z-30 hidden sm:block w-[132px] rounded-lg bg-[#F1F2E6] p-3 shadow-2xl shadow-black/60"
              >
                <p className="text-[10px] font-bold tracking-[0.12em] text-[#0A0B07]">{t.pdf}</p>
                {[100, 62, 88, 54, 92, 70].map((w, i) => (
                  <div key={i} className="mt-1.5 h-[5px] rounded-full bg-[#C9CCBC]" style={{ width: `${w}%` }} />
                ))}
              </motion.div>
            )}

            {/* La cuenta leída */}
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 1.7, ease: EASE }}
              className="absolute -right-3 sm:-right-8 top-[16%] z-20 hidden sm:flex items-center gap-3 rounded-2xl border border-[#2A2E1F] bg-[#181A10]/95 backdrop-blur px-3.5 py-3 shadow-2xl shadow-black/50"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#CEFD55]">
                <Check className="h-4 w-4 text-[#14150F]" strokeWidth={3} />
              </span>
              <span className="flex flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#858A77]">{t.leidoEyebrow}</span>
                <span className="text-[13px] font-semibold text-[#F1F2E6] whitespace-nowrap">{t.leido}</span>
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 2.0, ease: EASE }}
              className="absolute -right-1 sm:-right-4 top-[29%] z-20 hidden sm:flex items-center gap-2 rounded-full border border-[#2A2E1F] bg-[#181A10]/95 backdrop-blur px-3.5 py-2 shadow-xl shadow-black/40"
            >
              <span className="h-2 w-2 rounded-full bg-[#55C77F]" />
              <span className="text-[12px] font-semibold text-[#F1F2E6] whitespace-nowrap">{t.mp}</span>
            </motion.div>

            {/* La tarea del Copiloto sale del teléfono hacia afuera. Va debajo de
                la tarjeta lima de la captura, no encima: encimada parecía repetida. */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 2.3, ease: EASE }}
              className="absolute -left-4 sm:-left-14 top-[74%] z-20 hidden sm:block w-[230px] rounded-2xl bg-[#CEFD55] px-4 py-3.5 shadow-2xl shadow-[#CEFD55]/20"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#14150F]/65">{t.copEyebrow}</p>
              <p className="mt-1 text-[14px] font-semibold leading-snug text-[#14150F]">{t.cop}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
