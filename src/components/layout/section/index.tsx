"use client";

import { ReactNode, ElementType } from "react";
import clsx from "clsx";
import { PADDING } from "@/styles/common";


type SectionProps = {
  children: ReactNode;
  as?: ElementType;
  container?: boolean;
  align?: "left" | "center" | "right";
  background?: "none" | "primary" | "secondary" | "muted";
  className?: string;
  containerClassName?: string;
};

export function Section({
  children,
  as = "section",
  container = true,
  align = "left",
  background = "none",
  className,
  containerClassName,
}: SectionProps) {
  const Component = as;
  return (
    <Component
      className={clsx(
        {
          "bg-bg text-text": background === "none",
          "bg-accent text-text": background === "primary",
          "bg-bg-secondary text-text": background === "secondary",
          "bg-card text-text": background === "muted",
        },
        // PADDING.appVerticalPadding,
        PADDING.appHorizontalPadding,
        className
      )}
    >
      {container ? (
        <div
          className={clsx(
            "mx-auto",
            {
              "max-w-full": "full",
            },
            {
              "text-left": align === "left",
              "text-center": align === "center",
              "text-right": align === "right",
            },
            containerClassName
          )}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </Component>
  );
}
