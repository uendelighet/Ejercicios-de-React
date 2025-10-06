import { useState } from "react";
/*
Importa el hook useState desde React.
useState → permite guardar si la información del perfil está visible o no.
*/

export default function TogglePerfil() {
  /*
  Declara el componente funcional TogglePerfil y lo exporta como valor por defecto.
  Su función es mostrar una tarjeta de perfil con un botón que alterna (muestra/oculta) los detalles.
  */

  const [mostrarInfo, setMostrarInfo] = useState(false);
  /*
  Crea un estado booleano que controla la visibilidad de la información.
  mostrarInfo → indica si se muestra la información del perfil.
  setMostrarInfo → función para cambiar su valor (true/false).
  useState(false) → empieza oculto.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white text-center">
      {/* 
      Contenedor principal del card.
      🔹 Clases Tailwind:
      max-w-sm → ancho pequeño.
      mx-auto → centrado horizontalmente.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas.
      shadow-md → sombra moderada.
      bg-white → fondo blanco.
      text-center → centra el contenido.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-3">Perfil de Usuario 👤</h2>
      {/* Título principal del card. */}

      <button
        onClick={() => setMostrarInfo(!mostrarInfo)}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        {mostrarInfo ? "Ocultar información" : "Mostrar información"}
      </button>
      {/* 
      Botón que alterna el estado.
      onClick → invierte el valor actual de mostrarInfo.
      🔹 Clases Tailwind:
      px-4 py-2 → padding horizontal y vertical.
      bg-blue-500 → color azul principal.
      text-white → texto blanco.
      rounded-lg → esquinas suaves.
      hover:bg-blue-600 → tono más oscuro al pasar el cursor.
      transition-colors → transición suave de color.
      */}

      {mostrarInfo && (
        <div className="mt-4 p-4 border-t border-gray-200 text-left">
          {/* 
          Sección condicional que solo se muestra si mostrarInfo es true.
          mt-4 → margen superior.
          p-4 → relleno.
          border-t → línea separadora arriba.
          text-left → texto alineado a la izquierda.
          */}

          <p className="text-gray-700">
            <span className="font-medium">Nombre:</span> Coral
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Profesión:</span> Diseñadora y baterista 🥁
          </p>
          <p className="text-gray-700">
            <span className="font-medium">Intereses:</span> Música, arte y creación audiovisual 🎨
          </p>
        </div>
      )}
    </div>
  );
}
// Componente funcional que muestra un perfil con un botón para alternar la información.
// Usa useState para manejar la visibilidad y Tailwind para el diseño limpio.

/*
| Elemento                       | Función                                                        |
| ------------------------------ | -------------------------------------------------------------- |
| `useState(false)`              | Crea el estado que controla si se muestra la información.      |
| `setMostrarInfo(!mostrarInfo)` | Cambia el estado al hacer clic.                                |
| `{mostrarInfo && (...)}`       | Renderiza la sección solo cuando el estado es true.            |
| `Tailwind`                     | Define estilos visuales y efectos de hover.                    |
| `transition-colors`            | Da una animación suave al cambiar de color el botón.           |
*/
