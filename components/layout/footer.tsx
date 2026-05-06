import Link from "next/link"
import { ExternalLink } from "lucide-react"
import { SITE_NAME, SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold">{SITE_NAME}</p>
            <p className="text-xs text-muted-foreground">
              Next.js + TypeScript + Tailwind CSS + shadcn UI
            </p>
          </div>
          <nav>
            <ul className="flex flex-wrap gap-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {year} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1"
            >
              GitHub <ExternalLink className="size-3" />
            </Link>
            <Link
              href={SOCIAL_LINKS.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground flex items-center gap-1"
            >
              Twitter <ExternalLink className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
