import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '404 - Page Not Found | VietDev',
  description: 'The page you are looking for does not exist or has been moved.',
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div aria-hidden className="pointer-events-none absolute inset-0 line-grid" />
      <div className="relative max-w-lg text-center">
        <p className="eyebrow mb-6">Error 404</p>
        <h1 className="mb-5 text-5xl text-foreground md:text-6xl" style={{ letterSpacing: '-0.04em' }}>
          Page not found
        </h1>
        <p className="mb-10 text-base leading-relaxed text-muted-foreground">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 active:scale-[0.98]"
          >
            Return to Home
          </Link>
          <Link
            href="/blogs"
            className="inline-flex h-11 items-center justify-center rounded-md border border-border px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent active:scale-[0.98]"
          >
            Browse Blogs
          </Link>
        </div>
      </div>
    </div>
  )
}
