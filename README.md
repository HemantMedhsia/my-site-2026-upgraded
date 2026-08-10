# 🚀 Hemant Medhsia's Developer Portfolio

Welcome to my **personal developer portfolio** built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. It's a dynamic, interactive showcase of my work as a **Full‑Stack + Creative AI + Data developer** — complete with a live WebGL "neural brain" background, an interactive **AI & Data Lab**, hand‑built (zero‑dependency) data‑viz charts, and god‑tier micro‑interactions.

![Portfolio Preview](public/og-image.png)

---

## 🔥 Highlights

- 🧠 **Live WebGL neural field** hero background (three.js) that reacts to your cursor
- 🤖 **AI & Data Lab** — an interactive neural network rendered on canvas with signals firing in real time
- 📊 **Hand‑built data‑viz dashboard** — area, bar, radar & radial‑gauge charts drawn from scratch in SVG (no chart library!)
- ✨ **Word‑by‑word hero reveal**, magnetic buttons, typewriter role rotator, spotlight & gradient‑border cards
- ⚡ **Performance‑first**: GPU transforms, motion values (no re‑render storms), off‑screen render pausing, rAF‑throttled listeners
- 🧩 **A small design system** (`src/Ui`) + shared motion presets (`src/lib`) → reusable, zero duplication
- 🌈 Smooth scrolling (Locomotive), 🎵 optional background music, 💌 validated contact form, 🔁 tech‑stack marquees

---

## 🛠️ Tech Stack

