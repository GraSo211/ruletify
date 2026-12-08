import { useContext, type ChangeEvent } from "react";
import SorteoContext from "../context/SorteoContext";
import Icono from "./Icono";

export default function SelectorGanadores() {
  const { cantGanadores, setCantGanadores, opciones, setMensajeG } = useContext(SorteoContext);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const valorSelect = parseInt(e.currentTarget.value);
    if (valorSelect < opciones.length) {
      setCantGanadores(valorSelect);
      return;
    }
    setMensajeG("Ingresa más opciones");
    setCantGanadores(1);
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor="selectGanadores" className="text-sm text-ink-2">
        Ganadores
      </label>
      <div className="relative">
        <select
          value={cantGanadores}
          onChange={handleChange}
          id="selectGanadores"
          className="h-10 w-full cursor-pointer appearance-none rounded-lg border border-line bg-raised pl-3 pr-10 text-sm text-ink transition-colors duration-150 hover:border-line-strong"
        >
          <option value={1}>1 ganador</option>
          <option value={2}>2 ganadores</option>
          <option value={3}>3 ganadores</option>
          <option value={4}>4 ganadores</option>
          <option value={5}>5 ganadores</option>
        </select>
        <Icono nombre="abajo" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-3" />
      </div>
    </div>
  );
}
