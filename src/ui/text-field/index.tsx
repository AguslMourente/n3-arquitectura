import css from "./index.module.css";
import React from "react";
type Props = React.InputHTMLAttributes<HTMLInputElement>;
export function TextField(props: Props) { return <input className={css.root} {...props} />; }
