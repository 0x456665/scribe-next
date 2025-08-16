import type React from "react"
import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
}

export function Section({ children, className, ...props }: SectionProps) {
  return (
    <section className={cn("py-16 px-4", className)} {...props}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  )
}
