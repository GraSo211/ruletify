import React, { forwardRef } from "react";
import "../styles/sorteo.css";
import SelectorGanadores from "../components/SelectorGanadores";
import GestorOpciones from "../components/GestorOpciones";
import BotonComenzar from "../components/BotonComenzar";
import HistorialSorteos from "../components/HistorialSorteos";

const GestorDatosSorteo = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div
      ref={ref}
      className="relative z-10 flex min-h-screen w-full flex-col items-stretch justify-start gap-6 border-r border-line bg-deep p-6 lg:min-h-0 lg:w-[33%] lg:max-w-[440px]"
      id="gestorDatos"
    >
      <header className="flex flex-col gap-1">
        <h1 className="text-lg font-medium leading-none text-ink">Ruletify</h1>
        <p className="text-sm text-ink-2">Sorteos con ruleta, hasta 5 ganadores</p>
      </header>

      <SelectorGanadores />
      <GestorOpciones />
      <HistorialSorteos />
      {window.innerWidth < 1000 ? <div className="flex justify-center"><BotonComenzar /></div> : ""}
    </div>
  );
});

export default GestorDatosSorteo;
