import { useState } from "react";
/*
Importa el hook useState desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que ese valor cambia, React vuelve a renderizar el componente con la nueva información.
*/

export default function TamañoTexto() {
  /*
  Declara un componente funcional llamado TamañoTexto.
  
  export default → permite que este componente pueda importarse directamente desde otros archivos.
  No recibe props, ya que todo el comportamiento (aumentar/disminuir el tamaño del texto) se maneja internamente.
  */

  const [fontSize, setFontSize] = useState(16);
  /*
  Crea una variable de estado llamada fontSize (tamaño de fuente) con valor inicial de 16 píxeles.
  
  - fontSize → almacena el tamaño actual de la letra.
  - setFontSize → función que permite modificar ese valor.

  useState(16) indica que, por defecto, el texto tendrá tamaño 16px.
  */

  const aumentar = () => setFontSize(fontSize + 2);
  /*
  Define la función aumentar.
  Al ejecutarse, incrementa el tamaño de la fuente en 2 píxeles.
  Cada vez que se llama a setFontSize, el componente se vuelve a renderizar con el nuevo tamaño.
  */

  const disminuir = () => setFontSize(fontSize - 2);
  /*
  Define la función disminuir.
  Reduce el tamaño del texto en 2 píxeles.
  setFontSize(fontSize - 2) actualiza el estado, y React vuelve a renderizar el texto con la fuente más pequeña.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md text-center bg-white">
      {/*
      Contenedor principal de la tarjeta.

      🔹 Clases Tailwind:
      max-w-sm → limita el ancho máximo del card.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior (separación respecto al borde superior).
      p-6 → padding interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas grandes.
      shadow-md → sombra suave para darle profundidad.
      text-center → centra el texto.
      bg-white → fondo blanco limpio.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Control de tamaño de texto
      </h2>
      {/*
      Título principal de la tarjeta.

      text-xl → fuente grande.
      font-semibold → texto en seminegrita.
      text-gray-800 → tono gris oscuro.
      mb-4 → margen inferior (espacio entre el título y el texto dinámico).
      */}

      <p
        className="text-gray-700 mb-6"
        style={{ fontSize: `${fontSize}px` }}
      >
        Este texto cambia de tamaño dinámicamente.
      </p>
      {/*
      Párrafo cuyo tamaño de letra cambia dinámicamente.

      text-gray-700 → tono gris medio.
      mb-6 → margen inferior (espacio antes de los botones).

      style={{ fontSize: `${fontSize}px` }} → usa el valor del estado fontSize 
      para modificar el tamaño de la fuente directamente desde React.

      Cada vez que fontSize cambia, React vuelve a renderizar este texto con el nuevo tamaño.
      */}

      <div className="flex justify-center gap-4">
        {/*
        Contenedor de los botones.
        flex → activa el modelo flexible.
        justify-center → centra los botones horizontalmente.
        gap-4 → deja un espacio de tamaño medio entre ellos.
        */}

        <button
          onClick={disminuir}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          -
        </button>
        {/*
        Botón para disminuir el tamaño del texto.

        onClick={disminuir} → ejecuta la función disminuir cuando se hace clic.
        px-4 py-2 → padding horizontal y vertical.
        bg-red-500 → color rojo principal.
        text-white → texto blanco.
        rounded-lg → esquinas redondeadas.
        hover:bg-red-600 → color rojo más oscuro al pasar el cursor.
        transition → suaviza el cambio de color.
        */}

        <button
          onClick={aumentar}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          +
        </button>
        {/*
        Botón para aumentar el tamaño del texto.

        onClick={aumentar} → ejecuta la función aumentar al hacer clic.
        bg-green-500 → color verde principal.
        hover:bg-green-600 → tono más oscuro al pasar el cursor.
        */}
      </div>
    </div>
  );
}
// Componente funcional que muestra un texto cuyo tamaño de fuente puede ajustarse dinámicamente con botones de “+” y “−”.
// Usa useState para guardar el tamaño actual y vuelve a renderizar el texto cada vez que cambia.

/*
| Elemento                     | Función                                                      |
| ---------------------------- | ------------------------------------------------------------ |
| `useState`                   | Crea y gestiona el estado del tamaño del texto.              |
| `fontSize`                   | Valor actual del tamaño de fuente (en píxeles).              |
| `setFontSize`                | Función que actualiza el tamaño.                             |
| `aumentar` / `disminuir`     | Modifican el estado sumando o restando 2px.                  |
| `style={{ fontSize }}`       | Aplica el tamaño dinámicamente al texto.                     |
| `Tailwind`                   | Estiliza el contenedor y los botones de forma rápida y limpia.|
| `onClick`                    | Ejecuta funciones al hacer clic (evento de React).           |
*/
