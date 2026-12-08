import { useContext, useState } from "react";
import SorteoContext from "../context/SorteoContext";
import { cargarHistorial, vaciarHistorial, type EntradaHistorial } from "../utils/historial";

const VISIBLES = 10;

const formatoFecha = new Intl.DateTimeFormat("es", { dateStyle: "short", timeStyle: "short" });

export default function HistorialSorteos() {
    const { setOpciones, setCantGanadores, setMensajeG } = useContext(SorteoContext);
    const [entradas, setEntradas] = useState<EntradaHistorial[]>(cargarHistorial);

    if (entradas.length === 0) return null;

    const usarLista = (entrada: EntradaHistorial) => {
        setOpciones(entrada.opciones);
        setCantGanadores(Math.max(1, Math.min(entrada.ganadores.length, entrada.opciones.length - 1)));
        setMensajeG("");
    };

    const vaciar = () => {
        vaciarHistorial();
        setEntradas([]);
    };

    return (
        <details className="group w-full shrink-0 border-t border-line pt-3">
            <summary className="flex cursor-pointer list-none items-baseline justify-between text-sm text-ink-2 hover:text-ink">
                <span>Historial</span>
                <span className="font-mono text-xs text-ink-3 tabular-nums">{entradas.length}</span>
            </summary>

            <div className="mt-3 flex flex-col gap-3">
                <ul className="barra-scroll flex max-h-56 flex-col gap-2 overflow-y-auto pr-2">
                    {entradas.slice(0, VISIBLES).map((entrada) => (
                        <li key={entrada.id} className="flex flex-col gap-1 rounded-lg border border-line bg-raised p-3">
                            <span className="font-mono text-xs text-ink-3">{formatoFecha.format(new Date(entrada.fecha))}</span>
                            <span className="text-sm text-ink">{entrada.ganadores.join(", ")}</span>
                            <div className="flex items-baseline justify-between">
                                <span className="text-xs text-ink-3">{entrada.opciones.length} participantes</span>
                                <button onClick={() => usarLista(entrada)} className="text-xs text-ink-2 transition-colors duration-150 hover:text-ink">
                                    Usar esta lista
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
                <button onClick={vaciar} className="self-start text-xs text-ink-3 transition-colors duration-150 hover:text-ink">
                    Vaciar historial
                </button>
            </div>
        </details>
    );
}
