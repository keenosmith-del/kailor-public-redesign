import type { ComponentPropsWithoutRef } from "react";

import "./Button.css";

type ButtonProps = {
  variant?: "primary" | "secondary" | "inverse";
} & (
  | (ComponentPropsWithoutRef<"a"> & {
      href: string;
    })
  | (ComponentPropsWithoutRef<"button"> & {
      href?: never;
    })
);

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `button button--${variant} ${className}`.trim();

  if (props.href !== undefined) {
    return <a {...props} className={classes} />;
  }

  return <button type="button" {...props} className={classes} />;
}
