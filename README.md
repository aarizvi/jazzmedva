# Jazz Medical Aesthetics website

Public site for [jazzmedva.com](https://jazzmedva.com): Sarah Rizvi, PA,
in-office and concierge at-home aesthetics in Stafford, VA.

Hand-written HTML/CSS/JS in `website/`, no framework, no build step (same
pattern as clubhouseos-web). Quarto was retired in November 2026; old URLs
301-redirect to the new ones via `netlify.toml`.

## Layout

```
website/
  index.html                 home
  treatments/<slug>/         one folder per treatment
  payment-plans/             Cherry full-page widget
  about/  contact/  404.html
  assets/site.css site.js    shared styles + mobile menu/reveal
  assets/cherry-floating.js  Cherry "Pay over time" button (all pages but /payment-plans/)
  brand/ images/             logo, social card, photos
marketing/flyer/             print flyer + cards (bash render.sh)
netlify.toml                 publish dir, redirects, security headers
```

Header and footer are repeated in each page; when you change one, change all.

## Key links

- Booking (Aesthetic Record): https://diklw.myaestheticrecord.com/online-booking
- Cherry application: https://pay.withcherry.com/jazz-medical-aesthetics

## Preview and deploy

```bash
cd website && python3 -m http.server 8888      # http://localhost:8888
```

Netlify auto-builds are **off**; merging does not deploy. From a clean `main`:

```bash
netlify deploy --dir=website --site 60e51394-5318-4eae-b2d2-bdbf8fd21b36          # draft URL
netlify deploy --dir=website --site 60e51394-5318-4eae-b2d2-bdbf8fd21b36 --prod   # live
```

Never commit bank statements or patient data. This repo is public.
