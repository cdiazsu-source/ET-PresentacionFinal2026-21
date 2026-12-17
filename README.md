# Informe Final Estrategias Tecnológicas 2026-2

Presentación interactiva del informe final del área de **Estrategias Tecnológicas**, Unidad de Informática de la Facultad de Ciencias Económicas, Universidad Nacional de Colombia (UIFCE), semestre 2026-2.

Es la versión web de la presentación de 31 diapositivas, hecha solo con HTML, CSS y JavaScript, sin librerías ni proceso de compilación.

## Cómo verla

- **En línea:** si el repositorio tiene GitHub Pages activado (rama `main`, carpeta raíz), la presentación queda en `https://cdiazsu-source.github.io/ET-PresentacionFinal2026-21/`.
- **En tu equipo:** abre `index.html` en el navegador. No necesita servidor.

## Cómo usarla

| Acción | Cómo |
|---|---|
| Avanzar o retroceder | Flechas del teclado, barra espaciadora, Re Pág y Av Pág, botones inferiores o deslizar con el dedo |
| Primera o última diapositiva | Inicio y Fin |
| Vista general | Tecla `G` o botón ▦ |
| Pantalla completa | Tecla `F` o botón ⛶ |
| Ampliar una imagen | Clic sobre ella (Esc para cerrar) |
| 17 proyectos al 100 % | En la diapositiva 8, los proyectos por frente de trabajo |
| Cursos Libres | En la diapositiva 24, pestañas con los tres lanzamientos |
| Gráficas de proyectos | En la diapositiva 10, barras de proyectos completados por cada área con la que se articula y una dona con la distribución de los 61 proyectos |
| ET en Marcha | En la diapositiva 9, pestañas «Vista Master» y «Vista Junior» con capturas de las pantallas más relevantes; un clic las amplía |
| Ruleta de la UIFCE | En la diapositiva 12, video de 44 s que se reproduce solo y se detiene en cada una de las siete áreas; con botones Pausar, Reiniciar y Activar sonido |
| Carretes | El de logos (diapositiva 12, más pequeño) y el de perfiles de LinkedIn (14) avanzan solos; se detienen al pasar el cursor o con «Pausar» |
| Botón «Ver proyecto» | En la franja de título de las diapositivas de proyectos que tienen repositorio; abre el sitio publicado en una pestaña nueva |
| Comparación de microtalleres | En la diapositiva 19, barras de 2026-1 frente a 2026-2 (asistentes, promedio por microtaller y asistencia) |
| Asistentes por facultad | En la diapositiva 20, gráfico de círculo con el porcentaje por facultad |
| Demostración de la Sala 1 | En la diapositiva 22, plano animado con datos de ejemplo: plano, software por equipo, ficha del equipo y reporte de errores. Los cuatro pasos se pueden pulsar; un clic en un equipo o en un programa lo explora a mano; «Pausar demo» la detiene |
| Ir a una diapositiva | Agregar `#número` a la dirección, por ejemplo `index.html#17` |
| Exportar a PDF | Ctrl + P y elegir «Guardar como PDF» (una diapositiva por página, horizontal) |

## Estructura

```
index.html        contenido de las 31 diapositivas
css/styles.css    diseño (lienzo de 1280 x 720 que se escala a la ventana)
js/app.js         navegación, vista general, imágenes ampliadas y pestañas
js/sala.js        demostración animada del plano de la Sala 1
assets/           imágenes (WebP y PNG) y logo de la Unidad
```

Para cambiar un texto basta con editar su `<section class="slide">` en `index.html`. Las diapositivas se numeran por su orden en el archivo.

## Contenido

1. Presentación del área: estrategias tecnológicas del semestre y equipo.
2. Proyectos y actividades: los 17 proyectos al 100 %, ET en Marcha, Términos y Condiciones, identidad visual, redes sociales y LinkedIn, producción de contenido, microtalleres, seguimiento a profesores, salas de informática, Cursos Libres, apoyo a otras áreas, micrositio y memoria.
3. Dificultades, recomendaciones y proyecciones.

Las imágenes provienen de los repositorios de proyectos del área.

## Contacto de la Unidad

uniic_bog@unal.edu.co · Tel: 3165000, ext. 12301
