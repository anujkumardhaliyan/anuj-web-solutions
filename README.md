# Anuj Web Solutions – Portfolio

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- npm
- VS Code (optional)

## 1. Install and run
Open this folder in VS Code. In the terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## 2. Personalise before publishing
Open `src/App.jsx` and replace:
- `WHATSAPP_NUMBER = "91XXXXXXXXXX"` with your WhatsApp number (country code + number, no `+`, spaces or dashes).
- `EMAIL` if you want another contact email.
- `LINKEDIN` with your actual LinkedIn profile URL.
- Project descriptions/links with only work you have actually built. The business website and AI assistant cards are labelled concepts; do not present them as completed client work unless you build them.
- Starting prices and service scope to match your actual offer.

## 3. Test production build
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## 4. Deploy to Netlify
1. Push this project to a GitHub repository.
2. Sign in at https://app.netlify.com/ and choose Add new project > Import an existing project.
3. Connect GitHub and select the repository.
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy. Netlify will provide a public URL.

Alternative: deploy with Netlify CLI:
```bash
npm install -g netlify-cli
netlify login
netlify deploy
netlify deploy --prod
```
When prompted, use `dist` as the publish directory after running `npm run build`.

## 5. Push to GitHub
With the GitHub repository connected as `origin`, run in this project folder:
```bash
git add .
git commit -m "Build Anuj Web Solutions portfolio"
git push -u origin main
```
If `origin` is not configured yet, add it once with `git remote add origin <repository-url>`.

## Contact form note
The form intentionally creates a WhatsApp message rather than silently storing data. It needs a valid WhatsApp number in `WHATSAPP_NUMBER`. The visitor's email is included in the prefilled WhatsApp message. Test it on a phone and desktop before publishing.

## Pricing note
Prices are editable example starting prices, not guaranteed market rates. Confirm scope, timeline, revisions, hosting/domain costs and payment milestones in writing before accepting work.
