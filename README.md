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
| `src/HomePage.jsx` | The home page: greeting, summary tiles, anime sections, recent activity, sign out |
| `src/jikan.js` | Jikan API client (top anime, this season). No key needed. |
| `src/useAnimeData.js` | Loads the anime lists, with separate loading and error states and retry |
| `src/AnimeSections.jsx` | Top anime row, this-season grid, and the Shuffle pick |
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

## Anime data (Jikan)

The home page loads from [Jikan](https://jikan.moe), an unofficial MyAnimeList API.
It needs no key, but it is rate limited (about 3 requests per second and 60 per minute),
so the page makes only two requests and only when it loads or you press Try again.

If the service is slow or rate limits you, the affected section shows a message and a
Try again button. The rest of the page keeps working.
