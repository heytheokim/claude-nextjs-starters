"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface NavLink {
  label: string
  href: string
}

interface NavLinksProps {
  links: readonly NavLink[]
}

export function NavLinks({ links }: NavLinksProps) {
  const pathname = usePathname()

  return (
    <ul className="flex items-center gap-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-muted hover:text-foreground",
              pathname === link.href
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground"
            )}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
