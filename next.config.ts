import type { NextConfig } from "next";

const config: NextConfig = {
  // Genera ficheros estáticos en `out`: la web no necesita servidor.
  output: "export",
  // Cada página en su carpeta: funciona en cualquier alojamiento de ficheros.
  trailingSlash: true,
};

export default config;
