"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { FileText, MessageSquareText, Sparkles } from "lucide-react"
import { pantalla, type Pantalla } from "./nativa"
import { useT } from "@/hooks/use-t"
import { useLanguage } from "@/contexts/language-context"

/**
 * Cómo se cierra un mes, en tres pasos. Antes eran "tres formas de cargar
 * gastos" (audio, foto, chat); ahora es un ciclo, y por eso van numerados.
 *
 * En escritorio la sección queda fija mientras se baja y cada paso cambia la
 * pantalla del teléfono deslizándola. En teléfono los pasos van uno debajo del
 * otro, sin fijar: el contenido apilado mide más que la pantalla.
 */
const COPY = {
  es: {
    eyebrow: "Cómo funciona",
    titleA: "Así se cierra un mes.",
    titleB: "Lo haces una vez.",
    paso: "Paso",
    steps: [
      {
        title: "Sube tu resumen bancario",
        body: "El PDF de la tarjeta o del banco, tal como llega. Finy lee cada movimiento y lo ordena por categoría. Si tienes Mercado Pago conectado, esa parte entra sola.",
        frase: "",
        bullets: ["Revisas cada movimiento antes de guardarlo", "Lo que ya tenías anotado viene aparte, para no contarlo dos veces"],
        alt: "Revisión de los movimientos leídos de un resumen bancario",
      },
      {
        title: "Lo del día, en una frase",
        body: "Si quieres anotar algo al momento, lo dices. Finy separa monto, categoría y tarjeta, y tú revisas antes de guardar.",
        frase: "doce mil de supermercado con la Visa",
        bullets: ["Por voz o escribiendo", "Sin formularios"],
        alt: "Una frase dicha en voz alta convertida en monto, categoría y tarjeta",
      },
      {
        title: "El día 1, tu mes contado",
        body: "Cuánto entró, cuánto salió, qué se llevó la mayor parte y una sola cosa para el mes que viene.",
        frase: "",
        bullets: ["Primero lo que salió bien", "Una sola tarea, no una lista"],
        alt: "El análisis del mes en Finy",
      },
    ],
  },
  en: {
    eyebrow: "How it works",
    titleA: "This is how a month closes.",
    titleB: "You do it once.",
    paso: "Step",
    steps: [
      {
        title: "Upload your bank statement",
        body: "The PDF from your card or bank, as it arrives. Finy reads every transaction and sorts it by category. If Mercado Pago is connected, that part comes in on its own.",
        frase: "",
        bullets: ["You review each transaction before saving it", "What you already logged is set apart, so nothing counts twice"],
        alt: "Upload a bank statement in Finy",
      },
      {
        title: "Day to day, in one sentence",
        body: "If you want to log something right away, just say it. Finy splits amount, category and card, and you review before saving.",
        frase: "twelve dollars at the supermarket with my Visa",
        bullets: ["By voice or typing", "No forms"],
        alt: "A spoken sentence turned into amount, category and card",
      },
      {
        title: "On the 1st, your month explained",
        body: "What came in, what went out, what took the biggest share and one single thing for next month.",
        frase: "",
        bullets: ["What went well comes first", "One task, not a list"],
        alt: "Finy's monthly analysis",
      },
    ],
  },
}

type Paso = (typeof COPY)["es"]["steps"][number]

const SCREENS: Pantalla[] = ["0-resumen", "3-frase", "6-analisis"]
const ICONS = [FileText, MessageSquareText, Sparkles]

const N = 3
const CROSS = 0.06 // ancho del cruce entre pasos

// Paradas de opacidad del paso i sobre el progreso de la sección.
function fadeKeyframes(i: number, n: number, cross: number) {
  const start = i / n
  const end = (i + 1) / n
  if (i === 0) return { stops: [0, end - cross, end + cross], values: [1, 1, 0] }
  if (i === n - 1) return { stops: [start - cross, start + cross, 1], values: [0, 1, 1] }
  return { stops: [start - cross, start + cross, end - cross, end + cross], values: [0, 1, 1, 0] }
}

// La pantalla entra desde abajo y sale hacia arriba, en el mismo tramo que el fundido.
function slideKeyframes(i: number, n: number, cross: number) {
  const start = i / n
  const end = (i + 1) / n
  if (i === 0) return { stops: [0, end - cross, end + cross], values: [0, 0, -48] }
  if (i === n - 1) return { stops: [start - cross, start + cross, 1], values: [48, 0, 0] }
  return { stops: [start - cross, start + cross, end - cross, end + cross], values: [48, 0, 0, -48] }
}

