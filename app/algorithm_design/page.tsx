import { ExercisesContent } from "@/components/algorithm_design/exercise-content";
import { GuideContent } from "@/components/algorithm_design/guide-content";
import { TestsContent } from "@/components/algorithm_design/test-content";
import { CourseHeader } from "@/components/cource-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function AlgorithmDesignPage() {
  const course = {
    name: "Diseño de Algoritmos",
    code: "0546",
    color: "sky",
    teacher: {
      name: "Sergio Supelano",
      email: "sergio.supelano@pi.edu.co",
    },
    semester: "1T",
    year: "2026",
  };

  const tests = [
    {
      id: "cmm4cm8r70003206l21ico01f",
      title: "Conceptos Básicos",
      questions: [
        {
          id: 1,
          text: "¿Qué es un algoritmo en términos informáticos?",
          options: [
            "Un lenguaje de programación avanzado.",
            "Una serie de pasos lógicos, precisos y finitos para resolver un problema.",
            "Una pieza física (hardware) dentro de la computadora.",
          ],
          correctAnswer: 1,
          explanation:
            "Un algoritmo no es una herramienta física ni un lenguaje en sí mismo, sino la lógica o los 'planos' paso a paso que diseñamos antes de programar.",
        },
        {
          id: 2,
          text: "¿Cuáles son las tres características fundamentales que debe tener todo algoritmo?",
          options: [
            "Infinito, ambiguo y rápido.",
            "Complejo, extenso y variable.",
            "Preciso, definido y finito.",
          ],
          correctAnswer: 2,
          explanation:
            "Todo algoritmo debe ser claro y sin ambigüedades (preciso), dar el mismo resultado siempre (definido) y tener un final (finito).",
        },
        {
          id: 3,
          text: "¿Qué es una 'variable'?",
          options: [
            "Un espacio en la memoria de la computadora donde se guarda un dato que puede cambiar.",
            "Un valor fijo que permanece igual durante toda la ejecución del programa.",
            "Un tipo de error temporal en el código.",
          ],
          correctAnswer: 0,
          explanation:
            "Imagina una variable como una 'caja' en la memoria de la computadora. Su contenido puede variar o cambiar a medida que el algoritmo avanza.",
        },
        {
          id: 4,
          text: "Si estás creando un programa y necesitas guardar el nombre de una ciudad, ¿qué tipo de dato debes usar?",
          options: [
            "Lógico (Booleano)",
            "Real (Flotante)",
            "Cadena de texto (Caracter/String)",
          ],
          correctAnswer: 2,
          explanation:
            "Las Cadenas de texto o Strings están diseñadas específicamente para guardar letras, palabras o frases completas.",
        },
        {
          id: 5,
          text: "¿Cuál de las siguientes opciones muestra únicamente operadores relacionales?",
          options: ["+, -, *, /", ">, <, ==, !=", "AND, OR, NOT"],
          correctAnswer: 1,
          explanation:
            "Los operadores relacionales sirven para comparar valores. (+, -) son aritméticos y (AND, OR) son lógicos.",
        },
        {
          id: 6,
          text: "Si evaluamos la expresión lógica: (5 > 3) Y (2 > 10), ¿cuál es el resultado final?",
          options: [
            "Verdadero, porque 5 es mayor que 3.",
            "Falso, porque ambas condiciones deben ser verdaderas en un operador 'Y'.",
            "Da un error matemático.",
          ],
          correctAnswer: 1,
          explanation:
            "El operador lógico 'Y' (AND) es estricto: exige que TODAS las condiciones sean verdaderas. Como 2 no es mayor que 10, toda la expresión se vuelve Falsa.",
        },
        {
          id: 7,
          text: "¿Qué es el pseudocódigo?",
          options: [
            "Un borrador escrito en lenguaje estructurado para diseñar la lógica antes de programar.",
            "Un lenguaje de programación real usado para crear páginas web complejas.",
            "Un programa que traduce código de inglés a español.",
          ],
          correctAnswer: 0,
          explanation:
            "El pseudocódigo es el paso intermedio. No es código real, sino una forma estructurada y en tu idioma (usando Leer, Escribir, Si) para pensar la lógica.",
        },
        {
          id: 8,
          text: "¿Qué es PSeInt?",
          options: [
            "Un sistema operativo moderno para computadoras de escritorio.",
            "Un software educativo que permite escribir y probar algoritmos en pseudocódigo en español.",
            "Una base de datos para guardar información en la nube.",
          ],
          correctAnswer: 1,
          explanation:
            "PSeInt fue creado específicamente como una herramienta de aprendizaje para probar la lógica de programación en español.",
        },
        {
          id: 9,
          text: "En PSeInt, ¿cuál es la forma correcta de crear una variable para guardar el precio de un producto?",
          options: [
            "Definir precio Como Real;",
            "Variable precio = Decimal;",
            "Crear precio Como Numero;",
          ],
          correctAnswer: 0,
          explanation:
            "En PSeInt siempre se usa la palabra reservada 'Definir', el nombre de la variable y luego 'Como' seguido del tipo de dato (Entero, Real, Caracter, Logico).",
        },
        {
          id: 10,
          text: "Las tres fases fundamentales del proceso de un algoritmo son:",
          options: [
            "Teclado, CPU y Monitor.",
            "Inicio, Pausa y Fin.",
            "Entrada, Proceso y Salida.",
          ],
          correctAnswer: 2,
          explanation:
            "Todo algoritmo sigue este ciclo: pedir los datos necesarios (Entrada), realizar los cálculos (Proceso) y mostrar el resultado (Salida).",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-4">
        {/* Encabezado */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Diseño de Algoritmos</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <CourseHeader course={course} color="sky" />

        <Tabs defaultValue="guide" className="w-full">
          <TabsList className="px-0 h-auto flex-wrap gap-1">
            <TabsTrigger value="guide">Guía de Estudio</TabsTrigger>
            <TabsTrigger value="exercises">Ejercicios</TabsTrigger>
            <TabsTrigger value="tests">Tests</TabsTrigger>
          </TabsList>
          <TabsContent value="guide" className="space-y-4 py-4">
            <GuideContent color="sky" />
          </TabsContent>
          <TabsContent value="exercises" className="space-y-4 py-4">
            <ExercisesContent color="sky" />
          </TabsContent>
          <TabsContent value="tests" className="space-y-4 py-4">
            <TestsContent color="sky" tests={tests} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
