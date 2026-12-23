# Login and home page (Liquid Glass)

A sign-in page and a home page built with `@glass-hq/liquid-glass` (React 19).
Signing in opens the home page. Sign out returns to the login page.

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
| `src/App.jsx` | Switches between login and home (simple state, no router) |
| `src/LoginPage.jsx` | Wraps the login form in a glass or solid surface |
| `src/LoginForm.jsx` | The form: inline validation, password reveal, keep-signed-in switch, busy and error states |
| `src/HomePage.jsx` | The home page: greeting, summary tiles, recent activity, sign out. Placeholder data. |
| `src/Surface.jsx` | Shared `Surface` and `ActionButton`: glass when available, solid otherwise |
| `src/glass.js` | Checks for WebGL2 and reduced transparency |
| `src/auth.js` | **Replace the body of `signIn()` with your real sign-in request.** |
| `src/styles.css` | Typography, colors, focus rings, reduced-motion rules |

## Notes

- Text color follows the glass behind it, so it stays readable in light and dark modes.
- Glass needs WebGL2 and `OffscreenCanvas` (Safari 17.5+, Chrome 123+, Firefox 128+).
  Other browsers get solid surfaces with the same layout.
- Motion follows `prefers-reduced-motion`. Reduced transparency swaps the glass for solid surfaces.
- The home page's stats, recent activity, and greeting use placeholder data.
