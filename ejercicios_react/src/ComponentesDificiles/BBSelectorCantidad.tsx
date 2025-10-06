import { useState } from "react";
/*
Importa el hook useState desde React.

useState → permite crear y manejar un estado local dentro del componente.
Cada vez que el estado cambia, React vuelve a renderizar el componente para reflejar el nuevo valor.
*/

export default function SelectorCantidad() {
  /*
  Declara el componente funcional SelectorCantidad.
  No recibe props en este caso, ya que todo su comportamiento es interno (autónomo).
  
  export default → permite importar este componente fácilmente en App.tsx u otros archivos.
  */

  const [cantidad, setCantidad] = useState(1);
  /*
  Crea una variable de estado llamada cantidad, con un valor inicial de 1.

  - cantidad → guarda el número actual de unidades seleccionadas.
  - setCantidad → función que actualiza ese número.
  */

  const incrementar = () => {
    setCantidad(cantidad + 1);
  };
  /*
  Función que incrementa el valor actual de cantidad en 1.
  Cada vez que se llama, actualiza el estado usando setCantidad.
  */

  const decrementar = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };
  /*
  Función que decrementa el valor actual de cantidad en 1.
  Tiene una condición para evitar que el número baje de 1.
  Esto es útil en interfaces de compra, donde no tiene sentido seleccionar 0 o números negativos.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md text-center bg-white">
      {/*
      Contenedor principal del componente.
      🔹 Clases Tailwind:
      max-w-sm → limita el ancho a un tamaño pequeño.
      mx-auto → centra horizontalmente el card.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas amplias.
      shadow-md → sombra moderada.
      text-center → texto centrado.
      bg-white → fondo blanco.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        Producto destacado 🛍️
      </h2>
      {/* 
      Título de la tarjeta de producto.
      text-xl → fuente grande.
      font-semibold → seminegrita.
      text-gray-800 → gris oscuro.
      mb-2 → margen inferior.
      */}

      <p className="text-gray-600 mb-4">
        Selecciona la cantidad que deseas comprar:
      </p>
      {/* 
      Texto descriptivo que indica la función del componente.
      text-gray-600 → gris medio.
      mb-4 → espacio inferior antes de los botones.
      */}

      <div className="flex items-center justify-center gap-4">
        {/* 
        Contenedor horizontal para los botones y el número.
        flex → disposición horizontal.
        items-center → centra verticalmente.
        justify-center → centra horizontalmente.
        gap-4 → separación uniforme entre elementos.
        */}

        <button
          onClick={decrementar}
          className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          -
        </button>
        {/* 
        Botón para decrementar la cantidad.
        onClick → ejecuta la función decrementar.
        px-3 py-1 → padding interno.
        bg-red-500 → color rojo principal.
        hover:bg-red-600 → color más oscuro al pasar el cursor.
        text-white → texto blanco.
        rounded-lg → bordes redondeados.
        transition → suaviza el cambio de color.
        */}

        <span className="text-lg font-medium text-gray-800">{cantidad}</span>
        {/* 
        Muestra el valor actual de cantidad.
        text-lg → tamaño medio-grande.
        font-medium → peso de fuente medio.
        text-gray-800 → color gris oscuro.
        {cantidad} → muestra el valor del estado actual.
        */}

        <button
          onClick={incrementar}
          className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          +
        </button>
        {/* 
        Botón para incrementar la cantidad.
        onClick → ejecuta la función incrementar.
        Colores verdes para representar acción positiva.
        */}
      </div>

      <p className="text-gray-700 mt-4">
        Total de productos seleccionados:{" "}
        <span className="font-semibold text-blue-600">{cantidad}</span>
      </p>
      {/*
      Texto que resume el total seleccionado.
      mt-4 → margen superior.
      text-gray-700 → color gris neutro.
      span con text-blue-600 → resalta el número en azul.
      */}
    </div>
  );
}
// Componente funcional que muestra un selector de cantidad con botones de + y -.
// Usa useState para manejar el valor actual y actualiza la vista dinámicamente.

/*
| Elemento                    | Función                                               |
| --------------------------- | ----------------------------------------------------- |
| `useState`                  | Crea el estado local "cantidad".                      |
| `incrementar()`             | Aumenta el valor en 1.                                |
| `decrementar()`             | Disminuye el valor en 1, sin bajar de 1.              |
| `onClick`                   | Evento que llama a las funciones al hacer clic.       |
| Clases Tailwind             | Definen el diseño visual y la interactividad.         |
*/
