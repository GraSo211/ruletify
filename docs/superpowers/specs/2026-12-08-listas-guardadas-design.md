# Listas guardadas y repetir sorteo (diseño corto)

Aprobado el 2026-12-08. Primera de cinco funcionalidades (orden: listas guardadas, historial, importar en bloque, compartir, pesos).

## Intención
Hoy "Sortear de nuevo" borra todo y nada persiste entre visitas, así que repetir con los mismos participantes obliga a reescribirlos. Se quiere repetir sorteos sin fricción.

## Objetivos
- Opciones (nombre y color) y cantidad de ganadores se guardan solas en localStorage y se restauran al cargar.
- "Sortear de nuevo" conserva opciones y cantidad de ganadores.
- Botón "Vaciar lista" para empezar de cero.

## No objetivos
Listas con nombre, varias listas, sincronización entre dispositivos.

## Enfoques
- A (elegido): conservar por defecto y vaciar con acción aparte.
- B: dos botones, "Repetir" y "Nuevo sorteo". Más botones y decisiones.
- C: mantener el borrado total y cargar listas guardadas a mano. Repetir sigue costando clics.

## Diseño
- Clave versionada `ruletify:v1`. Lectura al iniciar (la página usa `client:only="react"`, sin riesgo de hidratación). JSON corrupto o cantidad inválida se ignoran; si hay menos opciones que ganadores se ajusta la cantidad.
- `handleReset` en `GanadoresSection.tsx` limpia solo ganadores, mensaje y estado de la ruleta, y mantiene la animación del preloader.
- "Vaciar lista" en `GestorOpciones.tsx`, visible solo con opciones; vacía opciones y cantidad de ganadores.
- `SelectorGanadores.tsx` pasa a ser controlado (hoy `GestorOpciones` escribe `select.value` a mano).
- Nuevo `src/utils/almacenamiento.ts` para leer y escribir.
- Estado real en `RuletaAllSection.tsx`; `context/SorteoContext.tsx` (`SorteoProvider`) no se usa y no se toca.

## Verificación
Sin tests en el proyecto: `astro check` y prueba manual (recarga con datos, sortear de nuevo, vaciar, JSON corrupto).
