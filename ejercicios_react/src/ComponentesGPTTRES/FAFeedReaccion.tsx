import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Post {
  id: number;        // Identificador único del post
  titulo: string;    // Título del post
  contenido: string; // Contenido del post
  likes: number;     // Contador de "like"
  love: number;      // Contador de "love"
  sorpresa: number;  // Contador de "sorpresa"
}

export default function FeedReaccion() {
  /*
  Componente funcional que muestra un feed de posts donde cada uno
  permite reaccionar con "like", "love" o "sorpresa" mediante botones animados.
  */

  const [posts, setPosts] = useState<Post[]>([
    { id: 1, titulo: "Primer post", contenido: "Contenido del primer post.", likes: 0, love: 0, sorpresa: 0 },
    { id: 2, titulo: "Segundo post", contenido: "Contenido del segundo post.", likes: 0, love: 0, sorpresa: 0 },
    { id: 3, titulo: "Tercer post", contenido: "Contenido del tercer post.", likes: 0, love: 0, sorpresa: 0 },
  ]);
  /*
  Estado que guarda la lista de posts.

  🔹 posts → arreglo de posts con sus contadores de reacciones.
  🔹 setPosts → función para actualizar la lista.
  */

  const reaccionar = (id: number, tipo: "likes" | "love" | "sorpresa") => {
    /*
    Función que incrementa la reacción correspondiente de un post.
    */
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === id
          ? { ...post, [tipo]: post[tipo] + 1 }
          : post
      )
    );
  };

  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* Contenedor principal del feed */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Feed de Posts
      </h2>
      {/* Título */}

      <div className="space-y-6">
        {/* Separa los posts verticalmente */}
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md"
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {post.titulo}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{post.contenido}</p>

            <div className="flex justify-around gap-4">
              {/* Botones de reacción con animación simple */}
              <button
                onClick={() => reaccionar(post.id, "likes")}
                className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transform hover:scale-110 transition"
              >
                👍 {post.likes}
              </button>

              <button
                onClick={() => reaccionar(post.id, "love")}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transform hover:scale-110 transition"
              >
                ❤️ {post.love}
              </button>

              <button
                onClick={() => reaccionar(post.id, "sorpresa")}
                className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transform hover:scale-110 transition"
              >
                😲 {post.sorpresa}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento       | Función                                                                |
| -------------- | --------------------------------------------------------------------- |
| useState       | Guarda la lista de posts y sus contadores de reacciones.              |
| Post           | Interfaz que define la estructura de cada post y sus contadores.      |
| reaccionar()   | Incrementa la reacción correspondiente según el tipo y post.          |
| Tailwind       | Estiliza tarjetas y botones de forma responsiva y con animaciones.    |
| transform + hover:scale-110 | Hace que los botones "salten" al pasar el cursor, dando animación de reacción. |
*/
