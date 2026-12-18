# Paleta de colores — WEB-PORTAFOLIO

Los valores están tomados directamente de las variables de `styles.css`, por lo que esta documentación y el tema visual usan los mismos colores.

## Modo oscuro (tema por defecto)

| Uso | Variable | Hex / valor |
| --- | --- | --- |
| Fondo de página | `--bg` | `#090d16` |
| Fondo del logo | `--logo-bg` | `#090d16` |
| Superficie de tarjetas | `--surface` | `rgba(16, 23, 38, 0.88)` |
| Superficie elevada | `--bg-elevated` | `#0f1626` |
| Superficie sólida | `--surface-strong` | `#121a2d` |
| Fondo interior | `--bg-inset` | `rgba(9, 13, 22, 0.58)` |
| Escenario (inicio) | `--stage-bg-1` | `#16233b` |
| Escenario (fin) | `--stage-bg-2` | `#0a101d` |
| Borde | `--border` | `rgba(148, 163, 184, 0.15)` |
| Borde de acento | `--border-strong` | `rgba(56, 189, 248, 0.4)` |
| Texto principal | `--text` | `#f8fafc` |
| Texto secundario | `--text-muted` | `#94a3b8` |
| Acento cian | `--accent` | `#38bdf8` |
| Acento sólido | `--accent-solid` | `#0284c7` |
| Acento sólido (hover) | `--accent-solid-hover` | `#0369a1` |
| Acento índigo | `--accent-2` | `#818cf8` |
| Rust | `--rust` | `#f97316` |
| Púrpura | `--purple` | `#c084fc` |
| Verde | `--green` | `#22c55e` |
| Ámbar | `--amber` | `#f59e0b` |
| Sombra | `--shadow` | `rgba(2, 6, 23, 0.42)` |

## Modo claro

| Uso | Variable | Hex / valor |
| --- | --- | --- |
| Fondo de página | `--bg` | `#e9f1f8` |
| Fondo del logo | `--logo-bg` | `#ffffff` |
| Superficie de tarjetas | `--surface` | `#ffffff` |
| Superficie elevada | `--bg-elevated` | `#ffffff` |
| Superficie sólida | `--surface-strong` | `#ffffff` |
| Fondo interior | `--bg-inset` | `#edf4fa` |
| Escenario (inicio) | `--stage-bg-1` | `#dbeafe` |
| Escenario (fin) | `--stage-bg-2` | `#bfdbfe` |
| Borde | `--border` | `rgba(15, 23, 42, 0.11)` |
| Borde de acento | `--border-strong` | `rgba(2, 132, 199, 0.5)` |
| Texto principal | `--text` | `#0f172a` |
| Texto secundario | `--text-muted` | `#475569` |
| Acento cian | `--accent` | `#0284c7` |
| Acento sólido | `--accent-solid` | `#0284c7` |
| Acento sólido (hover) | `--accent-solid-hover` | `#0369a1` |
| Acento índigo | `--accent-2` | `#4f46e5` |
| Rust | `--rust` | `#ea580c` |
| Púrpura | `--purple` | `#7e22ce` |
| Verde | `--green` | `#16a34a` |
| Ámbar | `--amber` | `#d97706` |
| Sombra | `--shadow` | `0 1px 2px rgba(15, 23, 42, 0.04), 0 16px 34px -24px rgba(15, 23, 42, 0.28)` |

### Tarjetas en modo claro

Las tarjetas usan fondo blanco con borde `rgba(2, 132, 199, 0.14)`, una sombra azulada suave y encabezados con degradado de `#f4faff` a `#e9f5ff` para separarse del fondo `#e9f1f8`. Las filas de tecnologías usan `#f4f8fc` y las etiquetas usan `#e7f3fd` con texto `#075985`.

## Colores de marca

| Marca | Uso | Hex |
| --- | --- | --- |
| RV Software | Azul tinta del monograma | `#0c203b` |
| RV Software | Blanco de fondo | `#ffffff` |
| SIGESP | Azul profundo | `#112f65` |
| SIGESP | Azul medio | `#1c74cd` |
| Portafolio | Cian de acento | `#38bdf8` |

## Cómo se adaptan los logos

El fondo oscuro de la página es **`#090d16`**. Los logos se prepararon como PNG transparentes para que las zonas que antes eran blancas dejen ver el fondo de su contenedor:

- **Modo claro:** el contenedor del logo usa `#ffffff` y el logo conserva sus colores originales.
- **Modo oscuro:** el contenedor del logo usa `#090d16` (variable `--logo-bg`) y el logo recibe un filtro que invierte su luminosidad conservando el tono de marca. Así, el blanco desaparece y el fondo visible es exactamente `#090d16`.

Archivos generados a partir de los originales:

| Archivo | Origen | Uso |
| --- | --- | --- |
| `assets/logo-mark.png` | `assets/logo.jpg` | Monograma RV de la barra de navegación |
| `assets/favicon.ico` | `assets/logo.jpg` | Pestaña del navegador (16, 32, 48, 64, 128 y 256 px) |
| `assets/favicon-32.png` | `assets/logo.jpg` | Respaldo PNG del favicon |
| `assets/apple-touch-icon.png` | `assets/logo.jpg` | Icono para dispositivos Apple |
| `assets/sigesp-logo.png` | `assets/sigesp.jpeg` | Logo de la tarjeta y del modal de SIGESP |

Los archivos originales `assets/logo.jpg`, `assets/sigesp.jpeg` y `assets/captura.jpeg` no fueron modificados. `captura.jpeg` se usa como vista previa de SIGESP y se abre en el visor ampliado.
