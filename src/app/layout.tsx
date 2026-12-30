import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://taxcheck.es"),
  title: "TaxCheck: tu renta de 2026, explicada",
  description:
    "Calcula gratis si tu renta de 2026 sale a pagar o a devolver y mira de dónde sale cada número. Tus datos no salen del navegador.",
  openGraph: { siteName: "TaxCheck", locale: "es_ES", type: "website" },
};

/**
 * El propio navegador bloquea cualquier envío o recurso de otra web. En
 * desarrollo no se pone: Next necesita permisos que la web publicada no usa.
 */
const POLITICA = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      {process.env.NODE_ENV === "production" && (
        <head>
          <meta httpEquiv="Content-Security-Policy" content={POLITICA} />
        </head>
      )}
      <body className="bg-white text-stone-900 antialiased">{children}</body>
    </html>
  );
}
