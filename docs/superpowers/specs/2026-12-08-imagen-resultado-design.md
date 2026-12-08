# Imagen del resultado para compartir (diseño corto)

Aprobado el 2026-12-08. Cuarta de cinco funcionalidades. Pensada para que los participantes compartan el resultado.

## Decisiones
- PNG de 1080 px de ancho, generado en el navegador con `<canvas>`, altura según el nº de ganadores (1-5).
- Contenido: "Ganador"/"Ganadores", filas tipo ticket (número, punto de color, nombre; los nombres largos se cortan con "…"), fecha del sorteo, total de participantes y "ruletify.vercel.app". Sin lista de participantes.
- Se espera a que carguen Space Grotesk y Geist Mono antes de dibujar.
- Botones en la pantalla de resultados: si el navegador admite compartir archivos (Web Share API), "Compartir imagen" (principal) más un botón de descarga con icono; si no, solo "Descargar imagen". Cancelar la hoja de compartir no es un error.
- `utils/imagenResultado.ts`: `generarImagen`, `puedeCompartirArchivos`, `compartirImagen`, `descargarImagen`.

## No objetivos
Ruleta dibujada en la imagen, temas o tamaños, copiar al portapapeles, enlace compartible.

## Verificación
`astro check`; PNG con 1, 3 y 5 ganadores y nombres largos revisados a ojo; descarga real desde el botón. La hoja de compartir del móvil no se puede probar en este entorno.

## Cambio posterior (2026-12-08): copiar al portapapeles
A petición del usuario, la acción principal pasa a ser "Copiar imagen" (Clipboard API, `ClipboardItem` con la promesa de la imagen para no perder el gesto del usuario en Safari). Orden de prioridad: copiar, compartir, descargar; la primera disponible es el botón principal y las demás quedan como botones de solo icono. Tras copiar, el botón muestra "Imagen copiada" 2 segundos. Si el navegador no puede copiar imágenes, se vuelve al comportamiento anterior.
