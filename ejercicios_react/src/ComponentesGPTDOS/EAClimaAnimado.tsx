import { useState } from "react";
/*
Importa el hook useState desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que ese valor cambia, React vuelve a renderizar el componente con la nueva información.
*/

type Clima = "soleado" | "lluvia" | "nieve";
/*
Define un tipo Clima que solo puede tener uno de estos tres valores de texto.

🔹 Clima → restringe los posibles estados del clima a "soleado", "lluvia" o "nieve".
*/

export default function ClimaAnimado() {
  /*
  Declara un componente funcional llamado ClimaAnimado.

  export default → permite que este componente pueda importarse directamente desde otros archivos.
  No recibe props, ya que todo el comportamiento (mostrar y cambiar clima) se maneja internamente.
  */

  const [clima, setClima] = useState<Clima>("soleado");
  /*
  Crea una variable de estado llamada clima con valor inicial "soleado".

  - clima → valor actual del clima que se muestra.
  - setClima → función que permite modificar el clima.
  useState<Clima>("soleado") indica que el valor inicial será "soleado".
  */

  const cambiarClima = () => {
    /*
    Función que selecciona un clima aleatorio de la lista y actualiza el estado.
    */
    const opciones: Clima[] = ["soleado", "lluvia", "nieve"];
    const aleatorio = opciones[Math.floor(Math.random() * opciones.length)];
    setClima(aleatorio);
    /*
    - opciones → arreglo con los posibles climas.
    - Math.random() → número decimal aleatorio entre 0 y 1.
    - Math.floor() → redondea hacia abajo al entero más cercano.
    - setClima(aleatorio) → actualiza el estado y React vuelve a renderizar el componente.
    */
  };

  return (
    <div className="max-w-sm mx-auto mt-8">
      {/*
      Contenedor principal de la tarjeta.

      🔹 max-w-sm → ancho máximo pequeño.
      🔹 mx-auto → centra horizontalmente.
      🔹 mt-8 → margen superior.
      */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Clima Animado
      </h2>
      {/*
      Título principal de la tarjeta.

      🔹 text-2xl → tamaño de fuente grande.
      🔹 font-semibold → grosor seminegrita.
      🔹 text-gray-800 → texto gris oscuro.
      🔹 dark:text-white → texto blanco en modo oscuro.
      🔹 mb-6 → margen inferior.
      🔹 text-center → centra el texto.
      */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md flex flex-col items-center space-y-4">
        {/*
        Tarjeta principal con información y animación del clima.

        🔹 p-6 → padding interno.
        🔹 bg-white → fondo blanco.
        🔹 dark:bg-gray-800 → fondo oscuro.
        🔹 border → borde general.
        🔹 border-gray-200 → borde claro.
        🔹 dark:border-gray-700 → borde oscuro.
        🔹 rounded-2xl → esquinas redondeadas.
        🔹 shadow-md → sombra media.
        🔹 flex flex-col items-center → flex vertical y contenido centrado horizontalmente.
        🔹 space-y-4 → espacio entre elementos verticales.
        */}

        <div
          className={`text-6xl ${
            clima === "soleado"
              ? "animate-spin-slow"
              : clima === "lluvia"
              ? "animate-bounce"
              : "animate-pulse"
          }`}
        >
          {clima === "soleado" ? "☀️" : clima === "lluvia" ? "🌧️" : "❄️"}
        </div>
        {/*
        Icono del clima.

        🔹 text-6xl → tamaño grande del emoji.
        🔹 animate-spin-slow → rotación lenta para el sol.
        🔹 animate-bounce → rebote para lluvia.
        🔹 animate-pulse → efecto de parpadeo para nieve.
        */}

        <p className="text-gray-800 dark:text-white font-medium text-lg capitalize">
          {clima}
        </p>
        {/*
        Muestra el nombre del clima en texto.

        🔹 text-gray-800 → gris oscuro.
        🔹 dark:text-white → blanco en modo oscuro.
        🔹 font-medium → grosor medio.
        🔹 text-lg → tamaño de fuente grande.
        🔹 capitalize → primera letra en mayúscula.
        */}

        <button
          onClick={cambiarClima}
          className="px-4 py-2 bg-blue-500 text-white rounded-2xl font-medium hover:bg-blue-600 transition-colors"
        >
          Cambiar Clima
        </button>
        {/*
        Botón para cambiar el clima.

        🔹 onClick → llama a la función cambiarClima.
        🔹 px-4 py-2 → padding horizontal y vertical.
        🔹 bg-blue-500 → color de fondo azul.
        🔹 text-white → texto blanco.
        🔹 rounded-2xl → bordes redondeados.
        🔹 font-medium → grosor medio.
        🔹 hover:bg-blue-600 → cambio de color al pasar el cursor.
        🔹 transition-colors → transición suave del color.
        */}
      </div>

      <style>
        {`
        .animate-spin-slow { animation: spin 5s linear infinite; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}
      </style>
      {/*
      Definición de la animación personalizada para el sol.

      🔹 animate-spin-slow → clase que aplica la animación de rotación lenta.
      🔹 @keyframes spin → define el ciclo de rotación de 0 a 360 grados infinitamente.
      */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                     | Función                                                      |
| ---------------------------- | ------------------------------------------------------------ |
| useState                      | Crea y gestiona el estado del clima.                         |
| clima / setClima              | Valor actual y función para actualizar el clima.             |
| cambiarClima                  | Selecciona un clima aleatorio y actualiza el estado.         |
| Emoji del clima               | Muestra visualmente el clima con animación CSS.              |
| Tailwind                      | Estiliza la tarjeta, botones y textos de forma rápida.       |
| onClick                       | Ejecuta funciones cuando se hace clic en un elemento.        |
| animate-spin-slow / bounce / pulse | Animaciones aplicadas a los emojis según el clima.      |
*/
