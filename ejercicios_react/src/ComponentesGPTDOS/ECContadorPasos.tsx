import { useState } from "react";
/*
Importa el hook useState desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que ese valor cambia, React vuelve a renderizar el componente con la nueva información.
*/

export default function ContadorPasos() {
  /*
  Declara un componente funcional llamado ContadorPasos.

  export default → permite que este componente pueda importarse directamente desde otros archivos.
  No recibe props, ya que todo el comportamiento (contador y animación) se maneja internamente.
  */

  const [pasos, setPasos] = useState(0);
  /*
  Crea una variable de estado llamada pasos con valor inicial 0.

  🔹 pasos → valor actual del contador de pasos.
  🔹 setPasos → función para incrementar los pasos.
  useState(0) indica que el contador empieza en cero.
  */

  const caminar = () => {
    /*
    Función que incrementa el contador en 1.
    */
    setPasos(pasos + 1);
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/*
      Contenedor principal de la tarjeta.

      🔹 max-w-sm → ancho máximo pequeño.
      🔹 mx-auto → centra horizontalmente.
      🔹 mt-8 → margen superior.
      🔹 p-6 → padding interno.
      🔹 bg-white → fondo blanco.
      🔹 dark:bg-gray-800 → fondo oscuro.
      🔹 border → borde general.
      🔹 border-gray-200 → borde claro.
      🔹 dark:border-gray-700 → borde oscuro.
      🔹 rounded-2xl → esquinas redondeadas.
      🔹 shadow-md → sombra media.
      🔹 text-center → centra el contenido.
      */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Contador de Pasos
      </h2>
      {/*
      Título principal de la tarjeta.

      🔹 text-2xl → tamaño de fuente grande.
      🔹 font-semibold → grosor seminegrita.
      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 mb-6 → margen inferior.
      */}

      <div className="text-6xl mb-4 animate-bounce">
        🦶
      </div>
      {/*
      Emoji de pie caminando.

      🔹 text-6xl → tamaño grande.
      🔹 mb-4 → margen inferior.
      🔹 animate-bounce → animación de rebote para simular caminata (Tailwind).
      */}

      <p className="text-gray-800 dark:text-white text-xl font-medium mb-6">
        Pasos: {pasos}
      </p>
      {/*
      Muestra el contador de pasos.

      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 text-xl → tamaño de fuente grande.
      🔹 font-medium → grosor medio.
      🔹 mb-6 → margen inferior.
      */}

      <button
        onClick={caminar}
        className="px-4 py-2 bg-green-500 text-white rounded-2xl font-medium hover:bg-green-600 transition-colors"
      >
        Caminar
      </button>
      {/*
      Botón para “caminar” (incrementar pasos).

      🔹 onClick → ejecuta la función caminar.
      🔹 px-4 py-2 → padding horizontal y vertical.
      🔹 bg-green-500 → color verde.
      🔹 text-white → texto blanco.
      🔹 rounded-2xl → esquinas redondeadas.
      🔹 font-medium → grosor medio.
      🔹 hover:bg-green-600 → color verde más oscuro al pasar el cursor.
      🔹 transition-colors → transición suave al cambiar color.
      */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento          | Función                                                    |
| ----------------- | ---------------------------------------------------------- |
| useState           | Crea y gestiona el estado del contador de pasos.           |
| pasos / setPasos   | Valor actual y función para actualizar el contador.       |
| caminar            | Función que incrementa el contador en 1.                  |
| Tailwind           | Estiliza contenedor, texto, botón y emoji de forma rápida.|
| animate-bounce     | Animación para el pie, simulando caminata.               |
| onClick            | Ejecuta la función al hacer clic en el botón.             |
*/
