# SoulChart – Astrologie Integrativă

Site multipage de prezentare pentru **SoulChart** (astrologie natală, karmică, previzională și revoluții solare), construit cu **Next.js App Router**, optimizat pentru performanță (Core Web Vitals), SEO și deploy independent pe domeniu propriu.

---

## Stack Tehnologic

- **Framework:** Next.js 16 (App Router + Turbopack + React Compiler)
- **UI & Stilizare:** React 19, TypeScript, Tailwind CSS v4
- **Fonturi:** `Cormorant Garamond` (titluri) & `Plus Jakarta Sans` (text curent) via `next/font/google` (`latin-ext` pentru diacritice românești)
- **Iconografie:** `lucide-react` + logo vectorial SVG (`BrandLogo`)
- **Componente native moderne:** `<details>` pentru FAQ și `<dialog>` modal pentru Atlasul Planetar (fără librării JS grele de animație sau carusel)

---

## Structura Paginilor (Multipage)

| Rută | Descriere |
|---|---|
| `/` | **Acasă** — Hero editorial, citat Carl Jung, preview servicii, metoda în 3 pași, carduri către Despre/Atlas, testimoniale |
| `/servicii` | **Servicii & Hărți ale Sufletului** — prezentare detaliată a celor 4 tipuri de ședințe, CTA WhatsApp contextual + FAQ |
| `/despre` | **Despre Marilena & Certificări** — povestea personală, 6 certificări/formări, Garanția Calității |
| `/atlas` | **Atlasul Planetar** — ghid interactiv al celor 10 arhetipuri planetare (cu filtre pe categorii și fereastră modală de detalii) |
| `/contact` | **Contact & Programare** — WhatsApp, Email, Facebook, ghid *Ce date să pregătești pentru ședință* + FAQ |
| `/robots.txt` & `/sitemap.xml` | Generate dinamic din `NEXT_PUBLIC_SITE_URL` |

---

## Structura Proiectului

```text
src/
├── app/
│   ├── layout.tsx          # Layout global, fonturi, metadata & JSON-LD (Service + FAQPage)
│   ├── globals.css         # Design tokens (temă luminoasă Ivory / Champagne / Lavandă / Prună)
│   ├── page.tsx            # Pagina principală (/)
│   ├── servicii/page.tsx   # Pagina Servicii
│   ├── despre/page.tsx     # Pagina Despre & Certificări
│   ├── atlas/page.tsx      # Pagina Atlas Planetar
│   ├── contact/page.tsx    # Pagina Contact & Programare
│   ├── robots.ts           # robots.txt dinamic
│   └── sitemap.ts          # sitemap.xml dinamic pentru toate rutele
├── data/
│   ├── site.ts             # Configurare brand, domeniu, telefon WhatsApp, email, social, navigație
│   └── content.ts          # Servicii, metodă, cele 10 planete, certificări, testimoniale, FAQ
└── components/
    ├── BrandLogo.tsx
    ├── Navbar.tsx
    ├── Footer.tsx
    ├── PageHeader.tsx
    ├── PlanetaryAtlasClient.tsx
    ├── FaqList.tsx
    └── WhatsAppCTA.tsx
```

---

## Pornire Locală

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000) în browser.

### Comenzi disponibile

```bash
npm run dev          # Server local de dezvoltare (Turbopack)
npm run lint         # Verificare ESLint
npm run build        # Build de producție standard (Node.js / VPS / Netlify)
npm run build:static # Export static în folderul out/ (Cloudflare Pages / cPanel)
npm run start        # Pornire server producție după npm run build
```

---

## Configurare Domeniu Propriu & Conținut

1. **Domeniu & SEO:** Copiază `.env.example` în `.env.local` și setează domeniul tău final:
   ```env
   NEXT_PUBLIC_SITE_URL=https://domeniul-tau.ro
   ```
   Această variabilă actualizează automat `canonical`, `OpenGraph`, `sitemap.xml` și `robots.txt`.

2. **Editare texte & contact:**
   - Date brand, WhatsApp, email, Facebook, link-uri meniu: `src/data/site.ts`
   - Servicii, planete, certificări, testimoniale, FAQ: `src/data/content.ts`

---

## Deploy (fără Vercel)

Proiectul suportă atât **export static** (recomandat pentru un site de prezentare), cât și **server Node.js**:

- **Cloudflare Pages (recomandat):**
  - Build command: `npm run build:static`
  - Build output directory: `out`
  - Environment variable: `NEXT_PUBLIC_SITE_URL=https://domeniul-tau.ro`
- **Netlify:**
  - Build command: `npm run build:static` (publish directory: `out`) sau `npm run build` cu Next Runtime.
- **Hosting clasic (cPanel / FTP):**
  - Rulează local `NEXT_PUBLIC_SITE_URL=https://domeniul-tau.ro npm run build:static` și încarcă tot conținutul folderului `out/` în `public_html/`.
- **VPS / Server Node.js:**
  - Rulează `npm run build` urmat de `npm run start` (în spatele Nginx / Caddy cu SSL).
