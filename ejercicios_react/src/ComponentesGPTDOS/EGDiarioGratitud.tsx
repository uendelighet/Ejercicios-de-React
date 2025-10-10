import { useState } from "react";
/*
Importa el hook useState desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que ese valor cambia, React vuelve a renderizar el componente con la nueva información.
*/

interface Entrada {
  /*
  Define la estructura de cada entrada de gratitud.

  🔹 texto → contenido escrito por el usuario.
  🔹 fecha → fecha y hora en que se guardó la entrada.
  */
  texto: string;
  fecha: Date;
}

export default function DiarioGratitud() {
  /*
  Componente funcional que permite registrar y visualizar entradas diarias de gratitud.
  */

  const [entrada, setEntrada] = useState("");
  /*
  Estado para almacenar el texto que el usuario está escribiendo en tiempo real.

  🔹 entrada → valor actual del input.
  🔹 setEntrada → función para actualizarlo.
  */

  const [entradas, setEntradas] = useState<Entrada[]>([]);
  /*
  Estado que almacena todas las entradas guardadas.

  🔹 entradas → arreglo de entradas de gratitud.
  🔹 setEntradas → función para actualizarlo.
  */

  const agregarEntrada = () => {
    /*
    Función que agrega la entrada actual al diario.
    */
    if (!entrada.trim()) return;
    // Evita agregar entradas vacías

    const nuevaEntrada: Entrada = {
      texto: entrada,
      fecha: new Date(),
    };
    setEntradas([nuevaEntrada, ...entradas]);
    // Agrega la nueva entrada al inicio del arreglo para mostrar primero las más recientes

    setEntrada("");
    // Limpia el input
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/*
      Contenedor principal de la tarjeta.

      🔹 max-w-md → ancho máximo medio.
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
      */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
        Diario de Gratitud
      </h2>
      {/*
      Título principal de la tarjeta.

      🔹 text-2xl → tamaño grande.
      🔹 font-semibold → grosor seminegrita.
      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 mb-4 → margen inferior.
      🔹 text-center → centra el título.
      */}

      <textarea
        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg mb-4 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Escribe algo por lo que estás agradecido hoy..."
        value={entrada}
        onChange={(e) => setEntrada(e.target.value)}
        rows={3}
      />
      {/*
      Textarea para escribir la entrada de gratitud.

      🔹 w-full → ocupa todo el ancho.
      🔹 p-3 → padding interno.
      🔹 border → borde general.
      🔹 border-gray-300 / dark:border-gray-600 → borde claro u oscuro según modo.
      🔹 rounded-lg → esquinas ligeramente redondeadas.
      🔹 mb-4 → margen inferior.
      🔹 bg-gray-50 / dark:bg-gray-700 → fondo según modo.
      🔹 text-gray-800 / dark:text-white → texto según modo.
      🔹 focus:outline-none → quita borde por defecto al enfocar.
      🔹 focus:ring-2 focus:ring-blue-500 → resalta el borde azul al enfocar.
      🔹 rows={3} → altura inicial del textarea.
      🔹 value / onChange → controlado por React con el estado entrada.
      */}

      <button
        onClick={agregarEntrada}
        className="w-full py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors mb-6"
      >
        Agregar
      </button>
      {/*
      Botón para guardar la entrada.

      🔹 onClick → ejecuta agregarEntrada.
      🔹 w-full → ancho completo.
      🔹 py-2 → padding vertical.
      🔹 bg-green-500 → color verde.
      🔹 text-white → texto blanco.
      🔹 rounded-lg → esquinas redondeadas.
      🔹 font-medium → grosor medio.
      🔹 hover:bg-green-600 → color más oscuro al pasar el cursor.
      🔹 transition-colors → transición suave del color.
      🔹 mb-6 → margen inferior.
      */}

      <div className="space-y-4">
        {entradas.map((e, index) => (
          <div
            key={index}
            className="p-4 bg-gray-100 dark:bg-gray-700 rounded-xl shadow-sm"
          >
            <p className="text-gray-800 dark:text-white">{e.texto}</p>
            <p className="text-gray-500 dark:text-gray-300 text-sm mt-1">
              {e.fecha.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
      {/*
      Lista de entradas de gratitud en tarjetas.

      🔹 space-y-4 → separación vertical entre tarjetas.
      🔹 p-4 → padding interno de cada tarjeta.
      🔹 bg-gray-100 / dark:bg-gray-700 → fondo según modo.
      🔹 rounded-xl → esquinas redondeadas.
      🔹 shadow-sm → sombra suave.
      🔹 {e.texto} → muestra el contenido de la entrada.
      🔹 {e.fecha.toLocaleString()} → muestra la fecha y hora en formato local.
      */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                | Función                                                   |
| ----------------------- | --------------------------------------------------------- |
| useState                | Guarda el estado del textarea y las entradas del diario. |
| entrada / setEntrada    | Texto actual escrito en el textarea.                     |
| entradas / setEntradas  | Arreglo con todas las entradas guardadas.                |
| agregarEntrada          | Función que agrega una nueva entrada al diario.          |
| Tailwind                | Estiliza tarjeta, textarea, botones y entradas.          |
| value / onChange        | Mantiene el textarea controlado por React.               |
| toLocaleString()        | Formatea la fecha de la entrada para mostrarla legible.  |
*/
