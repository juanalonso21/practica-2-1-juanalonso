
# Analizador de Texto

Este proyecto es una aplicación web que analiza un texto y muestra estadísticas detalladas sobre él.

## Cómo ejecutar la aplicación

1.  Abre el archivo `text-analyzer.html` en tu navegador web.

## Funcionalidad

La aplicación calcula y muestra las siguientes estadísticas del texto introducido:

*   **Caracteres (con espacios):** Número total de caracteres en el texto, incluyendo espacios.
*   **Caracteres (sin espacios):** Número total de caracteres en el texto, excluyendo espacios.
*   **Palabras:** Número total de palabras.
*   **Oraciones:** Número total de oraciones.
*   **Párrafos:** Número total de párrafos.
*   **Longitud Media de Palabra:** El promedio de la longitud de las palabras.
*   **Palabras por Oración:** El número medio de palabras por oración.
*   **Palabras Únicas:** El número de palabras únicas en el texto.
*   **Palabras Clave Principales:** Las 5 palabras más comunes, excluyendo palabras vacías en español.

### Funciones en `src/analyzer.ts`

*   `analyzeText(text: string): TextStatistics`: Esta es la función principal que toma un texto como entrada y devuelve un objeto con todas las estadísticas mencionadas anteriormente.
*   `getWordFrequency(text: string): Map<string, number>`: Calcula la frecuencia de cada palabra en el texto, excluyendo las palabras vacías comunes en español. Devuelve un mapa donde las claves son las palabras y los valores son sus frecuencias.
*   `getTopKeywords(frequency: Map<string, number>): string[]`: Toma un mapa de frecuencia de palabras y devuelve un array con las 5 palabras más comunes.

### Funciones en `src/text-analyzer.ts`

Este archivo contiene el código que maneja la interacción del usuario con la página HTML.

*   Un event listener para el evento `DOMContentLoaded` que inicializa la aplicación.
*   Un event listener en el `textarea` (`text-input`) que actualiza en tiempo real el recuento de caracteres y palabras a medida que el usuario escribe.
*   Un event listener en el botón `analyze-btn` que, al hacer clic, llama a la función `analyzeText` y muestra todos los resultados de las estadísticas en la página.
