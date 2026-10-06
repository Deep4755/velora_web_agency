# Velora Web Agency

A modern, responsive digital agency website built with React, Vite, and Tailwind CSS.

🌐 **Live Site:** [https://veloraweb.co.uk](https://veloraweb.co.uk)

## Tech Stack

- **React 19** — UI library
- **Vite 8** — Build tool & dev server
- **Tailwind CSS 4** — Utility-first styling
- **Framer Motion** — Animations
- **React Router 6** — Client-side routing

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth scroll animations
- Multi-page layout with React Router
- Services, Portfolio, Pricing, About, and Contact pages
- FAQ section
- WhatsApp integration
- SEO-friendly with dynamic page titles

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/KodeByDeep/velora-web-agency.git
cd velora_web_agency
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

Build output goes to the `dist/` folder.

## Deployment

This site is hosted on **Hostinger** at [veloraweb.co.uk](https://veloraweb.co.uk).

To deploy updates:
1. Make your changes
2. Run `npm run build`
3. Commit and push to GitHub
4. Upload the `dist/` folder contents to `public_html` on Hostinger

The `.htaccess` file in `dist/` handles client-side routing for Apache servers.

## Project Structure

```
src/
├── assets/          # Images and static assets
├── components/      # Reusable UI components
├── data/            # Static data (services, portfolio, pricing)
├── hooks/           # Custom React hooks
├── pages/           # Page components
├── App.jsx          # App routes & layout
├── main.jsx         # Entry point
└── index.css        # Global styles
```

## License

All rights reserved © Velora Web Agency
