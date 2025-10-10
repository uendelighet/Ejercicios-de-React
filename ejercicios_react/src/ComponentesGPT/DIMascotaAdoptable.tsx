import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Mascota {
  nombre: string; // nombre → nombre de la mascota.
  tipo: string; // tipo → especie o tipo de mascota.
  edad: number; // edad → edad de la mascota en años.
  adoptada: boolean; // adoptada → indica si la mascota fue adoptada.
}
// interface → define una estructura de datos (molde).
// Mascota → nombre de la interfaz.

export default function MascotaAdoptable() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // MascotaAdoptable → nombre del componente.

  const [mascota, setMascota] = useState<Mascota>({
    nombre: "Luna",
    tipo: "Gato",
    edad: 2,
    adoptada: false,
  });
  // useState → crea una variable de estado.
  // <Mascota> → indica que el estado seguirá la estructura de la interfaz Mascota.
  // mascota → valor actual del estado.
  // setMascota → función que actualiza el estado.
  // valor inicial → información de la mascota.

  const adoptar = () => {
    // función para cambiar el estado a adoptada.
    setMascota({ ...mascota, adoptada: true });
    // ...mascota → copia los datos actuales.
    // adoptada: true → marca la mascota como adoptada.
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Mascota Adoptable
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta de mascota */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-lg font-medium text-gray-800 dark:text-white mb-2">
          Nombre: {mascota.nombre}
        </p>
        {/* nombre de la mascota */}
        {/* text-lg → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}
        {/* mb-2 → margen inferior */}

        <p className="text-gray-600 dark:text-gray-300 mb-2">
          Tipo: {mascota.tipo}
        </p>
        {/* tipo de mascota */}
        {/* text-gray-600 → texto gris medio */}
        {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
        {/* mb-2 → margen inferior */}

        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Edad: {mascota.edad} años
        </p>
        {/* edad de la mascota */}
        {/* mismo estilo que tipo */}
        {/* mb-4 → margen inferior */}

        <button
          onClick={adoptar}
          disabled={mascota.adoptada}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            mascota.adoptada
              ? "bg-gray-400 text-white cursor-not-allowed"
              : "bg-green-500 text-white hover:bg-green-600"
          }`}
        >
          {mascota.adoptada ? "Adoptada" : "Adoptar"}
        </button>
        {/* botón para adoptar */}
        {/* onClick → ejecuta la función adoptar */}
        {/* disabled → desactiva el botón si ya fue adoptada */}
        {/* px-4 py-2 → padding horizontal y vertical */}
        {/* rounded-lg → esquinas ligeramente redondeadas */}
        {/* font-medium → grosor medio */}
        {/* transition-colors → animación suave al cambiar color */}
        {/* bg-gray-400 text-white cursor-not-allowed → estilos si ya está adoptada */}
        {/* bg-green-500 text-white hover:bg-green-600 → estilos si se puede adoptar */}
        {/* {mascota.adoptada ? "Adoptada" : "Adoptar"} → cambia el texto según estado */}
      </div>
    </div>
  );
}
// Fin del componente MascotaAdoptable.tsx
