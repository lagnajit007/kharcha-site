import * as Slot from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";
const variants = cva("btn", {
  variants: {
    variant: { primary: "primary", secondary: "secondary", dark: "on-dark" },
    size: { sm: "small", lg: "large" },
  },
  defaultVariants: { variant: "primary", size: "lg" },
});
export function Button({
  href,
  loading,
  variant,
  size,
  className,
  children,
  asChild,
  ...props
}) {
  const Tag = asChild ? Slot.Root : href ? "a" : "button";
  return (
    <Tag
      href={loading ? undefined : href}
      aria-busy={loading || undefined}
      disabled={loading}
      className={twMerge(clsx(variants({ variant, size }), className))}
      {...props}
    >
      {loading ? "Loading…" : children}
    </Tag>
  );
}
