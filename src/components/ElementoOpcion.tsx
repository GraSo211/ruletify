import Icono from "./Icono";
import { PESO_MAX, PESO_MIN } from "../utils/ruleta";

interface ElementoOpcion {
  texto: string;
  color: string;
  peso: number;
  cambiarPeso: (index: number, delta: number) => void;
  eliminarOpcion: (index: number) => void;
  index: number;
}

export default function ElementoOpcion({
  texto,
  color,
  peso,
  index,
  cambiarPeso,
  eliminarOpcion,
}: ElementoOpcion) {
  return (
    <li className="flex h-10 w-full items-center gap-3 rounded-lg border border-line bg-card pl-3 pr-1">
      <span className="w-6 font-mono text-xs text-ink-3 tabular-nums">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="h-4 border-l border-dashed border-line-strong" aria-hidden="true"></span>
      <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden="true"></span>
      <p className="flex-1 truncate text-sm text-ink">{texto}</p>
      <div className="flex items-center" role="group" aria-label={`Participaciones de ${texto}`}>
        <button
          onClick={() => cambiarPeso(index, -1)}
          disabled={peso <= PESO_MIN}
          className="flex size-6 items-center justify-center rounded-md text-ink-3 transition-colors duration-150 hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink-3"
          aria-label={`Quitar una participación a ${texto}`}
        >
          <Icono nombre="menos" tamano={14} />
        </button>
        <span className="w-5 text-center font-mono text-xs text-ink-2 tabular-nums" aria-live="polite">{peso}</span>
        <button
          onClick={() => cambiarPeso(index, 1)}
          disabled={peso >= PESO_MAX}
          className="flex size-6 items-center justify-center rounded-md text-ink-3 transition-colors duration-150 hover:bg-raised hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink-3"
          aria-label={`Añadir una participación a ${texto}`}
        >
          <Icono nombre="mas" tamano={14} />
        </button>
      </div>
      <button
        onClick={() => eliminarOpcion(index)}
        className="flex size-8 items-center justify-center rounded-md text-ink-3 transition-colors duration-150 hover:bg-raised hover:text-ink"
        aria-label="Eliminar opción"
      >
        <Icono nombre="x" />
      </button>
    </li>
  );
}
