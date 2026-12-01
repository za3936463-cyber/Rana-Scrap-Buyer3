# Rana Scrap Buyer Dammam

Unified full-stack Next.js + MongoDB application ready for direct deployment on **Vercel**.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env.local` from `.env.example`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/rana_scrap_buyer_dammam
   NEXT_PUBLIC_SITE_URL=https://ranascrapbuyerdammam.com
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build & run production server:
   ```bash
   npm run build
   npm start
   ```

## Deploying to Vercel

1. Upload all project files (excluding `node_modules` and `.next`) to your GitHub repository root.
2. Import the repository in **Vercel** (Framework Preset: **Next.js**, Root Directory: `.`).
3. Add `MONGODB_URI` in Vercel **Project Settings → Environment Variables**.
4. Click **Deploy**.
