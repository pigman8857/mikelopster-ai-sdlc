import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "white";
};

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return <button className={`ds-button-${variant} cursor-pointer hover:shadow-(--shadow-raised) ${className}`} {...props} />;
}
