import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
}

export function SectionTitle({ title, subtitle, className, align = "center" }: SectionTitleProps) {
  return (
    <div className={cn("flex flex-col gap-3", {
      "items-start text-left": align === "left",
      "items-center text-center": align === "center",
      "items-end text-right": align === "right",
    }, className)}>
      {subtitle && (
        <span className="font-accent text-3xl text-accent md:text-4xl">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl tracking-widest uppercase md:text-5xl text-white">
        {title}
      </h2>
      <div className="w-24 h-[1px] bg-accent/50 mt-2" />
    </div>
  );
}
