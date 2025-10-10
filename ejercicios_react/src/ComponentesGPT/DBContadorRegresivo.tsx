import { useState, useEffect } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState, useEffect } → hooks de React para manejar estado y efectos secundarios.
// useState → crea y gestiona estados.
// useEffect → ejecuta código después del renderizado del componente.
// from "react" → indica que lo estamos importando desde la librería React.

interface ContadorProps {
  inicio: number; // inicio → número desde el cual comenzará el contador.
}
// interface → define la estructura de datos (molde).
// ContadorProps → nombre de la interfaz de props.
// Los dos puntos (:) → indican el tipo de cada propiedad (TypeScript).

export default function ContadorRegresivo({ inicio }: ContadorProps) {
  // export default → permite importar el componente fácilmente desde otros archivos.
  // function → define un componente funcional.
  // ContadorRegresivo → nombre del componente.
  // { inicio } → recibe la propiedad inicio desde los props.

  const [contador, setContador] = useState<number>(inicio);
  // useState → crea una variable de estado para el contador.
  // <number> → indica que el estado será un número.
  // contador → valor actual del contador.
  // setContador → función para actualizar el contador.
  // inicio → valor inicial del contador.

  useEffect(() => {
    // useEffect → ejecuta código después de renderizar el componente.

    if (contador <= 0) return;
    // Si el contador llega a cero o menos, no hace nada.

    const intervalo = setInterval(() => {
      setContador((prev) => prev - 1);
      // setContador → disminuye el contador en 1 cada segundo.
      // prev → valor anterior del contador.
    }, 1000);
    // 1000 → intervalo de 1 segundo (1000 milisegundos).

    return () => clearInterval(intervalo);
    // return → función de limpieza.
    // clearInterval → detiene el intervalo si el componente se desmonta o contador cambia.
  }, [contador]);
  // [contador] → efecto se ejecuta cada vez que el contador cambie.

  return (
    <div className="max-w-sm mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-sm → ancho máximo pequeño */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Contador Regresivo
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta del contador */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
          {contador}
        </p>
        {/* texto que muestra el contador */}
        {/* text-4xl → tamaño de fuente muy grande */}
        {/* font-bold → texto en negrita */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}
        {/* mb-4 → margen inferior */}
      </div>
    </div>
  );
}
// Fin del componente ContadorRegresivo.tsx
