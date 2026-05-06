import Link from "next/link"
import { NAV_LINKS, SITE_NAME } from "@/lib/constants"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { NavLinks } from "./nav-links"
import { MobileMenu } from "./mobile-menu"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight transition-opacity hover:opacity-80"
          >
            {SITE_NAME}
          </Link>
          <nav className="hidden md:flex">
            <NavLinks links={NAV_LINKS} />
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <div className="md:hidden">
            <MobileMenu links={NAV_LINKS} />
          </div>
        </div>
      </div>
    </header>
  )
}
