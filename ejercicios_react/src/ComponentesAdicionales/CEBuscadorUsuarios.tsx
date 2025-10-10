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

export default function BuscadorUsuarios() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // BuscadorUsuarios → nombre del componente.

  const usuarios: Usuario[] = [
    { id: 1, nombre: "Laura Gómez", email: "laura@example.com" },
    { id: 2, nombre: "Andrés Pérez", email: "andres@example.com" },
    { id: 3, nombre: "Carolina Ruiz", email: "carolina@example.com" },
    { id: 4, nombre: "Miguel Torres", email: "miguel@example.com" },
  ];
  // const → declara una constante (no cambia su referencia).
  // usuarios → nombre del arreglo que contiene los objetos Usuario.
  // Usuario[] → indica que es un arreglo del tipo Usuario.
  // Cada objeto dentro del arreglo tiene las propiedades definidas en la interfaz (id, nombre, email).

  const [busqueda, setBusqueda] = useState("");
  // useState → crea una variable de estado.
  // "" → valor inicial, empieza vacío.
  // busqueda → valor actual del estado, representa lo que se escribe en el input.
  // setBusqueda → función que actualiza el valor del estado.

  const handleBusqueda = (e: React.ChangeEvent<HTMLInputElement>) => {
    // handleBusqueda → función que maneja cambios en el input.
    // e → evento que captura el cambio.
    // React.ChangeEvent<HTMLInputElement> → tipo del evento específico para inputs en React.
    setBusqueda(e.target.value);
    // setBusqueda → actualiza el estado "busqueda" con el valor actual del input.
  };

  const usuariosFiltrados = usuarios.filter((u) =>
    // filter → recorre el arreglo y devuelve solo los elementos que cumplan la condición.
    u.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    // includes → verifica si el nombre del usuario contiene el texto de búsqueda.
    u.email.toLowerCase().includes(busqueda.toLowerCase())
    // También verifica si el email contiene el texto de búsqueda.
  );

  // return → indica lo que el componente mostrará visualmente (JSX).
  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* <div> → contenedor principal. */}
      {/* max-w-3xl → ancho máximo de 3xl (Tailwind). */}
      {/* mx-auto → centra horizontalmente. */}
      {/* mt-8 → margen superior. */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Buscador de usuarios
      </h2>
      {/* <h2> → título principal. */}
      {/* text-2xl → tamaño de texto grande. */}
      {/* font-semibold → texto seminegrita. */}
      {/* text-gray-800 → color gris oscuro. */}
      {/* dark:text-white → texto blanco en modo oscuro. */}
      {/* mb-6 → margen inferior. */}
      {/* text-center → centra el texto. */}

      <input
        type="text"
        value={busqueda}
        onChange={handleBusqueda}
        placeholder="Buscar por nombre o email..."
        className="w-full p-3 mb-6 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        // type="text" → input de texto.
        // value={busqueda} → enlaza el input con el estado "busqueda".
        // onChange={handleBusqueda} → actualiza el estado cuando se escribe.
        // placeholder → texto guía dentro del input.
        // className → estilos Tailwind:
        // w-full → ocupa todo el ancho del contenedor.
        // p-3 → padding interno.
        // mb-6 → margen inferior.
        // border → borde general.
        // border-gray-300 → borde gris claro.
        // dark:border-gray-700 → borde oscuro en modo oscuro.
        // rounded-xl → esquinas redondeadas.
        // focus:outline-none → quita borde por defecto al enfocar.
        // focus:ring-2 focus:ring-blue-500 → efecto de anillo azul al enfocar.
        // dark:bg-gray-800 dark:text-white → fondo y texto en modo oscuro.
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* grid → usa un diseño de cuadrícula. */}
        {/* grid-cols-1 → 1 columna en pantallas pequeñas. */}
        {/* sm:grid-cols-2 → 2 columnas en pantallas medianas. */}
        {/* md:grid-cols-3 → 3 columnas en pantallas grandes. */}
        {/* gap-6 → separación entre columnas y filas. */}

        {usuariosFiltrados.length === 0 ? (
          // Operador ternario: si no hay usuarios filtrados, muestra mensaje.
          <p className="text-gray-600 dark:text-gray-400 col-span-full text-center">
            No se encontraron usuarios.
          </p>
        ) : (
          usuariosFiltrados.map((u) => (
            // map → recorre cada usuario filtrado.
            <div
              key={u.id}
              className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center"
              // p-4 → padding interno.
              // bg-white → fondo blanco.
              // dark:bg-gray-800 → fondo oscuro en modo oscuro.
              // border → borde.
              // border-gray-200 → borde claro.
              // dark:border-gray-700 → borde oscuro en modo oscuro.
              // rounded-2xl → esquinas redondeadas.
              // shadow-md → sombra media.
              // text-center → texto centrado.
            >
              <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-2">
                {u.nombre}
              </h3>
              {/* <h3> → título con el nombre del usuario. */}
              {/* text-lg → tamaño de fuente grande. */}
              {/* font-medium → grosor medio. */}
              {/* text-gray-800 → color gris oscuro. */}
              {/* dark:text-gray-100 → texto claro en modo oscuro. */}
              {/* {u.nombre} → muestra el nombre del usuario. */}

              <p className="text-gray-600 dark:text-gray-400">
                {u.email}
              </p>
              {/* <p> → párrafo que muestra el email. */}
              {/* text-gray-600 → texto gris medio. */}
              {/* dark:text-gray-400 → texto gris claro en modo oscuro. */}
              {/* {u.email} → muestra el email del usuario. */}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
// Fin del componente BuscadorUsuarios.tsx
