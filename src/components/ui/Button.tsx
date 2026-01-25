"use client";

import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

/* ---------- Shared types ---------- */

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";
type HoverAnimation = "scale" | "underline" | "none";

/* ---------- Button (real <button>) ---------- */

type ButtonAsButton = {
  as?: "button";
  onClick?: () => void;
  disabled?: boolean;
};

/* ---------- Link (<a>) ---------- */

type ButtonAsLink = {
  as: "link";
  href: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
};

/* ---------- Base props ---------- */

type BaseButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  hoverAnimation?: HoverAnimation;
  className?: string;
};

/* ---------- Final union ---------- */

export type ButtonProps = BaseButtonProps &
  (ButtonAsButton | ButtonAsLink);

/* ---------- Component ---------- */

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    hoverAnimation = "scale",
    className,
  } = props;

  const base =
    "inline-flex items-center justify-center rounded-card-radius font-medium transition-all duration-200 focus:outline-none";

 const variants: Record<ButtonVariant, string> = {
  primary: "bg-(--button-bg-primary) text-(--button-text-primary) shadow-btn-shadow",
  secondary: "bg-(--button-bg-secondary) text-(--button-text-secondary)",
  ghost: "bg-transparent text-(--text-primary)",
};
  const sizes: Record<ButtonSize, string> = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const hover: Record<HoverAnimation, string> = {
    scale: "hover:scale-[1.03]",
    underline: "hover:underline",
    none: "",
  };

  const classes = clsx(
    base,
    variants[variant],
    sizes[size],
    hover[hoverAnimation],
    className
  );

  /* ---------- Link ---------- */
  if (props.as === "link") {
    const { href, target, rel } = props;

    return (
      <Link
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  /* ---------- Button ---------- */
  const { onClick, disabled } = props;

  return (
    <button
      className={clsx(
        classes,
        disabled && "pointer-events-none opacity-50"
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
