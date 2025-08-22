import css from "./index.module.css";
import React from "react";

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  full?: boolean;
  size?: "sm" | "md" | "lg";
};

export function Button({ children, full, size="md", className = "", ...rest }: BtnProps) {
  return (
    <button className={`${css.root} ${css[size]} ${full ? css.full : ""} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function SecondaryButton(props: BtnProps) {
  return <Button {...props} className={`${props.className ?? ""} ${css.secondary}`} />;
}

export function OutlineButton(props: BtnProps) {
  return <Button {...props} className={`${props.className ?? ""} ${css.outline}`} />;
}
