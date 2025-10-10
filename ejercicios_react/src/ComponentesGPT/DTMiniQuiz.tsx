import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Pregunta {
  texto: string; // texto → la pregunta
  opciones: string[]; // opciones → arreglo de posibles respuestas
  correcta: number; // correcta → índice de la opción correcta
}
// interface → define la estructura de datos
// Pregunta → nombre de la interfaz

export default function MiniQuiz() {
  // export default → permite que este componente se importe fácilmente desde otros archivos
  // function → define un componente funcional
  // MiniQuiz → nombre del componente

  const pregunta: Pregunta = {
    texto: "¿Cuál es la capital de Francia?",
    opciones: ["Madrid", "París", "Berlín"],
    correcta: 1,
  };
  // objeto pregunta con texto, opciones y la respuesta correcta

  const [seleccion, setSeleccion] = useState<number | null>(null);
  // useState → estado para la opción seleccionada
  // seleccion → índice de la opción elegida por el usuario
  // setSeleccion → función para actualizar la selección
  // null → valor inicial (ninguna opción seleccionada)

  const [resultado, setResultado] = useState<string>("");
  // useState → estado para mostrar resultado
  // resultado → texto que indica si la respuesta es correcta o incorrecta
  // setResultado → función para actualizar el resultado
  // "" → valor inicial vacío

  const validarRespuesta = () => {
    // función que valida la respuesta
    if (seleccion === null) {
      setResultado("Selecciona una opción antes de validar.");
      return;
    }
    setResultado(
      seleccion === pregunta.correcta ? "¡Correcto!" : "Incorrecto."
    );
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Mini Quiz
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md space-y-4">
        {/* tarjeta del quiz */}
        {/* p-6 → padding */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* space-y-4 → espacio entre elementos verticales */}

        <p className="text-gray-800 dark:text-white font-medium">{pregunta.texto}</p>
        {/* muestra la pregunta */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco */}
        {/* font-medium → grosor medio */}

        <div className="space-y-2">
          {/* contenedor de opciones */}
          {pregunta.opciones.map((opcion, idx) => (
            <button
              key={idx}
              onClick={() => setSeleccion(idx)}
              className={`w-full text-left px-4 py-2 border rounded-2xl focus:outline-none ${
                seleccion === idx
                  ? "bg-blue-500 text-white border-blue-500"
                  : "bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white"
              }`}
            >
              {opcion}
            </button>
          ))}
          {/* cada opción como botón */}
          {/* onClick → actualiza la opción seleccionada */}
          {/* w-full → ancho completo */}
          {/* text-left → texto alineado a la izquierda */}
          {/* px-4 py-2 → padding */}
          {/* border → borde */}
          {/* rounded-2xl → bordes redondeados */}
          {/* focus:outline-none → quita borde por defecto al enfocar */}
          {/* cambio de estilo si está seleccionada */}
        </div>

        <button
          onClick={validarRespuesta}
          className="w-full px-4 py-2 bg-green-500 text-white rounded-2xl font-medium hover:bg-green-600 transition-colors"
        >
          Validar
        </button>
        {/* botón para validar */}
        {/* onClick → llama a la función validarRespuesta */}
        {/* w-full → ancho completo */}
        {/* px-4 py-2 → padding */}
        {/* bg-green-500 → fondo verde */}
        {/* text-white → texto blanco */}
        {/* rounded-2xl → bordes redondeados */}
        {/* font-medium → grosor medio */}
        {/* hover:bg-green-600 → cambio de color al pasar el mouse */}
        {/* transition-colors → animación suave */}

        {resultado && (
          <p className="text-center text-gray-800 dark:text-white font-semibold">
            {resultado}
          </p>
        )}
        {/* muestra el resultado */}
        {/* text-center → centra el texto */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco */}
        {/* font-semibold → grosor semi-negrita */}
      </div>
    </div>
  );
}
// Fin del componente MiniQuiz.tsx
