# Portfolio

**Live site:** https://my-portfolio-3zzl.vercel.app

The personal site of Elrasheed Adil, Full Stack Developer and AWS Certified Solutions Architect – Associate.
It has an introduction, what I bring, selected projects (led by [Loyalty Wallet Platform](https://github.com/Alrasheed-Adil/loyalty-wallet-platform)), skills, experience and a contact form, with light and dark modes.

## Tech stack

React and Tailwind CSS, with Bricolage Grotesque and IBM Plex Mono, and brand logos from React Icons. The contact form posts to an n8n webhook that forwards messages by email.

The design is built around a ledger: green accounting-pad paper and navy ink, with one animated journal entry in the hero that balances to zero. Colours live as CSS variables in `src/index.css`, so the light and dark themes share the same class names.

## Editing the content

All text lives in [`src/data.js`](src/data.js): profile, stats, projects, experience and skills. The components only lay it out.

## Run locally

```bash
npm install
npm start          # http://localhost:3000
npm run build      # production build, deployed by Vercel on every push to main
```
