import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaxCheck: tu nómina y tu renta, explicadas",
  description: "Web gratuita que explica la nómina y la renta en España.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
