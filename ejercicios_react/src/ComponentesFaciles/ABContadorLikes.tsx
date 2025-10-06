import { useState } from "react";
/*
Importa el hook useState desde React.

useState → es una función especial que permite a los componentes funcionales manejar valores que cambian con el tiempo (estado local).
Cuando ese valor cambia, el componente se vuelve a renderizar automáticamente.
*/

interface Props {
  nombre: string;
}
/*
Define una interfaz llamada Props para tipar las propiedades (props) que el componente recibe.

nombre → es un string que representa el nombre del autor o usuario del post.
Gracias a TypeScript, si intentas usar <ContadorLikes /> sin pasarle un nombre, el compilador mostrará un error.
*/

export default function ContadorLikes({ nombre }: Props) {
  /*
  Declara el componente funcional ContadorLikes y exporta su definición por defecto (default).
  
  { nombre }: Props → desestructuración con tipado.
  En lugar de acceder a props.nombre, se extrae directamente la propiedad "nombre".
  TypeScript valida su tipo usando la interfaz Props.
  */

  const [likes, setLikes] = useState(0);
  /*
  Crea una variable de estado llamada "likes" y una función para actualizarla llamada "setLikes".

  useState(0) → inicializa el contador en cero.
  - likes almacena el número actual de likes.
  - setLikes permite modificar su valor.
  Cada vez que setLikes cambia el estado, React vuelve a pintar el componente.
  */

  const handleLike = () => {
    setLikes(likes + 1);
  };
  /*
  Declara una función llamada handleLike.

  Esta función se ejecuta cada vez que el usuario hace clic en el botón “Like”.
  Actualiza el estado incrementando el valor actual de "likes" en 1.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md text-center bg-white">
      {/* 
      Contenedor principal del componente.
      🔹 Clases Tailwind:
      max-w-sm → ancho máximo pequeño.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas grandes.
      shadow-md → sombra media.
      text-center → alinea el texto al centro.
      bg-white → fondo blanco.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Publicación de {nombre}
      </h2>
      {/* 
      Título del card con el nombre recibido por props.
      text-xl → tamaño de texto grande.
      font-semibold → texto seminegrita.
      text-gray-800 → color gris oscuro.
      mb-2 → margen inferior pequeño.
      {nombre} → inserta dinámicamente el nombre recibido.
      */}

      <p className="text-gray-600 mb-4">
        ¡Dale like si te gusta este post! ❤️
      </p>
      {/* 
      Texto descriptivo debajo del título.
      text-gray-600 → tono gris medio.
      mb-4 → espacio inferior antes del botón.
      */}

      <button
        onClick={handleLike}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        ❤️ {likes} Likes
      </button>
      {/*
      Botón que ejecuta la función handleLike al hacer clic.

      onClick → evento de React que escucha el clic.
      {likes} → muestra el número actual de likes en pantalla.

      🔹 Clases Tailwind:
      px-4 py-2 → padding horizontal y vertical.
      bg-blue-500 → color de fondo azul principal.
      text-white → texto blanco.
      rounded-lg → esquinas redondeadas medianas.
      hover:bg-blue-600 → color más oscuro al pasar el cursor.
      transition → suaviza el cambio de color.
      */}
    </div>
  );
}
// Componente funcional que muestra un post con un botón de "Like" interactivo.
// Usa useState para manejar el número de likes y se re-renderiza cada vez que cambia.

/*
| Elemento                  | Función                                         |
| ------------------------- | ----------------------------------------------- |
| `useState`                | Crea y gestiona el estado local (contador).     |
| `handleLike`              | Incrementa el número de likes al hacer clic.    |
| `interface Props`         | Define el tipo de las props esperadas.          |
| `Tailwind`                | Aplica estilos visuales rápidos y consistentes. |
| `{likes}`                 | Muestra el valor del contador en pantalla.      |
| `{nombre}`                | Inserta dinámicamente el nombre del usuario.    |
*/
