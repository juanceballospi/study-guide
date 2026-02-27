"use client";

import { Color } from "@/lib/types";
import { BookTextIcon, NotebookPenIcon, TerminalIcon } from "lucide-react";
import { Headline } from "../headline";
import { SubHeadline } from "../subheadline";
import { Subtitle } from "../subtitle";
import { Tag } from "../tag";
import { Alert, AlertDescription } from "../ui/alert";

interface GuideContentProps {
  color?: Color;
}

export function GuideContent({ color = "gray" }: GuideContentProps) {
  return (
    <article className="flex flex-col gap-4">
      {/* ── Sección 1: Introducción ── */}
      <section aria-labelledby="intro-heading" className="space-y-4 mb-8">
        <Subtitle
          id="intro-heading"
          title="Introducción al diseño de algoritmos"
          icon={BookTextIcon}
          color={color}
        />
        <p className="text-justify text-slate-700">
          Antes de escribir una sola línea de código en un lenguaje de
          programación, necesitamos un plan. El diseño de algoritmos es el
          proceso creativo y lógico de trazar la ruta exacta para resolver un
          problema. Es el equivalente a dibujar los planos de una casa antes de
          empezar a poner ladrillos.
        </p>
        <p className="text-justify text-slate-700">
          En esta fase, no nos preocupamos por la sintaxis estricta de lenguajes
          como Python o Java, sino por la{" "}
          <strong className="text-slate-800">lógica pura.</strong> Nos enfocamos
          en entender el problema y definir la secuencia de pasos para
          solucionarlo.
        </p>
        <p className="text-justify text-slate-700">
          Para poder diseñar estos &quot;planos&quot; o algoritmos, necesitamos
          conocer nuestras herramientas de construcción. Así como un carpintero
          necesita conocer sus martillos, clavos y tipos de madera, un
          programador necesita entender los conceptos de{" "}
          <strong className="text-slate-800">
            variables, tipos de datos y operadores.
          </strong>
        </p>

        {/* ── Subsección: ¿Qué es un algoritmo? ── */}
        <section aria-labelledby="what-is-algo-heading" className="space-y-4">
          <Headline
            id="what-is-algo-heading"
            title="¿Qué es un algoritmo?"
            color={color}
          />
          <p className="text-justify text-slate-700">
            Imagina que un algoritmo es como una{" "}
            <strong className="text-slate-800">receta de cocina</strong> o las
            instrucciones para armar un mueble. En programación, un algoritmo es
            simplemente una{" "}
            <strong className="text-slate-800">
              serie de pasos lógicos, ordenados y secuenciales
            </strong>{" "}
            que seguimos para resolver un problema o realizar una tarea
            específica.
          </p>
          <p className="text-justify text-slate-700">
            Las computadoras no son inteligentes por sí solas; necesitan que les
            digamos exactamente qué hacer, paso a paso, sin dejar lugar a dudas.
          </p>
          <Alert className="border-sky-300 border-dashed bg-sky-100 dark:border-sky-900 dark:bg-sky-950">
            <AlertDescription className="w-full block text-justify text-slate-700">
              <p>
                Un ejemplo de la vida real:{" "}
                <strong className="text-slate-800">Lavarse los dientes</strong>
              </p>
              <ol className="pl-4">
                <li>
                  <strong className="text-slate-800">Paso 1:</strong> Tomar el
                  cepillo de dientes.
                </li>
                <li>
                  <strong className="text-slate-800">Paso 2:</strong> Aplicar
                  pasta dental en el cepillo.
                </li>
                <li>
                  <strong className="text-slate-800">Paso 3:</strong> Cepillar
                  los dientes durante 2 minutos.
                </li>
                <li>
                  <strong className="text-slate-800">Paso 4:</strong> Enjuagar
                  la boca.
                </li>
                <li>
                  <strong className="text-slate-800">Paso 5:</strong> Limpiar el
                  cepillo de dientes.
                </li>
              </ol>
            </AlertDescription>
          </Alert>
        </section>

        {/* ── Subsección: Características ── */}
        <section
          aria-labelledby="characteristics-heading"
          className="space-y-4"
        >
          <Headline
            id="characteristics-heading"
            title="Características de un algoritmo"
            color={color}
          />
          <p className="text-justify text-slate-700">
            Para que un algoritmo funcione correctamente y no confunda a la
            computadora, debe cumplir con tres reglas de oro:
          </p>
          <ul className="list-disc list-inside pl-4">
            <li className="text-slate-700">
              <strong className="text-slate-800">Preciso:</strong> Cada paso
              debe ser claro y no dejar espacio a la ambigüedad (no puedes decir
              &quot;échale un poquito de sal&quot;, debes decir &quot;agrega 5
              gramos de sal&quot;).
            </li>
            <li className="text-slate-700">
              <strong className="text-slate-800">Definido:</strong> Si ejecutas
              el mismo algoritmo dos veces con los mismos datos iniciales, el
              resultado final debe ser exactamente el mismo en ambas ocasiones.
            </li>
            <li className="text-slate-700">
              <strong className="text-slate-800">Finito:</strong> Todo algoritmo
              debe tener un inicio y, obligatoriamente, un final. No puede
              quedarse atrapado en un ciclo infinito.
            </li>
          </ul>
        </section>
      </section>

      {/* ── Sección 2: Herramientas de construcción ── */}
      <section aria-labelledby="tools-heading" className="space-y-4 mb-8">
        <Subtitle
          id="tools-heading"
          title="Las Herramientas de Construcción"
          icon={NotebookPenIcon}
          color={color}
        />
        <p className="text-justify text-slate-700">
          Ahora que sabemos qué es un algoritmo, veamos los elementos
          fundamentales que utilizamos para construirlos.
        </p>

        {/* ── Subsección: Variables ── */}
        <section aria-labelledby="variables-heading" className="space-y-4">
          <Headline
            id="variables-heading"
            title="Las Variables: Las cajas de memoria"
            color={color}
          />
          <p className="text-justify text-slate-700">
            Piensa en una variable como una{" "}
            <strong className="text-slate-800">caja con una etiqueta</strong>.
            En esa caja puedes guardar información para usarla más adelante en
            tu algoritmo. Lo interesante es que el contenido de esa caja puede
            &quot;variar&quot; o cambiar mientras el programa se está
            ejecutando.
          </p>
          <Alert className="border-sky-300 border-dashed bg-sky-100 dark:border-sky-900 dark:bg-sky-950">
            <AlertDescription className="w-full block text-justify text-slate-700">
              En un videojuego, tienes una variable llamada{" "}
              <Tag color={color}>Vidas</Tag>. Al iniciar el juego, la caja de{" "}
              <Tag color={color}>Vidas</Tag> tiene el número{" "}
              <Tag color={color}>3</Tag>. Si el jugador choca contra un
              obstáculo, sacamos el <Tag color={color}>3</Tag> y metemos un{" "}
              <Tag color={color}>2</Tag>. El valor varió, pero la caja sigue
              siendo la misma.
            </AlertDescription>
          </Alert>
        </section>

        {/* ── Subsección: Tipos de datos ── */}
        <section aria-labelledby="datatypes-heading" className="space-y-4">
          <Headline
            id="datatypes-heading"
            title="Tipos de Datos: ¿Qué hay en la caja?"
            color={color}
          />
          <p className="text-justify text-slate-700">
            No puedes guardar líquido en una caja de cartón ni libros en una
            botella. De la misma forma, las variables necesitan saber qué
            &quot;tipo&quot; de información van a guardar para tratarla
            correctamente:
          </p>
          <ul className="list-disc list-inside pl-4">
            <li className="text-slate-700">
              <strong className="text-slate-800">Enteros (int): </strong>
              Números exactos, sin decimales.{" "}
              <em className="text-sm font-normal">
                (Ej: edad = 18, vidas = 3, cantidad_de_pasos = 100).
              </em>
            </li>
            <li className="text-slate-700">
              <strong className="text-slate-800">Reales (o Flotantes): </strong>
              Números con decimales.{" "}
              <em className="text-sm font-normal">
                (Ej: estatura = 1.75, precio = 19.99).
              </em>
            </li>
            <li className="text-slate-700">
              <strong className="text-slate-800">
                Cadenas de texto (String / Caracteres):{" "}
              </strong>
              Letras, palabras o frases completas. Siempre se escriben entre
              comillas.{" "}
              <em className="text-sm font-normal">
                (Ej: nombre = &quot;María&quot;, mensaje = &quot;¡Hola
                Mundo!&quot;).
              </em>
            </li>
            <li className="text-slate-700">
              <strong className="text-slate-800">Lógicos (Booleanos): </strong>
              Los más simples. Solo pueden tener uno de dos valores: Verdadero o
              Falso. Sirven para tomar decisiones lógicas.{" "}
              <em className="text-sm font-normal">
                (Ej: es_mayor_de_edad = Verdadero).
              </em>
            </li>
          </ul>
        </section>

        {/* ── Subsección: Operadores ── */}
        <section aria-labelledby="operators-heading" className="space-y-4">
          <Headline
            id="operators-heading"
            title="Operadores: La acción en el algoritmo"
            color={color}
          />
          <p className="text-justify text-slate-700">
            Los operadores son símbolos que le dicen a la computadora que
            realice una acción específica con nuestras variables o datos. Se
            dividen en tres grandes familias:
          </p>

          {/* ── Sub-subsección: Aritméticos ── */}
          <section aria-labelledby="arithmetic-heading" className="space-y-4">
            <SubHeadline
              id="arithmetic-heading"
              title="Operadores Aritméticos (Para hacer matemáticas):"
              color={color}
            />
            <ul className="list-disc list-inside pl-4">
              <li className="text-slate-700">
                <Tag color={color}>+</Tag>{" "}
                <em className="text-sm font-normal">(Suma)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>-</Tag>{" "}
                <em className="text-sm font-normal">(Resta)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>*</Tag>{" "}
                <em className="text-sm font-normal">(Multiplicación)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>/</Tag>{" "}
                <em className="text-sm font-normal">(División)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>%</Tag>{" "}
                <em className="text-sm font-normal">(Módulo) </em>
                Una operación muy útil que te devuelve el &quot;residuo&quot; o
                sobrante de una división exacta.
              </li>
            </ul>
          </section>

          {/* ── Sub-subsección: Relacionales ── */}
          <section aria-labelledby="relational-heading" className="space-y-4">
            <SubHeadline
              id="relational-heading"
              title="Operadores Relacionales (Para comparar):"
              color={color}
            />
            <p className="text-justify text-slate-700">
              Sirven para comparar dos valores. Su resultado siempre será un
              dato Lógico (<Tag color={color}>Verdadero</Tag> o{" "}
              <Tag color={color}>Falso</Tag>).
            </p>
            <ul className="list-disc list-inside pl-4">
              <li className="text-slate-700">
                <Tag color={color}>==</Tag>{" "}
                <em className="text-sm font-normal">(Igualdad)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>!=</Tag>{" "}
                <em className="text-sm font-normal">(Desigualdad)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>&gt;</Tag>{" "}
                <em className="text-sm font-normal">(Mayor que)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>&lt;</Tag>{" "}
                <em className="text-sm font-normal">(Menor que)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>&gt;=</Tag>{" "}
                <em className="text-sm font-normal">(Mayor o igual que)</em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>&lt;=</Tag>{" "}
                <em className="text-sm font-normal">(Menor o igual que)</em>
              </li>
            </ul>
            <Alert className="border-sky-300 border-dashed bg-sky-100 dark:border-sky-900 dark:bg-sky-950">
              <AlertDescription className="w-full block text-justify text-slate-700">
                En{" "}
                <span className="font-semibold text-slate-800">JavaScript</span>{" "}
                y{" "}
                <span className="font-semibold text-slate-800">TypeScript</span>{" "}
                se tienen el operador de igualdad estricta{" "}
                <Tag color={color}>===</Tag> y el operador de igualdad{" "}
                <Tag color={color}>==</Tag> que no es estricto, es decir, que no
                compara el tipo de dato.
              </AlertDescription>
            </Alert>
          </section>

          {/* ── Sub-subsección: Lógicos ── */}
          <section aria-labelledby="logical-heading" className="space-y-4">
            <SubHeadline
              id="logical-heading"
              title="Operadores Lógicos (Para unir condiciones):"
              color={color}
            />
            <ul className="list-disc list-inside pl-4">
              <li className="text-slate-700">
                <Tag color={color}>Y (AND)</Tag>: Todas las condiciones deben
                cumplirse para que el resultado sea verdadero.{" "}
                <em className="text-sm font-normal">
                  (Ej: ¿Tienes la entrada Y eres mayor de edad?).
                </em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>O (OR)</Tag>: Basta con que UNA sola de las
                condiciones se cumpla para que el resultado sea verdadero.{" "}
                <em className="text-sm font-normal">
                  (Ej: ¿Pagarás con tarjeta de crédito O con efectivo?).
                </em>
              </li>
              <li className="text-slate-700">
                <Tag color={color}>NO (NOT)</Tag>: Es el rebelde; invierte el
                valor. Lo verdadero lo vuelve falso, y lo falso lo vuelve
                verdadero.{" "}
                <em className="text-sm font-normal">
                  (Ej: Si la variable `estaAbierto` es Verdadera, `!estaAbierto`
                  será Falsa).
                </em>
              </li>
            </ul>
          </section>
        </section>
      </section>

      {/* ── Sección 3: Pseudocódigo y PSeInt ── */}
      <section aria-labelledby="pseint-main-heading" className="space-y-4">
        
        {/* Aquí está el Subtitle agregado con el icono de Terminal */}
        <Subtitle
          id="pseint-main-heading"
          title="Pseudocódigo y PSeInt"
          icon={TerminalIcon}
          color={color}
        />
        
        <Headline
          id="pseudocode-heading"
          title="Pseudocódigo"
          color={color}
        />
        <p className="text-justify text-slate-700">
          El pseudocódigo (&quot;código falso&quot;) es un borrador. Es un
          lenguaje intermedio entre cómo hablamos los humanos y cómo se escribe
          el código real (como Python o Java). Nos permite estructurar la lógica
          de un programa usando palabras normales (Leer, Escribir, Si, Entonces)
          sin preocuparnos por reglas estrictas de puntuación o inglés técnico.
        </p>

        <Headline
          id="pseint-heading"
          title="PSeInt"
          color={color}
        />
        
        <SubHeadline
          id="what-is-pseint"
          title="¿Qué es?"
          color={color}
        />
        <p className="text-justify text-slate-700">
          Es un programa educativo diseñado específicamente para ayudar a los
          estudiantes a dar sus primeros pasos en programación. Permite escribir
          algoritmos en pseudocódigo en español y probarlos para ver si funcionan.
        </p>

        <SubHeadline
          id="pseint-variables"
          title="¿Cómo se definen las variables en PSeInt?"
          color={color}
        />
        <p className="text-justify text-slate-700">
          Se usa la palabra reservada <strong className="text-slate-800">Definir</strong>,
          seguida del nombre de tu variable, y luego se especifica el tipo de dato.
        </p>
        <div className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm border border-slate-700">
          <pre>
            <code>{`Definir edad Como Entero;
Definir nombre Como Caracter;
Definir estatura Como Real;`}</code>
          </pre>
        </div>

        <SubHeadline
          id="pseint-structure"
          title="Proceso de un algoritmo (Estructura Básica)"
          color={color}
        />
        <p className="text-justify text-slate-700">
          Todo algoritmo en PSeInt (y en la vida real) tiene tres fases fundamentales:
        </p>
        <ul className="list-disc list-inside pl-4 space-y-1">
          <li className="text-slate-700">
            <strong className="text-slate-800">Entrada:</strong> Pedir y leer
            los datos que necesitamos.
          </li>
          <li className="text-slate-700">
            <strong className="text-slate-800">Proceso:</strong> Hacer los
            cálculos o comparaciones.
          </li>
          <li className="text-slate-700">
            <strong className="text-slate-800">Salida:</strong> Mostrar el
            resultado final en pantalla.
          </li>
        </ul>

        <SubHeadline
          id="pseint-example"
          title="Ejemplo completo en PSeInt:"
          color={color}
        />
        <div className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm border border-slate-700">
          <pre>
            <code>{`Algoritmo CalcularDoble
    // 1. Definir variables
    Definir numero_ingresado Como Entero;
    Definir resultado Como Entero;
    
    // 2. Entrada
    Escribir "Por favor, ingresa un número entero:";
    Leer numero_ingresado;
    
    // 3. Proceso
    resultado <- numero_ingresado * 2;
    
    // 4. Salida
    Escribir "El doble de tu número es: ", resultado;
FinAlgoritmo`}</code>
          </pre>
        </div>
      </section>
    </article>
  );
}