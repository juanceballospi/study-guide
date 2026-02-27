import { Color } from "@/lib/types";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface SubtitleProps {
  id?: string;
  title: string;
  icon?: LucideIcon;
  color?: Color;
}
export function Subtitle({
  id,
  title,
  icon: Icon,
  color = "gray",
}: SubtitleProps) {
  const colors = {
    sky: {
      icon: "text-sky-600",
      figure: "bg-sky-200",
    },
    indigo: {
      icon: "text-indigo-600",
      figure: "bg-indigo-200",
    },
    slate: {
      icon: "text-slate-600",
      figure: "bg-slate-200",
    },
    emerald: {
      icon: "text-emerald-600",
      figure: "bg-emerald-200",
    },
    rose: {
      icon: "text-rose-600",
      figure: "bg-rose-200",
    },
    gray: {
      icon: "text-gray-600",
      figure: "bg-gray-200",
    },
  };

  return (
    <h2
      id={id}
      className="scroll-m-20 border-b pb-2 text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight first:mt-0 flex items-center gap-2 text-slate-800"
    >
      {Icon && (
        <span
          className={cn(
            "h-8 w-8 rounded-md flex items-center justify-center",
            colors[color].figure,
          )}
        >
          <Icon className={cn("size-4", colors[color].icon)} />
        </span>
      )}
      {title}
    </h2>
  );
}
