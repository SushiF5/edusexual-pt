import type { Metadata, Viewport } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/i18n/context";
import { frequentlyAskedQuestions } from "@/data/content-faq";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2D5A5A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "EduSexual PT — Educação Sexual para Todas as Idades",
  description: "Portal de educação sexual em português para crianças, jovens e adultos. Conteúdo validado, quizzes, FAQ e linhas de apoio em Portugal. 100% anónimo.",
  keywords: ["educação sexual", "saúde sexual", "Portugal", "contracepção", "IST", "consentimento", "jovens", "pais", "educadores"],
  openGraph: {
    title: "EduSexual PT — Educação Sexual para Todas as Idades",
    description: "Portal de educação sexual em português. Conteúdo validado, quizzes, FAQ e linhas de apoio em Portugal.",
    url: "https://edusexual-pt.vercel.app",
    siteName: "EduSexual PT",
    locale: "pt_PT",
    type: "website",
    images: [
      {
        url: "https://edusexual-pt.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "EduSexual PT — Educação Sexual para Todas as Idades",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EduSexual PT — Educação Sexual",
    description: "Portal de educação sexual para crianças, jovens e adultos.",
    images: ["https://edusexual-pt.vercel.app/og-image.png"],
  },
  robots: { index: true, follow: true },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EduSexual PT",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/pwa-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/pwa-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT" suppressHydrationWarning className={`${outfit.variable} ${sourceSans.variable}`}>
    <head>
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="format-detection" content="telephone=no" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "EduSexual PT",
            url: "https://edusexual-pt.vercel.app",
            description:
              "Portal de educação sexual em português para crianças, jovens e adultos. Conteúdo validado, quizzes, FAQ e linhas de apoio em Portugal.",
            inLanguage: "pt-PT",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "EduSexual PT",
            url: "https://edusexual-pt.vercel.app",
            description:
              "Portal de educação sexual em português para crianças, jovens e adultos.",
            logo: {
              "@type": "ImageObject",
              url: "https://edusexual-pt.vercel.app/pwa-512x512.png",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: frequentlyAskedQuestions.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
      <script dangerouslySetInnerHTML={{ __html: `
(function() {
  try {
    var theme = localStorage.getItem('edusexual-theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
    var locale = localStorage.getItem('edusexual-locale');
    if (locale === 'en') document.documentElement.lang = 'en-GB';
    else if (locale === 'es') document.documentElement.lang = 'es-ES';
  } catch(e) {}
})();
` }} />
      </head>
      <body className="min-h-screen flex flex-col bg-background">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
