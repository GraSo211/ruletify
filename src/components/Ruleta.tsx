import React, { useContext, useEffect, useRef } from "react";
import "../styles/sorteo.css";
import SorteoContext from "../context/SorteoContext";

type Opciones = {
    opcion: string;
    color: string;
};

interface RuletaProps {
    id?: string;
    opcionesP: Opciones[];
    nombreGanador: string;
    anchoAlto: number;
    cantGanador: number;
    girar: boolean;
    manejarFinDeGiro: () => void;
    vueltas: number;
    tamañoTexto: string;
    filtroGris: string;
    anchoPestillo: number
}

function crearCirculo(ctx: CanvasRenderingContext2D, posicionX: number, posicionY: number, radio: number, opciones: Opciones[], incremento: number) {
    let anguloFinalInicial = 0;

    for (let i = 0; i < opciones.length; i++) {
        const anguloInicio = anguloFinalInicial;
        const anguloFinal = ((360 / opciones.length) * (i + 1) * Math.PI) / 180;
        anguloFinalInicial = anguloFinal;
        rellenarCirculo(ctx, opciones[i].color, posicionX, posicionY, radio, anguloInicio + incremento, anguloFinal + incremento);
    }
}

function rellenarCirculo(ctx: CanvasRenderingContext2D, color: string, posicionX: number, posicionY: number, radio: number, anguloInicio: number, anguloFinal: number) {
    ctx.beginPath();
    ctx.fillStyle = color;
    ctx.arc(posicionX, posicionY, radio, anguloInicio, anguloFinal);
    ctx.lineTo(posicionX, posicionY);
    ctx.fill();
    ctx.closePath();
}

function decorarRuleta(ctx: CanvasRenderingContext2D, tamano: number, opciones: Opciones[]) {
    const centro = tamano / 2;
    const radio = tamano * 0.48;

    // Divisiones entre sectores
    if (opciones.length > 1) {
        ctx.strokeStyle = "#141415";
        ctx.lineWidth = Math.max(1.5, tamano * 0.004);
        for (let i = 0; i < opciones.length; i++) {
            const angulo = ((360 / opciones.length) * i * Math.PI) / 180;
            ctx.beginPath();
            ctx.moveTo(centro, centro);
            ctx.lineTo(centro + radio * Math.cos(angulo), centro + radio * Math.sin(angulo));
            ctx.stroke();
        }
    }

    // Aro exterior
    ctx.beginPath();
    ctx.arc(centro, centro, radio, 0, Math.PI * 2);
    ctx.strokeStyle = "#141415";
    ctx.lineWidth = Math.max(3, tamano * 0.012);
    ctx.stroke();

    // Eje central
    ctx.beginPath();
    ctx.arc(centro, centro, tamano * 0.05, 0, Math.PI * 2);
    ctx.fillStyle = "#19191b";
    ctx.fill();
    ctx.lineWidth = Math.max(2, tamano * 0.006);
    ctx.strokeStyle = "#e0a84a";
    ctx.stroke();
}

const Ruleta = function Ruleta({ id, opcionesP, nombreGanador, anchoAlto, girar, manejarFinDeGiro, vueltas, tamañoTexto, filtroGris, anchoPestillo }: RuletaProps) {
    const { sortear, finRuleta, cantRuletasFinalizadas, setCantRuletasFinalizadas, cantGanadores, setReset, reset } = useContext(SorteoContext);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const spanGanadorRef = useRef<HTMLCanvasElement>(null);
    // El reinicio dibuja con retraso: debe usar las opciones vigentes, no las del render en que se pulsó.
    const opcionesActualesRef = useRef(opcionesP);
    opcionesActualesRef.current = opcionesP;

    useEffect(() => {
        if (!finRuleta && reset) {
            setTimeout(() => {
                const canvas = canvasRef.current;
                if (!canvas) return;
                const ctx = canvas.getContext("2d");
                if (!ctx) return;
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                crearCirculo(ctx, canvas.width / 2, canvas.width / 2, canvas.width * 0.48, opcionesActualesRef.current, 0);
                decorarRuleta(ctx, canvas.width, opcionesActualesRef.current);
                canvas.style.transform = `rotate(0deg)`;
                spanGanadorRef.current?.classList.add("hidden");
            }, 500)
            setReset(false)
        }
    }, [reset]);

    function girarRuleta(canvasRef: React.RefObject<HTMLCanvasElement>, spanGanadorRef: React.RefObject<HTMLCanvasElement>, manejarFinDeGiro: () => void, vueltas: number, id: string | undefined) {
        if (!canvasRef.current || !spanGanadorRef.current) return;
        const canvas = canvasRef.current;
        canvas.classList.add("girar-ruleta");
        canvas.style.setProperty("--giro", `${vueltas}deg`);
        canvas.classList.remove("ruleta");
        setTimeout(() => {
            canvas.classList.remove("girar-ruleta");
            canvas.style.transform = `rotate(${vueltas}deg)`;
            canvas.classList.remove("ruleta");
            if (spanGanadorRef.current && id === undefined) {
                spanGanadorRef.current.classList.remove("hidden");
            } else {
                document.getElementById("ruleta-principal")?.classList.remove("hidden");
            }

            setTimeout(() => {
                manejarFinDeGiro();
                if (cantGanadores !== cantRuletasFinalizadas) document.getElementById("ruleta-principal")?.classList.add("hidden");
            }, 1000);

        }, 5000);
    }

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        ctx.clearRect(0, 0, anchoAlto, anchoAlto);
        crearCirculo(ctx, anchoAlto / 2, anchoAlto / 2, anchoAlto * 0.48, opcionesP, 0);
        decorarRuleta(ctx, anchoAlto, opcionesP);
    }, [opcionesP]);

    useEffect(() => {
        if (girar) {
            girarRuleta(canvasRef, spanGanadorRef, manejarFinDeGiro, vueltas, id);
        }
    }, [girar]);

    return (
        <div className="flex flex-col p-1 relative justify-center items-center">
            <svg
                width={anchoPestillo}
                viewBox="0 0 24 28"
                className="absolute -top-3 left-1/2 z-[60] -translate-x-1/2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                aria-hidden="true"
            >
                <path d="M12 27 2 6a11 11 0 0 1 20 0z" fill="#e0a84a" stroke="#141415" strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="12" cy="9" r="2.5" fill="#141415" />
            </svg>
            <canvas
                width={anchoAlto}
                height={anchoAlto}
                className={"relative rounded-full bg-page shadow-[0_24px_48px_rgba(0,0,0,0.45)] " + filtroGris}
                ref={canvasRef}
            ></canvas>
            <span
                ref={spanGanadorRef}
                id={"ruleta-" + id}
                className={"absolute hidden max-w-[90%] truncate rounded-full border border-line-strong bg-card px-4 py-2 text-center font-medium text-ink " + tamañoTexto}
            >
                {nombreGanador}
            </span>
        </div>
    );
};

export default Ruleta;
