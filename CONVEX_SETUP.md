# Convex Setup Instructions

This project uses Convex as the backend database. Follow these steps to set it up:

## Initial Setup

### 1. Install Convex CLI (if not already installed)

\`\`\`bash
npm install -g convex
\`\`\`

### 2. Login to Convex

\`\`\`bash
npx convex login
\`\`\`

This will open your browser to authenticate with Convex.

### 3. Initialize Convex Project

\`\`\`bash
npx convex dev
\`\`\`

This command will:
- Create a new Convex project (or link to an existing one)
- Generate the `convex/_generated` files with proper TypeScript types
- Start the Convex development server
- Watch for changes to your Convex functions

### 4. Set Environment Variable

After running `npx convex dev`, you'll receive a deployment URL. Add it to your environment variables:

**For local development**, create `.env.local`:
\`\`\`
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
\`\`\`

**For Vercel deployment**, add the environment variable in:
- Vercel Dashboard → Your Project → Settings → Environment Variables
- Or use the Convex integration in Vercel (recommended)

## Vercel Deployment with Convex

### Option 1: Use Convex Integration (Recommended)

1. Go to your Vercel project dashboard
2. Navigate to Integrations
3. Search for "Convex" and install it
4. Follow the prompts to connect your Convex project
5. The integration will automatically set up environment variables

### Option 2: Manual Setup

1. Run `npx convex deploy` to create a production deployment
2. Copy the production deployment URL
3. Add `NEXT_PUBLIC_CONVEX_URL` to your Vercel environment variables
4. Set it for Production, Preview, and Development environments

## Database Schema

The database schema is defined in `convex/schema.ts` and includes:

- **pillarPages**: Main service pages
- **clusterPages**: Subtopic pages linked to pillar pages
- **bookings**: Customer booking requests
- **reviews**: Customer reviews and testimonials
- **serviceAreas**: Service coverage areas in San Antonio

## Convex Functions

All Convex functions are in the `convex/` directory:

- `convex/pillarPages.ts`: Queries for service pillar pages
- `convex/clusterPages.ts`: Queries for cluster pages
- `convex/bookings.ts`: Mutations and queries for bookings
- `convex/reviews.ts`: Mutations and queries for reviews

## Development Workflow

1. Start Convex dev server: `npx convex dev`
2. In another terminal, start Next.js: `pnpm dev`
3. Make changes to Convex functions in `convex/` directory
4. Changes are automatically deployed to your dev environment

## Troubleshooting

### Import Errors

If you see import errors for `convex/_generated/api`, make sure:
1. You've run `npx convex dev` at least once
2. The Convex dev server is running
3. The generated files exist in `convex/_generated/`

### Environment Variable Issues

If Convex queries fail:
1. Check that `NEXT_PUBLIC_CONVEX_URL` is set correctly
2. Verify the URL starts with `https://` and ends with `.convex.cloud`
3. Restart your Next.js dev server after adding the variable

### Database Not Working

1. Ensure Convex dev server is running: `npx convex dev`
2. Check the Convex dashboard at https://dashboard.convex.dev
3. Verify your schema is deployed: `npx convex deploy`

## Seeding Data

To add initial data to your database, you can:

1. Use the Convex dashboard to manually add documents
2. Create a seed script in `convex/seed.ts`
3. Run mutations from your Next.js app

Example seed script:

\`\`\`typescript
// convex/seed.ts
import { mutation } from "./_generated/server";

export const seedReviews = mutation({
  handler: async (ctx) => {
    await ctx.db.insert("reviews", {
      customerName: "John Doe",
      rating: 5,
      comment: "Excellent service!",
      location: "Stone Oak, San Antonio",
      verified: true,
      createdAt: Date.now()
    });
  }
});
\`\`\`

Then call it once from your app or the Convex dashboard.

## Resources

- [Convex Documentation](https://docs.convex.dev)
- [Convex + Next.js Guide](https://docs.convex.dev/quickstart/nextjs)
- [Convex Dashboard](https://dashboard.convex.dev)
