import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Hobby {
  id: number; // id → número identificador único del hobby.
  nombre: string; // nombre → texto que representa el hobby.
  favorito: boolean; // favorito → indica si el hobby está marcado como favorito.
}
// interface → define una estructura de datos (molde).
// Hobby → nombre de la interfaz.
// Los dos puntos (:) → indican el tipo de cada propiedad (TypeScript).

export default function ListaHobbies() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // ListaHobbies → nombre del componente.

  const [hobbies, setHobbies] = useState<Hobby[]>([
    { id: 1, nombre: "Leer", favorito: false },
    { id: 2, nombre: "Tocar batería", favorito: false },
    { id: 3, nombre: "Diseño gráfico", favorito: false },
    { id: 4, nombre: "Cocinar", favorito: false },
    { id: 5, nombre: "Videojuegos", favorito: false },
  ]);
  // useState → crea una variable de estado.
  // <Hobby[]> → indica que el estado será un arreglo de hobbies.
  // hobbies → valor actual del estado.
  // setHobbies → función que actualiza el estado.
  // arreglo inicial → contiene algunos hobbies con favorito en false.

  const toggleFavorito = (id: number) => {
    // función para alternar si un hobby es favorito o no.
    setHobbies((prevHobbies) =>
      prevHobbies.map((hobby) =>
        hobby.id === id ? { ...hobby, favorito: !hobby.favorito } : hobby
      )
    );
    // map → recorre cada hobby.
    // Si el id coincide, se invierte el valor de favorito.
    // { ...hobby } → copia del hobby original.
  };

  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-3xl → ancho máximo 3xl */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Mis Hobbies
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* grid → layout de tarjetas */}
        {/* grid-cols-1 → 1 columna en móvil */}
        {/* sm:grid-cols-2 → 2 columnas en pantallas pequeñas */}
        {/* md:grid-cols-3 → 3 columnas en pantallas medianas */}
        {/* gap-6 → separación entre tarjetas */}

        {hobbies.map((hobby) => (
          // map → recorre cada hobby del arreglo.
          <div
            key={hobby.id}
            className={`p-4 border rounded-2xl shadow-md text-center transition-colors ${
              hobby.favorito
                ? "bg-yellow-100 border-yellow-400"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            }`}
          >
            {/* tarjeta de hobby */}
            {/* p-4 → padding interno */}
            {/* border → borde general */}
            {/* rounded-2xl → esquinas redondeadas */}
            {/* shadow-md → sombra media */}
            {/* text-center → centra el contenido */}
            {/* transition-colors → transición suave al cambiar color */}
            {/* bg-yellow-100 border-yellow-400 → fondo y borde si es favorito */}
            {/* bg-white / dark:bg-gray-800 / border-gray-200 / dark:border-gray-700 → estilos por defecto */}

            <p className="text-lg font-medium text-gray-800 dark:text-white mb-4">
              {hobby.nombre}
            </p>
            {/* nombre del hobby */}
            {/* text-lg → tamaño de fuente grande */}
            {/* font-medium → grosor medio */}
            {/* text-gray-800 → texto gris oscuro */}
            {/* dark:text-white → texto blanco en modo oscuro */}
            {/* mb-4 → margen inferior */}

            <button
              onClick={() => toggleFavorito(hobby.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                hobby.favorito
                  ? "bg-yellow-500 text-white hover:bg-yellow-600"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              {hobby.favorito ? "Favorito" : "Marcar como favorito"}
            </button>
            {/* botón para marcar o desmarcar favorito */}
            {/* onClick → ejecuta toggleFavorito al hacer clic */}
            {/* px-4 py-2 → padding horizontal y vertical */}
            {/* rounded-lg → esquinas ligeramente redondeadas */}
            {/* font-medium → grosor medio */}
            {/* transition-colors → animación suave al cambiar color */}
            {/* bg-yellow-500 / hover:bg-yellow-600 → estilos si es favorito */}
            {/* bg-blue-500 / hover:bg-blue-600 → estilos si no es favorito */}
          </div>
        ))}
      </div>
    </div>
  );
}
// Fin del componente ListaHobbies.tsx
