"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { heroIcons } from "@/lib/icons-hero"
import type { IconName } from "@/lib/icon-context"

type Props = {
  href: string
  children: React.ReactNode
  variant?: "primary" | "secondary" | "tertiary" | "ghost"
  icon?: IconName
  trailingIcon?: IconName
  external?: boolean
  className?: string
}

/** Fluid Button rendered as a link. Icons go by name so server pages can use it. */
export function LinkButton({ href, children, variant = "secondary", icon, trailingIcon, external, className }: Props) {
  return (
    <Button
      variant={variant}
      size="default"
      className={className}
      leadingIcon={icon ? heroIcons[icon] : undefined}
      trailingIcon={trailingIcon ? heroIcons[trailingIcon] : undefined}
      render={external ? <a href={href} target="_blank" rel="noreferrer" /> : <Link href={href} />}
    >
      {children}
    </Button>
  )
}
