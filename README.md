# Raju Goruva: portfolio
Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Run (Node.js 18.17 or newer)
    npm install
    npm run dev                 # http://localhost:3000
    npm run build && npm start  # production

## Personalise
- Photo: save it as `public/profile.jpg` (portrait, about 800x1000), then rebuild.
- Text, skills, projects: `src/data/portfolio.ts`
- Resume: replace `public/assets/resume/Raju_Goruva_Resume.pdf` (it is public, including any phone number in it).

## Deploy (Vercel)
Push to GitHub, import the repository at vercel.com, and set `NEXT_PUBLIC_SITE_URL` to your site address.

The contact form opens the visitor's email app; no server or API key is needed.
