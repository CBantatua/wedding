import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none ring-offset-background",
        {
          "bg-accent text-primary hover:bg-accent/90": variant === "primary",
          "bg-white text-primary hover:bg-gray-100": variant === "secondary",
          "border border-accent text-accent hover:bg-accent/10": variant === "outline",
          "hover:bg-accent/10 text-accent": variant === "ghost",
          "h-9 px-4 text-sm": size === "sm",
          "h-11 px-8 py-2 text-base": size === "md",
          "h-14 px-10 text-lg": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}
