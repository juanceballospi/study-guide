import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Color, Course } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Title } from "./title";
import { Button } from "./ui/button";
import { ArrowLeftIcon } from "lucide-react";

interface CourseHeaderProps {
  course: Course;
  color?: Color;
}

export function CourseHeader({ course, color = "gray" }: CourseHeaderProps) {
  const colors = {
    sky: "bg-sky-700 shadow-sky-900",
    indigo: "bg-indigo-700 shadow-indigo-900",
    slate: "bg-slate-700 shadow-slate-900",
    emerald: "bg-emerald-700 shadow-emerald-900",
    rose: "bg-rose-700 shadow-rose-900",
    gray: "bg-gray-700 shadow-gray-900",
  };

  return (
    <header
      className={cn(
        colors[color],
        "rounded-xl min-h-32 sm:h-48 flex flex-col justify-end items-start px-5 sm:px-10 py-4 shadow-sm",
      )}
    >
      <div className="flex flex-col items-start">
        <Badge>
          {course.year}-{course.semester}
        </Badge>
        <Title title={`${course.name} [${course.code}]`} />
      </div>
    </header>
  );
}
