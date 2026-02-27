import { Color } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TitleProps {
  title: string;
  color?: Color;
  className?: string;
}

export function Title({ title, color = "slate", className }: TitleProps) {
  const colors = {
    sky: "text-sky-900",
    indigo: "text-indigo-900",
    slate: "text-slate-900",
    emerald: "text-emerald-900",
    rose: "text-rose-900",
    gray: "text-gray-900",
  };
  return (
    <h1
      className={cn(
        colors[color],
        "scroll-m-20 text-center text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-balance mb-2",
        className,
      )}
    >
      {title}
    </h1>
  );
}
