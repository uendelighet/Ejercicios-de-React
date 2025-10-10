import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function SelectorEmojis() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // SelectorEmojis → nombre del componente.

  const emojis = ["😀", "😎", "🥰", "😢", "🤯", "🤩"];
  // emojis → arreglo con los emojis disponibles.

  const [seleccionado, setSeleccionado] = useState<string>("");
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto.
  // seleccionado → valor actual del emoji seleccionado.
  // setSeleccionado → función que actualiza el estado.
  // "" → valor inicial vacío, no hay emoji seleccionado.

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Selector de Emojis
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="flex flex-wrap justify-center gap-4 mb-6">
        {/* contenedor de botones de emojis */}
        {/* flex → layout flexible */}
        {/* flex-wrap → permite que los botones pasen a otra línea si no caben */}
        {/* justify-center → centra horizontalmente */}
        {/* gap-4 → espacio entre botones */}
        {/* mb-6 → margen inferior */}

        {emojis.map((emoji, index) => (
          // map → recorre cada emoji del arreglo.
          <button
            key={index}
            onClick={() => setSeleccionado(emoji)}
            className={`text-3xl p-2 rounded-lg transition-transform ${
              seleccionado === emoji ? "scale-125" : "hover:scale-110"
            }`}
          >
            {emoji}
            {/* botón que muestra el emoji */}
            {/* key → identificador único (índice) */}
            {/* onClick → al hacer clic, actualiza el estado seleccionado */}
            {/* text-3xl → tamaño grande para el emoji */}
            {/* p-2 → padding interno */}
            {/* rounded-lg → esquinas ligeramente redondeadas */}
            {/* transition-transform → transición suave al escalar */}
            {/* scale-125 → aumenta tamaño si está seleccionado */}
            {/* hover:scale-110 → aumenta ligeramente al pasar el mouse */}
          </button>
        ))}
      </div>

      {seleccionado && (
        <p className="text-xl text-gray-700 dark:text-gray-300 text-center">
          Emoji seleccionado: {seleccionado}
        </p>
      )}
      {/* mensaje que muestra el emoji seleccionado */}
      {/* text-xl → tamaño de fuente grande */}
      {/* text-gray-700 → texto gris oscuro */}
      {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
      {/* text-center → centra el texto */}
      {/* solo se muestra si hay un emoji seleccionado */}
    </div>
  );
}
// Fin del componente SelectorEmojis.tsx
