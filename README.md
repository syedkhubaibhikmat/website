# AgencyName - Modern Software Agency Website

A modern, responsive website for a software agency built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design**: Optimized for all devices
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Built with Next.js for optimal search engine performance
- **Fast Loading**: Optimized for performance
- **Reusable Components**: Modular component architecture
- **Service Pages**: Detailed service offerings
- **Portfolio Showcase**: Project gallery with case studies
- **Pricing Plans**: Clear pricing structure
- **Contact Form**: Functional contact form
- **Blog Ready**: Structure for content management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Geist (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
app/
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
├── blog/
│   └── page.tsx
├── contact/
│   └── page.tsx
├── portfolio/
│   └── page.tsx
├── pricing/
│   └── page.tsx
├── services/
│   └── page.tsx
├── layout.tsx
├── page.tsx
└── globals.css
```

## Build

To build for production:

```bash
npm run build
```

## Deployment

This project is optimized for deployment on Vercel, but can be deployed to any platform supporting Next.js.

## Customization

- Update company information in `app/components/Header.tsx` and `app/components/Footer.tsx`
- Modify content in respective page files
- Adjust styling in component files or `app/globals.css`
- For admin-manageable content, consider integrating with a CMS like Sanity or Strapi

## License

This project is private and proprietary.
