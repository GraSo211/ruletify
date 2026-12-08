import React, { useContext, useEffect, forwardRef, useRef, useState } from "react";
import SorteoContext from "../context/SorteoContext";
import FilaGanador from "../components/FilaGanador";
import Icono from "../components/Icono";
import { PALETA_CONFETI } from "../utils/paleta";
import { compartirImagen, descargarImagen, generarImagen, puedeCompartirArchivos } from "../utils/imagenResultado";
// @ts-ignore
import ConfettiGenerator from "confetti-js";

const GanadoresSection = forwardRef<HTMLDivElement>((props, ref) => {
    const { ganadores, opciones, setGanadores, setSortear, setMensajeG, setCantRuletasFinalizadas, setFinRuleta, setReset } = useContext(SorteoContext);
    const canvasGanador = useRef(null);
    const [fechaSorteo] = useState(() => new Date());
    const [puedeCompartir] = useState(puedeCompartirArchivos);
    const [generando, setGenerando] = useState(false);

    const manejarImagen = async (accion: "compartir" | "descargar") => {
        if (generando) return;
        setGenerando(true);
        try {
            const blob = await generarImagen(ganadores, opciones.length, fechaSorteo);
            if (accion === "compartir") await compartirImagen(blob);
            else descargarImagen(blob);
        } catch {
            setMensajeG("No se pudo generar la imagen");
        } finally {
            setGenerando(false);
        }
    };

    useEffect(() => {
        if (canvasGanador.current) {
            const confettiConfig = {
                target: canvasGanador.current,
                max: window.innerWidth < 1000 ? 20 : 50,
                size: window.innerWidth < 1000 ? 3 : 7,
                animate: true,
                props: ["square", "triangle", "line"],
                colors: PALETA_CONFETI,
                clock: "50",
                rotate: false,
                width: window.innerWidth < 1000 ? window.innerWidth * 1.5 : window.innerWidth * 0.9,
                height: window.innerWidth < 1000 ? 1500 : 2000,
                start_from_edge: false,
                respawn: true,
            };
            const confetti = new ConfettiGenerator(confettiConfig);
            confetti.render();
        }
    }, []);

    const handleReset = () => {
        setReset(true);
        document.getElementById("genRuletas")?.classList.remove("pointer-events-none");
        const div1 = document.getElementById("preloader-1");
        const div2 = document.getElementById("preloader-2");
        div1?.classList.remove("animateUp");
        div2?.classList.remove("animateDown");
        void div1?.offsetWidth;
        void div2?.offsetWidth;
        div1?.classList.add("animateUpReversa");
        div2?.classList.add("animateDownReversa");

        setTimeout(() => {
            void div1?.offsetWidth;
            void div2?.offsetWidth;
            div1?.classList.remove("animateUpReversa");
            div2?.classList.remove("animateDownReversa");
            void div1?.offsetWidth;
            void div2?.offsetWidth;
            div1?.classList.add("animateUp");
            div2?.classList.add("animateDown");
        }, 600);
        setSortear(false);
        setFinRuleta(false);
        setTimeout(() => {
            setGanadores([]);
            setMensajeG("");
            setCantRuletasFinalizadas(1);
        }, 300);
    };

    return (
        <div ref={ref} className="relative z-10 flex min-h-screen w-full flex-col items-stretch justify-between gap-6 border-r border-line bg-deep p-6 lg:min-h-0 lg:w-[33%] lg:max-w-[440px]">
            <canvas ref={canvasGanador} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" height={100} width={100}></canvas>

            <div className="relative z-10 flex flex-col gap-6">
                <header className="flex flex-col gap-1">
                    <h1 className="text-lg font-medium leading-none text-ink">Ruletify</h1>
                    <p className="text-sm text-ink-2">Resultado del sorteo</p>
                </header>

                <section className="flex flex-col gap-3">
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-2xl font-medium text-ink">{ganadores.length === 1 ? "Ganador" : "Ganadores"}</h2>
                        <span className="font-mono text-xs text-ink-3 tabular-nums">{ganadores.length}</span>
                    </div>
                    <ul className="flex flex-col gap-2">
                        {ganadores.map((opcion, index) => (
                            <FilaGanador key={index} nombre={opcion.opcion} color={opcion.color} numero={index + 1}></FilaGanador>
                        ))}
                    </ul>
                </section>
            </div>

            <div className="relative z-40 flex flex-col gap-3">
                <div className="flex gap-3">
                    {puedeCompartir && (
                        <button
                            onClick={() => manejarImagen("compartir")}
                            disabled={generando}
                            className="flex h-12 flex-1 items-center justify-center gap-2 rounded-[10px] bg-brass text-base font-medium text-on-brass transition-[background-color,transform] duration-150 hover:bg-brass-hover active:scale-[0.98] disabled:opacity-60"
                        >
                            <Icono nombre="compartir" tamano={18} />
                            Compartir imagen
                        </button>
                    )}
                    <button
                        onClick={() => manejarImagen("descargar")}
                        disabled={generando}
                        className={
                            puedeCompartir
                                ? "flex h-12 items-center justify-center gap-2 rounded-[10px] border border-line-strong bg-raised px-4 text-base font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-card active:scale-[0.98] disabled:opacity-60"
                                : "flex h-12 flex-1 items-center justify-center gap-2 rounded-[10px] bg-brass text-base font-medium text-on-brass transition-[background-color,transform] duration-150 hover:bg-brass-hover active:scale-[0.98] disabled:opacity-60"
                        }
                        aria-label="Descargar imagen"
                    >
                        <Icono nombre="descargar" tamano={18} />
                        {puedeCompartir ? "" : "Descargar imagen"}
                    </button>
                </div>
                <button
                    onClick={handleReset}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] border border-line-strong bg-raised text-base font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-card active:scale-[0.98]"
                >
                    <Icono nombre="girar" tamano={18} className="text-ink-2" />
                    Sortear de nuevo
                </button>
            </div>
        </div>
    );
});

export default GanadoresSection;
