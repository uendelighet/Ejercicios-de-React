import { useState } from "react";
/*
Importa useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Opcion {
  nombre: string;  // Nombre de la opción de votación
  votos: number;   // Cantidad de votos recibidos
}

export default function SimuladorVotacion() {
  /*
  Componente funcional que permite votar entre varias opciones
  y muestra los resultados en tiempo real con barras animadas.
  */

  const [opciones, setOpciones] = useState<Opcion[]>([
    { nombre: "Opción A", votos: 0 },
    { nombre: "Opción B", votos: 0 },
    { nombre: "Opción C", votos: 0 },
  ]);
  /*
  Estado que guarda las opciones y sus votos.

  🔹 opciones → arreglo con objetos {nombre, votos}.
  🔹 setOpciones → función para actualizar votos.
  */

  const totalVotos = opciones.reduce((acc, opt) => acc + opt.votos, 0);
  /*
  Calcula el total de votos sumando los votos de todas las opciones.
  */

  const votar = (indice: number) => {
    /*
    Función que incrementa el voto de la opción seleccionada.
    */
    setOpciones((prev) =>
      prev.map((opt, i) =>
        i === indice ? { ...opt, votos: opt.votos + 1 } : opt
      )
    );
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Simulador de Votación
      </h2>

      <div className="space-y-4">
        {opciones.map((opt, i) => {
          const porcentaje = totalVotos
            ? Math.round((opt.votos / totalVotos) * 100)
            : 0;

          return (
            <div key={i}>
              <button
                onClick={() => votar(i)}
                className="w-full text-left px-4 py-2 mb-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                {opt.nombre} ({opt.votos} votos)
              </button>

              <div className="w-full bg-gray-300 dark:bg-gray-700 h-4 rounded-lg overflow-hidden">
                <div
                  className="bg-green-500 h-4 rounded-lg transition-all duration-500"
                  style={{ width: `${porcentaje}%` }}
                ></div>
              </div>
              <p className="text-right text-sm text-gray-700 dark:text-gray-300">
                {porcentaje}%
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                  | Función                                                                 |
| ------------------------- | ---------------------------------------------------------------------- |
| useState                   | Maneja opciones y cantidad de votos.                                    |
| Opcion                     | Interfaz que define nombre y votos de cada opción.                     |
| totalVotos                 | Calcula el total de votos actuales para mostrar porcentajes.           |
| votar(indice)              | Incrementa el voto de la opción seleccionada y actualiza el estado.    |
| Tailwind                   | Estiliza tarjeta, botones y barras de forma rápida y responsive.       |
| transition-all duration-500| Anima la barra de porcentaje de forma suave al cambiar los votos.      |
*/
