import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function ContadorCaracteres() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // ContadorCaracteres → nombre del componente.

  const [texto, setTexto] = useState<string>("");
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto.
  // texto → valor actual del textarea.
  // setTexto → función para actualizar el estado.
  // "" → valor inicial vacío.

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Contador de Caracteres
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <textarea
        placeholder="Escribe algo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white mb-4"
        rows={5}
      />
      {/* textarea */}
      {/* placeholder → texto guía */}
      {/* value → valor actual del textarea */}
      {/* onChange → actualiza el estado con cada cambio */}
      {/* w-full → ancho completo */}
      {/* px-4 py-2 → padding */}
      {/* border → borde general */}
      {/* rounded-2xl → esquinas redondeadas */}
      {/* border-gray-300 → borde gris claro */}
      {/* dark:border-gray-700 → borde gris oscuro en modo oscuro */}
      {/* focus:outline-none → quita borde por defecto al enfocar */}
      {/* focus:ring-2 focus:ring-blue-500 → resalta al enfocar */}
      {/* dark:bg-gray-800 → fondo oscuro */}
      {/* dark:text-white → texto blanco */}
      {/* mb-4 → margen inferior */}
      {/* rows={5} → altura del textarea */}

      <p className="text-gray-700 dark:text-gray-300 text-right">
        Caracteres: {texto.length}
      </p>
      {/* contador de caracteres */}
      {/* text-gray-700 → texto gris oscuro */}
      {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
      {/* text-right → alinea a la derecha */}
      {/* {texto.length} → muestra la cantidad de caracteres escritos */}
    </div>
  );
}
// Fin del componente ContadorCaracteres.tsx
