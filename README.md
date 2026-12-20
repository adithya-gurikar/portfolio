# Adithya Shashikumaar Gurikar — Portfolio

Personal portfolio website built with Next.js.

> **Status:** under active development.

## Highlights

- **Interactive hero**: a metallic gold/red name whose letters swell near the cursor, like the macOS dock.
- **Smooth scrolling**: momentum scrolling with [Lenis](https://lenis.darkroom.engineering/).
- **Custom cursor**: hover states and a particle trail (fine pointers only).
- **Scroll-synchronised animation**: section reveals, ticker and progress bar built with Framer Motion.
- **Content-driven**: skills, education, experience and publications live in one typed data file.
- **Responsive**: mobile, tablet and desktop layouts.

## Tech Stack

| Area      | Tools                                           |
| --------- | ----------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19, TypeScript   |
| Styling   | Tailwind CSS 4                                  |
| Motion    | Framer Motion, Lenis                            |
| Icons     | lucide-react                                    |
| Fonts     | Space Grotesk, Archivo Black, Syne, JetBrains Mono (`next/font`) |
| Tooling   | ESLint 9                                        |

## Getting Started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script          | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Create a production build        |
| `npm run start` | Serve the production build       |
| `npm run lint`  | Lint the codebase                |

## Project Structure

```
.
├── public/                  # Static assets (resume.pdf)
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── layout.tsx       # Root layout, fonts, metadata, global providers
│   │   ├── page.tsx         # Page composition (section order)
│   │   └── globals.css      # Tailwind theme tokens and global styles
│   ├── components/
│   │   ├── sections/        # Page sections: Hero, About, Skills, Education,
│   │   │                    #   Experience, Publications, Projects, Contact
│   │   ├── layout/          # Site-wide chrome: Navbar, ScrollProgress,
│   │   │                    #   SmoothScroll, CustomCursor
│   │   └── ui/              # Shared presentational primitives
│   └── data/                # Typed content: skills, education, experience,
│                            #   publications, links
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
└── tsconfig.json            # `@/*` maps to `src/*`
```

## Editing Content

Most text content is in [`src/data/index.ts`](src/data/index.ts). Edit it there and the matching sections update without touching any component. The resume linked from the navbar is `public/resume.pdf`; replace the file to update it.

## Design Tokens

Defined in `src/app/globals.css` under `@theme`:

| Token          | Value     | Use                  |
| -------------- | --------- | -------------------- |
| `--color-ink`  | `#111111` | Background           |
| `--color-paper`| `#f1efe8` | Text                 |
| `--color-accent` | `#e11d2a` | Red accent         |
| `--color-gold` | `#e0b13c` | Gold accent          |

## Deployment

Built for [Vercel](https://vercel.com). Import the repository and use the default Next.js settings, with the root directory set to the repository root.

## Publication

A. BV, A. N. J, **A. S. Gurikar**, A. Joshi, A. Pandharkar, P. T. R. — *An xG Based Football Scouting System Using Machine Learning Techniques*, IEEE I2CT 2024. [IEEE Xplore](https://ieeexplore.ieee.org/document/10544261)

## Contact

[GitHub](https://github.com/adithya-gurikar) · [LinkedIn](https://www.linkedin.com/in/adithya-shashikumaar-gurikar)
