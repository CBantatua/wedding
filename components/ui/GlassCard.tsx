import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "accent";
}

export function GlassCard({ children, className, variant = "default" }: GlassCardProps) {
  return (
    <div
      className={cn(
        variant === "default" ? "glass-card" : "glass-card-accent",
        "rounded-xl p-6 md:p-8",
        className
      )}
    >
      {children}
    </div>
  );
}