/** La frase del paso 2 se escribe letra por letra cuando el paso se activa. */
function Escribe({ texto, activo }: { texto: string; activo: boolean }) {
  const quieto = useReducedMotion()
  const [n, setN] = useState(texto.length)
  useEffect(() => {
    if (!activo || quieto) { setN(texto.length); return }
    setN(0)
    let i = 0
    const id = setInterval(() => {
      i += 1
      setN(i)
      if (i >= texto.length) clearInterval(id)
    }, 38)
    return () => clearInterval(id)
  }, [activo, quieto, texto])
  return (
    <span className="mt-5 inline-flex max-w-md items-center gap-1 self-start rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white">
      <span aria-hidden className="text-[#CEFD55]">“</span>
      <span aria-hidden>
        {texto.slice(0, n)}
        <span className={`ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] bg-[#CEFD55] ${n < texto.length ? "" : "motion-safe:animate-pulse"}`} />
      </span>
      <span aria-hidden className="text-[#CEFD55]">”</span>
      <span className="sr-only">{texto}</span>
    </span>
  )
}

function Telefono({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full" style={{ aspectRatio: "393 / 852" }}>
      <div className="absolute inset-0 rounded-[48px] bg-[#050604] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10" />
      <div className="absolute inset-[9px] overflow-hidden rounded-[40px] bg-[#0A0B07]">{children}</div>
    </div>
  )
}

