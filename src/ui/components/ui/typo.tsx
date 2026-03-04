import { cva, type VariantProps } from "class-variance-authority";
import { createElement, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const typoVariants = cva("font-sans", {
  variants: {
    variant: {
      base: "text-base leading-7",
      h1: "font-extrabold text-5xl leading-[3rem] tracking-[-0.012rem]",
      h2: "font-semibold text-3xl tracking-[-0.0075rem]",
      h3: "font-semibold text-2xl tracking-[-0.006rem]",
      h4: "font-semibold text-xl tracking-[-0.005rem]",
      blockquote: "text-base italic border-l border-border pl-8",
      lead: "text-xl",
      large: "font-semibold text-lg",
      small: "font-medium text-sm leading-4",
      subtle: "text-xs text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "base",
  },
});

const variantComponents: string[] = ["blockquote", "h1", "h2", "h3", "h4"];

type Props = VariantProps<typeof typoVariants> &
  HTMLAttributes<HTMLElementTagNameMap[keyof HTMLElementTagNameMap]> & {
    as?: keyof HTMLElementTagNameMap;
    [key: string]: any;
  };

export function Typo({
  as = "p",
  variant,
  className,
  children,
  ...props
}: Props) {
  return createElement(
    variant && variantComponents.includes(variant) ? variant : as,
    {
      className: cn(typoVariants({ variant }), className),
      ...props,
    },
    children,
  );
}
