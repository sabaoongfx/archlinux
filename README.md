# Arch Linux Website Redesign

A modern, responsive redesign of the Arch Linux website built with Next.js, React, TypeScript, and Tailwind CSS.

**Live Demo:** [arch-redesign.vercel.app](https://arch-redesign.vercel.app)

## Demo

![Demo](recordings/demo.gif)

## Screenshots

### Home

![Home Page](screenshots/home.png)

### Packages

![Packages Page](screenshots/packages.png)

### Download

![Download Page](screenshots/download.png)

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI:** React, Tailwind CSS
- **Deployment:** Vercel

## Getting Started

```bash
# Clone the repository
git clone https://github.com/sabaoongfx/archlinux.git
cd arch-redesign

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Home page
│   ├── download/         # Download page
│   └── packages/         # Package search page
├── components/
│   ├── layout/           # Header, Footer
│   ├── home/             # Homepage sections
│   ├── download/         # Download page components
│   └── packages/         # Search form, package table
└── ...
```

## Credits

Built by [sabaoon.dev](https://sabaoon.dev)
