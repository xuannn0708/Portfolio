import type { Metadata, Viewport } from 'next'
import './globals.css'
import Script from 'next/script'
import { Providers } from "@/components/shared/providers"
import { Georama, Roboto_Mono } from 'next/font/google'

const georama = Georama({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-georama',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
})

export const viewport: Viewport = {
  themeColor: '#111827',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: 'Ding Dexuan | Frontend Developer Portfolio | Ding Dexuan',
    template: '%s | Ding Dexuan'
  },
  description: 'A fully interactive macOS and iOS-style portfolio built with Next.js and TypeScript, featuring a draggable dock, window management system, custom apps (Music Player, Gallery, Resume, Projects, Terminal, Finder, etc.), smooth GSAP animations, and native-like UI interactions. Designed to feel like a functional operating system running seamlessly inside your browser across all devices.',
  applicationName: 'Ding Dexuan',
  keywords: [
    'Ding Dexuan',
    'Frontend Developer',
    'React Developer',
    'Next.js Developer',
    'Web Developer Portfolio',
    'TypeScript Developer',
    'UI/UX Enthusiast',
    'GSAP Animations',
    'Tailwind CSS',
    'Software Engineer India',
    'JavaScript Expert',
    'Macolio',
    'macOS Portfolio',
    'Interactive Website'
  ],
  authors: [{ name: 'Ding Dexuan', url: 'https://xuannn0708.github.io/Portfolio/' }],
  creator: 'Ding Dexuan',
  publisher: 'Ding Dexuan',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://xuannn0708.github.io/Portfolio/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://xuannn0708.github.io/Portfolio/',
    siteName: 'Ding Dexuan Portfolio',
    title: 'Ding Dexuan | Frontend Developer Portfolio',
    description: 'A fully interactive macOS and iOS-style portfolio built with Next.js and TypeScript, featuring a draggable dock, window management system, custom apps (Music Player, Gallery, Resume, Projects, Terminal, Finder, etc.), smooth GSAP animations, and native-like UI interactions. Designed to feel like a functional operating system running seamlessly inside your browser across all devices.',
    images: [
      {
        url: 'https://github.com/xuannn0708/Portfolio/blob/main/Macos-in-NextJS-with-TS/public/preview_mac.png',
        width: 1200,
        height: 630,
        alt: 'Ding Dexuan Portfolio Preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ding Dexuan | Frontend Developer Portfolio',
    description: 'A fully interactive macOS and iOS-style portfolio built with Next.js and TypeScript, featuring a draggable dock, window management system, custom apps (Music Player, Gallery, Resume, Projects, Terminal, Finder, etc.), smooth GSAP animations, and native-like UI interactions. Designed to feel like a functional operating system running seamlessly inside your browser across all devices.',
    creator: '@dingdexuan',
    images: ['https://www.swastikmacolio.in/preview.png'],
  },
  category: 'technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${georama.variable} ${robotoMono.variable}`}>
      <head>
        <link rel="icon" href="/swastik_logo_border.ico" sizes="any" />
        <link rel="preload" href="/images/gal9.webp" as="image" type="image/webp" fetchPriority="high" />
        
        {/* Schema.org JSON-LD */}
        <Script id="schema-website" type="application/ld+json" dangerouslySetInnerHTML={{ __html: `
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Ding Dexuan Portfolio - Ding Dexuan",
            "alternateName": "Ding Dexuan",
            "url": "https://xuannn0708.github.io/Portfolio/",
            "logo": "https://www.swastikmacolio.in/swastik_logo_borderr.png",
            "description": "Frontend developer portfolio showcasing React projects, UI experiments, articles and gallery by Ding Dexuan.",
            "keywords": "Ding Dexuan, Ding Dexuan, frontend developer, React developer, portfolio",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://www.swastikmacolio.in/?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }
        `}} />
        <Script id="schema-person" type="application/ld+json" dangerouslySetInnerHTML={{ __html: `
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Ding Dexuan",
            "alternateName": "Ding Dexuan",
            "url": "https://xuannn0708.github.io/Portfolio/",
            "logo": "https://www.swastikmacolio.in/swastik_logo_borderr.png",
            "jobTitle": "Frontend Developer",
            "description": "Frontend Developer specializing in React, JavaScript, and modern web technologies",
            "knowsAbout": ["React", "JavaScript", "Frontend Development", "UI/UX Design", "Web Development", "Vite", "Tailwind CSS", "GSAP"],
            "sameAs": [
              "https://www.linkedin.com/in/dexuan-ding-939443124/",
              "https://github.com/xuannn0708",
              "https://www.youtube.com/@SpeedX_"
            ]
          }
        `}} />
      </head>
      <body suppressHydrationWarning>
        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-QF6X2WC0BG" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QF6X2WC0BG');
          `}
        </Script>
        
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
