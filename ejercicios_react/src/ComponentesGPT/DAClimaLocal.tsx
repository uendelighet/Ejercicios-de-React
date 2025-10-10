import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function ClimaLocal() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // ClimaLocal → nombre del componente.

  const [clima, setClima] = useState<string>("Soleado");
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto.
  // clima → valor actual del estado.
  // setClima → función que actualiza el estado.
  // "Soleado" → valor inicial del clima.

  const cambiarClima = () => {
    // función para cambiar el clima aleatoriamente.
    const opciones = ["Soleado", "Nublado", "Lluvia"];
    // opciones → arreglo con los posibles climas.
    const indice = Math.floor(Math.random() * opciones.length);
    // Math.random() → genera un número aleatorio entre 0 y 1.
    // Math.floor() → redondea hacia abajo.
    // indice → número aleatorio entre 0 y 2.
    setClima(opciones[indice]);
    // setClima → actualiza el estado con el clima seleccionado aleatoriamente.
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Clima Local
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta de clima */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-xl font-medium text-gray-700 dark:text-gray-300 mb-4">
          Clima actual: {clima}
        </p>
        {/* texto que muestra el clima */}
        {/* text-xl → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-700 → texto gris oscuro */}
        {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
        {/* mb-4 → margen inferior */}

        <button
          onClick={cambiarClima}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Cambiar Clima
        </button>
        {/* botón para cambiar el clima */}
        {/* onClick → ejecuta la función al hacer clic */}
        {/* px-4 py-2 → padding horizontal y vertical */}
        {/* bg-blue-500 → fondo azul */}
        {/* text-white → texto blanco */}
        {/* rounded-lg → esquinas ligeramente redondeadas */}
        {/* hover:bg-blue-600 → cambia de color al pasar el mouse */}
        {/* transition-colors → animación suave del cambio de color */}
      </div>
    </div>
  );
}
// Fin del componente ClimaLocal.tsx
