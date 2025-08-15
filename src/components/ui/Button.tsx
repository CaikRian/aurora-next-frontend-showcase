import { clsx } from "clsx";
import React from "react";

type Variant = "primary" | "secondary" | "outline";

export function Button({
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      className={clsx(
        "px-4 py-2 rounded-2xl transition",
        variant === "primary" && "bg-brand text-black hover:bg-brand-600",
        variant === "secondary" && "bg-white/10 text-white hover:bg-white/20",
        variant === "outline" && "border border-white/20 hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}
