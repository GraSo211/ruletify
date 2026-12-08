# Importar participantes en bloque (diseño corto)

Aprobado el 2026-12-08. Tercera de cinco funcionalidades.

## Intención
Poder pegar una columna de Excel o un texto con un nombre por línea y crear las opciones de golpe.

## Decisiones
- Se captura el pegado en el campo "Nueva opción". Si el texto tiene varias líneas o tabuladores se importa en bloque; si es una sola línea, pega normal. Placeholder: "Nueva opción o pega una lista".
- El pegado se suma a la lista actual (elegido por el usuario).
- Separadores: saltos de línea y tabuladores (no comas, para no romper "Pérez, Juan").
- Cada línea: recortada, cortada a 40 caracteres, vacías ignoradas, duplicados omitidos (con la lista y dentro del pegado, sin distinguir mayúsculas).
- Tope de 100 opciones en total (decisión del constructor); lo que sobra se omite.
- Aviso con el cartel existente: "Se añadieron N opciones (M omitidas)".
- `utils/importar.ts` (función pura `importarTexto`, `esPegadoMultiple`) y cambios en `GestorOpciones.tsx`; `siguienteColor` trabaja sobre la lista que recibe.

## No objetivos
Importar archivos CSV, otros separadores.

## Verificación
Prueba de la función pura con node, `astro check` y prueba en navegador (duplicados, vacías, >40 caracteres, una línea, tope).
