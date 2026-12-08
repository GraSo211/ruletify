const RUTAS = {
    mas: "M12 5v14M5 12h14",
    menos: "M5 12h14",
    x: "M18 6 6 18M6 6l12 12",
    abajo: "m6 9 6 6 6-6",
    girar: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5",
    copiar: "M9 9h10v10H9zM5 15V5h10",
    check: "m5 12 5 5 9-10",
    descargar: "M12 4v11M7 11l5 5 5-5M5 20h14",
    compartir: "M12 16V4M8 8l4-4 4 4M5 14v5h14v-5",
} as const;

interface IconoProps {
    nombre: keyof typeof RUTAS;
    tamano?: number;
    className?: string;
}

export default function Icono({ nombre, tamano = 16, className = "" }: IconoProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={tamano}
            height={tamano}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={className}
        >
            <path d={RUTAS[nombre]} />
        </svg>
    );
}
