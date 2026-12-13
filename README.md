# Portfolio

**Live site:** https://my-portfolio-3zzl.vercel.app

The personal site of Alrasheed Adil, Full Stack Developer and AWS Certified Solutions Architect – Associate.
It has an introduction, what I bring, selected projects (led by [Loyalty Wallet Platform](https://github.com/Alrasheed-Adil/loyalty-wallet-platform)), skills, experience and a contact form, with light and dark modes.

## Tech stack

React, Tailwind CSS, Framer Motion, React Icons. The contact form posts to an n8n webhook that forwards messages by email.

## Editing the content

All text lives in [`src/data.js`](src/data.js): profile, stats, projects, experience and skills. The components only lay it out.

## Run locally

```bash
npm install
npm start          # http://localhost:3000
npm run build      # production build, deployed by Vercel on every push to main
```
