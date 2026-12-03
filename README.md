<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/53059dd5-4ee1-4443-910e-2942cc3bf6ba

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Production and Google Search Console

Run `npm run build`, then `npm start` for the Express server. For Netlify, publish
`dist` using `npm run build` as the build command. The build generates page HTML,
`sitemap.xml`, `robots.txt`, and the Netlify routing rules together. Set
`SITE_URL` at build time if the production domain changes.

After deployment, submit `sitemap.xml` in the Search Console property for the
production domain. Use URL Inspection to test a public page and its canonical
URL. Article links are discovered through Góc kiến thức. The app loads
published articles there at runtime.
