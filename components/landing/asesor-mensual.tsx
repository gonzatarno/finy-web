"use client"

import { motion } from "framer-motion"
import { useT } from "@/hooks/use-t"
import { Cuenta } from "./nativa"

/**
 * El Copiloto: el análisis del 1°, una sola tarea, y el seguimiento.
 *
 * Se llama Copiloto y no Asesor por la CNV (RG 1002/2024): Finy no puede
 * presentarse como asesor financiero. Por eso también lleva la línea fija que
 * ya muestra el análisis en la app.
 *
 * No lleva captura a propósito. Lo que hace distinto a Finy no es cómo se ve una
 * pantalla, es que la pantalla del mes que viene se acuerda de la de este mes.
 * Una sola captura no puede contar eso; los dos meses encadenados, sí.
 *
 * El tono es el del cierre sin culpa: se habla del número ("el delivery se
 * llevó"), no de la persona ("gastaste").
 */
const COPY = {
  es: {
    eyebrow: "Copiloto · análisis mensual",
    titleA: "El 1° de cada mes, tu Copiloto",
    titleB: "mira tus números.",
    body: "Empieza por lo que salió bien, te cuenta lo que se movió y te propone una sola cosa para el mes que viene. Al mes siguiente abre diciéndote cómo te fue, sin retarte.",
    mes1: { fecha: "1 de septiembre", titulo: "El delivery se llevó 838 mil", detalle: "44 pedidos, más de uno por día.", etiqueta: "Tu única tarea del mes", tarea: "Bajar a 22 pedidos" },
    mes2: { fecha: "1 de octubre", tituloA: "Dijiste 22 y cerraste en", detalle: "Son 380 mil que no gastaste.", etiqueta: "Cumplido" },
    remate: "Puedes pegarle tus gastos a un chat de IA y tener un buen análisis. Una vez. Al mes siguiente hay que exportar de nuevo, pegar de nuevo y explicar todo de nuevo, y no se acuerda de lo que te dijo.",
    pie: "El primer análisis es gratis y viene completo.",
    aviso: "Es un análisis de tus movimientos, no asesoramiento financiero ni de inversión.",
  },
  en: {
    eyebrow: "Copilot · monthly analysis",
    titleA: "On the 1st of every month, your Copilot",
    titleB: "looks at your numbers.",
    body: "It starts with what went well, tells you what moved and suggests one single thing for next month. The following month it opens by telling you how it went, without judging.",
    mes1: { fecha: "September 1", titulo: "Takeout took $838", detalle: "44 orders, more than one a day.", etiqueta: "Your one task this month", tarea: "Get down to 22 orders" },
    mes2: { fecha: "October 1", tituloA: "You said 22 and closed at", detalle: "That's $380 you didn't spend.", etiqueta: "Done" },
    remate: "You can paste your expenses into an AI chat and get a good analysis. Once. Next month you export again, paste again and explain everything again, and it remembers nothing of what it told you.",
    pie: "The first analysis is free and complete.",
    aviso: "This is an analysis of your transactions, not financial or investment advice.",
  },
}

const EASE = [0.22, 1, 0.36, 1] as const

export function AsesorMensual() {
  const t = useT(COPY)

  return (
    <section
      id="copiloto"
      className="relative isolate overflow-hidden scroll-mt-16 bg-[#0A0B07] py-24 sm:py-32 lg:py-40 px-5 sm:px-6 lg:px-8"
    >
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.055] mix-blend-overlay bg-grain" />

      <div className="mx-auto max-w-6xl">
        <p className="text-[11px] font-semibold tracking-[0.24em] uppercase mb-5 text-[#CEFD55]">{t.eyebrow}</p>
        <h2 className="text-[38px] sm:text-[56px] lg:text-[72px] font-extrabold tracking-[-0.035em] leading-[0.98] text-white text-balance">
          {t.titleA} <span className="block text-zinc-500">{t.titleB}</span>
        </h2>
        <p className="mt-7 max-w-xl text-[17px] sm:text-[19px] leading-relaxed text-zinc-400 text-pretty">{t.body}</p>

        {/* Los dos meses. En teléfono van uno debajo del otro y la flecha rota. */}
        <div className="mt-16 grid gap-5 sm:gap-6 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Mes fecha={t.mes1.fecha} titulo={t.mes1.titulo} detalle={t.mes1.detalle}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">{t.mes1.etiqueta}</p>
              <p className="mt-2 text-[17px] font-bold text-[#CEFD55]">{t.mes1.tarea}</p>
            </Mes>
          </motion.div>

          {/* La flecha se dibuja de un mes al otro */}
          <div aria-hidden className="flex items-center justify-center text-zinc-600">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="rotate-90 md:rotate-0">
              <motion.path
                d="M4 12h15m0 0-5-5m5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
          >
            <Mes
              fecha={t.mes2.fecha}
              titulo={
                <>
                  {t.mes2.tituloA}{" "}
                  <Cuenta desde={44} hasta={19} duracion={1.6} formato={(n) => String(Math.round(n))} className="tabular-nums" />
                </>
              }
              detalle={t.mes2.detalle}
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 420, damping: 14, delay: 2.1 }}
                className="inline-flex items-center gap-2 rounded-full bg-[#CEFD55]/10 px-3 py-1.5 text-[13px] font-bold text-[#CEFD55]"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t.mes2.etiqueta}
              </motion.span>
            </Mes>
          </motion.div>
        </div>

        <div className="mt-16 max-w-2xl border-l-2 border-zinc-800 pl-6">
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-zinc-400 text-pretty">{t.remate}</p>
        </div>

        <p className="mt-10 text-[14px] font-semibold text-[#CEFD55]">{t.pie}</p>
        <p className="mt-3 text-[12px] text-zinc-500">{t.aviso}</p>
      </div>
    </section>
  )
}

function Mes({
  fecha, titulo, detalle, children,
}: {
  fecha: string
  titulo: React.ReactNode
  detalle: string
  children: React.ReactNode
}) {
  return (
    <div className="h-full rounded-[20px] border border-zinc-800 bg-[#11130C] p-6 sm:p-7">
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-zinc-400">{fecha}</p>
      <p className="mt-4 text-[19px] sm:text-[21px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white text-balance">{titulo}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{detalle}</p>
      <div className="mt-6 border-t border-zinc-800 pt-5">{children}</div>
    </div>
  )
}
