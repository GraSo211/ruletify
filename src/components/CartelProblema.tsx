import { useContext, useEffect, useRef } from "react";
import SorteoContext from "../context/SorteoContext";

export default function CartelProblema() {
    const spanCartelProblema = useRef<HTMLSpanElement>(null);
    const { mensajeG, setMensajeG } = useContext(SorteoContext);

    const handleAnimacionEnd = () => {
        if (spanCartelProblema.current) {
            spanCartelProblema.current.classList.remove("fadeM");
            spanCartelProblema.current.classList.add("hidden");
            setMensajeG("");
        }
    };

    useEffect(() => {
        if (mensajeG && spanCartelProblema.current) {
            spanCartelProblema.current.classList.add("fadeM");
            spanCartelProblema.current.classList.remove("hidden");
            // Respaldo por si la animación no corre (p. ej. prefers-reduced-motion).
            const t = setTimeout(handleAnimacionEnd, 3000);
            return () => clearTimeout(t);
        }
    }, [mensajeG]);

    return (
        <span
            onAnimationEnd={handleAnimacionEnd}
            role="status"
            className="absolute inset-x-0 top-0 z-50 hidden rounded-lg border border-line-strong bg-raised px-3 py-2 text-sm text-ink shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
            ref={spanCartelProblema}
        >
            {mensajeG}
        </span>
    );
}
