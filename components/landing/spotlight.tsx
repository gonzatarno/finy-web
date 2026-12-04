"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"

interface SpotlightProps {
  id?: string
  variant?: "light" | "dark"
  imagePosition?: "left" | "right"
  eyebrow: string
  title: React.ReactNode
  body: string
  image: string
  imageAlt: string
  /** Lo que va debajo del texto: una cinta de monedas, por ejemplo. */
  debajo?: React.ReactNode
  /** Una tarjeta que flota junto al teléfono. */
  flotante?: React.ReactNode
}

/**
 * Sección "spotlight": una sola idea, un solo visual, mucho aire.
 *
 * La variante clara sigue al tema del sistema (`sys-dark:`): con el teléfono o
 * la compu en oscuro pasa a fondo oscuro, como el resto de la portada.
 *
 * El teléfono entra levemente inclinado y se endereza mientras se baja.
 */
export function Spotlight({
  id,
  variant = "light",
  imagePosition = "right",
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  debajo,
  flotante,
}: SpotlightProps) {
  const dark = variant === "dark"
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] })
  const rotate = useTransform(scrollYProgress, [0, 1], [imagePosition === "right" ? 8 : -8, 0])
  const y = useTransform(scrollYProgress, [0, 1], [60, 0])

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "relative overflow-hidden py-24 sm:py-32 lg:py-40 px-5 sm:px-6 lg:px-8",
        dark ? "bg-zinc-950 text-white" : "bg-white text-zinc-950 sys-dark:bg-[#0A0B07] sys-dark:text-white",
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full opacity-[0.18] sys-dark:opacity-[0.12] blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(206,253,85,0.7), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-7xl">
        <div
          className={cn(
            "grid lg:grid-cols-2 gap-14 lg:gap-20 items-center",
            imagePosition === "left" && "lg:[&>*:first-child]:order-2",
          )}
        >
          {/* TEXTO */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl min-w-0"
          >
            <p
              className={cn(
                "text-[11px] font-semibold tracking-[0.24em] uppercase mb-5",
                dark ? "text-[#CEFD55]" : "text-zinc-500 sys-dark:text-[#CEFD55]",
              )}
            >
              {eyebrow}
            </p>
            <h2
              className={cn(
                "text-[40px] sm:text-[56px] lg:text-[72px] font-extrabold tracking-[-0.035em] leading-[0.98] text-balance",
                dark ? "text-white" : "text-zinc-950 sys-dark:text-white",
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "mt-7 text-[17px] sm:text-[19px] leading-relaxed max-w-md text-pretty",
                dark ? "text-zinc-400" : "text-zinc-600 sys-dark:text-zinc-400",
              )}
            >
              {body}
            </p>
            {debajo}
          </motion.div>

          {/* IMAGEN */}
          <motion.div style={{ rotate, y }} className="relative flex justify-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[340px]">
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-10 rounded-[60px] opacity-50 blur-3xl"
                style={{ background: "radial-gradient(closest-side, rgba(206,253,85,0.45), rgba(206,253,85,0) 70%)" }}
              />
              <div className="relative w-full" style={{ aspectRatio: "393 / 852" }}>
                <div className="absolute inset-0 rounded-[52px] bg-[#050604] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.45)] ring-1 ring-zinc-800" />
                <div className="absolute inset-[10px] overflow-hidden rounded-[44px] bg-[#0A0B07]">
                  <Image src={image} alt={imageAlt} fill sizes="340px" className="object-cover" />
                </div>
              </div>
              {flotante}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
