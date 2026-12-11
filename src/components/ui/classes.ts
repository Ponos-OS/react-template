import { cva } from "class-variance-authority";

export const buttonClass = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent text-canvas hover:bg-accent-strong",
        secondary: "border border-line-strong bg-transparent text-ink hover:bg-surface-raised",
        ghost: "text-ink-muted hover:bg-surface-raised hover:text-ink",
        danger: "border border-negative/50 text-negative hover:bg-negative/10",
        destructive: "bg-negative text-canvas hover:bg-negative/80",
      },
      size: {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-sm",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);
