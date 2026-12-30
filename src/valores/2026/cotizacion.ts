import type { Fuente, ValoresCotizacion } from "../tipos";

const fuente = (articulo: string): Fuente => ({
  norma: `Orden PJC/297/2026, de cotización, ${articulo}`,
  enlace: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-7296",
  comprobado: "2026-12-30",
  estado: "definitivo",
});

/** Con contrato indefinido. Los accidentes de trabajo dependen de la actividad. */
export const cotizacion2026: ValoresCotizacion = {
  ejercicio: 2026,
  conceptos: [
    {
      nombre: "Contingencias comunes",
      paraQue: "Pensiones, bajas y permisos por nacimiento",
      tipos: { empresa: "23.6", trabajador: "4.7" },
      fuente: fuente("art. 4"),
    },
    {
      nombre: "Desempleo",
      paraQue: "El paro",
      tipos: { empresa: "5.5", trabajador: "1.55" },
      fuente: fuente("art. 33"),
    },
    {
      nombre: "Formación profesional",
      paraQue: "Cursos para trabajadores",
      tipos: { empresa: "0.6", trabajador: "0.1" },
      fuente: fuente("art. 33"),
    },
    {
      nombre: "Fogasa",
      paraQue: "Salarios e indemnizaciones si la empresa no puede pagar",
      tipos: { empresa: "0.2", trabajador: "0" },
      fuente: fuente("art. 33"),
    },
    {
      nombre: "Equidad intergeneracional (MEI)",
      paraQue: "Reserva para las pensiones",
      tipos: { empresa: "0.75", trabajador: "0.15" },
      fuente: fuente("art. 16"),
    },
  ],
  tope: { mensual: "5101.20", fuente: fuente("art. 2") },
  solidaridad: {
    tramos: [
      { hasta: "5611.32", tipos: { empresa: "0.96", trabajador: "0.19" } },
      { hasta: "7651.80", tipos: { empresa: "1.04", trabajador: "0.21" } },
      { hasta: null, tipos: { empresa: "1.22", trabajador: "0.24" } },
    ],
    fuente: fuente("art. 17"),
  },
};
