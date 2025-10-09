import { useState } from "react";

/*
Importamos el hook useState de React.
Este hook nos permite manejar valores que cambian en el tiempo (estado).
En este caso, lo usaremos para guardar el nombre y el correo que el usuario escribe.
*/

export default function FormularioRegistro() {
  /*
  Definimos el componente funcional FormularioRegistro.
  No recibe props porque los datos vienen del usuario.
  */

  // Estados locales del formulario
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");

  /*
  useState("") → inicializa el valor como cadena vacía.
  setNombre y setCorreo son las funciones que actualizan esos valores.
  Cada vez que el usuario escriba algo en los inputs, el estado cambia.
  */

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
      {/* Contenedor principal del formulario */}
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
        Formulario de registro
      </h2>

      {/* Campo de nombre */}
      <label className="block text-gray-700 dark:text-gray-300 mb-1">
        Nombre:
      </label>
      <input
        type="text"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        placeholder="Escribe tu nombre"
      />

      {/* Campo de correo */}
      <label className="block text-gray-700 dark:text-gray-300 mb-1">
        Correo electrónico:
      </label>
      <input
        type="email"
        value={correo}
        onChange={(e) => setCorreo(e.target.value)}
        className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
        placeholder="nombre@ejemplo.com"
      />

      {/* Visualización en tiempo real */}
      <div className="mt-6 text-center bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-300">
          <strong>Nombre:</strong> {nombre || "—"}
        </p>
        <p className="text-gray-600 dark:text-gray-300">
          <strong>Correo:</strong> {correo || "—"}
        </p>
      </div>
    </div>
  );
}

/*
🔹 useState → maneja el estado de los inputs.
🔹 value y onChange → mantienen el campo sincronizado con el estado.
🔹 {nombre || "—"} → muestra el valor actual o un guion si está vacío.
🔹 Tailwind → da el estilo visual adaptable a modo claro/oscuro.
*/
