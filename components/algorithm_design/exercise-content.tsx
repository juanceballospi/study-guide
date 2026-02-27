"use client";

import { Color } from "@/lib/types";
import { CodeIcon } from "lucide-react";
import { Subtitle } from "../subtitle";
import { ExerciseCard } from "./exercise-card";

interface ExercisesContentProps {
  color?: Color;
}

export function ExercisesContent({ color = "gray" }: ExercisesContentProps) {
  const exercises = [
    {
      id: "cmm4atwlm0000206lewg7sxwb",
      title: "1. Cálculo de liquidación",
      // Ahora description es JSX en lugar de un string simple
      description: (
        <div className="space-y-2">
          <p>
            Un empleado fue contratado durante un periodo específico en días y
            por un salario, ambos conocidos. Construya un algoritmo que permita
            calcular el valor de su liquidación al terminar el contrato. La
            liquidación se compone de prima, cesantías, intereses a las
            cesantías y vacaciones.
          </p>
          <p>Para calcular estos valores, se usan las siguientes fórmulas:</p>
          <ul className="list-disc list-inside pl-4">
            <li><strong className="text-slate-800">Prima:</strong> (salario * diasLaborados) / 360</li>
            <li><strong className="text-slate-800">Cesantías:</strong> (salario * diasLaborados) / 360</li>
            <li><strong className="text-slate-800">Intereses cesantías:</strong> cesantias * (12% / diasLaborados)</li>
            <li><strong className="text-slate-800">Vacaciones:</strong> (salario * diasLaborados) / 720</li>
          </ul>
        </div>
      ),
      solution: `Algoritmo CalculoLiquidacion
	
	Definir salario Como Real
	Definir diasLaborados Como Real
	Definir prima Como Real
	Definir cesantias Como Real
	Definir intereses Como Real
	Definir vacaciones Como Real
	Definir liquidacion Como Real
	
	Escribir "Ingrese los dias laborados: "
	Leer diasLaborados
	
	Escribir "Ingrese el salario: "
	Leer salario
	
	prima = (salario * diasLaborados ) / 360
	cesantias = (salario * diasLaborados ) / 360
	intereses = cesantias * ( 0.12 / diasLaborados)
	vacaciones = (salario * diasLaborados) / 720
	liquidacion = prima + cesantias + intereses + vacaciones
	
	Escribir "Prima: ", prima
	Escribir "Cesantias: ", cesantias
	Escribir "Intereses cesantias: ", intereses
	Escribir "Vacaciones: ", vacaciones
	Escribir  "Total liquidacion: ", liquidacion
	
FinAlgoritmo`,
    },
    {
      id: "cmm4b3bv00001206lhs3oj9gr",
      title: "2. Cálculo de la velocidad",
      description: (
        <div className="space-y-2">
          <p>
            Construya un algoritmo que calcule la velocidad promedio a la que se desplaza un estudiante desde su casa hasta la universidad.
          </p>
          <p>El programa debe solicitar al usuario dos datos:</p>
          <ul className="list-disc list-inside pl-4">
            <li>La <strong className="text-slate-800">distancia</strong> total del recorrido en metros.</li>
            <li>El <strong className="text-slate-800">tiempo</strong> total empleado en segundos.</li>
          </ul>
          <p>
            Finalmente, sabiendo que la fórmula de la velocidad es <code className="bg-slate-100 px-1 rounded text-slate-800 font-mono">v = d / t</code>, el algoritmo debe calcular y mostrar el resultado en m/s.
          </p>
        </div>
      ),
      solution: `Algoritmo CalculoVelocidad
	Definir velocidad Como Real;
	Definir distancia Como Real;
	Definir tiempo Como Real;
	
	Escribir "Ingrese la distancia, en metros, que hay desde su casa a la universidad:";
	Leer distancia
	
	Escribir "Ingrese el tiempo, en segundos, que tarda en llegar a la universidad:";
	Leer tiempo;
	
	velocidad = distancia / tiempo;
	
	Escribir "La velocidad en la que llegas a la universidad es ", velocidad, " m/s";
FinAlgoritmo`,
    },
    {
      id: "cmm4c1xyz0000306abcde1234",
      title: "3. Conversión de Días a Minutos y Segundos",
      description: (
        <div className="space-y-2">
          <p>
            Se requiere construir un algoritmo que, al ingresarle un número de días cualquiera, permita saber cuántos <strong className="text-slate-800">minutos</strong> y cuántos <strong className="text-slate-800">segundos</strong> tiene esa cantidad de días.
          </p>
          <p>Para ello, ten en cuenta las siguientes equivalencias de tiempo:</p>
          <ul className="list-disc list-inside pl-4">
            <li>Un día tiene <strong className="text-slate-800">24 horas</strong>.</li>
            <li>Una hora tiene <strong className="text-slate-800">60 minutos</strong>.</li>
            <li>Un minuto tiene <strong className="text-slate-800">60 segundos</strong>.</li>
          </ul>
        </div>
      ),
      solution: `Algoritmo DiasMinutosSegundos
    
    Definir dias Como Entero;
    Definir horas Como Entero;
    Definir minutos Como Entero;
    Definir segundos Como Entero;
    
    Escribir "Ingrese la cantidad de días a convertir:";
    Leer dias;
    
    horas = dias * 24;
    minutos = horas * 60;
    segundos = minutos * 60;
    
    Escribir "La cantidad de minutos es: ", minutos, " y la cantidad de segundos es: ", segundos; 
    
FinAlgoritmo`,
    },
    {
      id: "cmm4d2abc0000406fghij5678",
      title: "4. Verificación de Mayoría de Edad",
      description: (
        <p>
          Diseñe un algoritmo que permita solicitar tanto el nombre como la edad de una persona y posteriormente indicar si ella es <strong className="text-slate-800">&quot;Mayor de edad&quot;</strong> o <strong className="text-slate-800">&quot;Menor de edad&quot;</strong> según la información ingresada. Para este ejemplo, una persona se considera mayor de edad si tiene 18 años o más.
        </p>
      ),
      solution: `Algoritmo CalculoMayoriaEdad
    
    Definir name como Cadena;
    Definir age Como Entero;
    
    Escribir "Ingrese el nombre: ";
    Leer name;
    
    Escribir "Ingrese la edad: ";
    Leer age;
    
    Si age >= 18 Entonces
        Escribir name, " es mayor de edad.";
    SiNo
        Escribir name, " es menor de edad.";
    Fin Si
    
FinAlgoritmo`,
    },
    {
      id: "cmm4e3def0000506klmno9012",
      title: "5. Cálculo de Nota Definitiva",
      description: (
        <div className="space-y-2">
          <p>
            Crear un algoritmo que indique si un estudiante ganó o perdió un curso después de presentar los cinco trabajos asociados (con notas entre 0.0 y 5.0).
          </p>
          <p>
            Todos los trabajos tienen el mismo peso sobre la nota final y se gana el curso si la nota definitiva es <strong className="text-slate-800">superior o igual a 3.5</strong>.
          </p>
        </div>
      ),
      solution: `Algoritmo Definitiva
    Definir t1, t2, t3, t4, t5, result Como Real;
    
    Escribir "Ingrese la nota del primer trabajo:"
    Leer t1;
    Escribir "Ingrese la nota del segundo trabajo:"
    Leer t2;
    Escribir "Ingrese la nota del tercer trabajo:"
    Leer t3;
    Escribir "Ingrese la nota del cuarto trabajo:"
    Leer t4;
    Escribir "Ingrese la nota del quinto trabajo:"
    Leer t5;
    
    result = (t1+t2+t3+t4+t5)/5
    
    Escribir "Nota final: ", result;
    
    Si result >= 3.5 Entonces
        Escribir "Has ganado el curso"
    SiNo
        Escribir "Has perdido el curso"
    FinSi
    
FinAlgoritmo`,
    },
    {
      id: "cmm4f4ghi0000606pqrst3456",
      title: "6. Cálculo de Descuento Condicional",
      description: (
        <p>
          Crear un algoritmo que calcule y muestre el valor del descuento de un artículo. Este descuento será del <strong className="text-slate-800">5%</strong> <em className="italic">solo si</em> el artículo tiene un costo superior a <strong className="text-slate-800">$150.000</strong>. Al final se debe mostrar el subtotal, el valor descontado y el total a pagar.
        </p>
      ),
      solution: `Algoritmo Descuento
    
    Definir value Como Real;
    Definir discount Como Real;
    
    discount = 0;
    
    Escribir "Ingrese el costo del artículo: ";
    Leer value;
    
    Si value > 150000 Entonces
        discount = value * 0.05;
        Escribir "Este artículo tiene un descuento de $", discount
    SiNo
        Escribir "Este artículo no tiene descuento.";
    Fin Si
    
    Escribir "Subtotal: $ ", value;
    Escribir "Descuento: $ ", discount;
    Escribir "Total: $ ", value - discount;
    
FinAlgoritmo`,
    },
    {
      id: "cmm4g5jkl0000706uvwxy7890",
      title: "7. El Mayor de Dos Números",
      description: (
        <p>
          Diseñe un algoritmo que permita solicitar al usuario dos números enteros y determine cuál de los dos es el mayor, o si ambos son exactamente iguales.
        </p>
      ),
      solution: `Algoritmo MayorDeDosNumeros
    
    Definir num1, num2 como Entero;
    
    Escribir "Ingrese el primer número: ";
    Leer num1;
    
    Escribir "Ingrese el segundo número: ";
    Leer num2;
    
    Si num1 == num2 Entonces
        Escribir "Los números son iguales";
    SiNo
        Si num1 > num2 Entonces
            Escribir "El número ", num1, " es mayor que ", num2
        SiNo
            Escribir "El número ", num2, " es mayor que ", num1
        Fin Si
    FinSi
    
FinAlgoritmo`,
    },
    {
      id: "cmm4h6mno0000806zabcd1234",
      title: "8. Mensaje de Felicitaciones por Nota",
      description: (
        <div className="space-y-2">
          <p>
            Diseñe un algoritmo que reciba una nota definitiva (entre 0.0 y 5.0). El algoritmo debe validar que la nota esté en el rango correcto.
          </p>
          <p>
            Luego, debe imprimir la nota ingresada y, de ser una nota mayor o igual a <strong className="text-slate-800">4.0</strong>, deberá imprimir un mensaje extra de felicitaciones.
          </p>
        </div>
      ),
      solution: `Algoritmo MensajeNota
    
    Definir nota como real
    
    Escribir "Ingrese su nota: "
    Leer nota;
    
    Si nota > 5 O nota < 0 Entonces
        Escribir "El valor de la nota no es correcto. No se admiten valores mayores a 5.0 o menores a 0.0";
    SiNo
        Escribir "La nota ingresada es: ", nota;
        Si nota >= 4.0 Entonces
            Escribir "¡Felicitaciones!"
        Fin Si
    FinSi
    
FinAlgoritmo`,
    },
    {
      id: "cmm4i7pqr0000906efghi5678",
      title: "9. Número Par o Impar",
      description: (
        <p>
          Diseñe un algoritmo que determine si un número entero ingresado por el usuario es <strong className="text-slate-800">par</strong> o <strong className="text-slate-800">impar</strong>. <br/>
          <span className="text-sm text-slate-500 italic">*Pista: Recuerda usar el operador de módulo (%) para ver si el residuo de la división entre 2 es cero.*</span>
        </p>
      ),
      solution: `Algoritmo ParImpar
    Definir num Como Entero;
    
    Escribir "Ingrese el número: ";
    Leer num;
    
    Si num % 2 == 0 Entonces
        Escribir "El número ", num, " es par.";
    SiNo
        Escribir "El número ", num, " es impar.";
    Fin Si
    
FinAlgoritmo`,
    },
    {
      id: "cmm4j8stu0001006jklmn9012",
      title: "10. Control de Nivel de Tanque de Agua",
      description: (
        <div className="space-y-2">
          <p>
            Crear un algoritmo que indique si la llave de un tanque de agua debe ser abierta, cerrada o mantenerse igual, dependiendo de su nivel actual.
          </p>
          <p>El tanque debe mantenerse siempre entre un rango óptimo de <strong className="text-slate-800">250 y 450 litros</strong>. Considera las siguientes condiciones:</p>
          <ul className="list-disc list-inside pl-4">
            <li>Si tiene <strong className="text-slate-800">menos de 250</strong> litros, se debe abrir la llave.</li>
            <li>Si tiene <strong className="text-slate-800">más de 450</strong> litros, se debe cerrar la llave.</li>
            <li>Si está en el rango ideal, el nivel es aceptable.</li>
          </ul>
        </div>
      ),
      solution: `Algoritmo Tanque
    
    Definir value Como Real;
    
    Escribir "Ingrese la cantidad de litros en el tanque: "
    Leer value;
    
    Si value < 250 Entonces
        Escribir "Nivel de agua bajo, abrir la llave del agua."
    FinSi
    
    Si value > 450 Entonces
        Escribir "Nivel del agua alto, cerrar la llave del agua.";
    FinSi
    
    Si value >= 250 Y value <= 450 Entonces
        Escribir "Nivel del agua aceptable."
    FinSi
    
FinAlgoritmo`,
    }
  ];

  return (
    <article className="flex flex-col gap-4">
      <Subtitle
        id="exercises-heading"
        title="Ejercicios de Clase"
        icon={CodeIcon}
        color={color}
      />
      <p className="text-justify text-slate-700 mb-4">
        Intenta resolver estos ejercicios en papel o directamente en PSeInt
        antes de hacer clic en el botón para ver la solución. ¡La práctica hace
        al maestro!
      </p>

      <div className="space-y-6">
        {exercises.map((ex, index) => (
          <ExerciseCard
            key={index}
            title={ex.title}
            description={ex.description}
            solution={ex.solution}
            color={color}
          />
        ))}
      </div>
    </article>
  );
}