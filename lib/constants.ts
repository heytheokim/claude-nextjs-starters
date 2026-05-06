export const SITE_NAME = "Next.js Starter"

export const SITE_DESCRIPTION =
  "Next.js v15 + TypeScript + Tailwind CSS v4 + shadcn UI로 구성된 모던 웹 스타터킷"

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"

export const NAV_LINKS = [
  { label: "홈", href: "/" },
] as const

export const SOCIAL_LINKS = {
  github: "https://github.com/",
  twitter: "https://twitter.com/",
} as const
