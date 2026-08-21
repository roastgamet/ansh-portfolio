# Portfolio Website

React + TypeScript + Tailwind CSS + Framer Motion + Lucide icons.

## Run it

```
npm install
npm run dev
```

Build for production:

```
npm run build
```

## Things to edit before launch

- **Your name**: search-replace `Alex Rivera` (Navbar.tsx, Footer.tsx, index.html `<title>`).
- **Profile photo**: `src/components/About.tsx` — swap the placeholder square for a real `<img>`.
- **Projects**: `src/data/projects.ts` — "Things I've Built" section.
- **Demos**: `src/data/demos.ts` — the four demos link to their internal routes in `src/DemoRoutes.tsx`.
- **Pricing**: `src/components/Pricing.tsx` — swap the ₹ placeholder numbers.
- **Contact channels**: `src/components/Contact.tsx` — `contactChannels` array (WhatsApp/Email/Instagram/Discord).
- **Contact form backend**: the form currently simulates a submit. Wire `handleSubmit` in `Contact.tsx` to a real endpoint (Formspree, Resend, your own API, etc).
- **Preview art**: hero/work/demo cards use `MiniSite.tsx` — small CSS-drawn layouts instead of fake screenshots, so nothing here is invented. Swap in real screenshots once you have live demos, by replacing `<MiniSite />` with an `<img>`.

## Structure

```
src/
  components/   one component per section, all reusable
  data/         demos.ts, projects.ts — edit content here, not in components
  index.css     design tokens live in tailwind.config.js
```
