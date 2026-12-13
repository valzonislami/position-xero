# Position Xero Experience

A responsive recreation of [Position Xero’s Experience page](https://www.positionxero.com/experience). Scrolling moves the camera through a 3D gallery of seven projects, then into a lead calculator and a guide to the agency’s services.

[View the live demo](https://position-xero.vercel.app/experience)

## Exploring the page

- Scroll or use the chapter navigation to move between scenes. The 3D surfaces respond to pointer movement and scroll speed.
- Adjust the calculator to see how customer volume and revenue change together.
- Use the keyboard to select **Read without animation** for a linear view. This layout also appears when reduced motion is enabled or WebGL is unavailable.

## Run locally

Use Node.js 24 and pnpm 9.15.9.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000/experience](http://localhost:3000/experience). The root route serves the same page. Both routes set `noindex, nofollow`.

## Implementation

The page uses Next.js, React and TypeScript. Three.js renders the gallery and glass effects. GSAP ScrollTrigger coordinates the chapters, Lenis smooths scrolling, and Canvas 2D draws the loader and pointer trail.

The [page components](src/components/sites/positionxero) include the scene renderer, scroll timeline, calculator and reading layout. Images and fonts load from [local assets](public/sites/positionxero). Project, social and contact links open their original destinations.

The reference design, copy, brand artwork and project imagery come from Position Xero. Additional photography comes from Unsplash. The page uses Archivo, Inter and IBM Plex Mono.
