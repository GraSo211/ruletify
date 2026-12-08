import { MAX_LARGO } from "./importar";
import { PESO_MAX, PESO_MIN } from "./ruleta";

const CLAVE = "ruletify:v1";
const MAX_GANADORES = 5;

export type OpcionGuardada = { opcion: string; color: string; peso: number };
export type EstadoGuardado = { opciones: OpcionGuardada[]; cantGanadores: number };

function normalizarCantidad(valor: unknown, totalOpciones: number): number {
    const n = typeof valor === "number" && Number.isInteger(valor) ? valor : 1;
    if (totalOpciones < 2) return 1;
    return Math.min(Math.max(n, 1), MAX_GANADORES, totalOpciones - 1);
}

export function sanearOpciones(crudo: unknown): OpcionGuardada[] {
    if (!Array.isArray(crudo)) return [];
    const vistos = new Set<string>();
    const opciones: OpcionGuardada[] = [];
    for (const item of crudo) {
        if (!item || typeof item.opcion !== "string" || typeof item.color !== "string") continue;
        const nombre = item.opcion.trim().slice(0, MAX_LARGO);
        const clave = nombre.toLowerCase();
        if (nombre === "" || vistos.has(clave)) continue;
        vistos.add(clave);
        const peso = Number.isInteger(item.peso) && item.peso >= PESO_MIN && item.peso <= PESO_MAX ? item.peso : PESO_MIN;
        opciones.push({ opcion: nombre, color: item.color, peso });
    }
    return opciones;
}

export function cargarEstado(): EstadoGuardado {
    const vacio: EstadoGuardado = { opciones: [], cantGanadores: 1 };
    try {
        const crudo = localStorage.getItem(CLAVE);
        if (!crudo) return vacio;
        const datos = JSON.parse(crudo);
        if (!datos || typeof datos !== "object" || !Array.isArray(datos.opciones)) return vacio;

        const opciones = sanearOpciones(datos.opciones);
        return { opciones, cantGanadores: normalizarCantidad(datos.cantGanadores, opciones.length) };
    } catch {
        return vacio;
    }
}

export function guardarEstado(estado: EstadoGuardado): void {
    try {
        localStorage.setItem(CLAVE, JSON.stringify(estado));
    } catch {
        // localStorage no disponible o lleno: la app sigue funcionando sin persistir.
    }
}
