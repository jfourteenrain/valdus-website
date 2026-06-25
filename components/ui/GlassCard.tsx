import { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export default function GlassCard({
  children,
  className = "",
}: GlassCardProps) {
  return (
    <div
      className={`
        border border-white/10
        bg-white/[0.03]
        backdrop-blur-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-red-500/50
        hover:bg-red-500/[0.04]
        hover:shadow-[0_0_35px_rgba(239,68,68,0.20)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}