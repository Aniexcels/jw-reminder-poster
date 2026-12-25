# A Gentle Reminder — Poster Template

A small Next.js app for creating a personalized 4:5 social-media poster. Visitors upload a photo, adjust its zoom and horizontal position, preview the poster, and download a high-resolution PNG.

## Features
- Image upload (JPG, PNG, WEBP)
- Live poster preview
- Photo zoom and horizontal positioning
- Download as a 1200 × 1500 PNG
- Browser-only image processing: photos are not sent to an API or stored on a server
- Responsive layout for mobile and desktop

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected framework as **Next.js** and the default build settings.
4. Click **Deploy**.

No environment variables or backend services are required.

## Customize the message

The poster text is drawn in `app/page.tsx` inside `drawPoster()`. Update the strings in that function to change the headline, body copy, or signature. The canvas dimensions are `W = 1200` and `H = 1500`.
