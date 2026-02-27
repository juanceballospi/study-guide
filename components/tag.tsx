import { Color } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  color?: Color;
}

export function Tag({ children, color = "slate" }: TagProps) {
  const colors = {
    slate: "bg-slate-200 text-slate-800",
    sky: "bg-sky-200 text-sky-800",
    indigo: "bg-indigo-200 text-indigo-800",
    emerald: "bg-emerald-200 text-emerald-800",
    rose: "bg-rose-200 text-rose-800",
    gray: "bg-gray-200 text-gray-800",
  }
  return (
    <span className={cn(colors[color], "inline-flex items-center justify-center px-1.5 py-0.5 rounded-sm font-semibold text-sm")}>  
      {children}
    </span>
  );
}   