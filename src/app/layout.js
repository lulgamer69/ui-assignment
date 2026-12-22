import localFont from "next/font/local";

// Global styles apply to every route rendered inside this root layout.
import "./globals.css";

// Bundle the OFL-licensed fallback so a fresh checkout can build without the supplied font.
const biographyFont = localFont({
  src: "../../public/fonts/cormorant-garamond/cormorant-garamond-regular-latin.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-biography-fallback",
  preload: true,
});

// Next.js uses this metadata for the default page title and description.
export const metadata = {
  title: "S. P. Balasubrahmanyam Tribute and Foundation",
  description: "A tribute to S. P. Balasubrahmanyam and his enduring legacy.",
};

// Every App Router page is rendered as children within the document body.
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="font" href="/fonts/libre-caslon-display/libre-caslon-display-latin.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" href="/fonts/inter-tight/inter-tight-latin.woff2" type="font/woff2" crossOrigin="anonymous" />
        {/* Prepare the fades before first paint and keep the page visible if hydration fails. */}
        <script dangerouslySetInnerHTML={{ __html: `
          if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
            document.documentElement.dataset.motionReady = '';
            setTimeout(() => {
              if (!document.documentElement.hasAttribute('data-entered')) {
                delete document.documentElement.dataset.motionReady;
              }
            }, 2500);
          }
        ` }} />
      </head>
      {/* The variable class exposes the font without setting the body font family. */}
      <body className={biographyFont.variable}>{children}</body>
    </html>
  );
}
