"use client"

import { animate, MotionConfig, useInView, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useState, type ReactNode } from "react"

/**
 * Lo que comparten las secciones de la portada nueva: las capturas de la app
 * nativa, el contador que sube al aparecer y el respeto por "reducir
 * movimiento".
 */

/**
 * Capturas de la app nativa en modo tienda (datos inventados: Sofía en pesos,
 * Alex en dólares). Salen de docs/tienda/raw en finy-native; la del resumen
 * bancario se tomó del simulador con `finy://resumen?muestra=1`.
 */
export type Pantalla = "0-resumen" | "1-inicio" | "2-voz" | "3-frase" | "4-movimientos" | "5-estadisticas" | "6-analisis"

export function pantalla(idioma: string, nombre: Pantalla) {
  return `/screens/nativa/${idioma === "en" ? "en" : "es"}/${nombre}.webp`
}

/**
 * Con "reducir movimiento" activado en el sistema, framer-motion deja quietas
 * las transformaciones (desplazar, escalar, girar) y conserva sólo los
 * fundidos. Envuelve toda la portada.
 */
export function Movimiento({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/**
 * Un número que sube hasta su valor cuando entra en pantalla.
 *
 * Se dibuja ya con el valor final, así lo ven los buscadores, quien no ejecuta
 * JS y quien pidió menos movimiento. Al montar, y sólo si todavía está
 * fuera de la vista, vuelve al punto de partida para animarse al llegar.
 */
export function Cuenta({
  hasta,
  desde = 0,
  duracion = 1.4,
  formato,
  className,
}: {
  hasta: number
  desde?: number
  duracion?: number
  formato: (n: number) => string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const visto = useInView(ref, { once: true, margin: "-60px" })
  const quieto = useReducedMotion()
  const [n, setN] = useState(hasta)
  const [armado, setArmado] = useState(false)

  useEffect(() => {
    if (quieto || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const yaSeVe = r.top < window.innerHeight && r.bottom > 0
    if (!yaSeVe) {
      setN(desde)
      setArmado(true)
    }
  }, [quieto, desde])

  useEffect(() => {
    if (!armado || !visto) return
    const c = animate(desde, hasta, { duration: duracion, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(v) })
    return () => c.stop()
  }, [armado, visto, desde, hasta, duracion])

  return (
    <span ref={ref} className={className}>
      {formato(n)}
    </span>
  )
}