| Category        | Technologies                                                                 |
| --------------- | ---------------------------------------------------------------------------- |
| **Core**        | React 19, TypeScript, Vite 6, Tailwind CSS v4                                |
| **Animation**   | [Motion for React](https://motion.dev) (`motion/react`), GSAP                |
| **3D / Canvas** | three.js (WebGL particle field), native Canvas 2D (neural net + charts)      |
| **Routing**     | React Router DOM                                                             |
| **Scrolling**   | Locomotive Scroll                                                            |
| **Icons**       | lucide-react, react-icons                                                    |
| **State**       | React Context API (music/menu)                                              |
| **Deployment**  | [Vercel](https://vercel.com)                                                 |
| **Tooling**     | ESLint, TypeScript (strict), custom hooks                                    |

> ℹ️ Animations use the modern **`motion/react`** package (the successor to Framer Motion). There is a single animation library across the whole codebase — one source of truth.

---

## 🏛️ Architecture & Conventions

This project is intentionally structured to be **senior‑level readable**: single source of truth, reusable primitives, and **no copy‑paste duplication**.

### `src/lib` — foundation (framework‑agnostic helpers)
- **`cn.ts`** — tiny `clsx`‑style className combiner.
- **`motion.ts`** — every animation preset (`fadeUp`, `fadeIn`, `scaleIn`, `staggerContainer`, `revealItem`, `viewportOnce`, …). Tweak the site's "feel" in one place and it changes everywhere.

### `src/Ui` — the design system (reusable building blocks)
| Primitive        | What it does |
| ---------------- | ------------ |
| `SectionHeader`  | One configurable header that replaced **7 near‑identical** page headers |
| `GradientText`   | Named gradient text variants (`brand` / `warm` / `animated`) |
| `Badge`          | Glass "pill" with optional pulsing status dot |
| `MagneticButton` | Button that leans toward the cursor (spring physics) |
| `RoleRotator`    | Typewriter that cycles through roles |
| `CountUp`        | Number that counts up when scrolled into view |
| `SpotlightCard`  | Card with a cursor‑following glow |
| `FloatingImage`  | Gently bobbing decorative image |
| `SocialCue`      | Data‑driven social row |
| Hooks            | `useSpotlight`, `useVisible` (pause work off‑screen) |

Both folders expose **barrel exports** (`index.ts`) so imports stay short: `import { SectionHeader, Badge } from "../Ui"`.

### ⚡ Performance patterns used here
- **Motion values, not state**, for high‑frequency events (mouse/scroll) → zero re‑renders per pixel.
- **GPU‑composited transforms** (`scaleX`, `translate`) instead of animating layout props.
- **`useVisible`** pauses the WebGL field & neural‑net canvas when off‑screen or the tab is hidden.
- **rAF‑throttled + `passive`** pointer listeners to avoid layout thrash.

---

## 📁 Project Structure Overview

<pre>
📁 Portfolio/
├── 📄 index.html
├── 📦 public/            # resume, og-image, favicon
└── 📦 src/
    ├── 📄 App.tsx / App.css / index.css
    ├── 📄 main.tsx
    ├── 📁 lib/                     # 🆕 cn() + shared motion presets (single source of truth)
    │   ├── cn.ts
    │   ├── motion.ts
    │   └── index.ts
    ├── 📁 Ui/                      # 🆕 design-system primitives + hooks
    │   ├── SectionHeader.tsx  Badge.tsx  GradientText.tsx
    │   ├── MagneticButton.tsx RoleRotator.tsx CountUp.tsx
    │   ├── SpotlightCard.tsx  FloatingImage.tsx SocialCue.tsx
    │   ├── useSpotlight.ts    useVisible.ts
    │   ├── GradientLine/  InputFields/
    │   └── index.ts
    ├── 📁 components/
    │   ├── 🧠 Backgrounds/         # 🆕 NeuralField (three.js WebGL)
    │   ├── 🤖 AiDataLab/           # 🆕 AI & Data Lab section
    │   │   ├── AiDataLab.tsx
    │   │   ├── NeuralNetworkCanvas.tsx
    │   │   ├── MiniDashboard.tsx
    │   │   └── charts/             # AreaChart, BarChart, RadarChart, RadialGauge (pure SVG)
    │   ├── 👤 About/  💼 Experience/  🎓 Education/  📞 Contactme/
    │   ├── 💼 Projects/  ✨ Testimonials/  🧱 TechStacksMarquee/  🌀 Marquee/
    │   ├── 🌟 Github/  🎵 Music/  🧪 LazyImage/  🖱️ MouseFollower/
    │   ├── 📊 ScrollProgressBar/  🔁 ScrollToTop/  🧭 ScrollHint/  🪄 SmoothScrolling/
    │   ├── 🧵 Header/  🎉 Popups/  📄 Resume/
    ├── 📁 pages/                   # Home, About, Project, Experience, Education, Resume, Contactme, Error404, SlidingMenu, Loader
    ├── 📁 context/  🎵 MusicContext.tsx
    ├── 📁 Data/  📄 projectsData.ts
    ├── 📁 Layout/  Header.tsx  Footer.tsx
    ├── 📁 Routes/  RoutesConfig.tsx
    ├── 📁 apis/  Contactme/
    ├── 📁 types/  hover-effect.d.ts
    └── 📄 vite-env.d.ts
</pre>

---

## ✨ Feature Deep‑Dive

- **Hero (`pages/Home.tsx`)** — layered aurora + animated grid + `NeuralField` WebGL particles, staggered blur‑in headline, `RoleRotator`, `MagneticButton` CTAs, and a stats strip.
- **AI & Data Lab (`components/AiDataLab`)** — a canvas neural network that fires signals input → hidden ×3 → output and lights up near the cursor, a mini analytics dashboard, a capability bento grid, and count‑up stats.
- **Charts (`components/AiDataLab/charts`)** — every chart is hand‑drawn in SVG so you can see exactly how data → pixels works: Catmull‑Rom smoothing, `pathLength` line‑draw, `strokeDashoffset` gauge, polar→cartesian radar.
- **Sections** — About, Projects (with WebGL hover displacement + spotlight), Experience timeline, Education, Testimonials, Resume viewer, and a validated Contact form.

---

## 🚀 Installing & Running

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- npm or yarn

```bash
# 1️⃣ Clone the repository
git clone https://github.com/HemantMedhsia/Portfolio2025.git

# 2️⃣ Navigate to the directory
cd Portfolio2025

# 3️⃣ Install dependencies
npm install    # or yarn install

# 4️⃣ Start the dev server
npm run dev    # or yarn dev

# 🔗 Open in browser
# http://localhost:5173
```

Other scripts:

```bash
npm run build     # type-check (tsc -b) + production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

---

## 🌱 What I Learned Building This

- WebGL & Canvas 2D fundamentals (scenes, buffers, particles, requestAnimationFrame loops)
- Drawing charts from scratch (SVG math) instead of reaching for a library
- Building a small **design system** and killing duplication with reusable primitives
- Real front‑end **performance** techniques: motion values, GPU transforms, off‑screen pausing, event throttling

---

## 📩 Contact & Support

If you have any questions, feedback, or need support, feel free to reach out:

- 📧 Email: [hemantmedhsia@gmail.com](mailto:hemantmedhsia@gmail.com)
- 🐞 Bug Reports: [Create an issue](https://github.com/HemantMedhsia/Portfolio2025/issues)
- ⭐ Suggestions & Features: [Start a discussion](https://github.com/HemantMedhsia/Portfolio2025/discussions)
- 🤝 Want to Contribute? [Fork the repo](https://github.com/HemantMedhsia/Portfolio2025/fork) and submit a PR!

---

> Your support matters! If you liked this project, don't forget to ⭐ star the repository and share it with others.
