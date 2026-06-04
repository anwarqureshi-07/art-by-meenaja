import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "destructive";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "secondary", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans text-xs tracking-widest uppercase transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary:
        "border border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-bg-primary focus:ring-1 focus:ring-accent-gold/50",
      secondary:
        "border border-border-subtle text-text-primary hover:border-text-primary focus:ring-1 focus:ring-text-primary/30",
      ghost:
        "text-text-secondary hover:text-text-primary focus:text-text-primary",
      outline:
        "border border-border-subtle text-text-primary hover:bg-white/10 focus:ring-1 focus:ring-text-primary/30",
      destructive:
        "border border-red-900/50 bg-red-950/30 text-red-400 hover:bg-red-950/50 focus:ring-1 focus:ring-red-500/50",
    };

    const sizes = {
      sm: "px-4 py-2 text-xxs",
      md: "px-6 py-3",
      lg: "px-8 py-4 text-sm",
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
export default Button;
