import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft, FolderOpen, Puzzle, Wrench, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/common/page-header"

export const metadata: Metadata = {
  title: "문서",
  description: "Next.js 스타터킷 사용 가이드",
}

const STRUCTURE = [
  { path: "app/", desc: "Next.js App Router 페이지" },
  { path: "components/ui/", desc: "shadcn UI 컴포넌트 (21개)" },
  { path: "components/layout/", desc: "Header, Footer, MainLayout" },
  { path: "components/common/", desc: "ThemeToggle, PageHeader, EmptyState, Loading" },
  { path: "hooks/", desc: "useTheme, useMount, useLocalStorage, useMediaQuery" },
  { path: "lib/constants.ts", desc: "사이트명, 네비게이션, 소셜 링크" },
  { path: "lib/format.ts", desc: "날짜·숫자·파일 크기 포맷 유틸" },
  { path: "lib/utils.ts", desc: "cn(), focusRing(), truncate() 등" },
]

const GUIDES = [
  {
    icon: Puzzle,
    title: "새 컴포넌트 추가",
    desc: "shadcn UI 컴포넌트는 npx shadcn@latest add <name> 으로 추가합니다.",
    code: "npx shadcn@latest add table alert toast",
  },
  {
    icon: Wrench,
    title: "사이트 정보 변경",
    desc: "lib/constants.ts에서 SITE_NAME, NAV_LINKS, SOCIAL_LINKS를 수정하세요.",
    code: 'export const SITE_NAME = "내 프로젝트"',
  },
  {
    icon: Layers,
    title: "새 페이지 추가",
    desc: "app/ 하위에 폴더와 page.tsx를 만들면 자동으로 라우트가 생성됩니다.",
    code: "app/dashboard/page.tsx → /dashboard",
  },
]

export default function DocsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" className="gap-1.5" asChild>
          <Link href="/">
            <ArrowLeft className="size-3.5" /> 홈으로
          </Link>
        </Button>
      </div>

      <PageHeader
        title="문서"
        description="Next.js 스타터킷 구조와 사용 방법 가이드"
      >
        <Badge variant="secondary">v0.1.0</Badge>
      </PageHeader>

      <Separator />

      {/* 프로젝트 구조 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FolderOpen className="size-4 text-muted-foreground" />
          <h2 className="text-base font-semibold">프로젝트 구조</h2>
        </div>
        <Card>
          <CardContent className="pt-4">
            <ul className="divide-y">
              {STRUCTURE.map((item) => (
                <li key={item.path} className="flex items-baseline gap-4 py-2.5">
                  <code className="min-w-[200px] text-xs font-mono text-muted-foreground">
                    {item.path}
                  </code>
                  <span className="text-sm">{item.desc}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* 사용 가이드 */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold">시작하기</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {GUIDES.map((guide) => (
            <Card key={guide.title}>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-md bg-muted">
                    <guide.icon className="size-3.5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-sm">{guide.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardDescription>{guide.desc}</CardDescription>
                <code className="block rounded bg-muted px-2 py-1.5 text-xs font-mono">
                  {guide.code}
                </code>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* 환경변수 */}
      <section className="space-y-4">
        <h2 className="text-base font-semibold">환경변수</h2>
        <Card>
          <CardContent className="pt-4">
            <p className="mb-3 text-sm text-muted-foreground">
              루트의 <code className="font-mono text-xs">.env.local.example</code>을 복사해 설정하세요.
            </p>
            <code className="block rounded bg-muted px-3 py-2 text-xs font-mono">
              NEXT_PUBLIC_SITE_URL=http://localhost:3000
            </code>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
