import { useContext } from "react";
import SorteoContext from "../context/SorteoContext";

export default function BotonComenzar() {
    const { setMensajeG, opciones, cantGanadores, setSortear } = useContext(SorteoContext);

    const handleClick = () => {
        if (opciones.length < 2) {
            setMensajeG("Ingresa al menos 2 opciones");
            return;
        }
        document.getElementById("gestorDatos")?.classList.add("pointer-events-none");
        document.getElementById("genRuletas")?.classList.add("pointer-events-none");
        const canvasElements = document.getElementsByClassName("ruleta-0");
        for (let i = 0; i < canvasElements.length; i++) {
            canvasElements[i].classList.add("girar-ruleta");
        }

        setSortear(true)
        if (window.innerWidth < 1000) {
            const ruletas = document.getElementById("genRuletas");
            ruletas?.classList.remove("hidden");
            ruletas?.classList.add("flex");
            document.getElementById("gestorDatos")?.classList.add("hidden");

            for (let i = 1; i < cantGanadores; i++) {
                const constRuleta = document.getElementById("contenedor-ruleta-" + i);
                constRuleta?.classList.add("hidden");
            }
        }
    };

    return (
        <button
            id="boton"
            className="relative z-10 flex h-12 w-[calc(100%-32px)] max-w-sm items-center justify-center rounded-[10px] bg-brass px-5 text-base font-medium text-on-brass shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] transition-[background-color,transform] duration-150 hover:bg-brass-hover active:scale-[0.98]"
            onClick={handleClick}
        >
            Girar
        </button>
    );
}
