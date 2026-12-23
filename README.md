# dragwenaguilar.com

Sitio web de la Dra. Gwen Aguilar, oftalmóloga. HTML, CSS y JavaScript, sin instalación ni compilación.

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Textos y secciones de la página |
| `css/estilos.css` | Colores, letras y diseño para teléfono y computadora |
| `js/principal.js` | Menú, guía de molestias y mensajes de WhatsApp |
| `img/` | Logotipo y fotos |
| `CNAME` | Dominio del sitio. No lo borres |
| `404.html` | Página que aparece si un enlace no existe |
| `robots.txt`, `sitemap.xml` | Ayudan a que Google encuentre la página |

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta (no la carpeta misma) a la raíz del repositorio.
2. En **Settings > Pages**, elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guarda.
3. En **Custom domain** escribe `dragwenaguilar.com` y guarda.
4. Donde compraste el dominio, borra los registros que ya existan para `@` y `www` de tipo A, AAAA o CNAME, y crea estos. No toques los registros MX ni TXT.

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `TU-USUARIO.github.io` |

5. Cuando GitHub confirme el dominio, activa **Enforce HTTPS**. Puede tardar hasta 24 horas.

## Cambios comunes

- **WhatsApp:** cambia `WHATSAPP` al inicio de `js/principal.js`.
- **Teléfono:** busca `3318917070` y `33 1891 7070` en `index.html` y `js/principal.js`.
- **Horario y dirección:** están al final de `index.html`, y la dirección también en los datos para Google al inicio.
