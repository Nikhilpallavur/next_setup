import clsx from "clsx";
import { ReactNode } from "react";

export type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-card text-text rounded-card-radius shadow-card p-6",
        className
      )}
    >
      {children}
    </div>
  );
}
