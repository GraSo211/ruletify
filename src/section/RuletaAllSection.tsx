import React, { useEffect, useRef, useState } from "react";
import GestorDatosSorteo from "./GestorDatosSorteo";
import GeneradorRuleta from "./GeneradorRuleta";
import SorteoContext from "../context/SorteoContext";
import GanadoresSection from "./GanadoresSection";
import { cargarEstado, guardarEstado } from "../utils/almacenamiento";
import { agregarEntrada } from "../utils/historial";
import "./RuletaAllSection.css";
import { SwitchTransition, CSSTransition } from "react-transition-group";
import type { OpcionGuardada as Opciones } from "../utils/almacenamiento";


export default function RuletaAllSection() {
    const [inicial] = useState(cargarEstado);
    const [cantGanadores, setCantGanadores] = useState(inicial.cantGanadores);
    const [opciones, setOpciones] = useState<Opciones[]>(inicial.opciones);
    const [ganadores, setGanadores] = useState<Opciones[]>([]);
    const [mensajeG, setMensajeG] = useState<string>("");
    const [sortear, setSortear] = useState<boolean>(false);
    const [finRuleta, setFinRuleta] = useState<boolean>(false);
    const [cantRuletasFinalizadas, setCantRuletasFinalizadas] = useState(1);
    const nodeRef = useRef<HTMLDivElement>(null);
    const [reset, setReset] = useState<boolean>(false);

    useEffect(() => {
        guardarEstado({ opciones, cantGanadores });
    }, [opciones, cantGanadores]);

    useEffect(() => {
        if (!finRuleta || ganadores.length === 0) return;
        agregarEntrada({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            fecha: new Date().toISOString(),
            opciones,
            ganadores: ganadores.map((g) => g.opcion),
        });
    }, [finRuleta]);

    return (
        <div className="relative min-h-screen w-full flex flex-col lg:flex-row bg-page">
            <SorteoContext.Provider
                value={{
                    cantGanadores,
                    setCantGanadores,
                    opciones,
                    setOpciones,
                    ganadores,
                    setGanadores,
                    mensajeG,
                    setMensajeG,
                    sortear,
                    setSortear,
                    finRuleta,
                    setFinRuleta,
                    cantRuletasFinalizadas,
                    setCantRuletasFinalizadas,
                    reset,
                    setReset,
                }}
            >
                {window.innerWidth > 1024 ? (
                    <>
                        <SwitchTransition>
                            <CSSTransition
                                key={finRuleta ? "true" : "false"}
                                nodeRef={nodeRef}
                                addEndListener={(done) => {
                                    const node = nodeRef.current;
                                    if (node) {
                                        node.addEventListener("transitionend", done, false);
                                    }
                                }}
                                classNames="fade"
                            >
                                {finRuleta ? <GanadoresSection ref={nodeRef}></GanadoresSection> : <GestorDatosSorteo ref={nodeRef}></GestorDatosSorteo>}
                            </CSSTransition>
                        </SwitchTransition>
                        <GeneradorRuleta></GeneradorRuleta>
                    </>
                ) : finRuleta ? (
                    <GanadoresSection></GanadoresSection>
                ) : (
                    <>
                        <GestorDatosSorteo></GestorDatosSorteo>
                        <GeneradorRuleta></GeneradorRuleta>
                    </>
                )}
            </SorteoContext.Provider>
        </div>
    );
}
