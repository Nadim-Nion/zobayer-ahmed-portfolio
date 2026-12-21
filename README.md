# Zobayer Ahmed

A single-page portfolio for Zobayer Ahmed, an administration and marketing professional based in Faridpur, Bangladesh. Visitors can explore his experience, education and skills, download his CV, or contact him by email or phone.

## Features

- Responsive layouts for phones, tablets, laptops and large monitors.
- Sticky navigation with an active section indicator and a collapsible mobile menu.
- Light and dark themes that remember the visitor’s preference.
- Scroll-triggered section reveals, an animated education timeline and interactive skill cards.
- Portrait parallax with independently moving leaves. Reduced-motion settings disable the parallax and entrance animations.
- Direct download of the original two-page CV in PDF format.

## Technologies

| Technology                    | Role                                                   |
| ----------------------------- | ------------------------------------------------------ |
| React 19 and TypeScript 5     | Typed components and UI state                          |
| Vite 7                        | Development server, production build and local preview |
| Tailwind CSS 4 and custom CSS | Responsive layouts, themes and transitions             |
| Framer Motion                 | Detecting when sections enter the viewport             |
| GSAP and ScrollTrigger        | Portrait and leaf animations                           |
| Lucide React                  | Interface icons                                        |
| Fontsource                    | Locally bundled Manrope and DM Serif Display fonts     |

## Installation

Install [Node.js 24](https://nodejs.org/en/download). If you need to install pnpm or switch versions, run:

```sh
npm install --global pnpm@11.25.0
```

Clone the repository or extract the source ZIP. Open a terminal in the directory containing `package.json` and `pnpm-lock.yaml`. For the ZIP, this is the `zobayer` folder.

Check that Node.js reports `v24.x.x` and pnpm reports `11.25.0`:

```sh
node --version
pnpm --version
```

Install the locked dependencies and start the development server:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Press **Ctrl+C** to stop the server.

## Customize the portfolio

| Change                                         | File                                                                    |
| ---------------------------------------------- | ----------------------------------------------------------------------- |
| Navigation labels, education records and email | `src/data/profile.ts`                                                   |
| Section order                                  | `src/App.tsx`                                                           |
| Section text and phone number                  | Corresponding files in `src/components/`, including `Contact.tsx`       |
| Theme colors, typography and breakpoints       | `src/style.css`                                                         |
| Section reveals and portrait parallax          | `src/components/ScrollAnimations.tsx` and `src/components/Portrait.tsx` |
| Portrait                                       | `public/zobayer.webp`                                                   |
| Downloadable CV                                | `public/Mohammad-Zobayer-Ahmed-CV.pdf`                                  |

Keep navigation labels aligned with section IDs. If you rename either asset, update its reference in `Portrait.tsx` or `Hero.tsx`. When changing the phone number, update both the displayed text and the `tel:` link.

## Build and deploy

```sh
pnpm build
pnpm preview
```

The build runs TypeScript checks and generates the static site in `dist/`. Open the preview URL printed by Vite and check the production build. Rebuild after making changes.

> **Privacy check:** The original CV includes a home address, personal details and a signature. Review the PDF and contact links before publishing. Anyone with access to the site can download files served from `public/`.

Upload the **contents of `dist/`** to a static host so that `index.html` is at the site root. For a Git-based deployment, use Node.js 24, pnpm 11.25.0, the build command `pnpm build` and the publish directory `dist`.

## Contributing

1. Create a branch for one change, for example `git switch -c fix/mobile-navigation`.
2. Keep section components in `src/components/`. Use TypeScript arrow function components and keep shared profile data in `src/data/`.
3. Run `pnpm dev` and check your change on narrow and wide screens. Test both themes, keyboard navigation, reduced motion and the CV download.
4. Run `pnpm build`, then inspect the result with `pnpm preview`.
5. Commit the relevant source files. Include `pnpm-lock.yaml` when dependencies change. Leave out `node_modules/`, `dist/` and `.env`.
6. Open a pull request describing the change and how you tested it. Include screenshots for visual changes and redact any private information.
