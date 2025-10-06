import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

useState → permite manejar si el modo actual es claro u oscuro.
useEffect → ejecuta código cada vez que cambia el modo, para aplicar los estilos globalmente.
*/

export default function SistemaClaroscuro() {
  /*
  Declara el componente funcional SistemaClaroscuro y lo exporta como valor por defecto.
  Este componente permite alternar entre modo claro y oscuro en toda la aplicación.
  */

  const [oscuro, setOscuro] = useState(false);
  /*
  Crea una variable de estado llamada “oscuro” con valor inicial “false”.
  - oscuro → indica si el modo oscuro está activo.
  - setOscuro → cambia entre true (oscuro) y false (claro).
  */

  useEffect(() => {
    /*
    useEffect se ejecuta cada vez que cambia “oscuro”.
    Se usa para aplicar o quitar la clase “dark” en el elemento raíz (<html>).
    */

    if (oscuro) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [oscuro]);
  /*
  Dependencia [oscuro] → este efecto se ejecuta solo cuando el valor cambia.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
      {/* 
      Contenedor principal del card.

      🔹 Clases Tailwind:
      max-w-sm → ancho máximo pequeño.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas amplias.
      shadow-md → sombra suave.
      bg-white → fondo blanco para modo claro.
      dark:bg-gray-800 → fondo oscuro en modo dark.
      dark:border-gray-700 → borde más oscuro en modo dark.
      transition-colors duration-300 → transición suave entre temas.
      */}

      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Tema actual: {oscuro ? "🌙 Oscuro" : "☀️ Claro"}
      </h2>
      {/* 
      Muestra el texto del tema actual.
      {oscuro ? "🌙 Oscuro" : "☀️ Claro"} → operador ternario que elige el texto según el estado.
      dark:text-gray-100 → texto claro cuando el modo oscuro está activo.
      */}

      <button
        onClick={() => setOscuro(!oscuro)}
        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors duration-200"
      >
        Cambiar a modo {oscuro ? "claro ☀️" : "oscuro 🌙"}
      </button>
      {/* 
      Botón que alterna el tema.

      onClick={() => setOscuro(!oscuro)} → invierte el valor de “oscuro”.
      🔹 Clases Tailwind:
      w-full → ancho completo.
      py-2 → relleno vertical.
      rounded-lg → esquinas redondeadas.
      bg-blue-500 → fondo azul.
      hover:bg-blue-600 → cambia el color al pasar el cursor.
      text-white → texto blanco.
      transition-colors duration-200 → animación suave al cambiar color.
      */}
    </div>
  );
}
// Componente funcional que alterna entre modo claro y oscuro aplicando la clase global "dark" en <html>.
// Usa Tailwind CSS para definir estilos adaptables según el tema activo.

/*
| Elemento                       | Función                                                        |
| ------------------------------ | -------------------------------------------------------------- |
| `useState(false)`              | Guarda si el modo oscuro está activo.                          |
| `setOscuro(!oscuro)`           | Alterna entre modo claro y oscuro.                             |
| `useEffect([...])`             | Aplica o quita la clase “dark” del documento.                  |
| `document.documentElement`     | Representa la etiqueta raíz `<html>`.                          |
| `dark:` en Tailwind            | Define estilos que se activan cuando existe la clase “dark”.   |
| `transition-colors duration-300`| Hace la transición suave al cambiar el tema.                  |
*/
