import { useState } from "react";
/*
Importa useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Usuario {
  nombre: string;      // Nombre del usuario
  seguidores: number;  // Número de seguidores
  publicaciones: number; // Número de publicaciones
}

export default function PerfilAnimado() {
  /*
  Componente funcional que muestra un perfil de usuario con animaciones en seguidores, publicaciones y botón de seguir.
  */

  const [usuario, setUsuario] = useState<Usuario>({
    nombre: "Coral",
    seguidores: 120,
    publicaciones: 35,
  });
  /*
  Estado que almacena los datos del usuario.

  🔹 usuario → objeto con nombre, seguidores y publicaciones.
  🔹 setUsuario → función para actualizar estos valores.
  */

  const [siguiendo, setSiguiendo] = useState<boolean>(false);
  /*
  Estado para controlar si el usuario está siguiendo al perfil.

  🔹 siguiendo → true si ya sigue, false si no.
  🔹 setSiguiendo → función para alternar seguimiento.
  */

  const toggleSeguir = () => {
    /*
    Función que alterna el estado de seguimiento.
    Incrementa o decrementa el contador de seguidores.
    */
    setSiguiendo(!siguiendo);
    setUsuario((prev) => ({
      ...prev,
      seguidores: prev.seguidores + (siguiendo ? -1 : 1),
    }));
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal de la tarjeta */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
        {usuario.nombre}
      </h2>
      {/* Nombre del usuario */}

      <div className="flex justify-around mb-6">
        {/* Contadores de publicaciones y seguidores */}
        <div className="transition-transform duration-500 hover:scale-110">
          <p className="text-xl font-bold text-gray-800 dark:text-white">
            {usuario.publicaciones}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Publicaciones</p>
        </div>
        <div className="transition-transform duration-500 hover:scale-110">
          <p className="text-xl font-bold text-gray-800 dark:text-white">
            {usuario.seguidores}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm">Seguidores</p>
        </div>
      </div>

      <button
        onClick={toggleSeguir}
        className={`px-6 py-2 rounded-lg text-white font-medium transition-all duration-500 ${
          siguiendo ? "bg-gray-400 hover:bg-gray-500" : "bg-blue-500 hover:bg-blue-600"
        }`}
      >
        {siguiendo ? "Siguiendo" : "Seguir"}
      </button>
      {/* Botón de seguir con animación de color y transición */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento            | Función                                                                 |
| ------------------ | ---------------------------------------------------------------------- |
| useState            | Maneja datos del usuario y estado de seguimiento.                       |
| toggleSeguir()      | Cambia estado de seguimiento y actualiza el contador de seguidores.     |
| transition-transform| Añade animación suave al pasar el mouse sobre contadores.               |
| Tailwind            | Estiliza la tarjeta, botones y contadores de forma responsiva y animada.|
| duration-500        | Controla la duración de las animaciones en 0.5 segundos.               |
*/
