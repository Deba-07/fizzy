# Fizzy 🥤

**Live Demo:** [fizzy-soda.vercel.app](https://fizzy-seven.vercel.app/)

A modern, animated soda brand landing page built with **Next.js 16**, **React Three Fiber**, and **GSAP**. Features immersive 3D soda can animations, scroll-driven interactions, and a clean professional design.

---

## ✨ Features

- **3D Soda Cans** — Real-time WebGL rendering with `@react-three/fiber` and `@react-three/drei`
- **Scroll Animations** — GSAP ScrollTrigger-driven scene transitions across all sections
- **5 Flavors** — Black Cherry, Grape, Lemon Lime, Strawberry Lemonade, Watermelon Crush
- **Interactive Carousel** — Flavor switcher with spinning can animation and color transitions
- **Sky Dive Section** — Falling can with word-by-word 3D text animation
- **Alternating Text** — Sticky 3D can with scroll-synced reading sections
- **Responsive Design** — Mobile-first layout using Tailwind CSS v4
- **Custom Font** — Alpino variable font (100–900 weight range)
- **E-Commerce** — Shop page with flavor picker, delivery address form, and Razorpay payment

---

## 🛠 Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS v4 |
| 3D | Three.js, React Three Fiber, Drei |
| Animations | GSAP 3 + ScrollTrigger + `@gsap/react` |
| State | Zustand |
| Payments | Razorpay |
| Language | TypeScript 5 |
| Font | Alpino Variable (local) |

---

## 📁 Project Structure

```
fizzy/
├── app/
│   ├── layout.tsx          # Root layout — font, header, canvas, footer
│   ├── page.tsx            # Landing page (all sections composed here)
│   ├── globals.css         # Tailwind base + font theme token
│   └── api/
│       ├── create-order/   # POST — Razorpay order creation (server-side)
│       └── verify-payment/ # POST — HMAC signature verification
├── components/
│   ├── common/
│   │   ├── Bounded.tsx     # Generic section wrapper with max-width
│   │   ├── Button.tsx      # Reusable CTA button
│   │   ├── CircleText.tsx  # Animated circular SVG text
│   │   ├── FizziLogo.tsx   # Brand SVG logo
│   │   ├── FloatingCan.tsx # Floating animation wrapper for SodaCan
│   │   ├── Footer.tsx      # Site footer
│   │   ├── Header.tsx      # Site header / nav
│   │   ├── SodaCan.tsx     # 3D GLTF soda can with flavor textures
│   │   ├── TextSplitter.tsx# Splits text for per-word animations
│   │   └── ViewCanvas.tsx  # Shared Three.js canvas (fixed, full-screen)
│   └── sections/
│       ├── hero/           # Hero section with 5-can arrangement + GSAP intro
│       ├── sky-dive/       # Scroll-pinned falling can with 3D word reveal
│       ├── carousel/       # Flavor carousel with wavy background circles
│       └── alternating-text/ # Sticky can + scrolling text blocks
├── hooks/
│   ├── useMediaQuery.ts    # SSR-safe responsive breakpoint hook
│   └── useStore.ts         # Zustand hydration helper
├── public/
│   ├── fonts/              # Alpino-Variable.woff / .woff2
│   ├── hdrs/               # HDR environment maps (lobby, field)
│   ├── labels/             # Flavor label textures (PNG)
│   ├── models/             # Soda-can.gltf + binary
│   └── thumbnails/         # Static hero image thumbnails
└── store/
    └── cartStore.ts        # Zustand cart — flavor quantities + total
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create `.env.local` in the project root:

```env
# Get yours at https://dashboard.razorpay.com/app/keys
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret_here
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🌐 Deployment

Deploy to [Vercel](https://vercel.com) with zero configuration:

```bash
npx vercel
```


## 📄 License

MIT
