import ElementoOpcion from "../components/ElementoOpcion";
import CartelProblema from "../components/CartelProblema";
import Icono from "../components/Icono";
import { PALETA_RULETA } from "../utils/paleta";
import { esPegadoMultiple, importarTexto } from "../utils/importar";
import { PESO_MAX, PESO_MIN } from "../utils/ruleta";
import { useContext, useRef, useState, type ChangeEvent } from "react";
import SorteoContext from "../context/SorteoContext";

export default function GestorOpciones() {
    const { opciones, cantGanadores, setCantGanadores, setOpciones, setMensajeG } = useContext(SorteoContext);

    const [texto, setTexto] = useState("");

    const inputOpcionRef = useRef<HTMLInputElement>(null);

    function siguienteColor(lista: { color: string }[] = opciones) {
        const usados = lista.map((o) => o.color);
        const primero = lista[0]?.color;
        const ultimo = lista[lista.length - 1]?.color;
        const vecinos = (c: string) => c !== primero && c !== ultimo;

        // Primero colores de la paleta sin usar que no choquen con los vecinos del nuevo sector.
        const libre = PALETA_RULETA.find((c) => !usados.includes(c) && vecinos(c));
        if (libre) return libre;

        // Paleta agotada: variar la luminosidad en cada vuelta para obtener colores distintos.
        for (let vuelta = 1; vuelta < 6; vuelta++) {
            const l = vuelta % 2 ? 62 - vuelta * 4 : 38 + vuelta * 4;
            for (let i = 0; i < PALETA_RULETA.length; i++) {
                const c = `hsl(${(i * 30 + vuelta * 11) % 360} 45% ${l}%)`;
                if (!usados.includes(c) && vecinos(c)) return c;
            }
        }
        return PALETA_RULETA.find(vecinos) ?? PALETA_RULETA[0];
    }

    const eliminarOpcion = (index: number) => {
        const nuevasOpciones = opciones.filter((_, i) => i !== index);
        setOpciones(nuevasOpciones);
        if (nuevasOpciones.length > 2 && nuevasOpciones.length <= cantGanadores + 1) {
            setCantGanadores(nuevasOpciones.length - 1);
        }
        if (nuevasOpciones.length <= 2) {
            setCantGanadores(1);
        }
    };

    const cambiarPeso = (index: number, delta: number) => {
        setOpciones(opciones.map((o, i) => (i === index ? { ...o, peso: Math.min(PESO_MAX, Math.max(PESO_MIN, o.peso + delta)) } : o)));
    };

    const vaciarLista = () => {
        setOpciones([]);
        setCantGanadores(1);
        setMensajeG("");
    };

    const handlePegar = (e: React.ClipboardEvent<HTMLInputElement>) => {
        const pegado = e.clipboardData.getData("text");
        if (!esPegadoMultiple(pegado)) return;
        e.preventDefault();

        const { opciones: nuevas, agregadas, omitidas } = importarTexto(pegado, opciones, siguienteColor);
        if (agregadas > 0) setOpciones(nuevas);
        const omitidasTxt = omitidas > 0 ? ` (${omitidas} ${omitidas === 1 ? "omitida" : "omitidas"})` : "";
        setMensajeG(
            agregadas > 0
                ? `Se ${agregadas === 1 ? "añadió 1 opción" : `añadieron ${agregadas} opciones`}${omitidasTxt}`
                : `No se añadió ninguna opción${omitidasTxt}`,
        );
    };

    const handleText =(e: ChangeEvent<HTMLInputElement>) => {
        setTexto(e.currentTarget.value);
    };

    const handleSubmitInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleClickInput();
        }
    };

    const handleClickInput = () => {
        const nombre = texto.trim();

        if (nombre === "") {
            setMensajeG("Ingresa un valor");
            return;
        }

        if (opciones.some((o) => o.opcion.toLowerCase() === nombre.toLowerCase())) {
            setMensajeG("El valor ya existe");
            return;
        }

        setOpciones([...opciones, { opcion: nombre, color: siguienteColor(), peso: 1 }]);

        if (inputOpcionRef.current) {
            inputOpcionRef.current.value = "";
            setTexto("");
            inputOpcionRef.current.focus();
        }
    };

    return (
        <div className="flex h-full w-full flex-col gap-2 overflow-hidden">
            <div className="flex items-baseline justify-between">
                <h2 className="text-sm text-ink-2">Opciones</h2>
                <div className="flex items-baseline gap-3">
                    {opciones.length > 0 && (
                        <button
                            onClick={vaciarLista}
                            aria-label="Vaciar lista"
                            className="text-xs text-ink-3 transition-colors duration-150 hover:text-ink"
                        >
                            Vaciar lista
                        </button>
                    )}
                    <span className="font-mono text-xs text-ink-3 tabular-nums">{opciones.length}</span>
                </div>
            </div>

            <div className="flex max-h-full w-full flex-1 flex-col gap-3 overflow-hidden">
                <div className="flex w-full flex-row gap-2">
                    <input
                        ref={inputOpcionRef}
                        onChange={handleText}
                        onKeyDown={handleSubmitInput}
                        onPaste={handlePegar}
                        placeholder="Nueva opción o pega una lista"
                        maxLength={40}
                        aria-label="Nueva opción"
                        className="h-10 flex-1 rounded-lg border border-line bg-raised px-3 text-sm text-ink placeholder:text-ink-3 transition-colors duration-150 hover:border-line-strong focus:border-brass focus:outline-hidden"
                    />
                    <button
                        onClick={handleClickInput}
                        className="flex size-10 items-center justify-center rounded-lg border border-line bg-raised text-ink transition-[background-color,transform] duration-150 hover:bg-card active:scale-[0.97]"
                        aria-label="Agregar opción"
                    >
                        <Icono nombre="mas" tamano={18} />
                    </button>
                </div>

                <div className="barra-scroll relative h-full w-full overflow-x-hidden overflow-y-auto pr-2">
                    <ul className="flex w-full flex-col gap-2 pb-2">
                        {opciones.map((opcion, index) => (
                            <ElementoOpcion key={index} texto={opcion.opcion} color={opcion.color} peso={opcion.peso} cambiarPeso={cambiarPeso} eliminarOpcion={eliminarOpcion} index={index}></ElementoOpcion>
                        ))}
                    </ul>
                    <CartelProblema></CartelProblema>
                </div>
            </div>
        </div>
    );
}
