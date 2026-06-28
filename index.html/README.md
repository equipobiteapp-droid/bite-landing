# Bite App — Landing Page

## Cómo abrir

1. Descomprimí el ZIP.
2. Abrí `Bite App Landing.dc.html` directamente en tu navegador (doble clic, o arrastrar a una pestaña).
   - **Importante**: algunos navegadores bloquean `fetch` de archivos locales. Si ves errores al cargar el design system, abrí con un servidor estático:
     ```bash
     # desde la carpeta del ZIP
     python3 -m http.server 8000
     # luego abrí http://localhost:8000/Bite%20App%20Landing.dc.html
     ```

## Estructura

```
Bite App Landing.dc.html      ← landing completa (template + lógica)
support.js                     ← runtime del entorno de prototipado (NO portar a producción)
assets/
  biteapp-logo.png             ← logo original
  biteapp-logo-tight.png       ← logo recortado al bounding box (el que usa la landing)
_ds/bite-app-design-system-…/  ← design system completo (tokens, componentes, brandbook)
```

## Si vas a llevar esto a un codebase real

Mirá `design_handoff_bite_app_landing/README.md` en el proyecto original — tiene el stack recomendado (Next.js + Tailwind + Framer Motion), estructura de archivos sugerida, tokens del design system, copy verbatim de cada sección y comportamiento detallado de cada interacción.

`Bite App Landing.dc.html` es una referencia de diseño, no código de producción. El template usa `{{ holes }}`, `<sc-if>` y `<x-import>` que son sintaxis propia del runtime de prototipado. Recreá las secciones como componentes React idiomáticos.
