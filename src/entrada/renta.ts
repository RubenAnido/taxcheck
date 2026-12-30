import type { DatosRenta } from "@/motor/renta";

/** Lo que la persona escribe, tal cual. */
export interface Formulario {
  nacimiento: string;
  dinerario: string;
  retencion: string;
  seguridadSocial: string;
  especie: string;
  ingresoACuenta: string;
  ingresoACuentaRepercutido: string;
}

export type Campo = keyof Formulario;
export type Errores = Partial<Record<Campo, string>>;

export const FORMULARIO_VACIO: Formulario = {
  nacimiento: "",
  dinerario: "",
  retencion: "",
  seguridadSocial: "",
  especie: "",
  ingresoACuenta: "",
  ingresoACuentaRepercutido: "",
};

/**
 * Lee un importe escrito a la española y lo pasa a la forma del motor:
 * "30.000,50", "30000,5", "30000.50" y "30.000 €" valen. Con un solo punto y
 * tres cifras detrás, el punto separa miles. Devuelve `null` si no se entiende.
 */
export function leerImporteEscrito(escrito: string): string | null {
  const limpio = escrito.replace(/[\s€]/g, "");
  let normal: string;
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(limpio)) {
    normal = limpio.replace(/\./g, "").replace(",", ".");
  } else if (/^\d+([.,]\d{1,2})?$/.test(limpio)) {
    normal = limpio.replace(",", ".");
  } else {
    return null;
  }
  return normal.split(".")[0]!.length > 9 ? null : normal;
}

const centimos = (importe: string) => Math.round(Number(importe) * 100);

/** Comprueba el formulario. Devuelve los datos listos para el motor o los errores. */
export function leerFormulario(
  f: Formulario,
  ejercicio: number,
): { datos: DatosRenta } | { errores: Errores } {
  const errores: Errores = {};

  const nacimiento = f.nacimiento.trim();
  const edad = ejercicio - Number(nacimiento);
  if (nacimiento === "") {
    errores.nacimiento = "Escribe tu año de nacimiento.";
  } else if (!/^\d{4}$/.test(nacimiento) || edad < 16 || edad > 120) {
    errores.nacimiento = `Escribe un año de cuatro cifras, entre ${ejercicio - 120} y ${ejercicio - 16}.`;
  }

  const importe = (campo: Campo, siVacio: string | null): string => {
    if (f[campo].trim() === "" && siVacio !== null) return siVacio;
    const leido = leerImporteEscrito(f[campo]);
    if (leido === null) {
      errores[campo] =
        f[campo].trim() === ""
          ? "Falta este importe. Si no hay, escribe 0."
          : "No entiendo este importe. Escríbelo así: 1.234,56.";
    }
    return leido ?? "0";
  };

  const pagador = {
    dinerario: importe("dinerario", null),
    retencion: importe("retencion", null),
    seguridadSocial: importe("seguridadSocial", null),
    especie: importe("especie", "0"),
    ingresoACuenta: importe("ingresoACuenta", "0"),
    ingresoACuentaRepercutido: importe("ingresoACuentaRepercutido", "0"),
  };

  if (Object.keys(errores).length === 0) {
    const c = {
      dinerario: centimos(pagador.dinerario),
      retencion: centimos(pagador.retencion),
      seguridadSocial: centimos(pagador.seguridadSocial),
      especie: centimos(pagador.especie),
      aCuenta: centimos(pagador.ingresoACuenta),
      repercutido: centimos(pagador.ingresoACuentaRepercutido),
    };
    if (c.dinerario + c.especie === 0) {
      errores.dinerario = "Escribe lo que cobraste en el año.";
    } else if (c.seguridadSocial > c.dinerario + c.especie + c.aCuenta - c.repercutido) {
      errores.seguridadSocial = "No puede ser mayor que lo que cobraste. Revisa los dos importes.";
    }
    if (c.retencion > c.dinerario) {
      errores.retencion = "No puede ser mayor que lo que cobraste en dinero.";
    }
    if (c.repercutido > c.aCuenta) {
      errores.ingresoACuentaRepercutido =
        "No puede ser mayor que el ingreso a cuenta efectuado.";
    }
  }

  return Object.keys(errores).length > 0
    ? { errores }
    : { datos: { nacimiento: Number(nacimiento), pagador } };
}
