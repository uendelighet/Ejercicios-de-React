import { useState } from "react";
/*
Importa useState de React.

🔹 useState → permite que un componente recuerde valores entre renderizados.
*/

export default function LikeAnimado() {
  /*
  Componente funcional que muestra un botón de "like" con animación de corazón y contador.
  */

  const [liked, setLiked] = useState(false);
  /*
  Estado que indica si el usuario ha dado like.

  🔹 liked → true si se ha dado like, false si no.
  */

  const [contador, setContador] = useState(0);
  /*
  Estado que guarda el número total de likes.
  */

  const manejarLike = () => {
    /*
    Función que alterna el estado liked y actualiza el contador.
    */
    if (!liked) {
      setLiked(true);
      setContador(contador + 1);
    } else {
      setLiked(false);
      setContador(contador - 1);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Like Animado
      </h2>
      {/* Título */}

      <button
        onClick={manejarLike}
        className="relative text-4xl"
      >
        <span
          className={`transition-transform duration-300 ${
            liked ? "scale-125 text-red-500" : "text-gray-400"
          }`}
        >
          ❤️
        </span>
      </button>
      {/* Botón de like con animación: 
          - scale-125 → agranda el corazón cuando se da like
          - transition-transform duration-300 → animación suave
          - cambia color según estado
      */}

      <p className="mt-4 text-gray-700 dark:text-gray-300 font-medium">
        {contador} {contador === 1 ? "like" : "likes"}
      </p>
      {/* Contador de likes */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento       | Función                                                                 |
| -------------- | ---------------------------------------------------------------------- |
| useState       | Guarda estado de liked y contador de likes.                              |
| manejarLike    | Alterna el estado liked y ajusta el contador.                            |
| Tailwind       | Estiliza tarjeta, botón, corazón y contador de forma limpia.            |
| transition-transform | Suaviza animación de escala del corazón al hacer like.             |
| scale-125      | Agranda temporalmente el corazón al dar like.                           |
*/
