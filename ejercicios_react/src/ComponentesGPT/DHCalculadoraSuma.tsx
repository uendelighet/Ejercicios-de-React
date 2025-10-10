import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function CalculadoraSuma() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // CalculadoraSuma → nombre del componente.

  const [numero1, setNumero1] = useState<number>(0);
  // useState → crea una variable de estado.
  // <number> → indica que el estado será numérico.
  // numero1 → primer número ingresado.
  // setNumero1 → función que actualiza el primer número.
  // 0 → valor inicial.

  const [numero2, setNumero2] = useState<number>(0);
  // useState → crea una variable de estado para el segundo número.
  // numero2 → segundo número ingresado.
  // setNumero2 → función que actualiza el segundo número.
  // 0 → valor inicial.

  const suma = numero1 + numero2;
  // suma → calcula la suma en tiempo real de ambos números.

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Mini Calculadora
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="flex flex-col gap-4">
        {/* contenedor de inputs y resultado */}
        {/* flex flex-col → organiza los elementos verticalmente */}
        {/* gap-4 → espacio entre los elementos */}

        <input
          type="number"
          value={numero1}
          onChange={(e) => setNumero1(Number(e.target.value))}
          placeholder="Número 1"
          className="px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
        {/* input para número 1 */}
        {/* type="number" → solo permite números */}
        {/* value → valor actual del input */}
        {/* onChange → actualiza el estado con el número ingresado */}
        {/* Number() → convierte el valor a número */}
        {/* placeholder → texto guía */}
        {/* px-4 py-2 → padding interno */}
        {/* border → borde general */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* focus:outline-none → quita borde por defecto al enfocar */}
        {/* focus:ring-2 focus:ring-blue-500 → resalta el input al enfocar */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}

        <input
          type="number"
          value={numero2}
          onChange={(e) => setNumero2(Number(e.target.value))}
          placeholder="Número 2"
          className="px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
        {/* input para número 2 */}
        {/* mismas propiedades y estilos que el input anterior */}

        <p className="text-xl font-medium text-gray-700 dark:text-gray-300 text-center">
          Suma: {suma}
        </p>
        {/* resultado de la suma */}
        {/* text-xl → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-700 → texto gris oscuro */}
        {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
        {/* text-center → centra el texto */}
        {/* {suma} → muestra la suma en tiempo real */}
      </div>
    </div>
  );
}
// Fin del componente CalculadoraSuma.tsx
