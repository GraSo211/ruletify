import type { OpcionGuardada } from "./almacenamiento";

export const MAX_LARGO = 40;
export const MAX_OPCIONES = 100;

export type ResultadoImportacion = {
    opciones: OpcionGuardada[];
    agregadas: number;
    omitidas: number;
};

/** ¿El texto pegado tiene varias líneas o columnas (salto de línea o tabulador)? */
export function esPegadoMultiple(texto: string): boolean {
    return /[\n\r\t]/.test(texto.trim());
}

/**
 * Suma a `actuales` una opción por línea o tabulador del texto.
 * Se omiten duplicados (con las existentes y dentro del pegado, sin distinguir mayúsculas)
 * y lo que supere MAX_OPCIONES; las líneas vacías se ignoran sin contarse.
 */
export function importarTexto(
    texto: string,
    actuales: OpcionGuardada[],
    siguienteColor: (lista: OpcionGuardada[]) => string,
): ResultadoImportacion {
    const opciones = [...actuales];
    const vistos = new Set(actuales.map((o) => o.opcion.toLowerCase()));
    let agregadas = 0;
    let omitidas = 0;

    for (const linea of texto.split(/[\n\r\t]+/)) {
        const nombre = linea.trim().slice(0, MAX_LARGO).trim();
        if (nombre === "") continue;
        const clave = nombre.toLowerCase();
        if (vistos.has(clave) || opciones.length >= MAX_OPCIONES) {
            omitidas++;
            continue;
        }
        vistos.add(clave);
        opciones.push({ opcion: nombre, color: siguienteColor(opciones), peso: 1 });
        agregadas++;
    }
    return { opciones, agregadas, omitidas };
}
