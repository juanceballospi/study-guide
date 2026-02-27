"use client";

import { Color, TestObj } from "@/lib/types";
import { TrophyIcon } from "lucide-react";
import { Subtitle } from "../subtitle";
import { TestCard } from "./test-card";

interface TestsContentProps {
  tests: TestObj[];
  color?: Color;
}

export function TestsContent({ tests, color = "sky" }: TestsContentProps) {
  return (
    <article className="flex flex-col gap-4">
      <Subtitle title="Tests de Repaso" icon={TrophyIcon} color={color} />
      <p className="text-justify text-slate-700 mb-4">
        Evalúa tus conocimientos sobre los conceptos fundamentales del diseño de
        algoritmos. Puedes repetir el test cuantas veces quieras para mejorar tu
        puntuación.
      </p>

      <div className="space-y-6">
        {tests.map((test, index) => (
          <TestCard key={test.id} test={test} index={index} />
        ))}
      </div>
    </article>
  );
}
