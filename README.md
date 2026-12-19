# Green KK Food Zone

Static QR menu: Menu, Feedback and About pages. No build step, no backend.

## Edit
- **Menu, prices, ingredients, hours, motto, TikTok, map:** `menu.js`
- **Photos:** overwrite files in `images/` with the same name (`shiro.jpg`, `cafe.jpg`...). 4:3, ~480x360, under 60 KB (cafe.jpg 16:9).
- Ingredients, opening hours, motto, TikTok link and map location are placeholders: confirm them with the cafe.
- Map: set `mapQuery` to the cafe's exact "lat,lng" (right-click the spot in Google Maps) for a precise pin.

## Feedback form
Works in demo mode now (answers saved only in the visitor's browser). To receive real answers set `feedbackEndpoint` in `menu.js` to any endpoint that accepts a JSON POST:
- Formspree / Web3Forms: create a free form and paste its URL (no code).
- Cloudflare Worker that forwards to a Telegram bot or Supabase (fits your usual stack).

## Deploy
Push this folder to GitHub > Settings > Pages (branch `main`, root). Or drag it into Netlify / Cloudflare Pages. Then make a QR code of the URL.
