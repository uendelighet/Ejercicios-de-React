import { useState, useEffect } from "react";
/*
Importa useState y useEffect de React.

🔹 useState → permite guardar el índice de la imagen actual.
🔹 useEffect → permite ejecutar efecto secundario para el cambio automático de imagen.
*/

export default function CarruselImagenes() {
  /*
  Componente funcional que muestra un carrusel de imágenes con transición suave.
  */

  const imagenes = [
    "https://i.imgur.com/7Y5rX6G.jpg",
    "https://i.imgur.com/U8b1G0F.jpg",
    "https://i.imgur.com/1JQ9Zpq.jpg",
    "https://i.imgur.com/3lXqf2W.jpg",
  ];
  /*
  Arreglo con URLs de imágenes a mostrar.
  */

  const [indice, setIndice] = useState(0);
  /*
  Estado que almacena el índice de la imagen actual.
  */

  useEffect(() => {
    /*
    Cambia automáticamente la imagen cada 3 segundos.
    */
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 3000);

    return () => clearInterval(intervalo);
    // Limpia el intervalo al desmontar el componente
  }, [imagenes.length]);

  const siguiente = () => setIndice((prev) => (prev + 1) % imagenes.length);
  /*
  Función para ir a la siguiente imagen manualmente.
  */

  const anterior = () =>
    setIndice((prev) => (prev - 1 + imagenes.length) % imagenes.length);
  /*
  Función para ir a la imagen anterior manualmente.
  */

  return (
    <div className="max-w-lg mx-auto mt-8 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
        Carrusel de Imágenes
      </h2>
      {/* Título */}

      <div className="relative">
        {/* Contenedor de la imagen y flechas */}
        <img
          src={imagenes[indice]}
          alt={`Imagen ${indice + 1}`}
          className="w-full h-64 object-cover rounded-xl transition-transform duration-700 ease-in-out"
        />
        {/* Imagen actual */}
        {/* transition-transform → animación suave al cambiar de imagen */}

        {/* Flechas */}
        <button
          onClick={anterior}
          className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white rounded-full p-2 hover:bg-gray-300 dark:hover:bg-gray-500 transition"
        >
          ◀
        </button>
        <button
          onClick={siguiente}
          className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white rounded-full p-2 hover:bg-gray-300 dark:hover:bg-gray-500 transition"
        >
          ▶
        </button>
      </div>

      {/* Indicador de posición */}
      <div className="flex justify-center mt-3 space-x-2">
        {imagenes.map((_, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full ${
              i === indice ? "bg-blue-500" : "bg-gray-400 dark:bg-gray-500"
            } transition-all`}
          ></span>
        ))}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento          | Función                                                                 |
| ----------------- | ---------------------------------------------------------------------- |
| useState           | Guarda el índice de la imagen actual.                                   |
| useEffect          | Permite cambiar la imagen automáticamente cada 3 segundos.             |
| siguiente/anterior | Funciones para cambiar imagen manualmente con flechas.                 |
| Tailwind           | Estiliza contenedor, imagen, flechas y puntos indicadores.             |
| transition-transform | Suaviza animación de cambio de imagen.                                |
| Indicador          | Muestra cuál imagen está activa mediante puntos de color.              |
*/