function Vinetas({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-3 text-[14px] text-zinc-200">
          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#CEFD55]" />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  )
}

export function StickyFeatures() {
  const t = useT(COPY)
  const { language } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  // Hooks fuera del map, con índice fijo.
  const f0 = fadeKeyframes(0, N, CROSS)
  const f1 = fadeKeyframes(1, N, CROSS)
  const f2 = fadeKeyframes(2, N, CROSS)
  const o0 = useTransform(scrollYProgress, f0.stops, f0.values)
  const o1 = useTransform(scrollYProgress, f1.stops, f1.values)
  const o2 = useTransform(scrollYProgress, f2.stops, f2.values)
  const opacities: MotionValue<number>[] = [o0, o1, o2]

  const s0 = slideKeyframes(0, N, CROSS)
  const s1 = slideKeyframes(1, N, CROSS)
  const s2 = slideKeyframes(2, N, CROSS)
  const sl0 = useTransform(scrollYProgress, s0.stops, s0.values)
  const sl1 = useTransform(scrollYProgress, s1.stops, s1.values)
  const sl2 = useTransform(scrollYProgress, s2.stops, s2.values)
  const slides: MotionValue<number>[] = [sl0, sl1, sl2]

  const y0 = useTransform(scrollYProgress, [0, 1 / N], [0, -10])
  const y1 = useTransform(scrollYProgress, [1 / N, 2 / N], [10, -10])
  const y2 = useTransform(scrollYProgress, [2 / N, 1], [10, 0])
  const ys: MotionValue<number>[] = [y0, y1, y2]

  // Qué paso está al frente, para la escritura y los números del costado.
  const [activo, setActivo] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)))
    setActivo((a) => (a === i ? a : i))
  })

  return (
    <section
      id="como-funciona"
      ref={ref}
      className="relative bg-zinc-950 text-white lg:[min-height:var(--pin-height)]"
      style={{ "--pin-height": `${N * 100}vh` } as React.CSSProperties}
    >
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] opacity-25"
        style={{ background: "radial-gradient(50% 50% at 50% 0%, rgba(206,253,85,0.4), transparent)" }}
        aria-hidden
      />

      {/* ── ESCRITORIO: fijo mientras se baja ─────────────────────────── */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-hidden">
        <div className="mx-auto max-w-7xl w-full px-8 pt-28 pb-6 flex-shrink-0">
          <p className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[#CEFD55] mb-3 text-center">{t.eyebrow}</p>
          <h2 className="text-[48px] font-extrabold tracking-tight text-center text-white max-w-3xl mx-auto leading-[1.05] text-balance">
            {t.titleA} <span className="text-zinc-500">{t.titleB}</span>
          </h2>
        </div>

        <div className="mx-auto max-w-7xl w-full px-8 flex-1 flex items-center">
          <div className="grid grid-cols-[auto_1fr_1fr] gap-12 items-center w-full">
            {/* Los tres números: el activo se llena de lima */}
            <ol className="flex flex-col gap-4" aria-hidden>
              {t.steps.map((s, i) => (
                <li key={s.title}>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-[15px] font-bold transition-all duration-500 ${
                      i === activo
                        ? "bg-[#CEFD55] text-[#14150F] scale-110"
                        : i < activo
                          ? "bg-[#CEFD55]/15 text-[#CEFD55]"
                          : "bg-white/[0.06] text-white/40 ring-1 ring-white/10"
                    }`}
                  >
                    {i + 1}
                  </span>
                </li>
              ))}
            </ol>

            {/* TEXTO: un paso visible a la vez */}
            <div className="relative h-[460px]">
              {t.steps.map((s, i) => {
                const Icon = ICONS[i]
                return (
                  <motion.div key={s.title} style={{ opacity: opacities[i], y: ys[i] }} className="absolute inset-0 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CEFD55]/10 text-[#CEFD55] ring-1 ring-white/10">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[12px] font-bold tracking-wider uppercase text-[#CEFD55]">{t.paso} {i + 1}</span>
                    </div>
                    <h3 className="text-[46px] font-extrabold tracking-tight leading-[1.05] text-white text-balance">{s.title}</h3>
                    <p className="mt-4 text-[17px] leading-relaxed text-zinc-400 max-w-md">{s.body}</p>
                    {s.frase ? <Escribe texto={s.frase} activo={activo === i} /> : null}
                    <Vinetas items={s.bullets} />
                  </motion.div>
                )
              })}
            </div>

            {/* TELÉFONO: la pantalla se desliza con cada paso */}
            <div className="relative flex justify-end">
              {/* El ancho sale del alto disponible: con 300 px fijos se cortaba abajo en pantallas de 900 px */}
              <div className="relative w-[min(300px,calc((100vh-250px)*0.46))]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-12 rounded-[60px] opacity-50 blur-3xl"
                  style={{ background: "radial-gradient(closest-side, rgba(206,253,85,0.35), rgba(206,253,85,0) 70%)" }}
                />
                <Telefono>
                  {SCREENS.map((sc, i) => (
                    <motion.div key={sc} style={{ opacity: opacities[i], y: slides[i] }} className="absolute inset-0">
                      <Image src={pantalla(language, sc)} alt={t.steps[i].alt} fill sizes="320px" className="object-cover" priority={i === 0} />
                    </motion.div>
                  ))}
                </Telefono>
              </div>
            </div>
          </div>
        </div>
        <div className="pb-10" />
      </div>

      {/* ── TELÉFONO: los tres pasos en flujo ─────────────────────────── */}
      <div className="relative lg:hidden">
        <div className="mx-auto w-full max-w-xl px-5 pt-20 pb-4">
          <p className="mb-3 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-[#CEFD55]">{t.eyebrow}</p>
          <h2 className="text-center text-[30px] sm:text-[40px] font-extrabold leading-[1.05] tracking-tight text-white text-balance">
            {t.titleA} <span className="text-zinc-500">{t.titleB}</span>
          </h2>
        </div>
        <div className="space-y-20 px-5 pb-20 pt-6">
          {t.steps.map((s, i) => (
            <PasoMovil key={s.title} i={i} paso={t.paso} s={s} src={pantalla(language, SCREENS[i])} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PasoMovil({ i, paso, s, src }: { i: number; paso: string; s: Paso; src: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const visto = useInView(ref, { once: true, margin: "-120px" })
  const Icon = ICONS[i]
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-xl flex-col">
      <div className="mb-4 flex items-center gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#CEFD55] text-[15px] font-bold text-[#14150F]">{i + 1}</span>
        <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#CEFD55]">
          <Icon className="h-4 w-4" /> {paso} {i + 1}
        </span>
      </div>
      <h3 className="text-[28px] font-extrabold leading-[1.08] tracking-tight text-white text-balance">{s.title}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{s.body}</p>
      {s.frase ? <Escribe texto={s.frase} activo={visto} /> : null}
      <Vinetas items={s.bullets} />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto mt-8 w-full max-w-[250px]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-8 rounded-[60px] opacity-40 blur-3xl"
          style={{ background: "radial-gradient(closest-side, rgba(206,253,85,0.4), rgba(206,253,85,0) 70%)" }}
        />
        <Telefono>
          <Image src={src} alt={s.alt} fill sizes="250px" className="object-cover" />
        </Telefono>
      </motion.div>
    </div>
  )
}
