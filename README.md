# One Detail At A Time LLC - Auto Detailing Website

Professional auto detailing website for One Detail At A Time LLC, serving San Antonio, TX and surrounding areas.

## Features

- **Topic Cluster SEO Architecture**: Pillar pages with cluster pages for comprehensive SEO coverage
- **Local SEO Optimized**: Schema.org markup, NAP consistency, service area targeting
- **Convex Database**: Real-time booking and review management
- **Dark Mode**: Professional dark theme with teal (#00ae98) primary color
- **Mobile-First Design**: Responsive layout optimized for all devices
- **Next.js 16**: Latest features including React Server Components
- **TypeScript**: Fully typed for reliability and maintainability

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Database**: Convex
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Language**: TypeScript (strict mode)
- **Package Manager**: pnpm
- **Deployment**: Vercel
- **Analytics**: Vercel Analytics

## Project Structure

\`\`\`
app/
├── (marketing)/          # Marketing pages (home, about, contact)
├── services/            # Service pillar and cluster pages
│   ├── auto-detailing/
│   ├── ceramic-coating/
│   ├── paint-correction/
│   └── ...
├── booking/            # Booking system
├── reviews/            # Reviews page
├── layout.tsx          # Root layout with SEO
├── sitemap.ts          # Dynamic sitemap generation
└── robots.ts           # Robots.txt configuration

components/
├── ui/                 # shadcn/ui components
├── header.tsx          # Global navigation
├── footer.tsx          # Footer with NAP
├── booking-form.tsx    # Booking form
├── review-form.tsx     # Review submission
└── ...

convex/
├── schema.ts           # Database schema
├── pillarPages.ts      # Service pillar queries
├── clusterPages.ts     # Cluster page queries
├── bookings.ts         # Booking mutations/queries
└── reviews.ts          # Review mutations/queries
\`\`\`

## SEO Strategy

### Topic Clusters

Each service has:
- **Pillar Page**: Main service page (e.g., `/services/ceramic-coating`)
- **Cluster Pages**: Subtopic pages linking back to pillar (e.g., `/services/ceramic-coating/what-is-ceramic-coating`)

This creates a hub-and-spoke structure that establishes topical authority.

### Local SEO

- **Schema.org Markup**: Organization, LocalBusiness, Service schemas
- **NAP Consistency**: Business name, address, phone on every page
- **Service Areas**: Targeting Stone Oak, Alamo Heights, and 6+ San Antonio neighborhoods
- **Location Keywords**: "San Antonio", neighborhood names in titles/content
- **Google Business Profile Integration**: Reviews and schema markup

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm
- Convex account
- Vercel account (for deployment)

### Installation

1. Clone the repository
2. Install dependencies:
   \`\`\`bash
   pnpm install
   \`\`\`

3. Set up Convex:
   \`\`\`bash
   pnpm convex dev
   \`\`\`

4. Create `.env.local`:
   \`\`\`
   NEXT_PUBLIC_CONVEX_URL=your_convex_deployment_url
   \`\`\`

5. Run development server:
   \`\`\`bash
   pnpm dev
   \`\`\`

### Deployment

Deploy to Vercel with one click or:

\`\`\`bash
vercel --prod
\`\`\`

Make sure to:
1. Connect Convex integration in Vercel dashboard
2. Add environment variables
3. Connect custom domain (odaat1.com)

## Content Management

### Adding Services

1. Update `lib/constants.ts` with new service
2. Create pillar page in `app/services/[service-slug]/page.tsx`
3. Add cluster pages in `app/services/[service-slug]/[cluster-slug]/page.tsx`
4. Update sitemap.ts

### Managing Bookings

Bookings are stored in Convex and can be accessed via the Convex dashboard.

### Managing Reviews

Reviews are submitted via the website and stored in Convex. They can be moderated in the Convex dashboard.

## Performance

- **Core Web Vitals**: Optimized for mobile-first experience
- **Image Optimization**: Next.js Image component with proper sizing
- **Code Splitting**: Automatic with Next.js App Router
- **Streaming**: React Server Components with Suspense

## License

Copyright 2025 One Detail At A Time LLC. All rights reserved.

## Contact

**One Detail At A Time LLC**
- Phone: (726) 207-1007
- Email: rromerojr1@gmail.com
- Address: 11692 Bricken Circle, San Antonio, TX 78233
- Website: https://odaat1.com
