# WEB-PORTAFOLIO

Sitio web de presentacion profesional de **Angel Garcia** — Desarrollador Full-Stack Junior & Infraestructura.

- **URL en produccion:** [https://angelgarcia240800.github.io/WEB-PORTAFOLIO/](https://angelgarcia240800.github.io/WEB-PORTAFOLIO/)
- **Despliegue Continuo (CI/CD):** Publicacion automatizada en GitHub Pages mediante GitHub Actions (`.github/workflows/deploy.yml`) en cada `push` a la rama `main`.

## Caracteristicas

- Diseño responsivo adaptable a moviles, tablets y escritorio
- Modo oscuro y modo claro con persistencia local
- Cambio de idioma instantaneo Espanol / Ingles (`ES / EN`)
- Tarjetas de tamaño uniforme con mockups de monitor PC, navegador web y smartphone
- Visor interactivo Mini Web en vivo y capturas ampliables
- Iconografia 100% en SVG
- Logo de RV Software en la navegacion y favicon `.ico` para la pestaña
- Logos adaptados automaticamente a los temas claro y oscuro
- Vista de inicio de sesion de SIGESP tomada de `assets/captura.jpeg`
- El paquete de produccion se publica sin comentarios de HTML, CSS ni JavaScript (CSS y JavaScript minificados)

## Estructura

```text
WEB-PORTAFOLIO/
├── .github/
│   └── workflows/
│       └── deploy.yml  # Pipeline CI/CD automatizado hacia GitHub Pages
├── assets/
│   ├── icons/          # Iconos oficiales de aplicaciones (.png y respaldo .svg)
│   ├── screenshots/    # Capturas reales de interfaz (.png / .jpg y respaldo .svg)
│   ├── captura.jpeg    # Vista de inicio de sesion de SIGESP
│   ├── logo.jpg        # Logo original del portafolio (RV Software)
│   ├── sigesp.jpeg     # Logo original de SIGESP
│   ├── logo-mark.png   # Monograma RV transparente para la barra de navegacion
│   ├── sigesp-logo.png # Logo SIGESP transparente para la tarjeta y el modal
│   ├── favicon.ico     # Favicon multiresolucion
│   ├── favicon-32.png  # Respaldo PNG del favicon
│   ├── apple-touch-icon.png
│   ├── foto.jpg        # Foto de perfil
│   └── avatar-placeholder.svg
├── scripts/
│   └── build.mjs       # Build de produccion: copia assets y elimina comentarios
├── package.json        # Dependencia de build (esbuild)
├── PALETA_COLORES.md   # Paletas de modo claro/oscuro y colores de marca
├── index.html          # Estructura principal del portafolio
├── styles.css          # Estilos, temas claro/oscuro, mockups y responsive
├── script.js           # Traducciones ES/EN, tema y visor Mini Web
└── README.md
```

## Build y despliegue

El flujo de GitHub Actions instala las dependencias, ejecuta `npm run build` y publica únicamente `dist/`. El build:

1. Copia `assets/`, `index.html`, `styles.css` y `script.js` a `dist/`.
2. Crea `.nojekyll` y copia `CNAME` si existe.
3. Minifica CSS y JavaScript con esbuild y elimina todos sus comentarios, incluidos los comentarios legales.
4. Elimina los comentarios HTML de `dist/index.html`.
5. Verifica que el artefacto no conserve marcadores de comentarios antes de publicarlo.

Para probar el mismo empaquetado en local:

```bash
npm ci
npm run build
```

El código fuente del repositorio conserva sus comentarios de desarrollo; los comentarios no se incluyen en el sitio publicado. La carpeta `dist/` y `node_modules/` están ignoradas por Git.

## Paleta de colores

La paleta completa de los modos oscuro y claro, los colores de marca y los archivos de logo utilizados están documentados en [`PALETA_COLORES.md`](PALETA_COLORES.md).

## Conectar un dominio personalizado mas adelante

1. Crea un archivo llamado `CNAME` en la raiz del proyecto con tu dominio o subdominio (por ejemplo `rvsoftware.xyz` o `portafolio.rvsoftware.xyz`).
2. Haz `git push` a `main`: el workflow `.github/workflows/deploy.yml` detectara automaticamente el archivo `CNAME` y lo incluira en el despliegue.

## Contacto

- **Correo:** contacto@rvsoftware.xyz
- **Telefono:** +58 412-5506874
- **GitHub:** [angelgarcia240800](https://github.com/angelgarcia240800)
