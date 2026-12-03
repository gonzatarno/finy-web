import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@/components/analytics"
import { MetaPixel } from "@/components/meta-pixel"
import { LanguageProvider } from "@/contexts/language-context"
import { StructuredData } from "@/components/structured-data"
import { AsistenteProvider, BurbujaFiny } from "@/components/landing/finy-chat"
import { PostHogAnalytics } from "@/components/posthog"
import { Suspense } from "react"

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", weight: ["400", "500", "600", "700", "800"] })

export const metadata: Metadata = {
  title: "Finy · Cierra tu mes sin anotar todos los días",
  description:
    "Subes tus resúmenes bancarios una vez por mes y Finy te cuenta cómo cerró, sin retarte, con una sola tarea para el mes que viene. La app de finanzas personales con IA para Argentina y Latinoamérica.",
  keywords: [
    "app finanzas personales",
    "control de gastos",
    "resumen bancario",
    "copiloto financiero IA",
    "registro de gastos voz",
    "escanear tickets",
    "Mercado Pago",
    "presupuesto personal",
  ],
  metadataBase: new URL("https://www.finyapp.io"),
  alternates: {
    canonical: "/",
  },
  // Sin límite de snippet: queremos que buscadores y asistentes IA puedan citar
  // el contenido completo en sus respuestas.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Finy · Cierra tu mes sin anotar todos los días",
    description:
      "Subes tus resúmenes bancarios una vez por mes y Finy te cuenta cómo cerró.",
    url: "https://www.finyapp.io",
    siteName: "Finy",
    locale: "es_AR",
    type: "website",
    images: [{ url: "/images/og-cierre-es.png", width: 1200, height: 630, alt: "Finy: cierra tu mes sin anotar todos los días" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Finy · Cierra tu mes sin anotar todos los días",
    description: "Subes tus resúmenes bancarios una vez por mes y Finy te cuenta cómo cerró.",
    images: ["/images/og-cierre-es.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/favicon.svg", sizes: "180x180", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },
  generator: "Finy",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={jakarta.variable}>
      <body className="font-sans antialiased">
        <StructuredData />
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            {/*
              El asistente vive acá arriba porque se dibuja en dos lugares, la
              sección de la landing y la burbuja de abajo a la derecha, y tiene
              que ser la misma conversación en los dos.
            */}
            <AsistenteProvider>
              {children}
              <BurbujaFiny />
            </AsistenteProvider>
            <Analytics />
            <PostHogAnalytics />
            {/*
              MetaPixel usa useSearchParams(), que fuerza render en cliente de
              todo lo que esté dentro de su Suspense. Tiene que ir en su propio
              boundary: si envuelve a {children}, el body entero deja de
              prerenderizarse y los crawlers que no ejecutan JS ven una página
              vacía.
            */}
            <Suspense fallback={null}>
              <MetaPixel />
            </Suspense>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
