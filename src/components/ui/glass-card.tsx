import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

export function GlassCard({ className, children, hoverEffect = false, ...props }: GlassCardProps) {
    return (
        <div
            className={cn(
                "glass-card rounded-[var(--radius)] p-6 transition-all duration-300",
                hoverEffect && "hover:bg-white/10 hover:shadow-2xl hover:-translate-y-1 hover:border-white/20",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
