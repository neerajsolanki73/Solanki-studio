<<<<<<< HEAD
# SOLANKI Studio

Website for a premium interior design and architecture studio, with a budget calculator, a 3D room, consultation booking, a client portal and an admin dashboard.

React 19, Vite 8, Tailwind CSS 4, React Router 7, Framer Motion, React Hook Form, Zod, Three.js (React Three Fiber) and Lucide icons.

## Run it

Needs Node 20.19 or newer.

```bash
npm install
npm run dev       # development server on http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Demo logins

| Role | Email | Password | Opens |
| --- | --- | --- | --- |
| Admin | `admin@solanki.demo` | `Admin#2026` | `/admin` |
| Client | `client@solanki.demo` | `Client#2026` | `/account` |

The login page fills either one in with a click. Visitors can also register their own client account.

## This is a front-end demo

There is no server. Everything a visitor or an admin saves goes into `localStorage` of that one browser.

- **Nobody else sees it.** A booking made on a phone does not appear in the admin dashboard on your laptop, and two visitors can request the same time.
- **The login protects nothing.** It controls which screens are shown. Anyone with access to the browser can read or change the data, and the demo passwords are in the code.
- **Reset demo data** on the admin overview restores the sample content in the current browser.

To connect a server, replace the functions in `db` in `src/utils/store.js` and `login`, `register` and `logout` in `src/context/AuthContext.jsx`. Roles must then be checked on the server too.

## Settings

Copy `.env.example` to `.env`, then restart the development server or build again.

| Variable | Effect |
| --- | --- |
| `VITE_FORM_ENDPOINT` | Inquiries and bookings are also sent as a JSON POST to this URL. Empty: they stay in the browser |
| `VITE_GOOGLE_MAPS_EMBED_URL` | Shows a real Google map on the contact page. Empty: a drawing with a link to Google Maps |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/site.js` | Contact details, WhatsApp number, social links, navigation, and the `sampleContent` switch |
| `src/data/pricing.js` | Calculator rates, packages and the comparison table, in US dollars |
| `src/data/projects.js` | Portfolio and its categories |
| `src/data/services.js`, `testimonials.js`, `studio.js` | Services, reviews, team, process, figures, questions |
| `src/data/seeds.js` | Demo accounts and the sample records in the dashboards |
| `src/data/alt.js`, `images.json` | Alternative text and sizes of every photo |
| `src/utils/` | Storage, calculator, form rules, consultation hours, formatting |
| `src/components/` | Components by area: `common`, `layout`, `home`, `projects`, `services`, `calculator`, `booking`, `dashboard` |
| `src/pages/`, `src/routes/` | One file per page, each loaded on demand, and the route list |
| `src/index.css` | Colors, fonts, type scale and the dark theme |
| `archive/v1-src/` | The two earlier versions of the site. Not part of the build; safe to delete |

Consultation hours are in `src/utils/schedule.js`. The calculator's formula is in `src/utils/estimate.js`.

## Change the content

**In the browser:** log in as admin to add, edit, hide or delete projects, services and testimonials. This changes the current browser only.

**For everyone:** edit the files in `src/data/` and build again. A browser that already holds changed demo data keeps it until you use Reset demo data.

To add photos, list them in `scripts/fetch-images.mjs` and run `npm run images`. For your own files, save each as `public/images/<name>-640.webp`, `-1280.webp` and `-2000.webp`, add its original width and height to `src/data/images.json`, and describe it in `src/data/alt.js`.

## Deploy

Upload `dist/` to any static host. Addresses such as `/projects/nocturne` need a fallback to `index.html`. This is already set up for Netlify (`public/_redirects`) and Vercel (`vercel.json`).

`three` stays on 0.181 on purpose: newer versions print deprecation warnings with the current React Three Fiber.

## Before using it for a real studio

- Replace the fictional content: studio, team, projects, prices, figures and reviews. Reviews and ratings show a "sample" note until you set `sampleContent` to `false` in `src/data/site.js`. Do that only once they are real.
- Set your own email, phone and address. The WhatsApp number is a placeholder that reaches nobody, and the social links open each network's home page.
- Have the privacy policy and terms checked. They are sample text.
- Use your own photography. Photos come from Unsplash under the [Unsplash License](https://unsplash.com/license). They show other designers' work, and the portraits show people unconnected to the studio. `room-render` is rendered from this site's own 3D room.
- Connect a server with real authentication before storing any client data.
=======
# Solanki-studio
>>>>>>> main
