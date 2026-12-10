# Ruletify

App web de sorteos con ruleta, en español. Añade participantes, gira y elige de 1 a 5 ganadores al azar.

## Funciones

- **Participantes**: se añaden uno a uno o pegando una lista completa en el campo de opciones.
- **Pesos**: cada participante tiene un peso (1 a 20); el tamaño de su sector y la probabilidad del sorteo son proporcionales.
- **Ganadores**: de 1 a 5 por sorteo.
- **Listas guardadas**: opciones, colores, pesos y cantidad de ganadores se guardan en el navegador (`localStorage`) y se restauran al volver. "Sortear de nuevo" conserva la lista y "Vaciar lista" empieza de cero.
- **Historial**: registro de los sorteos anteriores.
- **Imagen del resultado**: se copia al portapapeles o se descarga para compartirla.

## Stack

[Astro](https://astro.build) 7, React 18, Tailwind CSS 4 y TypeScript. Despliegue en Vercel.

## Comandos

Requiere Node `>=22.12` y pnpm.

| Comando        | Acción                                     |
| :------------- | :----------------------------------------- |
| `pnpm install` | Instala dependencias                       |
| `pnpm dev`     | Servidor de desarrollo en `localhost:4321` |
| `pnpm build`   | Comprueba tipos y genera `./dist`          |
| `pnpm preview` | Previsualiza el build localmente           |

## Estructura

- `src/section/`: secciones principales (ruleta, gestor de datos, ganadores).
- `src/components/`: componentes de interfaz.
- `src/utils/`: lógica de ruleta, pesos, importación, historial, almacenamiento e imagen del resultado.
- `public/web-image.png`: imagen (1200×630) que se muestra al compartir el enlace.
