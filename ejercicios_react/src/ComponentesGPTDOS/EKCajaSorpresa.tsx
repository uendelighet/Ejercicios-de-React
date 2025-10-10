import { useState } from "react";
/*
Importa useState de React para manejar estado interno.
🔹 useState → permite que el componente recuerde valores entre renderizados.
*/

export default function CajaSorpresa() {
  /*
  Componente funcional que muestra una caja animada con sorpresa.
  */

  const [abierta, setAbierta] = useState(false);
  /*
  Estado que indica si la caja está abierta.
  - abierta → true si la caja está abierta, false si está cerrada.
  - setAbierta → función para cambiar el estado.
  */

  const [sorpresa, setSorpresa] = useState<string | null>(null);
  /*
  Estado que guarda el contenido de la sorpresa.
  Puede ser un texto o la URL de una imagen.
  */

  const mostrarSorpresa = () => {
    /*
    Función que genera una sorpresa al abrir la caja.
    */
    const sorpresas = [
      "🎉 ¡Felicidades!",
      "🌟 ¡Eres increíble!",
      "💌 Mensaje secreto",
      "🍪 ¡Galleta virtual!",
      "https://i.imgur.com/7yUvePI.png", // ejemplo imagen sorpresa
    ];

    const aleatorio = sorpresas[Math.floor(Math.random() * sorpresas.length)];
    setSorpresa(aleatorio);
    setAbierta(true);
  };

  const cerrarCaja = () => {
    setAbierta(false);
    setSorpresa(null);
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Caja de Sorpresa
      </h2>
      {/* Título */}

      <div
        className={`w-40 h-40 mx-auto rounded-xl border-4 border-gray-400 dark:border-gray-600 flex items-center justify-center text-4xl cursor-pointer transform transition-all duration-700 ${
          abierta ? "scale-110 rotate-12 bg-yellow-200 dark:bg-yellow-500" : "bg-gray-100 dark:bg-gray-700"
        }`}
        onClick={abierta ? cerrarCaja : mostrarSorpresa}
      >
        {/* Caja animada */}
        {abierta && sorpresa ? (
          typeof sorpresa === "string" && sorpresa.startsWith("http") ? (
            <img src={sorpresa} alt="Sorpresa" className="w-32 h-32 object-contain" />
          ) : (
            <span>{sorpresa}</span>
          )
        ) : (
          "🎁"
        )}
      </div>
      {/* 
      - scale-110 y rotate-12 → animación de apertura divertida.
      - transform transition-all duration-700 → transición suave.
      - onClick → alterna entre abrir y cerrar.
      */}

      <p className="mt-4 text-gray-700 dark:text-gray-300">
        {abierta ? "Haz clic para cerrar" : "Haz clic para abrir"}
      </p>
      {/* Indicaciones */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento         | Función                                                                 |
| ---------------- | ----------------------------------------------------------------------- |
| useState          | Maneja el estado de apertura y el contenido sorpresa.                   |
| mostrarSorpresa   | Selecciona aleatoriamente un texto o imagen de sorpresa.                |
| cerrarCaja        | Resetea la caja a su estado cerrado.                                     |
| Tailwind          | Estiliza caja, contenedor, animaciones y colores de forma responsiva.   |
| transition-all    | Suaviza cambios de tamaño, rotación y color al abrir/cerrar la caja.    |
| transform         | Permite aplicar animaciones de escala y rotación.                        |
*/
