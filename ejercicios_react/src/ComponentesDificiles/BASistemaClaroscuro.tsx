import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

useState → maneja si el modo oscuro está activado.
useEffect → sincroniza ese estado con el documento (<html>) para afectar toda la app.
*/

export default function SistemaClaroscuro() {
  /*
  Componente funcional que alterna entre modo claro y oscuro en toda la aplicación.
  Usa Tailwind CSS para cambiar los estilos globales basándose en la clase "dark".
  */

  const [oscuro, setOscuro] = useState(false);
  /*
  Estado local “oscuro” con valor inicial “false”.
  - oscuro → indica si el modo oscuro está activo.
  - setOscuro → cambia el estado cuando el usuario hace clic.
  */

  useEffect(() => {
    /*
    Cada vez que “oscuro” cambia, este efecto agrega o elimina la clase “dark”
    del elemento raíz del documento (<html>).
    */
    const cambioModo = document.documentElement; // <html>
    if (oscuro) {
      cambioModo.classList.add("dark");
    } else {
      cambioModo.classList.remove("dark");
    }
  }, [oscuro]);
  /*
  Dependencia [oscuro] → el efecto solo se ejecuta cuando cambia el valor de “oscuro”.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border rounded-2xl shadow-md bg-white dark:bg-gray-800 dark:border-gray-700 transition-colors duration-300">
      {/* 
      Card principal.

      🔹 Clases Tailwind:
      max-w-sm → ancho máximo pequeño.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → padding interno.
      border rounded-2xl shadow-md → borde y sombra suaves.
      bg-white → fondo en modo claro.
      dark:bg-gray-800 → fondo en modo oscuro.
      transition-colors duration-300 → animación suave entre temas.
      */}

      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Tema actual: {oscuro ? "🌙 Oscuro" : "☀️ Claro"}
      </h2>
      {/* 
      Muestra el texto del tema actual.
      “dark:text-gray-100” cambia el color del texto al activar el modo oscuro.
      */}

      <button
        onClick={() => setOscuro(!oscuro)}
        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors duration-200"
      >
        Cambiar a modo {oscuro ? "claro ☀️" : "oscuro 🌙"}
      </button>
      {/* 
      Botón que invierte el valor de “oscuro” cuando se hace clic.
      */}
    </div>
  );
}

/*
📘 Resumen de funcionamiento global:

| Elemento                         | Función                                                      |
| -------------------------------- | ------------------------------------------------------------ |
| `useState(false)`                | Guarda si el modo oscuro está activado.                      |
| `setOscuro(!oscuro)`             | Alterna entre claro/oscuro.                                  |
| `useEffect([...])`               | Aplica la clase “dark” al <html>.                            |
| `document.documentElement`       | Representa la etiqueta raíz <html>.                          |
| `dark:` en Tailwind              | Aplica estilos cuando existe la clase “dark”.                |
| `transition-colors duration-300` | Suaviza la transición entre temas.                           |
*/

