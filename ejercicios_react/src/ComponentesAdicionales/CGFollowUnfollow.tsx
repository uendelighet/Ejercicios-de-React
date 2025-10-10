import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React que permite manejar estados.
// from "react" → indica que lo estamos importando desde la librería React.

interface Usuario {
  id: number; // id → número identificador único del usuario.
  nombre: string; // nombre → texto que representa el nombre del usuario.
  email: string; // email → texto que representa el correo electrónico del usuario.
}
// interface → define una estructura de datos (molde).
// Usuario → nombre de la interfaz.
// Los dos puntos (:) → indican el tipo de cada propiedad (TypeScript).

export default function FollowUnfollow() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // FollowUnfollow → nombre del componente.

  const usuario: Usuario = {
    id: 1,
    nombre: "Laura Gómez",
    email: "laura@example.com",
  };
  // const → declara una constante (no cambia su referencia).
  // usuario → objeto de tipo Usuario.
  // Contiene propiedades id, nombre y email.

  const [siguiendo, setSiguiendo] = useState(false);
  // useState → crea una variable de estado.
  // false → valor inicial, significa que aún no se sigue al usuario.
  // siguiendo → valor actual del estado.
  // setSiguiendo → función que actualiza el estado.

  const toggleSeguir = () => {
    // toggleSeguir → función que alterna entre seguir y dejar de seguir.
    setSiguiendo(!siguiendo);
    // !siguiendo → invierte el valor actual del estado.
  };

  // return → indica lo que el componente mostrará visualmente (JSX).
  return (
    <div className="max-w-sm mx-auto mt-8">
      {/* <div> → contenedor principal. */}
      {/* max-w-sm → ancho máximo pequeño (Tailwind). */}
      {/* mx-auto → centra horizontalmente. */}
      {/* mt-8 → margen superior. */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* p-6 → padding interno. */}
        {/* bg-white → fondo blanco. */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro. */}
        {/* border → borde general. */}
        {/* border-gray-200 → borde claro. */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro. */}
        {/* rounded-2xl → esquinas redondeadas. */}
        {/* shadow-md → sombra media. */}
        {/* text-center → texto centrado. */}

        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
          {usuario.nombre}
        </h3>
        {/* <h3> → nombre del usuario. */}
        {/* text-xl → tamaño de fuente grande. */}
        {/* font-semibold → grosor seminegrita. */}
        {/* text-gray-800 → color gris oscuro. */}
        {/* dark:text-white → texto blanco en modo oscuro. */}
        {/* mb-2 → margen inferior. */}
        {/* {usuario.nombre} → muestra el nombre del usuario. */}

        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {usuario.email}
        </p>
        {/* <p> → párrafo con el email. */}
        {/* text-gray-600 → texto gris medio. */}
        {/* dark:text-gray-400 → texto gris claro en modo oscuro. */}
        {/* mb-4 → margen inferior. */}
        {/* {usuario.email} → muestra el correo del usuario. */}

        <button
          onClick={toggleSeguir}
          // onClick → evento que se ejecuta al hacer clic.
          // toggleSeguir → función que alterna el estado seguir/no seguir.
          className={`px-6 py-2 rounded-lg transition-colors ${
            siguiendo
              ? "bg-gray-300 text-gray-800 hover:bg-gray-400"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
          // className → estilos Tailwind:
          // px-6 py-2 → padding horizontal y vertical.
          // rounded-lg → esquinas redondeadas.
          // transition-colors → animación suave al cambiar color.
          // bg-gray-300 text-gray-800 → estilos cuando se está siguiendo.
          // hover:bg-gray-400 → hover cuando se sigue.
          // bg-blue-500 text-white → estilos cuando no se sigue.
          // hover:bg-blue-600 → hover cuando no se sigue.
        >
          {siguiendo ? "Siguiendo" : "Seguir"}
          {/* Texto dinámico: si siguiendo es true → "Siguiendo", si false → "Seguir". */}
        </button>
      </div>
    </div>
  );
}
// Fin del componente FollowUnfollow.tsx
