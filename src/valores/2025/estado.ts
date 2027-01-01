import type { Fuente, ValoresEstado } from "../tipos";

const LIRPF = "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764";

const fuente = (articulo: string): Fuente => ({
  norma: `Ley 35/2006, del IRPF, ${articulo}`,
  enlace: LIRPF,
  comprobado: "2026-12-30",
  estado: "definitivo",
});

const fuenteAhorro = (articulo: string): Fuente => ({ ...fuente(articulo), comprobado: "2026-12-31" });

export const estado2025: ValoresEstado = {
  ejercicio: 2025,
  haySimuladorOficial: true,
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "20200", cuotaPrevia: "1182.75", tipo: "12" },
      { hasta: "35200", cuotaPrevia: "2112.75", tipo: "15" },
      { hasta: "60000", cuotaPrevia: "4362.75", tipo: "18.5" },
      { hasta: "300000", cuotaPrevia: "8950.75", tipo: "22.5" },
      { hasta: null, cuotaPrevia: "62950.75", tipo: "24.5" },
    ],
    fuente: fuente("art. 63"),
  },
  ahorro: {
    tramos: [
      { hasta: "6000", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "50000", cuotaPrevia: "570", tipo: "10.5" },
      { hasta: "200000", cuotaPrevia: "5190", tipo: "11.5" },
      { hasta: "300000", cuotaPrevia: "22440", tipo: "13.5" },
      { hasta: null, cuotaPrevia: "35940", tipo: "15" },
    ],
    fuentes: [fuenteAhorro("art. 66"), fuenteAhorro("art. 76")],
  },
  perdidas: { limite: "25", anos: 4, fuente: fuenteAhorro("art. 49") },
  minimoContribuyente: {
    general: "5550",
    masDe65: "1150",
    masDe75: "1400",
    fuente: fuente("art. 57"),
  },
  minimoHijos: {
    porOrden: ["2400", "2700", "4000", "4500"],
    menorDe3: "2800",
    fuente: fuente("art. 58"),
  },
  requisitosHijos: {
    menorDe: 25,
    rentasMaximas: "8000",
    rentasMaximasSiDeclara: "1800",
    fuente: fuente("arts. 58 y 61"),
  },
  otrosGastosTrabajo: { importe: "2000", fuente: fuente("art. 19.2.f") },
  reduccionTrabajo: {
    maxima: "7302",
    hastaMaxima: "14852",
    coeficiente1: "1.75",
    hastaIntermedia: "17673.52",
    intermedia: "2364.34",
    coeficiente2: "1.14",
    limite: "19747.5",
    otrasRentas: "6500",
    fuente: fuente("art. 20"),
  },
  deduccionSalarioMinimo: {
    maxima: "340",
    hastaMaxima: "16576",
    coeficiente: "0.2",
    limite: "18276",
    otrasRentas: "6500",
    fuente: {
      norma:
        "Ley 35/2006, del IRPF, disp. adic. 61.ª, según la Ley 5/2025, disp. final 3.ª",
      enlace: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-15424",
      comprobado: "2026-12-30",
      estado: "definitivo",
    },
  },
  conjunta: {
    matrimonio: "3400",
    conHijos: "2150",
    hijosMenoresDe: 18,
    fuente: { ...fuente("arts. 82 y 84"), comprobado: "2027-01-01" },
  },
  maternidad: {
    porMes: "100",
    altaPosterior: "150",
    guarderiaAnual: "1000",
    menorDe: 3,
    ultimoMesGuarderia: 8,
    fuentes: [
      fuente("art. 81"),
      {
        norma: "Real Decreto 439/2007, reglamento del IRPF, art. 60",
        enlace: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820",
        comprobado: "2026-12-30",
        estado: "definitivo",
      },
    ],
  },
  // El reglamento aún dice 15.000 € para varios pagadores: manda la ley.
  obligacionDeclarar: {
    limiteGeneral: "22000",
    limiteVariosPagadores: "15876",
    otrosPagadores: "1500",
    ahorro: "1600",
    rentasMinimas: "1000",
    perdidasMinimas: "500",
    fuente: fuente("art. 96"),
  },
  repartoIrpf: {
    fuente: {
      norma: "Ley 22/2009, de financiación de las comunidades, art. 26",
      enlace: "https://www.boe.es/buscar/act.php?id=BOE-A-2009-20375",
      comprobado: "2026-12-30",
      estado: "definitivo",
    },
  },
  retenciones: {
    fuente: {
      norma: "Real Decreto 439/2007, reglamento del IRPF, arts. 81 y 83",
      enlace: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820",
      comprobado: "2026-12-30",
      estado: "definitivo",
    },
  },
};
