import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "../Layout";
import { Link, LinkProps } from "react-router";

interface BaseProps {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

type GlowButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const GlowButton = forwardRef<HTMLButtonElement, GlowButtonProps>(
  ({ className, variant = "primary", size = "md", fullWidth, children, ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-cyan-500/50";
    
    const variants = {
      primary: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.5)] border border-white/10",
      secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/5",
      outline: "bg-transparent text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]",
      ghost: "bg-transparent text-slate-300 hover:text-white hover:bg-white/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], fullWidth && "w-full", className)}
        {...props}
      >
        {variant === "primary" && (
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </button>
    );
  }
);
GlowButton.displayName = "GlowButton";

type GlowLinkProps = BaseProps & LinkProps;

export const GlowLink = forwardRef<HTMLAnchorElement, GlowLinkProps>(
  ({ className, variant = "primary", size = "md", fullWidth, children, ...props }, ref) => {
    
    const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl overflow-hidden group focus:outline-none focus:ring-2 focus:ring-cyan-500/50";
    
    const variants = {
      primary: "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.5)] border border-white/10",
      secondary: "bg-white/10 text-white hover:bg-white/20 border border-white/5",
      outline: "bg-transparent text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/10 hover:shadow-[0_0_20px_-5px_rgba(6,182,212,0.3)]",
      ghost: "bg-transparent text-slate-300 hover:text-white hover:bg-white/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-sm",
      lg: "px-8 py-4 text-base",
    };

    return (
      <Link
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], fullWidth && "w-full", className)}
        {...props}
      >
        {variant === "primary" && (
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Link>
    );
  }
);
GlowLink.displayName = "GlowLink";
