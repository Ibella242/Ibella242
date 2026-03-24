# Quantum Reality Landing

Landing page premium de una sola página para vender un ebook digital, construida con **Next.js + Tailwind CSS**.

## Estructura

```text
.
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── cta-button.tsx
│   ├── faq-item.tsx
│   ├── icons.tsx
│   └── mobile-sticky-cta.tsx
├── data/
│   └── site.ts
├── public/
├── next.config.ts
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Personalización rápida

Edita `data/site.ts` para cambiar fácilmente:

- **Título del ebook:** `siteConfig.ebookTitle`, `shortTitle`, `coverTitle`
- **Precio:** `siteConfig.price` y `siteConfig.oldPrice`
- **Testimonios:** arreglo `testimonials`
- **Enlace de compra:** `siteConfig.checkoutUrl`
- **Portada / mockup:** `siteConfig.coverTitle`, `coverBadge`, `coverAccent`, `author`
- **Analítica:** `siteConfig.analytics.gaId` y `siteConfig.analytics.metaPixelId`

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm start
```
