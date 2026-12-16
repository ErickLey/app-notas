# Auditoría UX/UI — App Notas (`app-notas`)

## 1. Evaluación con las 5 Heurísticas de Nielsen

| Heurística | Problema en la interfaz original (Lab 05) | Solución aplicada en el rediseño |
|---|---|---|
| **Visibilidad del estado del sistema** | Al pulsar **Agregar**, la nota aparecía en la lista sin aviso de confirmación ni limpieza del campo de texto. | Se agregó una barra de estado (`role="status"`) que confirma cada acción (*«Nota agregada correctamente»*, *«Nota eliminada»*, *«Eliminación cancelada»*) y limpia el formulario. |
| **Prevención de errores** | Permitía hacer clic en **Agregar** con el `<input>` vacío, insertando viñetas en blanco en la lista. | El botón **Agregar nota** permanece deshabilitado (`disabled`) mientras el título o el contenido estén vacíos. |
| **Control y libertad del usuario** | No existía opción para eliminar notas ni para revertir una acción equivocada. | Se incorporó eliminación con confirmación en línea (**Confirmar eliminación** / **Cancelar**) y un botón **Deshacer** para restaurar la nota borrada. |
| **Consistencia y estándares** | No tenía hoja de estilos (`estilos.css`), paleta definida ni etiqueta `viewport` para móviles. | Se definieron variables de color y espaciado en `:root`, un único `<h1>`, diseño responsivo centrado y jerarquía clara entre botones. |
| **Diseño estético y minimalista** | El campo carecía de `<label>` visible, usaba botones pequeños por defecto y mostraba una lista plana sin filtro. | Se añadió `<label>` explícito en cada campo, contraste superior a 4.5:1, foco visible (`:focus-visible`) y tarjetas organizadas por categoría. |

## 2. Leyes de UX Aplicadas

* **Ley de Fitts:** Todos los campos y botones tienen una altura mínima de `44px` (`min-height: 44px`), y el botón principal **Agregar nota** ocupa el 100 % del ancho de la tarjeta para facilitar el clic o toque.
* **Ley de Hick:** Las notas se clasifican en **3 categorías** claras (*Estudio*, *Trabajo*, *Personal*) con un selector de filtro superior para reducir el tiempo de búsqueda.
* **Ley de Miller:** Cada tarjeta agrupa únicamente **4 elementos** esenciales (título, etiqueta de categoría, detalle y acción), evitando saturación visual.

## 3. Evidencia de Accesibilidad (Lighthouse)

### Antes del rediseño
![Puntaje Lighthouse 96 antes del rediseño](image.png)

### Después del rediseño
![Puntaje Lighthouse 100 despues del rediseño](image-2.png)