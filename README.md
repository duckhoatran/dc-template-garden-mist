# Garden Mist — Template

A soft sage + ivory bilingual (English + Vietnamese) template.
Perfect for **garden weddings, outdoor celebrations, and spring parties**.

- Works on any static host: GitHub Pages, Netlify, Cloudflare Pages, Tiiny, Neocities — even from `file://`.
- No build step, no dependencies.
- Comes with sample garden photos (Pexels) — replace them with your own in `config.js`.

## Files

| File | What it is |
|---|---|
| `index.html` | Page structure |
| `style.css` | Garden theme (sage + ivory) |
| `app.js` | Shared engine (don't edit) |
| `config.js` | ⭐ **Edit this** — event info, colors, language, photos |

## Make it yours (5 minutes)

1. Open **`config.js`**.
2. Edit the text inside quotes:
   - `event.couple` → your names / event title
   - `event.date` / `event.time` / `event.venueName` / `event.venueAddress`
   - `event.heroImage` / `event.galleryImages` → your photos (or keep the samples)
   - `rsvp.zalo` / `rsvp.whatsapp` / `rsvp.email`
   - `rsvp.formUrl` → Google Form link to enable the RSVP form
3. Save. Open `index.html` to preview.

## Features

- **Add to calendar** — Google / Outlook / .ics buttons (on by default; `calendar: true`)
- Add a **countdown** by setting `countdown: true`
- Enable **wishes/guestbook** by filling `wishes.formUrl`

## Changing colors

Edit the `theme` block in `config.js` (hex colors). Garden defaults to sage + ivory — swap `secondary` for a soft blush to change the feel.

## Publish
