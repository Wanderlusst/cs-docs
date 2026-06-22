import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "~/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/25 text-white",
  secondary: "bg-slate-700 hover:bg-slate-600 hover:shadow-md text-text-primary",
  ghost:
    "bg-transparent border border-slate-600 hover:bg-surface hover:border-slate-500 text-text-primary",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-3 font-medium transition-all duration-200 ease-out",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);

Button.displayName = "Button";
