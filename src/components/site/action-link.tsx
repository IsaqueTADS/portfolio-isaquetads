"use client"

import type { ComponentProps } from "react"
import type { VariantProps } from "class-variance-authority"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ActionLinkProps = ComponentProps<"a"> &
  Pick<VariantProps<typeof buttonVariants>, "variant">

export function ActionLink({
  className,
  variant = "default",
  href,
  ...props
}: ActionLinkProps) {
  const isExternal = href?.startsWith("http") || href?.endsWith(".pdf")

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        buttonVariants({ variant }),
        "h-11 gap-2 rounded-full px-5 text-sm font-semibold",
        variant === "outline" &&
          "border-border bg-transparent hover:bg-muted hover:text-paper",
        className
      )}
      {...props}
    />
  )
}
