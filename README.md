# Karuturi Sri Mani Krishna – Portfolio

React + TypeScript + Tailwind CSS (Vite).

## 1. Add your two files (required)
Copy them into the `public` folder with these exact names:
- `public/mkphoto.jpeg`  -> your profile photo
- `public/resume.pdf`    -> your resume

Check in the browser: http://localhost:5173/mkphoto.jpeg and http://localhost:5173/resume.pdf

## 2. Run
Install Node.js 18+ (nodejs.org). Keep the project in a short path with no spaces, e.g. C:\dev\portfolio

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production build -> dist/

## 3. Deploy
Upload `dist/` to Netlify / Vercel / GitHub Pages. Afterwards set the full URL of
your photo in `og:image` and `twitter:image` inside `index.html`.

## Edit content
All text and links live in `src/data/portfolio.ts`.
