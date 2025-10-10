import { useState } from "react";
/*
Importa el hook useState desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que ese valor cambia, React vuelve a renderizar el componente con la nueva información.
*/

export default function RuedaColores() {
  /*
  Componente funcional que muestra una rueda de colores giratoria.
  */

  const colores = ["#FF4D4D", "#FFB84D", "#FFD24D", "#4DFF4D", "#4DD2FF", "#804DFF"];
  /*
  Arreglo de colores hexadecimales que representan los segmentos de la rueda.
  */

  const [rotacion, setRotacion] = useState(0);
  /*
  Estado que controla el ángulo de rotación de la rueda.

  🔹 rotacion → valor actual del ángulo en grados.
  🔹 setRotacion → función para actualizar la rotación.
  */

  const [colorSeleccionado, setColorSeleccionado] = useState<string | null>(null);
  /*
  Estado para almacenar el color seleccionado después de girar.

  🔹 colorSeleccionado → valor actual del color elegido.
  🔹 setColorSeleccionado → función para actualizarlo.
  */

  const girarRueda = () => {
    /*
    Función que simula girar la rueda y seleccionar un color al azar.
    */
    const nuevoRotacion = rotacion + 360 + Math.floor(Math.random() * 360);
    setRotacion(nuevoRotacion);
    // Se suma 360 para animar varias vueltas completas + un ángulo aleatorio

    const indiceColor = Math.floor(Math.random() * colores.length);
    setColorSeleccionado(colores[indiceColor]);
    // Selecciona un color aleatorio del arreglo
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
      🔹 border-gray-200 → borde gris claro.
      🔹 dark:border-gray-700 → borde oscuro.
      🔹 rounded-2xl → esquinas redondeadas.
      🔹 shadow-md → sombra media.
      🔹 text-center → centra el contenido.
      */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Rueda de Colores
      </h2>
      {/*
      Título principal.

      🔹 text-2xl → tamaño grande.
      🔹 font-semibold → grosor seminegrita.
      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 mb-6 → margen inferior.
      */}

      <div
        className="w-64 h-64 mx-auto rounded-full border-4 border-gray-300 dark:border-gray-600 overflow-hidden relative transition-transform duration-1000 ease-in-out"
        style={{ transform: `rotate(${rotacion}deg)` }}
      >
        {/*
        Círculo que representa la rueda de colores.

        🔹 w-64 h-64 → ancho y alto fijo.
        🔹 mx-auto → centrado horizontal.
        🔹 rounded-full → círculo perfecto.
        🔹 border-4 → borde grueso.
        🔹 border-gray-300 → borde claro.
        🔹 dark:border-gray-600 → borde oscuro en modo oscuro.
        🔹 overflow-hidden → recorta contenido.
        🔹 relative → necesario para posicionar segmentos si se añaden.
        🔹 transition-transform duration-1000 ease-in-out → animación suave al girar.
        🔹 style → aplica la rotación dinámica según el estado rotacion.
        */}

        {colores.map((color, index) => (
          <div
            key={index}
            className="absolute w-1/2 h-1/2 top-0 left-1/2 origin-bottom-left"
            style={{ backgroundColor: color, transform: `rotate(${(360 / colores.length) * index}deg)` }}
          />
        ))}
        {/*
        Segmentos de la rueda:

        🔹 absolute → posicionamiento relativo al contenedor.
        🔹 w-1/2 h-1/2 → ocupa un cuarto de la rueda.
        🔹 top-0 left-1/2 → coloca cada segmento en la esquina superior derecha.
        🔹 origin-bottom-left → punto de rotación para formar la sección circular.
        🔹 transform: rotate(...) → rota cada segmento para formar la rueda completa.
        🔹 backgroundColor → color del segmento.
        */}
      </div>

      <button
        onClick={girarRueda}
        className="mt-6 px-4 py-2 bg-purple-500 text-white rounded-2xl font-medium hover:bg-purple-600 transition-colors"
      >
        Girar
      </button>
      {/*
      Botón para girar la rueda.

      🔹 onClick → ejecuta la función girarRueda.
      🔹 mt-6 → margen superior.
      🔹 px-4 py-2 → padding.
      🔹 bg-purple-500 → color morado.
      🔹 text-white → texto blanco.
      🔹 rounded-2xl → esquinas redondeadas.
      🔹 font-medium → grosor medio.
      🔹 hover:bg-purple-600 → tono más oscuro al pasar el cursor.
      🔹 transition-colors → transición suave del color.
      */}

      {colorSeleccionado && (
        <p className="mt-4 text-gray-800 dark:text-white font-semibold">
          Color seleccionado: <span style={{ color: colorSeleccionado }}>{colorSeleccionado}</span>
        </p>
      )}
      {/*
      Texto que muestra el color seleccionado.

      🔹 mt-4 → margen superior.
      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 font-semibold → grosor seminegrita.
      🔹 span → aplica el color seleccionado al texto.
      */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento               | Función                                                   |
| ---------------------- | -------------------------------------------------------- |
| useState               | Guarda el estado de rotación y color seleccionado.       |
| rotacion / setRotacion | Ángulo de rotación de la rueda y función para actualizarlo. |
| colorSeleccionado      | Almacena el color elegido al girar.                     |
| Tailwind               | Estiliza la tarjeta, la rueda, segmentos y botón.        |
| transition-transform   | Aplica animación suave al girar la rueda.               |
| origin-bottom-left     | Permite que los segmentos roten desde el centro correcto para formar la rueda. |
| onClick                | Ejecuta la función girar la rueda al hacer clic.        |
*/
