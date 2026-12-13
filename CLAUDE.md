# ivanpico.com

Web personal estática (GitHub Pages, rama `master`, dominio en `CNAME`). Sin build.

- Planner: proyecto IPC.
- Publicar es push a `master`: confirma antes y comprueba la web online después.
- Existe la rama `backup-before-site-20260314`; no la borres ni reescribas la historia de `master` sin confirmación.
- `momentsviajes/` y `japones/` son secciones propias; `old/` es material antiguo.

## Arreglos en la portada

- La portada es `index.html` + `home.css` + `home.js`; las imágenes, en `images/`. `propuestas/` son maquetas locales sin versionar: no se editan para arreglos.
- Cada texto va en dos idiomas: el español dentro del `span` y el inglés en `data-en` (`data-en-alt` y `data-en-label` para `alt` y `aria-label`).
- Las tarjetas de proyectos están marcadas con comentarios en `index.html`; al añadir o quitar una, ajusta el texto «Ver N proyectos más».
- Ver en local: `python3 -m http.server --bind 127.0.0.1` desde la raíz. Tras publicar, compara `index.html`, `home.css` y `home.js` con los de ivanpico.com.
