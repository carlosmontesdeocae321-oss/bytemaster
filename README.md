# ByteMaster Solution

Sitio web y portafolio de ByteMaster Solution — desarrollo web, sistemas personalizados y soporte técnico en Durán, Ecuador.

## Descripción
Proyecto estático (HTML/CSS/JS) que presenta los servicios, proyectos y productos digitales desarrollados por ByteMaster. Incluye secciones de servicios, proyectos, productos digitales y contacto.

## Estructura
- `index.html` — página principal.
- `css/styles.css` — estilos.
- `js/main.js` — script principal.
- `assets/images/` — imágenes y favicon.
- `scripts/convert_favicon.py` — script para generar `favicon.ico` desde `logo.jpg` (requiere Pillow).

## Proyectos destacados
- Urgertito Urdesa — https://urgentitourdesa.com
- Fundación Luz de Vida — https://fundacionluzdevida.com
- Domaxivar — https://carlosmontesdeocae321-oss.github.io/Domaxivar/

## Cómo ver localmente
1. Abrir `index.html` en un navegador, o servirlo con un servidor simple:

```bash
# con Python 3 desde la carpeta del proyecto:
python -m http.server 8000
# luego abrir http://localhost:8000
```

## Generar favicon (opcional)
Se incluye `scripts/convert_favicon.py` que usa Pillow para convertir `assets/images/logo.jpg` a `assets/images/favicon.ico`:

```bash
# crear/activar el virtualenv y luego:
python -m pip install Pillow
python scripts/convert_favicon.py
```

## Contacto
- WhatsApp: +593962542536 — https://wa.me/593962542536
- Repo remoto: https://github.com/carlosmontesdeocae321-oss/bytemaster

## Licencia
Contenido proporcionado por ByteMaster Solution. Añade una licencia si lo deseas.
