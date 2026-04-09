# Chopa — Official site

**Text. Order. Eat. That’s it.**

Stack: Next.js 14 (App Router), Tailwind CSS, deploy on Vercel.

## Run locally

```bash
cd chopa
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Fonts

- **Headlines:** Fraunces via `next/font` as a stand-in for custom Chopa serif. Replace in `app/layout.tsx` with a local font when assets are ready.
- **Body:** DM Sans.

## Brand colours (Tailwind)

- `earth` — `#0F0A05`
- `terracotta` — `#C44B2B`
- `amber` — `#E8A832`
- `sand` — `#F5E6C8`

## Lead form

`components/LeadForm.tsx` posts to `#` — wire to your API or Vercel serverless route when ready (`data-chopa-form="restaurant-lead"` for analytics hooks).
