# EXITO CREATORS — Official Business Website

> **Tagline:** Create. collaborate. succeed.  
> **Company:** Exito Creator Solutions (`exitocreator@gmail.com`)  
> **Location:** Coimbatore, Tamil Nadu, India  

## Tech Stack
- **Framework:** React 19 + Vite + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM (includes custom 404 page)

## Project Structure
```text
├── public/
│   └── logo.jpg                 # EXITO CREATORS brand logo
├── src/
│   ├── components/
│   │   ├── About.tsx            # Who we are, What we do, Mission, Vision
│   │   ├── Contact.tsx          # Validated enquiry form + FormSubmit AJAX + WhatsApp
│   │   ├── FloatingActions.tsx  # Floating WhatsApp & Back-to-top buttons
│   │   ├── Footer.tsx           # Brand summary, quick links, services, contacts
│   │   ├── Hero.tsx             # Hero section + animated counters
│   │   ├── LoadingScreen.tsx    # Brand reveal loader
│   │   ├── Navbar.tsx           # Sticky glassmorphic navbar + mobile drawer
│   │   ├── NotFound.tsx         # 404 page
│   │   ├── Portfolio.tsx        # Filterable portfolio + Project detail modal
│   │   ├── Process.tsx          # 6-step visual working process timeline
│   │   ├── Services.tsx         # Interactive service cards
│   │   ├── Testimonials.tsx     # Clearly labeled sample testimonials
│   │   └── WhyChooseUs.tsx      # 6 core value pillars
│   ├── data/
│   │   └── siteData.ts          # Editable stats, services, projects, & contact info
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── index.html                   # SEO meta tags & Google Fonts
```

## Editing Content
All business figures, services, portfolio projects, and contact details are centralized in `src/data/siteData.ts`:
- Update `STATS` as new projects and clients are completed.
- Add new objects to `SERVICES` to automatically render new service cards and dropdown options.
- Replace `Sample Showcase` entries in `PROJECTS` with real client case studies as they launch.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deployment Instructions
### Option 1: Vercel (Recommended)
1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com).
3. Framework preset: **Vite** | Build command: `npm run build` | Output directory: `dist`.
4. Add a `vercel.json` rewrite if using nested routes (optional for single-page + 404).

### Option 2: Netlify
1. Connect your GitHub repository in Netlify.
2. Build command: `npm run build` | Publish directory: `dist`.

## Contact Form Email Activation
The contact form sends enquiries directly to `exitocreator@gmail.com` via FormSubmit (`https://formsubmit.co/ajax/exitocreator@gmail.com`). On the very first live submission, FormSubmit will send a one-time activation email to `exitocreator@gmail.com`—click **Activate Form** once and all future enquiries will arrive automatically.
