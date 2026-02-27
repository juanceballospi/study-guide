"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TestObj } from "@/lib/types";
import {
  AlertCircleIcon,
  CheckCircle2Icon,
  PlayIcon,
  RotateCcwIcon,
  TrophyIcon,
  XCircleIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Alert, AlertDescription } from "../ui/alert";

interface TestCardProps {
  test: TestObj;
  index: number;
}

export function TestCard({ test, index }: TestCardProps) {
  // Estado para persistencia local (usamos el ID del test para que sean independientes)
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Estados del cuestionario
  const [isOpen, setIsOpen] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Recuperar puntaje
  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem(`algo_test_${test.id}_score`);
    if (saved) {
      setBestScore(Number(saved));
    }
  }, [test.id]);

  const currentQuestion = test.questions[currentQuestionIndex];
  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  const handleSelectOption = (optIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optIndex);
    setIsAnswered(true);

    if (optIndex === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < test.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    setIsFinished(true);
    // score ya fue actualizado por handleSelectOption antes de llamar finishQuiz
    if (bestScore === null || score > bestScore) {
      localStorage.setItem(`algo_test_${test.id}_score`, score.toString());
      setBestScore(score);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (!isClient) return null;

  return (
    <div className="border border-slate-200 bg-white rounded-xl p-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-1">
          Test {index + 1}: {test.title}
        </h3>
        <p className="text-slate-500 text-sm">
          {test.questions.length} preguntas • Selección múltiple
        </p>
        {bestScore !== null && (
          <div className="mt-3 inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold border border-green-200">
            <CheckCircle2Icon size={16} />
            Mejor puntaje: {bestScore} / {test.questions.length}
          </div>
        )}
      </div>

      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          // Si intenta cerrar (open es false) y el test NO ha terminado
          if (!open && !isFinished) {
            const confirmExit = window.confirm(
              "¿Estás seguro de que quieres salir? Perderás todo tu progreso actual.",
            );
            if (!confirmExit) return; // Si cancela, cancelamos el cierre
          }
          setIsOpen(open);
        }}
      >
        <DialogTrigger asChild>
          <button
            onClick={resetQuiz}
            className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors shadow-sm w-full sm:w-auto"
          >
            <PlayIcon size={18} />
            {bestScore !== null ? "Reintentar Test" : "Comenzar Test"}
          </button>
        </DialogTrigger>

        <DialogContent
          className="sm:max-w-2xl max-h-[90vh] overflow-y-auto"
          onInteractOutside={(e) => {
            if (!isFinished) e.preventDefault();
          }}
          onEscapeKeyDown={(e) => {
            if (!isFinished) e.preventDefault();
          }}
        >
          {!isFinished ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-slate-500 text-sm uppercase tracking-wider font-semibold">
                  Pregunta {currentQuestionIndex + 1} de {test.questions.length}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-4">
                <h2 className="text-xl font-bold text-slate-800">
                  {currentQuestion.text}
                </h2>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, optIndex) => {
                    let buttonStyle =
                      "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ";

                    if (!isAnswered) {
                      buttonStyle +=
                        "border-slate-200 hover:border-sky-300 hover:bg-sky-50 bg-white text-slate-700";
                    } else {
                      if (optIndex === currentQuestion.correctAnswer) {
                        buttonStyle +=
                          "border-green-500 bg-green-50 text-green-800 font-medium";
                      } else if (optIndex === selectedOption) {
                        buttonStyle += "border-red-400 bg-red-50 text-red-800";
                      } else {
                        buttonStyle +=
                          "border-slate-100 bg-slate-50 text-slate-400 opacity-50";
                      }
                    }

                    return (
                      <button
                        key={optIndex}
                        onClick={() => handleSelectOption(optIndex)}
                        disabled={isAnswered}
                        className={buttonStyle}
                      >
                        <div className="flex justify-between items-center">
                          <span>{option}</span>
                          {isAnswered &&
                            optIndex === currentQuestion.correctAnswer && (
                              <CheckCircle2Icon className="text-green-600 shrink-0 ml-2" />
                            )}
                          {isAnswered &&
                            optIndex === selectedOption &&
                            optIndex !== currentQuestion.correctAnswer && (
                              <XCircleIcon className="text-red-500 shrink-0 ml-2" />
                            )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <Alert
                      className={
                        isCorrect
                          ? "bg-green-50 border-green-200"
                          : "bg-sky-50 border-sky-200"
                      }
                    >
                      {isCorrect ? (
                        <CheckCircle2Icon className="text-green-600" />
                      ) : (
                        <AlertCircleIcon className="text-sky-600" />
                      )}
                      <AlertDescription className="text-slate-700 ml-2">
                        {!isCorrect && (
                          <strong className="block text-slate-900 mb-1">
                            Feedback:
                          </strong>
                        )}
                        {currentQuestion.explanation}
                      </AlertDescription>
                    </Alert>

                    <button
                      onClick={handleNextQuestion}
                      className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base py-3 px-4 rounded-xl transition-colors"
                    >
                      {currentQuestionIndex < test.questions.length - 1
                        ? "Siguiente Pregunta"
                        : "Ver Resultados Finales"}
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="py-8 text-center animate-in zoom-in-95 duration-300">
              <div className="mx-auto w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-6">
                <TrophyIcon className="text-sky-600" size={40} />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 mb-2">
                ¡Test Completado!
              </h2>
              <p className="text-slate-600 mb-8">
                Has obtenido{" "}
                <strong className="text-2xl text-slate-900">{score}</strong> de{" "}
                {test.questions.length} puntos posibles.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                  onClick={resetQuiz}
                  className="flex items-center justify-center gap-2 bg-sky-100 hover:bg-sky-200 text-sky-800 font-semibold py-3 px-6 rounded-xl transition-colors"
                >
                  <RotateCcwIcon size={18} />
                  Intentar de nuevo
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
                >
                  Volver a la clase
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
