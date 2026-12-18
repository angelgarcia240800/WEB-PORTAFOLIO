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

## Estructura

```text
WEB-PORTAFOLIO/
├── .github/
│   └── workflows/
│       └── deploy.yml  # Pipeline CI/CD automatizado hacia GitHub Pages
├── assets/
│   ├── icons/          # Iconos oficiales de aplicaciones (.png y respaldo .svg)
│   ├── screenshots/    # Capturas reales de interfaz (.png / .jpg y respaldo .svg)
│   ├── foto.jpg        # Foto de perfil
│   └── avatar-placeholder.svg
├── index.html          # Estructura principal del portafolio
├── styles.css          # Estilos, temas claro/oscuro, mockups y responsive
├── script.js           # Traducciones ES/EN, tema y visor Mini Web
└── README.md
```

## Conectar un dominio personalizado mas adelante

1. Crea un archivo llamado `CNAME` en la raiz del proyecto con tu dominio o subdominio (por ejemplo `rvsoftware.xyz` o `portafolio.rvsoftware.xyz`).
2. Haz `git push` a `main`: el workflow `.github/workflows/deploy.yml` detectara automaticamente el archivo `CNAME` y lo incluira en el despliegue.

## Contacto

- **Correo:** contacto@rvsoftware.xyz
- **Telefono:** +58 412-5506874
- **GitHub:** [angelgarcia240800](https://github.com/angelgarcia240800)
