import type { OpcionGuardada } from "./almacenamiento";

const ANCHO = 1080;
const MARGEN = 72;
const ALTO_FILA = 120;
const SEPARACION = 24;

const COLOR = {
    fondo: "#141415",
    tarjeta: "#19191b",
    tinta: "#ededed",
    tinta2: "#a1a1a6",
    tinta3: "#85858b",
    linea: "rgba(237, 237, 237, 0.16)",
};

const SANS = '"Space Grotesk", system-ui, sans-serif';
const MONO = '"Geist Mono", ui-monospace, monospace';

async function cargarFuentes(): Promise<void> {
    try {
        await Promise.all([
            document.fonts.load(`500 52px ${SANS}`),
            document.fonts.load(`400 36px ${SANS}`),
            document.fonts.load(`400 40px ${MONO}`),
        ]);
    } catch {
        // Si las fuentes no cargan se usan las de reserva.
    }
}

function recortar(ctx: CanvasRenderingContext2D, texto: string, anchoMax: number): string {
    if (ctx.measureText(texto).width <= anchoMax) return texto;
    let t = texto;
    while (t.length > 1 && ctx.measureText(t + "…").width > anchoMax) t = t.slice(0, -1);
    return t.trimEnd() + "…";
}

function rectRedondeado(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
}

/** Dibuja el resultado del sorteo y lo devuelve como PNG. */
export async function generarImagen(ganadores: OpcionGuardada[], totalParticipantes: number, fecha: Date): Promise<Blob> {
    await cargarFuentes();

    const bloqueSuperior = 372;
    const pie = 150;
    const alto = bloqueSuperior + ganadores.length * ALTO_FILA + Math.max(0, ganadores.length - 1) * SEPARACION + pie;

    const canvas = document.createElement("canvas");
    canvas.width = ANCHO;
    canvas.height = alto;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("No se pudo crear el lienzo");

    ctx.fillStyle = COLOR.fondo;
    ctx.fillRect(0, 0, ANCHO, alto);
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = COLOR.tinta2;
    ctx.font = `500 40px ${SANS}`;
    ctx.fillText("Ruletify", MARGEN, 130);

    ctx.fillStyle = COLOR.tinta;
    ctx.font = `500 104px ${SANS}`;
    ctx.fillText(ganadores.length === 1 ? "Ganador" : "Ganadores", MARGEN, 250);

    ctx.fillStyle = COLOR.tinta3;
    ctx.font = `400 34px ${SANS}`;
    const fechaTxt = fecha.toLocaleDateString("es", { dateStyle: "long" });
    const total = totalParticipantes === 1 ? "1 participante" : `${totalParticipantes} participantes`;
    ctx.fillText(`${fechaTxt} · ${total}`, MARGEN, 306);

    const anchoFila = ANCHO - MARGEN * 2;
    const anchoTalon = 168;
    ganadores.forEach((g, i) => {
        const y = bloqueSuperior + i * (ALTO_FILA + SEPARACION);

        rectRedondeado(ctx, MARGEN, y, anchoFila, ALTO_FILA, 24);
        ctx.fillStyle = COLOR.tarjeta;
        ctx.fill();
        ctx.strokeStyle = COLOR.linea;
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(MARGEN + anchoTalon, y + 16);
        ctx.lineTo(MARGEN + anchoTalon, y + ALTO_FILA - 16);
        ctx.stroke();
        ctx.restore();

        ctx.textAlign = "center";
        ctx.fillStyle = COLOR.tinta3;
        ctx.font = `400 24px ${MONO}`;
        ctx.fillText("Nº", MARGEN + anchoTalon / 2, y + 46);
        ctx.fillStyle = COLOR.tinta;
        ctx.font = `400 40px ${MONO}`;
        ctx.fillText(String(i + 1).padStart(2, "0"), MARGEN + anchoTalon / 2, y + 90);
        ctx.textAlign = "left";

        const xPunto = MARGEN + anchoTalon + 52;
        ctx.beginPath();
        ctx.arc(xPunto, y + ALTO_FILA / 2, 11, 0, Math.PI * 2);
        ctx.fillStyle = g.color;
        ctx.fill();

        ctx.fillStyle = COLOR.tinta;
        ctx.font = `400 50px ${SANS}`;
        const xNombre = xPunto + 36;
        const anchoNombre = MARGEN + anchoFila - 40 - xNombre;
        ctx.fillText(recortar(ctx, g.opcion, anchoNombre), xNombre, y + ALTO_FILA / 2 + 18);
    });

    ctx.fillStyle = COLOR.tinta3;
    ctx.font = `400 30px ${MONO}`;
    ctx.fillText("ruletify.vercel.app", MARGEN, alto - 72);

    return new Promise((resolver, rechazar) => {
        canvas.toBlob((b) => (b ? resolver(b) : rechazar(new Error("No se pudo generar la imagen"))), "image/png");
    });
}

const NOMBRE_ARCHIVO = "ruletify-resultado.png";

export function puedeCompartirArchivos(): boolean {
    try {
        const prueba = new File([""], NOMBRE_ARCHIVO, { type: "image/png" });
        return typeof navigator.canShare === "function" && navigator.canShare({ files: [prueba] });
    } catch {
        return false;
    }
}

export function descargarImagen(blob: Blob): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = NOMBRE_ARCHIVO;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Abre la hoja de compartir del sistema. Si el usuario la cancela no es un error. */
export async function compartirImagen(blob: Blob): Promise<void> {
    const archivo = new File([blob], NOMBRE_ARCHIVO, { type: "image/png" });
    try {
        await navigator.share({ files: [archivo], title: "Resultado del sorteo" });
    } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        throw e;
    }
}

export function puedeCopiarImagen(): boolean {
    return typeof ClipboardItem !== "undefined" && typeof navigator.clipboard?.write === "function";
}

/**
 * Copia la imagen al portapapeles. Acepta una promesa para que la copia se inicie dentro del gesto
 * del usuario aunque la imagen tarde en generarse (Safari lo exige).
 */
export async function copiarImagen(blob: Blob | Promise<Blob>): Promise<void> {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
}
