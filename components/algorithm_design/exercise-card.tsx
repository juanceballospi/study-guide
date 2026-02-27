"use client";

import { Color } from "@/lib/types";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState, ReactNode } from "react";

interface ExerciseCardProps {
  title: string;
  description: ReactNode; // <-- 1. Cambiamos de string a ReactNode
  solution: string;
  color?: Color;
}

export function ExerciseCard({
  title,
  description,
  solution,
  color = "gray",
}: ExerciseCardProps) {
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 shadow-sm transition-all hover:shadow-md">
      <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>

      {/* 2. Cambiamos <p> por <div> para permitir HTML rico por dentro */}
      <div className="text-slate-700 mb-4 text-justify">{description}</div>

      <button
        onClick={() => setShowSolution(!showSolution)}
        className="flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-800 transition-colors mb-4 bg-sky-50 px-4 py-2 rounded-lg"
      >
        {showSolution ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
        {showSolution ? "Ocultar resultado" : "Mostrar resultado"}
      </button>

      {showSolution && (
        <div className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm border border-slate-700 animate-in fade-in slide-in-from-top-2 duration-300">
          <pre>
            <code>{solution}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
