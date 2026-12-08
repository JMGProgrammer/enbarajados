import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly children: ReactNode;
}

/** Botón base del shell compartido. Sin estilos propios: los aporta Tailwind en el consumidor. */
export function Button({ children, ...props }: ButtonProps) {
  return <button type="button" {...props}>{children}</button>;
}
