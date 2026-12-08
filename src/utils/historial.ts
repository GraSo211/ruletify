import { sanearOpciones, type OpcionGuardada } from "./almacenamiento";

const CLAVE = "ruletify:historial:v1";
const MAX_GUARDADAS = 50;

export type EntradaHistorial = {
    id: string;
    fecha: string;
    opciones: OpcionGuardada[];
    ganadores: string[];
};

function esEntrada(x: any): x is EntradaHistorial {
    return (
        !!x &&
        typeof x.id === "string" &&
        typeof x.fecha === "string" &&
        !Number.isNaN(Date.parse(x.fecha)) &&
        Array.isArray(x.opciones) &&
        Array.isArray(x.ganadores) &&
        x.ganadores.length > 0 &&
        x.ganadores.every((g: unknown) => typeof g === "string")
    );
}

/** Entradas guardadas, la más reciente primero. Nunca lanza. */
export function cargarHistorial(): EntradaHistorial[] {
    try {
        const crudo = localStorage.getItem(CLAVE);
        if (!crudo) return [];
        const datos = JSON.parse(crudo);
        if (!Array.isArray(datos)) return [];
        return datos
            .filter(esEntrada)
            .map((e) => ({ ...e, opciones: sanearOpciones(e.opciones) }))
            .filter((e) => e.opciones.length > 0);
    } catch {
        return [];
    }
}

export function agregarEntrada(entrada: EntradaHistorial): void {
    try {
        const nuevas = [entrada, ...cargarHistorial()].slice(0, MAX_GUARDADAS);
        localStorage.setItem(CLAVE, JSON.stringify(nuevas));
    } catch {
        // localStorage no disponible o lleno: el historial simplemente no se guarda.
    }
}

export function vaciarHistorial(): void {
    try {
        localStorage.removeItem(CLAVE);
    } catch {
        // sin efecto
    }
}
