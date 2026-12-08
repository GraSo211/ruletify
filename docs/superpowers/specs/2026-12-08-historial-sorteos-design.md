# Historial de sorteos (diseño corto)

Aprobado el 2026-12-08. Segunda de cinco funcionalidades. Sitio elegido: sección plegable en el panel de configuración (opción A).

## Intención
Consultar rápido quién ganó en sorteos anteriores y poder reutilizar sus participantes. No es un registro de auditoría.

## Objetivos
- Cada sorteo terminado guarda fecha, participantes (nombre y color) y ganadores en orden.
- Sección "Historial" plegable bajo la lista de opciones: últimos 10, con fecha, ganadores y nº de participantes.
- "Usar esta lista" reemplaza las opciones actuales por las de la entrada; cantidad de ganadores = la de la entrada, ajustada a un valor válido.
- "Vaciar historial".

## No objetivos
Buscar o filtrar, exportar, borrar entradas sueltas, evitar repetir ganadores, confirmaciones.

## Enfoques
- A (elegido): sección plegable en el panel. B: modal aparte. C: en la pantalla de resultados.

## Diseño
- Clave `ruletify:historial:v1`, máximo 50 entradas guardadas, 10 visibles. Lectura defensiva (JSON corrupto o entradas inválidas se descartan).
- Registro en `RuletaAllSection` cuando `finRuleta` pasa a `true`, una sola vez por sorteo.
- `utils/historial.ts` (leer, añadir, vaciar), `components/HistorialSorteos.tsx` (lee al montar; el panel se remonta tras cada sorteo). No se amplía el contexto.
- Sección oculta si no hay historial.

## Verificación
`astro check` y prueba manual: registrar sorteos, recargar, usar una lista, vaciar, datos corruptos.
