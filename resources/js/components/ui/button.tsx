import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[10px] text-sm font-medium whitespace-nowrap transition-[background-color,border-color,box-shadow,transform] duration-150 outline-none select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 focus-visible:ring-[3px] focus-visible:ring-brand-accent/55 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        // Primaire: surface pleine, liseré clair en haut pour donner du
        // relief, et un trait vert d'eau qui se révèle au survol.
        default:
          "bg-primary text-primary-foreground shadow-[inset_0_1px_0_0_--theme(--color-white/18%),0_1px_2px_0_--theme(--color-primary/35%)] after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-brand-accent after:opacity-0 after:transition-opacity hover:bg-primary/92 hover:after:opacity-100 active:translate-y-px active:shadow-none",
        // Secondaire: surface sobre qui se teinte au survol, sans ornement.
        secondary:
          "border border-border bg-card text-foreground shadow-xs hover:border-primary/50 hover:bg-accent active:translate-y-px active:shadow-none",
        destructive:
          "bg-destructive text-white shadow-[inset_0_1px_0_0_--theme(--color-white/18%)] hover:bg-destructive/90 focus-visible:ring-destructive/30 active:translate-y-px",
        outline:
          "border border-border bg-transparent hover:border-brand-accent/60 hover:bg-brand-accent/8 active:translate-y-px",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 px-3 text-[13px] has-[>svg]:px-2.5",
        lg: "h-11 px-6 text-[15px] has-[>svg]:px-5",
        icon: "size-9 after:hidden",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
