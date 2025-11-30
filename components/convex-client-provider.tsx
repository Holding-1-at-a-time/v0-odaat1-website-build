"use client"

import { ConvexProvider, ConvexReactClient } from "convex/react"
import type { ReactNode } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL

let convex: ConvexReactClient | null = null
if (convexUrl) {
  convex = new ConvexReactClient(convexUrl)
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  if (!convex) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Alert className="max-w-2xl border-amber-500/50 bg-amber-500/10">
          <AlertCircle className="h-5 w-5 text-amber-500" />
          <AlertTitle className="text-lg font-semibold mb-2">Convex Database Setup Required</AlertTitle>
          <AlertDescription className="space-y-4 text-sm">
            <p>To run this application, you need to set up Convex. Follow these steps:</p>

            <div className="bg-background/50 p-4 rounded-md space-y-2 font-mono text-xs">
              <p className="text-muted-foreground"># Step 1: Install Convex CLI</p>
              <p>npm install -g convex</p>

              <p className="text-muted-foreground mt-3"># Step 2: Initialize Convex</p>
              <p>npx convex dev</p>

              <p className="text-muted-foreground mt-3"># Step 3: Add environment variable</p>
              <p>NEXT_PUBLIC_CONVEX_URL=your-deployment-url</p>
            </div>

            <div className="flex flex-col gap-2">
              <p className="font-medium">Quick Setup Options:</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>
                  Add the <code className="text-xs bg-background px-1 py-0.5 rounded">NEXT_PUBLIC_CONVEX_URL</code> in
                  the Vars section of the sidebar
                </li>
                <li>
                  Or follow the detailed guide in{" "}
                  <code className="text-xs bg-background px-1 py-0.5 rounded">CONVEX_SETUP.md</code>
                </li>
              </ul>
            </div>

            <Button asChild className="w-full sm:w-auto">
              <a
                href="https://docs.convex.dev/quickstart/nextjs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                View Convex Documentation
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return <ConvexProvider client={convex}>{children}</ConvexProvider>
}
