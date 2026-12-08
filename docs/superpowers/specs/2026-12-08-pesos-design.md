# Pesos por participante (diseño corto)

Aprobado el 2026-12-08. Quinta de cinco funcionalidades.

## Decisiones
- Cada opción tiene `peso`, entero de 1 a 20 (tope decidido por el constructor), 1 por defecto. Datos guardados sin `peso` o con valores inválidos se leen como 1.
- Control `− n +` en cada fila de la lista (con `aria-label` por botón).
- Elección ponderada sin reposición para varios ganadores; los pesos se conservan en las ruletas secundarias.
- El ángulo de cada sector es proporcional a su peso; el giro apunta al centro real del sector ganador con una desviación que no se sale de él.
- Con todos los pesos iguales el resultado es idéntico al anterior.
- Historial y listas reutilizadas conservan los pesos (decisión del usuario). Lo importado en bloque entra con peso 1.
- `utils/ruleta.ts`: `sectores`, `elegirIndice`, `vueltasParaGanador` (funciones puras).

## No objetivos
Escribir pesos al pegar ("Ana x3"), mostrar porcentajes, pesos mayores de 20.

## Verificación
Prueba con node (distribución de 80 000 sorteos, el puntero cae siempre en el sector ganador, equivalencia con la fórmula anterior, lista vacía), `astro check`, y giros reales comprobando el color bajo el puntero.
