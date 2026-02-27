import { Color } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ChevronRightIcon } from "lucide-react";

interface SubHeadlineProps {
  id?: string;
  title: string;
  color?: Color;
  icon?: boolean;
}

export function SubHeadline({
  id,
  title,
  color = "gray",
  icon = true,
}: SubHeadlineProps) {
  const colors = {
    sky: "text-sky-600",
    indigo: "text-indigo-600",
    slate: "text-slate-600",
    emerald: "text-emerald-600",
    rose: "text-rose-600",
    gray: "text-gray-600",
  };

  return (
    <h4
      id={id}
      className="scroll-m-20 text-xl font-semibold tracking-tight flex items-center gap-1 text-slate-800"
    >
      {icon && <ChevronRightIcon className={cn("size-4", colors[color])} />}
      {title}
    </h4>
  );
}
