"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { Tooltip } from "@/components/ui/tooltip"
import { SidebarInsetTopbar } from "@/components/sidebar-app/inset-topbar"
import { useIcons } from "@/lib/icon-context"
import { fontWeights } from "@/lib/font-weight"
import { chapters, parts } from "@/lib/chapters"

export function BookShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  const icons = useIcons()
  const ThemeIcon = icons.moon
  const current = chapters.find((c) => pathname === `/ch/${c.slug}`)

  return (
    <SidebarProvider>
      <Sidebar variant="inset">
        <SidebarHeader>
          <Link href="/" className="px-2 py-1 text-[13px] text-foreground" style={{ fontVariationSettings: fontWeights.semibold }}>
            Learn System Design
          </Link>
        </SidebarHeader>
        <SidebarContent>
          {parts.map((p) => (
            <SidebarGroup key={p}>
              <SidebarGroupLabel>{p}</SidebarGroupLabel>
              <SidebarMenu>
                {chapters.filter((c) => c.part === p).map((c) => (
                  <SidebarMenuItem key={c.slug}>
                    <SidebarMenuButton render={<Link href={`/ch/${c.slug}`} />} isActive={pathname === `/ch/${c.slug}`}>
                      <span className="w-4 shrink-0 font-mono text-[11px] text-muted-foreground">{c.n}</span>
                      <span className="truncate">{c.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarInsetTopbar>
          <span className="truncate text-[12px] text-muted-foreground">
            {current ? `${current.part} · ${current.title}` : "Contents"}
          </span>
          <Tooltip content="Toggle theme (D)" side="bottom">
            <Button
              variant="ghost"
              size="icon-compact"
              aria-label="Toggle theme"
              className="ml-auto mr-1.5 size-7"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            >
              <ThemeIcon />
            </Button>
          </Tooltip>
        </SidebarInsetTopbar>
        <main className="flex flex-1 justify-center px-6 pb-24 pt-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
