import Link from "next/link"
import {
  Zap,
  Layers,
  Palette,
  Code2,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { PageHeader } from "@/components/common/page-header"
import { EmptyState } from "@/components/common/empty-state"
import { LoadingCard, LoadingSpinner } from "@/components/common/loading"

const TECH_STACK = [
  { name: "Next.js 16", desc: "App Router + React 19", icon: "▲" },
  { name: "TypeScript", desc: "Strict mode", icon: "TS" },
  { name: "Tailwind v4", desc: "CSS 변수 기반", icon: "🎨" },
  { name: "shadcn UI", desc: "radix-nova 스타일", icon: "◉" },
  { name: "Lucide React", desc: "아이콘 라이브러리", icon: "✦" },
]

const FEATURES = [
  {
    icon: Zap,
    title: "즉시 시작",
    desc: "설정 없이 바로 개발 시작. 필요한 모든 것이 준비되어 있습니다.",
  },
  {
    icon: Palette,
    title: "다크 모드",
    desc: "FOUC 없는 완벽한 라이트/다크 모드 지원. CSS 변수 기반 디자인 시스템.",
  },
  {
    icon: Layers,
    title: "컴포넌트 라이브러리",
    desc: "21개 shadcn UI 컴포넌트 + 공통 레이아웃 컴포넌트 포함.",
  },
  {
    icon: Code2,
    title: "개발자 경험",
    desc: "TypeScript strict, 유틸 훅, 포맷 함수 등 생산성 도구 포함.",
  },
]

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-20 px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center">
        <Badge variant="secondary" className="gap-1.5">
          <CheckCircle2 className="size-3.5" />
          Next.js 16 · TypeScript · Tailwind v4
        </Badge>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          빠르게 시작하는 모던 웹 스타터킷
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Next.js App Router, shadcn UI, Tailwind CSS v4로 구성된 프로덕션 수준의
          스타터 템플릿. 복잡한 설정 없이 바로 개발을 시작하세요.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="gap-2" asChild>
            <Link href="/docs">
              시작하기 <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="gap-2" asChild>
            <Link href="https://github.com/" target="_blank">
              <ExternalLink className="size-4" /> GitHub
            </Link>
          </Button>
        </div>
      </section>

      <Separator />

      {/* 기술 스택 */}
      <section className="space-y-6">
        <PageHeader
          title="기술 스택"
          description="검증된 최신 기술로 구성된 스택"
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {TECH_STACK.map((tech) => (
            <Card key={tech.name} className="text-center">
              <CardContent className="flex flex-col items-center gap-2 pt-6">
                <span className="text-2xl">{tech.icon}</span>
                <p className="text-sm font-medium">{tech.name}</p>
                <p className="text-xs text-muted-foreground">{tech.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 주요 기능 */}
      <section className="space-y-6">
        <PageHeader title="주요 기능" description="스타터킷에 포함된 것들" />
        <div className="grid gap-4 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                    <feature.icon className="size-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.desc}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* 컴포넌트 쇼케이스 */}
      <section className="space-y-6">
        <PageHeader
          title="컴포넌트 쇼케이스"
          description="포함된 UI 컴포넌트 미리보기"
        />
        <Tabs defaultValue="buttons">
          <TabsList>
            <TabsTrigger value="buttons">버튼</TabsTrigger>
            <TabsTrigger value="form">폼</TabsTrigger>
            <TabsTrigger value="feedback">피드백</TabsTrigger>
            <TabsTrigger value="theme">테마</TabsTrigger>
          </TabsList>

          <TabsContent value="buttons" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">버튼 Variants</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="form" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">폼 컴포넌트</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">이메일</Label>
                  <Input id="email" type="email" placeholder="name@example.com" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="name">이름</Label>
                  <Input id="name" placeholder="홍길동" />
                </div>
                <div className="flex gap-2">
                  <Badge>Primary</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="feedback" className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Avatar</p>
                <div className="flex gap-2">
                  <Avatar>
                    <AvatarFallback>AB</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>CD</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Loading</p>
                <div className="flex items-center gap-3">
                  <LoadingSpinner size="sm" />
                  <LoadingSpinner size="md" />
                  <LoadingSpinner size="lg" />
                </div>
              </div>
            </div>
            <EmptyState
              title="데이터가 없습니다"
              description="새 항목을 추가하여 시작하세요."
              action={<Button size="sm">추가하기</Button>}
            />
            <LoadingCard />
          </TabsContent>

          <TabsContent value="theme" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">테마 토글</CardTitle>
                <CardDescription>
                  FOUC 없이 라이트/다크 모드 전환. localStorage에 선택이 저장됩니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-4">
                <ThemeToggle />
                <p className="text-sm text-muted-foreground">
                  우측 상단 또는 이 버튼으로 테마를 전환하세요
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  )
}
