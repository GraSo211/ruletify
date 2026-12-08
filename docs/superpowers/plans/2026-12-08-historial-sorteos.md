# Historial de sorteos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans.

**Goal:** Registrar cada sorteo y mostrarlo en una sección plegable reutilizable.
**Spec:** `docs/superpowers/specs/2026-12-08-historial-sorteos-design.md`
**Tech Stack:** Astro 7, React 18, TypeScript, Tailwind 4. Sin tests automáticos.

## Global Constraints
- Clave `ruletify:historial:v1`; máx. 50 guardadas, 10 visibles.
- No modificar `SorteoContext.tsx`.

## Review Focus
- JSON corrupto o entradas con forma inválida: descartar sin errores.
- localStorage no disponible: no romper.
- Sorteo registrado una sola vez.
- "Usar esta lista" con una entrada de 2 opciones y 1 ganador, o con cantidad mayor que las opciones.

### Task 1: `utils/historial.ts` y registro
- Export `sanearOpciones(raw: unknown): OpcionGuardada[]` desde `almacenamiento.ts` (extraído de `cargarEstado`).
- Create `src/utils/historial.ts`: `type EntradaHistorial = { id: string; fecha: string; opciones: OpcionGuardada[]; ganadores: string[] }`; `cargarHistorial(): EntradaHistorial[]` (más reciente primero); `agregarEntrada(e: EntradaHistorial): void`; `vaciarHistorial(): void`. Nunca lanzan.
- Modify `RuletaAllSection.tsx`: efecto sobre `finRuleta` que llama `agregarEntrada` una vez al pasar a `true`.

### Task 2: `HistorialSorteos`
- Create `src/components/HistorialSorteos.tsx` (`<details>`, lee al montar, 10 visibles, "Usar esta lista", "Vaciar historial"); montarlo en `GestorDatosSorteo.tsx` tras `GestorOpciones`.
- Verify: `pnpm exec astro check` → 0 errores; prueba manual en el navegador.
