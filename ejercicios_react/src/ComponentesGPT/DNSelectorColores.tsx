import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function SelectorColores() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // SelectorColores → nombre del componente.

  const colores = ["red", "green", "blue", "yellow", "purple"];
  // arreglo de colores disponibles
  // cada color se usará para cambiar el fondo de la tarjeta

  const [colorSeleccionado, setColorSeleccionado] = useState<string>("white");
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto (nombre de color).
  // colorSeleccionado → color actual de la tarjeta.
  // setColorSeleccionado → función para actualizar el color.
  // "white" → color inicial de la tarjeta.

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Selector de Colores
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div
        className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md mb-6"
        style={{ backgroundColor: colorSeleccionado }}
      >
        {/* tarjeta que cambia de color */}
        {/* p-6 → padding interno */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* mb-6 → margen inferior */}
        {/* style → cambia el fondo según colorSeleccionado */}
        <p className="text-center text-gray-800 dark:text-white font-medium">
          Color seleccionado: {colorSeleccionado}
        </p>
        {/* texto que indica el color seleccionado */}
        {/* text-center → centra el texto */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}
        {/* font-medium → grosor medio */}
      </div>

      <div className="flex justify-center gap-4">
        {/* contenedor de botones */}
        {/* flex → layout flexible */}
        {/* justify-center → centra horizontalmente */}
        {/* gap-4 → espacio entre botones */}

        {colores.map((color) => (
          <button
            key={color}
            onClick={() => setColorSeleccionado(color)}
            className={`w-10 h-10 rounded-full border-2 border-gray-300 focus:outline-none`}
            style={{ backgroundColor: color }}
          ></button>
          // botón de color
          // key → identificador único para cada botón
          // onClick → cambia el colorSeleccionado al color del botón
          // w-10 h-10 → tamaño del botón (cuadrado)
          // rounded-full → botón circular
          // border-2 border-gray-300 → borde gris
          // focus:outline-none → quita borde de enfoque predeterminado
          // style → fondo del botón según el color
        ))}
      </div>
    </div>
  );
}
// Fin del componente SelectorColores.tsx
