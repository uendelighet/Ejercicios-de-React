import { useState } from "react";

/**
 * Este componente muestra si un usuario está "Conectado" o "Desconectado"
 * y permite cambiar el estado con un botón.
 * 
 * Combina:
 * - React → para manejar estados e interactividad.
 * - TypeScript → para tipar los estados y props.
 * - Tailwind CSS → para dar estilos rápidos y consistentes.
 */

export default function IndicadorEstado() {
  // useState: Hook de React que nos permite crear un "estado" dentro del componente.
  // En este caso, guardamos si el usuario está conectado (true) o no (false).
  const [conectado, setConectado] = useState<boolean>(false);

  // Esta función invierte el valor del estado al hacer clic.
  // Si estaba conectado → lo pasa a desconectado, y viceversa.
  const toggleConexion = () => {
    setConectado(!conectado);
  };

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white text-center">
      {/* Título principal */}
      <h2 className="text-xl font-semibold text-gray-800 mb-3">
        Estado de Conexión
      </h2>

      {/* Estado actual (cambia color según si está conectado o no) */}
      <p
        className={`text-lg font-medium ${
          conectado ? "text-green-600" : "text-red-600"
        }`}
      >
        {conectado ? "🟢 Conectado" : "🔴 Desconectado"}
      </p>

      {/* Botón que cambia el estado */}
      <button
        onClick={toggleConexion}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
      >
        {conectado ? "Desconectar" : "Conectar"}
      </button>
    </div>
  );
}
/*
| Elemento                       | Función                                                        |
| ------------------------------ | -------------------------------------------------------------- |                     
| `useState<boolean>(false)`     | Crea un estado booleano que empieza en false (desconectado).   |
| `setConectado(!conectado)`     | Función que invierte el estado actual (conectado/desconectado). |
| `className={...}`              | Usa clases de Tailwind para estilos rápidos y responsivos.      |
| `onClick={toggleConexion}`     | Evento que llama a la función para cambiar el estado.          |
| `{conectado ? ... : ...}`      | Operador ternario para mostrar texto y estilos según el estado. |

🔹 Clases Tailwind usadas
      max-w-sm → limita el ancho máximo del card.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior (separación respecto al borde superior).
        p-6 → padding interno.
        border border-gray-200 → borde gris claro.
        rounded-2xl → esquinas redondeadas grandes.
        shadow-md → sombra suave para darle profundidad.
        text-center → centra el texto
        bg-white → fondo blanco limpio. 
        text-lg → tamaño de texto grande.
        font-medium → texto en peso medio. */