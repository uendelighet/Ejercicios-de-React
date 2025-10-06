import { useState } from "react";
/*
Importa el hook useState desde React.

useState → se usa para crear y controlar valores dinámicos dentro de un componente.
En este caso, servirá para guardar la categoría seleccionada por el usuario.
*/

export default function DropdownCategorias() {
  /*
  Declara el componente funcional DropdownCategorias.
  Se exporta por defecto para poder importarlo directamente en App.tsx.
  */

  const [categoria, setCategoria] = useState("Tecnología");
  /*
  Crea una variable de estado llamada "categoria" y una función "setCategoria" para actualizarla.

  useState("Tecnología") → establece el valor inicial del estado en “Tecnología”.
  - categoria → almacena la categoría actualmente seleccionada.
  - setCategoria → actualiza el valor cada vez que el usuario cambia la opción del menú desplegable.
  */

  const categorias = ["Tecnología", "Arte", "Deporte", "Ciencia", "Música"];
  /*
  Declara un arreglo con las opciones disponibles para el menú desplegable.
  Cada elemento del array se mostrará dentro del <select> usando .map().
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white text-center">
      {/* 
      Contenedor principal del dropdown.

      🔹 Clases Tailwind:
      max-w-sm → ancho máximo pequeño.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → padding interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas.
      shadow-md → sombra moderada.
      bg-white → fondo blanco.
      text-center → texto centrado.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Selecciona una categoría
      </h2>
      {/* 
      Título del componente.
      text-xl → tamaño de texto grande.
      font-semibold → texto seminegrita.
      text-gray-800 → color gris oscuro.
      mb-4 → margen inferior.
      */}

      <select
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none mb-4"
      >
        {/* 
        Elemento <select> que muestra las opciones del menú desplegable.

        value={categoria} → el valor actual del estado determina qué opción se muestra seleccionada.
        onChange → actualiza el estado cada vez que el usuario elige una nueva opción.
        
        🔹 Clases Tailwind:
        w-full → ocupa todo el ancho disponible.
        p-3 → padding interno.
        border border-gray-300 → borde gris.
        rounded-lg → esquinas redondeadas.
        shadow-sm → sombra ligera.
        bg-white → fondo blanco.
        focus:ring → resalta el borde al enfocar.
        mb-4 → margen inferior.
        */}

        {categorias.map((cat, i) => (
          <option key={i} value={cat}>
            {cat}
          </option>
        ))}
        {/*
        Recorre el arreglo "categorias" con .map() y genera una opción <option> por cada elemento.

        key={i} → asigna una clave única para que React pueda identificar los elementos.
        value={cat} → valor asignado a cada opción.
        {cat} → texto visible para el usuario.
        */}
      </select>

      <p className="text-gray-700">
        Categoría seleccionada:{" "}
        <span className="font-medium text-blue-600">{categoria}</span>
      </p>
      {/* 
      Muestra dinámicamente la categoría actualmente seleccionada.

      text-gray-700 → color gris oscuro.
      font-medium text-blue-600 → resalta el texto seleccionado.
      */}
    </div>
  );
}
// Componente funcional que renderiza un menú desplegable (dropdown).
// Usa useState para almacenar y mostrar la opción seleccionada.

/*
| Elemento                  | Función                                                     |
| ------------------------- | ----------------------------------------------------------- |
| `useState`                | Crea el estado para guardar la categoría actual.            |
| `categorias`              | Arreglo con las opciones del menú desplegable.              |
| `<select>`                | Controla y muestra las categorías disponibles.              |
| `.map()`                  | Genera dinámicamente las opciones dentro del select.        |
| `onChange`                | Actualiza el estado cuando cambia la selección.             |
| `{categoria}`             | Muestra la categoría seleccionada en tiempo real.           |
| `Tailwind`                | Estiliza el componente de forma rápida y moderna.           |
*/
