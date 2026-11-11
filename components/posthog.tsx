"use client"

import { useEffect } from "react"
import posthog from "posthog-js"

/*
  La clave de proyecto es pública: PostHog la expone en el navegador de
  cualquiera que entre, así que vive acá. La variable de entorno sirve para
  apuntar a otro proyecto sin tocar el código.

  Va sin autocapture: medimos lo que decidimos medir, no cada clic. Y sin
  perfiles de persona para quien no se identifica, que es todo el mundo en la
  landing.
*/
const CLAVE = process.env.NEXT_PUBLIC_POSTHOG_KEY || "phc_BAvyYy0FSprmB1GTWpEnxd2wOHzxkOyj4ttOU271AIR"
const HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com"

export function PostHogAnalytics() {
  useEffect(() => {
    if (!CLAVE || posthog.__loaded) return
    posthog.init(CLAVE, {
      api_host: HOST,
      person_profiles: "identified_only",
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: true,
    })
  }, [])

  return null
}
