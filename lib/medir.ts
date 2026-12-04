import posthog from "posthog-js"

/**
 * Un solo lugar para mandar eventos. Si PostHog no cargó, o el visitante lo
 * tiene bloqueado, no pasa nada: medir nunca puede romper la página.
 */
export function medir(evento: string, datos?: Record<string, unknown>) {
  if (typeof window === "undefined") return
  try {
    if (!posthog.__loaded) return
    posthog.capture(evento, datos)
  } catch {
    return
  }
}
