interface FilaGanadorProps {
    numero: number;
    nombre: string;
    color: string;
}

export default function FilaGanador({ numero, nombre, color }: FilaGanadorProps) {
    return (
        <li className="ticket flex h-14 w-full items-stretch overflow-hidden rounded-xl border border-line bg-card">
            <span className="flex w-16 flex-col items-center justify-center gap-1 border-r border-dashed border-line-strong">
                <span className="font-mono text-[11px] leading-none text-ink-3">Nº</span>
                <span className="font-mono text-base leading-none text-ink tabular-nums">
                    {String(numero).padStart(2, "0")}
                </span>
            </span>
            <span className="flex flex-1 items-center gap-3 px-4">
                <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden="true"></span>
                <span className="truncate text-base text-ink">{nombre}</span>
            </span>
        </li>
    );
}
