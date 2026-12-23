# Login page (Liquid Glass)

A sign-in page built with `@glass-hq/liquid-glass` (React 19) and styled to Apple's
motion, materials, and typography guidance.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

Demo account: `demo@example.com` / `password123`

## Where things are

| File | What it does |
| --- | --- |
| `src/LoginPage.jsx` | Picks the glass card, or a solid card if WebGL2 is missing or reduced transparency is requested |
| `src/LoginForm.jsx` | The form: inline validation, password reveal, keep-signed-in switch, busy and error states |
| `src/auth.js` | **Replace the body of `signIn()` with your real sign-in request.** |
| `src/App.jsx` | Backdrop orbs. Glass needs color and texture behind it to look like glass. |
| `src/styles.css` | Typography, colors, focus rings, reduced-motion rules |

## Notes

- The text color follows `useGlassTone()`, so it stays readable as the glass
  over the backdrop changes between light and dark.
- Glass needs WebGL2 and `OffscreenCanvas` (Safari 17.5+, Chrome 123+, Firefox 128+).
  Other browsers get the solid card.
- Motion follows `prefers-reduced-motion`. Reduced transparency swaps the glass for the solid card.
