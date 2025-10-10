import { useState } from "react";
/*
Importa useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que el valor cambia, React vuelve a renderizar el componente.
*/

interface Animal {
  /*
  Define la estructura de cada animal.

  🔹 nombre → nombre del animal.
  🔹 imagen → URL de la imagen del animal.
  🔹 sonido → URL del archivo de audio del animal.
  */
  nombre: string;
  imagen: string;
  sonido: string;
}

export default function AnimalRandom() {
  /*
  Componente funcional que muestra un animal aleatorio con imagen y sonido.
  */

  const animales: Animal[] = [
    {
      nombre: "Perro",
      imagen: "https://placedog.net/400/300",
      sonido: "https://www.soundjay.com/animal/dog-bark-01.mp3",
    },
    {
      nombre: "Gato",
      imagen: "https://placekitten.com/400/300",
      sonido: "https://www.soundjay.com/animal/cat-meow-1.mp3",
    },
    {
      nombre: "Vaca",
      imagen: "https://www.fillmurray.com/400/300", // reemplaza con imagen de vaca real si quieres
      sonido: "https://www.soundjay.com/animal/cow-moo-1.mp3",
    },
  ];
  /*
  Arreglo de animales con su nombre, imagen y sonido correspondiente.
  */

  const [animalActual, setAnimalActual] = useState<Animal>(animales[0]);
  /*
  Estado que guarda el animal actualmente mostrado.

  🔹 animalActual → animal visible.
  🔹 setAnimalActual → función para actualizarlo.
  */

  const mostrarAnimal = () => {
    /*
    Función que selecciona un animal aleatorio del arreglo.
    */
    const indice = Math.floor(Math.random() * animales.length);
    setAnimalActual(animales[indice]);
  };

  const reproducirSonido = () => {
    /*
    Función que reproduce el sonido del animal actual.
    */
    const audio = new Audio(animalActual.sonido);
    audio.play();
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/*
      Contenedor principal de la tarjeta.
      */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
        Animal al Azar
      </h2>
      {/*
      Título de la tarjeta.
      */}

      <div className="mb-4">
        <img
          src={animalActual.imagen}
          alt={animalActual.nombre}
          className="w-full h-64 object-cover rounded-xl cursor-pointer hover:scale-105 transition-transform"
          onClick={reproducirSonido}
        />
        {/*
        Imagen del animal.

        🔹 w-full h-64 → tamaño fijo.
        🔹 object-cover → mantiene proporción y recorta si es necesario.
        🔹 rounded-xl → esquinas redondeadas.
        🔹 cursor-pointer → indica que es clickeable.
        🔹 hover:scale-105 → efecto zoom al pasar el cursor.
        🔹 transition-transform → animación suave del zoom.
        🔹 onClick → reproduce el sonido del animal.
        */}
      </div>

      <p className="text-gray-800 dark:text-white font-medium mb-4">{animalActual.nombre}</p>
      {/*
      Nombre del animal.

      🔹 text-gray-800 / dark:text-white → color según modo.
      🔹 font-medium → grosor medio.
      🔹 mb-4 → margen inferior.
      */}

      <button
        onClick={mostrarAnimal}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
      >
        Mostrar otro animal
      </button>
      {/*
      Botón para mostrar un animal aleatorio.

      🔹 onClick → ejecuta mostrarAnimal.
      🔹 px-4 py-2 → padding.
      🔹 bg-blue-500 → color azul principal.
      🔹 text-white → texto blanco.
      🔹 rounded-lg → esquinas redondeadas.
      🔹 hover:bg-blue-600 → color más oscuro al pasar el cursor.
      🔹 transition-colors → transición suave del color.
      */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento               | Función                                                       |
| ---------------------- | ------------------------------------------------------------ |
| useState                | Guarda el estado del animal actual mostrado.                |
| animales                | Arreglo de animales con nombre, imagen y sonido.            |
| animalActual / setAnimalActual | Maneja qué animal se muestra actualmente.                  |
| mostrarAnimal           | Selecciona un animal aleatorio del arreglo.                 |
| reproducirSonido        | Reproduce el audio del animal actual al hacer clic en la imagen. |
| Tailwind                | Estiliza tarjeta, imagen, texto y botones.                  |
| onClick                 | Eventos de React para mostrar otro animal o reproducir sonido. |
*/
