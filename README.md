# Jabalia

Sitio institucional de **Jabalia**, agencia digital con base en Argentina.
Diseño y desarrollo web, e-commerce y software a medida.

Stack: **Astro 4 + Tailwind CSS 3**. Sin dependencias pesadas, sitio 100% estático listo para deployar en Vercel/Netlify/Cloudflare Pages.

---

## Cómo correr el proyecto

Requisitos: **Node.js 18.17+** o superior.

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en modo desarrollo (http://localhost:4321)
npm run dev

# 3. Generar build de producción (carpeta /dist)
npm run build

# 4. Previsualizar el build localmente
npm run preview
```

---

## Estructura

```
src/
  components/       Piezas reutilizables (Mascot, Logo, Navbar, Icon, WhatsAppFAB)
  sections/         Cada bloque del landing (Hero, Services, Portfolio, …)
  layouts/          Layout.astro — SEO, fuentes, JSON-LD
  pages/
    index.astro     Página principal (one-page con anclas)
  styles/
    globals.css     Tokens de diseño + utilidades + animaciones
public/
  favicon.svg
  robots.txt
tailwind.config.mjs Paleta y animaciones
astro.config.mjs
```

---

## Dónde editar contenido

- **Servicios** → [src/sections/Services.astro](src/sections/Services.astro), array `services`.
- **Comparación Landing vs E-commerce** → [src/sections/Comparison.astro](src/sections/Comparison.astro).
- **Proceso (4 pasos)** → [src/sections/Process.astro](src/sections/Process.astro), array `steps`.
- **Portfolio** → [src/sections/Portfolio.astro](src/sections/Portfolio.astro), array `projects`. Los mockups son SVG inline; reemplazá por capturas reales cuando estén disponibles.
- **Testimonios** → [src/sections/Testimonials.astro](src/sections/Testimonials.astro).
- **Logos de la trust bar** → [src/sections/TrustBar.astro](src/sections/TrustBar.astro).
- **Footer / redes / contacto** → [src/sections/Footer.astro](src/sections/Footer.astro).
- **Meta SEO + JSON-LD** → [src/layouts/Layout.astro](src/layouts/Layout.astro).

### Placeholders a reemplazar antes de salir a producción

Buscá `TODO` en el proyecto. Los principales:

- **Número de WhatsApp** (formato internacional sin `+`, sin espacios):
  - [src/components/WhatsAppFAB.astro](src/components/WhatsAppFAB.astro)
  - [src/sections/CTA.astro](src/sections/CTA.astro)
  - [src/sections/Footer.astro](src/sections/Footer.astro) (también el `tel:`)
- **og-image.png** → agregar a `/public/og-image.png` (1200x630).
- **Dominio canónico** en [astro.config.mjs](astro.config.mjs) (`site`).
- **Email de contacto** en [src/sections/Footer.astro](src/sections/Footer.astro).

---

## Sistema de diseño

### Paleta — Cobalto & Ámbar

Definida en [tailwind.config.mjs](tailwind.config.mjs):

| Token Tailwind | Hex | Uso |
| --- | --- | --- |
| `primary-deep` | `#0B1437` | Fondos oscuros principales |
| `primary-base` | `#1E2A5E` | Bloques secundarios |
| `accent-amber` | `#F59E0B` | CTAs, hover, subrayados |
| `accent-glow` | `#FBBF24` | Hover amber, glows |
| `neutral-cream` | `#FAF7F2` | Fondo claro principal |
| `neutral-soft` | `#E8E3D9` | Bordes, dividers |
| `text-primary` | `#0B1437` | Texto sobre claro |
| `text-muted` | `#5A6478` | Texto secundario |
| `text-inverse` | `#FAF7F2` | Texto sobre oscuro |
| `success` | `#10B981` | Confirmaciones |

Para rebrandear: cambiá los hex en `tailwind.config.mjs` — todos los componentes leen de los mismos tokens.

### Tipografía

- **Display / Headings**: Geist 600-800 (cargada por Google Fonts)
- **Body**: Inter 400-500
- **Mono**: Geist Mono — detalles, números, badges

### Animaciones / interacciones

- **Mascota interactiva** ([src/components/Mascot.astro](src/components/Mascot.astro) + [src/components/MascotScripts.astro](src/components/MascotScripts.astro)):
  - Los ojos siguen el cursor por toda la página
  - Click la hace saltar
  - Parpadeo idle cada 4–7s
  - Respiración sutil con `transform: scale`
  - Respeta `prefers-reduced-motion`
- **Scroll reveal**: cualquier elemento con clase `.reveal` aparece con fade+translateY al entrar al viewport ([src/layouts/Layout.astro](src/layouts/Layout.astro)).
- **Navbar sticky con blur**: a partir de 60px de scroll, el navbar se vuelve pill flotante con backdrop-blur.

---

## Deploy

### Vercel

```bash
npm install -g vercel
vercel
```

Detecta Astro automáticamente. Output dir: `dist/`.

### Netlify

`netlify.toml` no es necesario — el adapter detecta Astro.
Build command: `npm run build`. Publish directory: `dist/`.

### Cloudflare Pages

Build command: `npm run build`. Build output: `dist/`.

---

## Performance

Objetivos Lighthouse: **95+** en las 4 categorías.

- Sin JS bloqueante: todos los scripts son inline pequeños o module deferred.
- Fonts con `font-display: swap` y preconnect.
- Imágenes en SVG inline (mockups del portfolio) — sin requests adicionales.
- Tailwind purga clases no usadas en build.
- Animaciones con `transform`/`opacity` solamente (GPU-friendly).
