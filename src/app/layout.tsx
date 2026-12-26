import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LazyChatWidget from "@/components/LazyChatWidget";
import ConditionalFooter from "@/components/ConditionalFooter";
import ConditionalMobileBottomNav from "@/components/ConditionalMobileBottomNav";
import CookieConsentProvider from "@/components/CookieConsentProvider";
import GTMProvider from "@/components/GTMProvider";
import MarketingCtaClickListener from "@/components/MarketingCtaClickListener";
import OrganizationSchema from "@/components/OrganizationSchema";
import PwaServiceWorkerRegister from "@/components/PwaServiceWorkerRegister";
import PwaInstallBanner from "@/components/PwaInstallBanner";

const GTM_ID = 'GTM-57Q8NRVN'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#000000' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL('https://inmonest.com'),

  // title.template: todas las subpáginas heredan automáticamente "Título | Inmonest"
  title: {
    default: 'Inmonest | Gestoría inmobiliaria online desde 145 € en 48 h',
    template: '%s | Inmonest',
  },
  description:
    'Gestoría inmobiliaria online en España: contrato alquiler LAU, arras, temporada y compraventa entre particulares. Precio cerrado, gestor asignado, entrega en 48 h.',
  keywords: [
    'gestoría inmobiliaria online',
    'contratos de arras',
    'contrato de alquiler LAU',
    'contrato compraventa vivienda',
    'gestoría inmobiliaria experta',
    'revisión contrato arras',
    'revisión contrato alquiler',
    'gestoría digital Barcelona',
    'gestoría digital Madrid',
    'gestoría digital Valencia',
    'redactar contrato alquiler',
    'redactar contrato arras',
    'asesoría jurídica compra vivienda',
    'contrato alquiler online',
    'gestoría alquiler LAU',
    'inmonest',
  ],
  authors: [{ name: 'Inmonest', url: 'https://inmonest.com' }],
  creator: 'Inmonest',
  publisher: 'Inmonest',
  applicationName: 'Inmonest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Inmonest',
  },
  formatDetection: {
    telephone: false,
  },

  icons: {
    icon: [
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512x512.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon.ico',    type: 'image/x-icon', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
    apple:    [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },

  // Directivas de rastreo — permite que Google indexe todo el contenido útil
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

  // Open Graph — imagen cuando alguien comparte un link
  openGraph: {
    title: 'Inmonest | Gestoría inmobiliaria online para particulares',
    description:
      'Contrato de alquiler LAU, arras y compraventa entre particulares. Gestor asignado, precio cerrado desde 145 € y entrega en 48 h.',
    url: 'https://inmonest.com',
    siteName: 'Inmonest',
    locale: 'es_ES',
    type: 'website',
    images: [
      {
        url: '/gestor-experto-oficina.jpg',
        width: 1200,
        height: 630,
        alt: 'Gestoría inmobiliaria online Inmonest — contratos LAU, arras y compraventa',
      },
    ],
  },

  // Twitter / X Card — solo card; título/descripción heredan del openGraph de cada página
  twitter: {
    card: 'summary_large_image',
  },
  other: {
    'msvalidate.01': '3EC1597BD2AC5F8A6CB4819DE8D48AAD',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta name="msvalidate.01" content="3EC1597BD2AC5F8A6CB4819DE8D48AAD" />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden" data-app-shell="5">
        <Script id="sw-legacy-cleanup" strategy="beforeInteractive">
          {`if(typeof navigator!=='undefined'&&'serviceWorker' in navigator){navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()})}).catch(function(){});}`}
        </Script>
        <CookieConsentProvider gtmId={GTM_ID}>
          <GTMProvider />
          <MarketingCtaClickListener />
          <OrganizationSchema />
          {children}
          <ConditionalFooter />
          <ConditionalMobileBottomNav />
          <PwaInstallBanner />
          <PwaServiceWorkerRegister />
          <LazyChatWidget />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
