import Icono from "./Icono";

interface ElementoOpcion {
  texto: string;
  color: string;
  eliminarOpcion: (index: number) => void;
  index: number;
}

export default function ElementoOpcion({
  texto,
  color,
  index,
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
