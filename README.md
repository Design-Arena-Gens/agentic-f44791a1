# Agentic Human Illustration

A minimal Next.js single-page site that draws a stylized person using semantic HTML and handcrafted CSS. The layout pairs a short description in Russian with a vibrant illustration composed entirely from gradients, soft shadows, and geometric shapes.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to see the illustration in development mode. Run `npm run build` to produce the production bundle.

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles and the illustration itself
│   ├── layout.tsx       # Root layout with shared metadata
│   └── page.tsx         # Main page containing the figure markup
├── next.config.mjs      # Next.js configuration
├── package.json         # Scripts and dependencies
├── tsconfig.json        # TypeScript configuration
└── README.md            # This file
```

## Scripts

- `npm run dev` – start the development server
- `npm run build` – create an optimized production build
- `npm run start` – serve the production build locally
- `npm run lint` – run Next.js lint checks

## Deployment

The project is ready to deploy on Vercel. After running `npm run build`, use:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-f44791a1
```

Once the deployment finishes, verify the production URL:

```bash
curl https://agentic-f44791a1.vercel.app
```
