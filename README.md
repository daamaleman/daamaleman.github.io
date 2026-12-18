# Portafolio — Diedereich Alemán

Portafolio personal hecho con **React + Vite**, **Tailwind CSS 4**, **Motion** (animaciones) y **Lenis** (scroll suave).

## Requisitos

- [Node.js](https://nodejs.org) 20 o superior (recomendado 22)

## Correrlo en tu computadora

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

Para generar la versión final: `npm run build` (queda en la carpeta `dist/`).
Para verla antes de subirla: `npm run preview`.

## Dónde cambiar cada cosa

| Qué | Archivo |
|---|---|
| Textos, proyectos, experiencia, habilidades, enlaces, WhatsApp | `src/data.js` |
| Páginas y menú | `src/router.jsx` y `src/App.jsx` |
| Inicio (hero) | `src/sections/Hero.jsx` |
| Resumen del inicio y bloque "Abierto a oportunidades" | `src/sections/Home.jsx` |
| Casos de proyectos (laptop + celular) | `src/sections/Projects.jsx` |
| Pantallas dentro de los dispositivos | `src/screens/` |
| NexCore | `src/sections/NexCore.jsx` |
| Experiencia, habilidades y contacto | `src/sections/Rest.jsx` |
| Colores y tipografías | `src/index.css` (bloque `@theme`) |

## Publicarlo gratis

### Opción A — GitHub Pages (automático)

El proyecto ya trae `.github/workflows/deploy.yml`, que publica el sitio cada vez que subes cambios a la rama `main`.

1. Crea un repositorio nuevo en GitHub (por ejemplo `portafolio`).
2. Sube el proyecto:
   ```bash
   git init
   git add .
   git commit -m "Portafolio"
   git branch -M main
   git remote add origin https://github.com/daamaleman/portafolio.git
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Ve a la pestaña **Actions** y espera a que termine (1–2 min).
5. Tu sitio queda en `https://daamaleman.github.io/portafolio/`.

> Si nombras el repositorio `daamaleman.github.io`, la dirección será `https://daamaleman.github.io/`.

### Opción B — Netlify (arrastrar y soltar)

1. Corre `npm run build`.
2. Entra a https://app.netlify.com/drop y arrastra la carpeta `dist/`.
3. Netlify te da una dirección; puedes cambiarla en **Site settings → Change site name**.

### Dominio propio (opcional)

Si compras un dominio (por ejemplo en Namecheap), conéctalo desde **Settings → Pages → Custom domain** en GitHub o **Domain management** en Netlify.
