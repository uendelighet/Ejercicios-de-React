import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

🔹 useState → permite almacenar valores que cambian en el tiempo.
🔹 useEffect → ejecuta código después del renderizado, útil para temporizadores.
*/

interface Pregunta {
  pregunta: string;       // Texto de la pregunta
  opciones: string[];     // Opciones de respuesta
  correcta: string;       // Respuesta correcta
}

/*
Define la estructura de cada pregunta.
*/

export default function QuizTemporizado() {
  /*
  Componente funcional que muestra un mini quiz con temporizador por pregunta.
  */

  const preguntas: Pregunta[] = [
    { pregunta: "¿Capital de Francia?", opciones: ["París", "Madrid", "Roma"], correcta: "París" },
    { pregunta: "¿2 + 2?", opciones: ["3", "4", "5"], correcta: "4" },
    { pregunta: "¿Color del cielo despejado?", opciones: ["Azul", "Verde", "Rojo"], correcta: "Azul" },
  ];
  /*
  Lista de preguntas del quiz.
  */

  const [indice, setIndice] = useState(0);
  /*
  Estado que guarda la pregunta actual.
  */

  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState("");
  /*
  Estado que guarda la opción seleccionada por el usuario.
  */

  const [puntaje, setPuntaje] = useState(0);
  /*
  Estado que almacena la cantidad de respuestas correctas.
  */

  const [tiempo, setTiempo] = useState(10);
  /*
  Temporizador por pregunta (segundos).
  */

  useEffect(() => {
    /*
    Temporizador que se ejecuta cada segundo.
    */
    if (tiempo === 0) {
      // Si se termina el tiempo, pasa a la siguiente pregunta
      siguientePregunta();
      return;
    }

    const timer = setTimeout(() => setTiempo(tiempo - 1), 1000);
    return () => clearTimeout(timer);
  }, [tiempo]);
  // Dependencia en tiempo → se ejecuta cada vez que cambia tiempo

  const seleccionarRespuesta = (opcion: string) => {
    /*
    Función para seleccionar respuesta.
    */
    setRespuestaSeleccionada(opcion);
    if (opcion === preguntas[indice].correcta) {
      setPuntaje(puntaje + 1);
    }
  };

  const siguientePregunta = () => {
    /*
    Pasa a la siguiente pregunta y reinicia temporizador y selección.
    */
    setRespuestaSeleccionada("");
    setTiempo(10);
    setIndice((prev) => (prev + 1 < preguntas.length ? prev + 1 : prev));
  };

  return (
    <div className="max-w-lg mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Mini Quiz Temporizado
      </h2>
      {/* Título */}

      {indice < preguntas.length ? (
        <>
          <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">
            {preguntas[indice].pregunta}
          </p>
          {/* Pregunta actual */}

          <div className="grid grid-cols-1 gap-3 mb-4">
            {preguntas[indice].opciones.map((opcion) => (
              <button
                key={opcion}
                onClick={() => seleccionarRespuesta(opcion)}
                disabled={!!respuestaSeleccionada}
                className={`px-4 py-2 rounded-lg border transition ${
                  respuestaSeleccionada
                    ? opcion === preguntas[indice].correcta
                      ? "bg-green-500 text-white border-green-500"
                      : opcion === respuestaSeleccionada
                      ? "bg-red-500 text-white border-red-500"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                {opcion}
              </button>
            ))}
          </div>
          {/* Opciones con colores según respuesta */}

          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Tiempo restante: {tiempo}s
          </p>
          {/* Temporizador */}

          <button
            onClick={siguientePregunta}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Siguiente
          </button>
          {/* Botón para pasar pregunta */}
        </>
      ) : (
        <p className="text-xl font-semibold text-gray-800 dark:text-white">
          Quiz terminado! Puntaje: {puntaje} / {preguntas.length}
        </p>
      )}
      {/* Mensaje final al terminar todas las preguntas */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                  | Función                                                                 |
| ------------------------- | ---------------------------------------------------------------------- |
| useState                   | Guarda estado de índice, respuesta seleccionada, puntaje y tiempo.      |
| useEffect                  | Temporizador que disminuye cada segundo y cambia pregunta si llega a 0. |
| seleccionarRespuesta       | Evalúa la respuesta y actualiza puntaje.                                |
| siguientePregunta          | Pasa a la siguiente pregunta y reinicia temporizador.                   |
| Tailwind                   | Estiliza tarjeta, botones y temporizador de manera limpia y responsive.|
| grid / gap                 | Distribuye botones de opciones de forma uniforme.                       |
| transition / hover         | Animaciones suaves en botones y cambios de color según respuesta.       |
*/
