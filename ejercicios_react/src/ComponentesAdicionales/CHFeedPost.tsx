import { useState, useEffect } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState, useEffect } → hooks de React para manejar estado y efectos secundarios.
// useState → crea y gestiona estados.
// useEffect → ejecuta código después del renderizado del componente.
// from "react" → indica que lo estamos importando desde la librería React.

interface Post {
  id: number; // id → número identificador único del post.
  titulo: string; // titulo → texto que representa el título del post.
  contenido: string; // contenido → texto que representa el contenido del post.
}
// interface → define una estructura de datos (molde).
// Post → nombre de la interfaz.
// Los dos puntos (:) → indican el tipo de cada propiedad (TypeScript).

export default function FeedPost() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // FeedPost → nombre del componente.

  const [posts, setPosts] = useState<Post[]>([]);
  // useState → crea una variable de estado.
  // <Post[]> → indica que el estado será un arreglo de posts.
  // posts → valor actual del estado.
  // setPosts → función que actualiza el estado.
  // [] → valor inicial, empieza vacío.

  const [cargando, setCargando] = useState(true);
  // useState → crea una variable de estado para indicar carga.
  // cargando → valor actual del estado (true/false).
  // setCargando → función para actualizarlo.
  // true → empieza cargando al montar el componente.

  useEffect(() => {
    // useEffect → ejecuta código después de renderizar el componente.
    // [] → arreglo de dependencias vacío, se ejecuta solo una vez al montar.

    const timeout = setTimeout(() => {
      // setTimeout → simula una llamada a API después de un tiempo.
      setPosts([
        { id: 1, titulo: "Primer post", contenido: "Contenido del primer post." },
        { id: 2, titulo: "Segundo post", contenido: "Contenido del segundo post." },
        { id: 3, titulo: "Tercer post", contenido: "Contenido del tercer post." },
      ]);
      // setPosts → actualiza el estado con posts simulados.
      setCargando(false);
      // setCargando → cambia el estado de cargando a false.
    }, 2000);
    // 2000 → tiempo de espera en milisegundos (2 segundos).

    return () => clearTimeout(timeout);
    // return → función de limpieza, limpia el timeout si el componente se desmonta.
  }, []);
  // [] → efecto se ejecuta solo una vez al montar el componente.

  // return → indica lo que el componente mostrará visualmente (JSX).
  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* <div> → contenedor principal. */}
      {/* max-w-3xl → ancho máximo 3xl (Tailwind). */}
      {/* mx-auto → centra horizontalmente. */}
      {/* mt-8 → margen superior. */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Feed de posts
      </h2>
      {/* <h2> → título principal. */}
      {/* text-2xl → tamaño de fuente grande. */}
      {/* font-semibold → grosor seminegrita. */}
      {/* text-gray-800 → texto gris oscuro. */}
      {/* dark:text-white → texto blanco en modo oscuro. */}
      {/* mb-6 → margen inferior. */}
      {/* text-center → centra el texto. */}

      {cargando ? (
        // Operador ternario: si cargando es true, muestra el mensaje de carga.
        <p className="text-gray-600 dark:text-gray-400 text-center">Cargando posts...</p>
      ) : (
        // Si no está cargando, muestra la lista de posts.
        <div className="space-y-6">
          {/* space-y-6 → separa los elementos verticalmente. */}
          {posts.map((post) => (
            // posts.map → recorre cada post del arreglo.
            // post → variable temporal que representa cada post.
            <div
              key={post.id}
              // key → identificador único para cada elemento (React lo necesita).
              className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md"
              // p-4 → padding interno.
              // bg-white → fondo blanco.
              // dark:bg-gray-800 → fondo oscuro en modo oscuro.
              // border → borde general.
              // border-gray-200 → borde claro.
              // dark:border-gray-700 → borde oscuro en modo oscuro.
              // rounded-2xl → esquinas redondeadas.
              // shadow-md → sombra media.
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                {post.titulo}
              </h3>
              {/* <h3> → título del post. */}
              {/* text-lg → tamaño de fuente grande. */}
              {/* font-semibold → grosor seminegrita. */}
              {/* text-gray-800 → texto gris oscuro. */}
              {/* dark:text-white → texto blanco en modo oscuro. */}
              {/* mb-2 → margen inferior. */}
              {/* {post.titulo} → muestra el título del post. */}

              <p className="text-gray-600 dark:text-gray-400">{post.contenido}</p>
              {/* <p> → contenido del post. */}
              {/* text-gray-600 → texto gris medio. */}
              {/* dark:text-gray-400 → texto gris claro en modo oscuro. */}
              {/* {post.contenido} → muestra el contenido del post. */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// Fin del componente FeedPost.tsx
