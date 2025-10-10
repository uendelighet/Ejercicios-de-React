import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
🔹 useEffect → ejecuta código después de renderizar el componente, útil para efectos secundarios como llamadas a APIs.
*/

interface Pokemon {
  /*
  Define la estructura de datos de un Pokémon.

  🔹 name → nombre del Pokémon.
  🔹 sprites.front_default → URL de la imagen frontal.
  🔹 types → arreglo con los tipos del Pokémon.
  */
  name: string;
  sprites: { front_default: string };
  types: { type: { name: string } }[];
}

export default function PokemonAleatorio() {
  /*
  Componente funcional que muestra un Pokémon aleatorio desde la PokéAPI.
  */

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  /*
  Estado para almacenar el Pokémon actual.

  🔹 pokemon → valor actual del Pokémon (puede ser null mientras se carga).
  🔹 setPokemon → función para actualizar el estado.
  */

  const [cargando, setCargando] = useState(true);
  /*
  Estado para indicar si se está cargando información.

  🔹 cargando → true mientras se obtiene la información.
  🔹 setCargando → función para actualizar el estado.
  */

  const obtenerPokemon = async () => {
    /*
    Función asíncrona para obtener un Pokémon aleatorio de la PokéAPI.
    */
    setCargando(true);
    // Activa el indicador de carga

    const idAleatorio = Math.floor(Math.random() * 151) + 1;
    // Genera un número aleatorio entre 1 y 151 (Pokémon de la primera generación)

    try {
      const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${idAleatorio}`);
      const datos: Pokemon = await respuesta.json();
      setPokemon(datos);
      setCargando(false);
      /*
      🔹 fetch → hace la petición HTTP.
      🔹 await respuesta.json() → convierte la respuesta en JSON.
      🔹 setPokemon(datos) → actualiza el estado con el Pokémon recibido.
      🔹 setCargando(false) → desactiva el indicador de carga.
      */
    } catch (error) {
      console.error("Error al obtener Pokémon:", error);
      setCargando(false);
    }
  };

  useEffect(() => {
    /*
    useEffect sin dependencias → se ejecuta solo al montar el componente.
    Obtiene un Pokémon aleatorio al inicio.
    */
    obtenerPokemon();
  }, []);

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
        Pokémon Aleatorio
      </h2>
      {/*
      Título principal.

      🔹 text-2xl → tamaño grande.
      🔹 font-semibold → grosor seminegrita.
      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 mb-6 → margen inferior.
      */}

      {cargando ? (
        <p className="text-gray-600 dark:text-gray-400">Cargando Pokémon...</p>
      ) : pokemon ? (
        <div className="space-y-4">
          {/*
          Contenedor de la información del Pokémon.
          space-y-4 → espacio vertical entre elementos
          */}

          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="w-32 h-32 mx-auto"
          />
          {/*
          Imagen del Pokémon.

          🔹 w-32 h-32 → ancho y alto fijo.
          🔹 mx-auto → centrado horizontal.
          */}

          <h3 className="text-xl font-semibold text-gray-800 dark:text-white capitalize">
            {pokemon.name}
          </h3>
          {/*
          Nombre del Pokémon.

          🔹 capitalize → primera letra en mayúscula.
          */}

          <p className="text-gray-700 dark:text-gray-300">
            Tipo: {pokemon.types.map((t) => t.type.name).join(", ")}
          </p>
          {/*
          Tipos del Pokémon.

          🔹 pokemon.types.map → recorre los tipos.
          🔹 join(", ") → separa por comas.
          */}
        </div>
      ) : (
        <p className="text-red-500">No se pudo cargar el Pokémon.</p>
      )}

      <button
        onClick={obtenerPokemon}
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-2xl font-medium hover:bg-blue-600 transition-colors"
      >
        Otro Pokémon
      </button>
      {/*
      Botón para obtener otro Pokémon aleatorio.

      🔹 onClick → llama a la función obtenerPokemon.
      🔹 mt-6 → margen superior.
      🔹 px-4 py-2 → padding.
      🔹 bg-blue-500 → color azul.
      🔹 text-white → texto blanco.
      🔹 rounded-2xl → esquinas redondeadas.
      🔹 font-medium → grosor medio.
      🔹 hover:bg-blue-600 → tono más oscuro al pasar el cursor.
      🔹 transition-colors → transición suave del color.
      */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento           | Función                                                      |
| ----------------- | ------------------------------------------------------------ |
| useState           | Guarda estados de Pokémon y cargando.                        |
| useEffect          | Ejecuta la obtención inicial de Pokémon al montar el componente. |
| obtenerPokemon     | Llama a la PokéAPI para obtener un Pokémon aleatorio.        |
| pokemon / setPokemon | Valor actual del Pokémon y función para actualizarlo.      |
| cargando / setCargando | Controla si se está cargando la información.             |
| Tailwind           | Estiliza tarjeta, textos, imagen y botón de forma rápida.    |
| onClick            | Ejecuta obtenerPokemon al hacer clic en el botón.            |
| capitalize         | Convierte la primera letra del nombre del Pokémon en mayúscula. |
*/
