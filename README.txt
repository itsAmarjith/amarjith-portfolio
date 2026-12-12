# Amarjith A Portfolio

## Run locally
Open this folder in VS Code and use the Live Server extension, or run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Deploy to Netlify
This is a static HTML/CSS/JavaScript site; no build command is needed. The included
`netlify.toml` publishes the project root.

1. Push this folder to a Git provider and import the repository in Netlify, or drag
   and drop the folder's contents at `https://app.netlify.com/drop`.
2. Set the Netlify site name to `amarjith-a-portfolio` in **Site configuration >
   General > Change site name**. The resulting address will be
   `https://amarjith-a-portfolio.netlify.app` if the name is available.
3. After deployment, open **Forms** in Netlify and confirm form detection is enabled.
   If you enable it after the first deploy, redeploy the site.
4. Submit a test inquiry and verify it appears in Netlify Forms.

The contact form is configured for Netlify Forms. It will not send messages when opened as a local file. The site is a static portfolio; the Django event-management website is presented as a featured project case study, not as a running Django backend inside this static site.

## Before publishing
- Add actual project screenshots and repository/demo URLs.
- Confirm all project descriptions against your final implementation.
- Add a PDF copy of the resume if you want visitors to download it.

## Portrait image
Your original portrait is displayed in full color inside a white circular frame over the darkened full-width `assets/hero-workspace-background.png` hero image. Keep the `assets` folder beside `index.html` when deploying.
