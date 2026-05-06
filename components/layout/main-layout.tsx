import { type ReactNode } from "react"
import { Header } from "./header"
import { Footer } from "./footer"

interface MainLayoutProps {
  children: ReactNode
  showFooter?: boolean
}

export function MainLayout({ children, showFooter = true }: MainLayoutProps) {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">{children}</main>
      {showFooter && <Footer />}
    </>
  )
}
