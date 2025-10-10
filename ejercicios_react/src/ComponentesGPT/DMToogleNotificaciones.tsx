import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function ToggleNotificaciones() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // ToggleNotificaciones → nombre del componente.

  const [activas, setActivas] = useState<boolean>(false);
  // useState → crea una variable de estado.
  // <boolean> → indica que el estado será true/false.
  // activas → indica si las notificaciones están activas.
  // setActivas → función que actualiza el estado.
  // false → valor inicial (notificaciones inactivas).

  const toggleNotificaciones = () => {
    // función para alternar el estado de las notificaciones
    setActivas((prev) => !prev);
    // invierte el valor actual de activas
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Notificaciones
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta de notificaciones */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-lg font-medium text-gray-800 dark:text-white mb-4">
          Estado: {activas ? "Activas" : "Inactivas"}
        </p>
        {/* texto que indica si las notificaciones están activas o inactivas */}
        {/* text-lg → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}
        {/* mb-4 → margen inferior */}
        {/* {activas ? "Activas" : "Inactivas"} → cambia según el estado */}

        <button
          onClick={toggleNotificaciones}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activas
              ? "bg-green-500 text-white hover:bg-green-600"
              : "bg-gray-400 text-white hover:bg-gray-500"
          }`}
        >
          {activas ? "Desactivar" : "Activar"}
        </button>
        {/* botón para alternar notificaciones */}
        {/* onClick → ejecuta toggleNotificaciones */}
        {/* px-4 py-2 → padding horizontal y vertical */}
        {/* rounded-lg → bordes ligeramente redondeados */}
        {/* font-medium → grosor medio */}
        {/* transition-colors → transición suave al cambiar color */}
        {/* bg-green-500 text-white hover:bg-green-600 → estilo si activas */}
        {/* bg-gray-400 text-white hover:bg-gray-500 → estilo si inactivas */}
        {/* {activas ? "Desactivar" : "Activar"} → texto del botón según estado */}
      </div>
    </div>
  );
}
// Fin del componente ToggleNotificaciones.tsx
