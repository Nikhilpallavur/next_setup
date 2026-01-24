import clsx from "clsx";
import { ElementType, ReactNode } from "react";

type TextVariant =
  | "heading"
  | "subheading"
  | "body"
  | "caption";

export type TextProps<T extends ElementType = "p"> = {
  as?: T;
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
};

export function Text<T extends ElementType = "p">({
  as,
  variant = "body",
  children,
  className,
}: TextProps<T>) {
  const Component = as || "span";

  const variants: Record<TextVariant, string> = {
    heading: "text-header-medium text-text",
    subheading: "text-header-small text-text-secondary",
    body: "text-content-text-normal text-text",
    caption: "text-content-text-very-small text-text-secondary",
  };

  return (
    <Component className={clsx(variants[variant], className)}>
      {children}
    </Component>
  );
}
