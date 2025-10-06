import { useState } from "react";
/*
Importa el hook useState desde React.
useState permite crear variables “reactivas”, es decir, que cambian y hacen que el componente se vuelva a renderizar automáticamente.
*/

export default function SistemaComentarios() {
  /*
  Declara y exporta por defecto el componente funcional SistemaComentarios.
  No recibe props, ya que todo el manejo de comentarios se hace dentro del propio componente.
  */

  const [comentario, setComentario] = useState("");
  /*
  Estado 1 → “comentario”
  Almacena el texto actual que el usuario está escribiendo en el input.
  setComentario permite actualizar ese valor con cada cambio.
  */

  const [comentarios, setComentarios] = useState<string[]>([]);
  /*
  Estado 2 → “comentarios”
  Es un arreglo (array) de strings que guarda todos los comentarios enviados.
  El tipo <string[]> le indica a TypeScript que será un arreglo de cadenas de texto.
  */

  const handleAgregarComentario = () => {
    /*
    Función que se ejecuta al hacer clic en el botón “Agregar”.
    */

    if (comentario.trim() !== "") {
      /*
      .trim() elimina espacios vacíos al inicio y final.
      Si el comentario no está vacío, continúa.
      */

      setComentarios([...comentarios, comentario]);
      /*
      Actualiza el arreglo de comentarios agregando el nuevo al final.
      [...comentarios, comentario] → crea una nueva copia del array con el comentario añadido.
      */

      setComentario("");
      /*
      Limpia el input después de agregar el comentario.
      */
    }
  };

  return (
    <div className="max-w-md mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white">
      {/*
      Contenedor principal del componente.

      🔹 Clases Tailwind:
      max-w-md → ancho máximo medio.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas grandes.
      shadow-md → sombra moderada.
      bg-white → fondo blanco.
      */}

      <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
        Sistema de Comentarios 💬
      </h2>
      {/* Título del post con estilo centrado. */}

      <div className="mb-4">
        <input
          type="text"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          placeholder="Escribe un comentario..."
          className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        {/*
        Input controlado → su valor proviene del estado “comentario”.

        value={comentario} → el input muestra lo que hay en el estado.
        onChange → actualiza el estado cada vez que el usuario escribe.
        focus:ring → resalta el borde al enfocarse.
        */}
      </div>

      <button
        onClick={handleAgregarComentario}
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Agregar Comentario
      </button>
      {/* Botón que ejecuta handleAgregarComentario al hacer clic. */}

      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-800 mb-2">
          Comentarios:
        </h3>

        {comentarios.length === 0 ? (
          <p className="text-gray-500 text-sm">Aún no hay comentarios.</p>
        ) : (
          <ul className="space-y-2">
            {comentarios.map((c, index) => (
              <li
                key={index}
                className="p-3 bg-gray-100 rounded-lg border border-gray-200 text-gray-700"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
        {/*
        Renderizado condicional:
        - Si no hay comentarios, muestra un mensaje.
        - Si hay, recorre el arreglo con .map() y muestra cada uno como <li>.
        
        🔹 Clases Tailwind:
        space-y-2 → separa los elementos de la lista verticalmente.
        bg-gray-100 → fondo gris suave.
        rounded-lg → esquinas redondeadas.
        border → pequeño borde alrededor de cada comentario.
        */}
      </div>
    </div>
  );
}
// Componente funcional que permite agregar y visualizar comentarios en un post.
// Usa dos estados: uno para el texto actual y otro para la lista de comentarios.

/*
| Elemento                      | Función                                                         |
| ------------------------------ | ---------------------------------------------------------------- |
| `useState` (comentario)        | Guarda el texto del input.                                      |
| `useState` (comentarios)       | Guarda la lista de comentarios.                                 |
| `handleAgregarComentario`      | Añade el comentario al arreglo y limpia el input.               |
| `value` + `onChange`           | Hace que el input sea controlado.                               |
| `map()`                        | Recorre y muestra los comentarios en una lista.                 |
| `Tailwind`                     | Aplica estilos limpios, centrados y adaptables.                 |
| `Render condicional`           | Muestra un mensaje si aún no hay comentarios.                   |
*/
