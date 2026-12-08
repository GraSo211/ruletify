/** Geometría y sorteo de la ruleta con pesos. Los ángulos se miden en grados desde las 3 en punto, en sentido horario (como el canvas). */

export const PESO_MIN = 1;
export const PESO_MAX = 20;

type ConPeso = { peso: number };

export type Sector = { inicio: number; fin: number };

/** Sector de cada opción: su ancho es proporcional a su peso y entre todos suman 360°. */
export function sectores(opciones: ConPeso[]): Sector[] {
    const total = opciones.reduce((suma, o) => suma + o.peso, 0);
    let acumulado = 0;
    return opciones.map((o) => {
        const inicio = acumulado;
        acumulado += (o.peso / total) * 360;
        return { inicio, fin: acumulado };
    });
}

/** Índice del ganador (0 si no hay opciones), sorteado con probabilidad proporcional al peso. `azar` devuelve un número en [0, 1). */
export function elegirIndice(opciones: ConPeso[], azar: () => number = Math.random): number {
    if (opciones.length === 0) return 0;
    const total = opciones.reduce((suma, o) => suma + o.peso, 0);
    let objetivo = azar() * total;
    for (let i = 0; i < opciones.length; i++) {
        objetivo -= opciones[i].peso;
        if (objetivo < 0) return i;
    }
    return opciones.length - 1;
}

/**
 * Grados que debe girar la ruleta (10 vueltas más el ajuste) para que el puntero, situado arriba (270°),
 * quede dentro del sector ganador, con una desviación aleatoria que no se sale del sector.
 */
export function vueltasParaGanador(opciones: ConPeso[], indice: number, azar: () => number = Math.random): number {
    const sector = sectores(opciones)[indice];
    if (!sector) return 360 * 10; // sin opciones no hay sector que apuntar
    const { inicio, fin } = sector;
    const ancho = fin - inicio;
    const centro = inicio + ancho / 2;
    const margen = Math.max(0, ancho / 2 - 1);
    const desviacion = (azar() * 2 - 1) * margen;
    return 360 * 10 - 90 - centro + desviacion;
}
