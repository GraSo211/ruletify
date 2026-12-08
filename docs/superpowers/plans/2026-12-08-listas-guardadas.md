# Listas guardadas y repetir sorteo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Guardar opciones y cantidad de ganadores en localStorage, conservarlos al "Sortear de nuevo" y añadir "Vaciar lista".

**Architecture:** Un módulo `utils/almacenamiento.ts` lee y escribe un único objeto JSON. `RuletaAllSection` (dueño real del estado) inicializa desde él y lo guarda en un efecto. El selector de ganadores pasa a ser controlado para poder restaurar su valor.

**Tech Stack:** Astro 7, React 18, TypeScript, Tailwind 4. No hay framework de tests.

**Spec:** `docs/superpowers/specs/2026-12-08-listas-guardadas-design.md`

## Global Constraints

- Clave de localStorage: `ruletify:v1`.
- Página con `client:only="react"`: se puede leer localStorage en el estado inicial.
- Cantidad de ganadores válida: entera de 1 a 5 y siempre menor que el número de opciones (o 1 si hay menos de 2 opciones).
- No tocar `src/context/SorteoContext.tsx`.
- Textos de la UI en español; mantener estilos y clases Tailwind existentes.
- Sin tests automáticos: verificar con `pnpm exec astro check` y prueba manual en `pnpm dev`.

## Review Focus

- JSON corrupto o no-objeto en localStorage: arrancar vacío sin errores.
- Opciones guardadas con forma inválida (sin `opcion`/`color` string): descartarlas.
- Cantidad guardada ≥ número de opciones: ajustar a un valor válido.
- localStorage no disponible (modo privado, cuota): no romper la app.
- Duplicados o nombres de más de 40 caracteres en datos guardados: descartar duplicados (sin distinguir mayúsculas) y recortar a 40.

## File Structure

- Create `src/utils/almacenamiento.ts`: leer, validar y escribir el estado persistido.
- Modify `src/section/RuletaAllSection.tsx`: estado inicial desde el almacenamiento y efecto de guardado.
- Modify `src/components/SelectorGanadores.tsx`: select controlado.
- Modify `src/components/GestorOpciones.tsx`: quitar escrituras manuales al select; botón "Vaciar lista".
- Modify `src/section/GanadoresSection.tsx`: `handleReset` conserva opciones y cantidad.

---

### Task 1: Persistencia y selector controlado

**Files:**
- Create: `src/utils/almacenamiento.ts`
- Modify: `src/section/RuletaAllSection.tsx:14-23`
- Modify: `src/components/SelectorGanadores.tsx`
- Modify: `src/components/GestorOpciones.tsx:36-50`

**Interfaces:**
- Produces:
  - `type OpcionGuardada = { opcion: string; color: string }`
  - `type EstadoGuardado = { opciones: OpcionGuardada[]; cantGanadores: number }`
  - `cargarEstado(): EstadoGuardado` (nunca lanza; devuelve `{ opciones: [], cantGanadores: 1 }` ante cualquier problema)
  - `guardarEstado(estado: EstadoGuardado): void` (nunca lanza)

- [ ] **Step 1: Implement `almacenamiento.ts`.** Exporta los tipos y funciones de arriba. `cargarEstado` hace `JSON.parse` dentro de try/catch, descarta ítems cuyo `opcion` o `color` no sea string, recorta `opcion` a 40 caracteres tras `trim`, descarta vacíos y duplicados sin distinguir mayúsculas, y normaliza `cantGanadores` a entero entre 1 y 5 y `< opciones.length` (1 si hay menos de 2 opciones). `guardarEstado` hace `setItem` en try/catch.

- [ ] **Step 2: Inicializar el estado en `RuletaAllSection`.** Reemplazar los `useState` de `opciones` y `cantGanadores` por una única lectura inicial `useState(cargarEstado)` y derivar ambos valores de ahí (un solo `cargarEstado()`, no dos). Añadir `useEffect` que llame `guardarEstado({ opciones, cantGanadores })` cuando cambien.

- [ ] **Step 3: Controlar el select.** En `SelectorGanadores.tsx` leer `cantGanadores` del contexto, poner `value={cantGanadores}` en el `<select>` y eliminar `selectCantGanadoresRef` y su escritura en `handleChange` (el `setCantGanadores(1)` ya basta).

- [ ] **Step 4: Quitar las escrituras manuales en `GestorOpciones.eliminarOpcion`.** Eliminar los dos bloques que hacen `document.getElementById("selectGanadores")` y `select.value = ...`; conservar los `setCantGanadores` con la misma lógica.

- [ ] **Step 5: Verify.** Run: `pnpm exec astro check` → 0 errores. Manual en `pnpm dev`: añadir 4 opciones, elegir 3 ganadores, recargar → siguen las 4 opciones con sus colores y el select muestra 3. Eliminar opciones hasta 3 → el select baja a 2. Poner `localStorage["ruletify:v1"]="{no json"` y recargar → app vacía sin errores en consola. Poner `{"opciones":[{"opcion":"a","color":"red"},{"opcion":"A","color":"blue"},{"opcion":1}],"cantGanadores":9}` y recargar → una sola opción "a" y 1 ganador.

- [ ] **Step 6: Commit**

```bash
git add src/utils/almacenamiento.ts src/section/RuletaAllSection.tsx src/components/SelectorGanadores.tsx src/components/GestorOpciones.tsx
git commit -m "feat: guarda opciones y ganadores en localStorage"
```

### Task 2: Repetir con los mismos participantes y vaciar lista

**Files:**
- Modify: `src/section/GanadoresSection.tsx:34-65`
- Modify: `src/components/GestorOpciones.tsx` (cabecera del panel, líneas ~86-89)

**Interfaces:**
- Consumes: `opciones`, `setOpciones`, `setCantGanadores`, `setMensajeG` del contexto (ya disponibles); persistencia de Task 1.

- [ ] **Step 1: Cambiar `handleReset`.** En el `setTimeout` de 300 ms quitar `setCantGanadores(1)` y `setOpciones([])`; conservar `setGanadores([])`, `setMensajeG("")` y `setCantRuletasFinalizadas(1)`. Quitar `setCantGanadores` y `setOpciones` de la desestructuración si quedan sin uso. No tocar la animación del preloader ni `setReset(true)`.

- [ ] **Step 2: Añadir el botón "Vaciar lista".** En `GestorOpciones.tsx`, junto al contador de la cabecera, un botón de texto pequeño (mismo estilo `text-xs text-ink-3 hover:text-ink`) visible solo si `opciones.length > 0`, que haga `setOpciones([])`, `setCantGanadores(1)` y `setMensajeG("")`. `aria-label="Vaciar lista"`.

- [ ] **Step 3: Verify.** Run: `pnpm exec astro check` → 0 errores. Manual: con 4 opciones y 2 ganadores, sortear, pulsar "Sortear de nuevo" → vuelve la pantalla de configuración con las 4 opciones y 2 ganadores y se puede sortear otra vez sin errores. Pulsar "Vaciar lista" → lista y select a 1 y el botón desaparece. Recargar → sigue vacía. Comprobar en ancho móvil (<1000 px) que el flujo repite igual.

- [ ] **Step 4: Commit**

```bash
git add src/section/GanadoresSection.tsx src/components/GestorOpciones.tsx
git commit -m "feat: sortear de nuevo conserva participantes y añade vaciar lista"
```
