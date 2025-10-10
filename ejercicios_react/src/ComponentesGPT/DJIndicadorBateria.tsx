import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function IndicadorBateria() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // IndicadorBateria → nombre del componente.

  const [bateria, setBateria] = useState<number>(50);
  // useState → crea una variable de estado.
  // <number> → indica que el estado será numérico.
  // bateria → valor actual del porcentaje de batería.
  // setBateria → función que actualiza el estado.
  // 50 → valor inicial (50%).

  const aumentar = () => {
    // función para aumentar la batería
    setBateria((prev) => Math.min(prev + 10, 100));
    // Math.min → asegura que no supere 100%
  };

  const disminuir = () => {
    // función para disminuir la batería
    setBateria((prev) => Math.max(prev - 10, 0));
    // Math.max → asegura que no baje de 0%
  };

  // determina el color de la barra según el porcentaje
  const colorBateria =
    bateria > 60 ? "bg-green-500" : bateria > 30 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Indicador de Batería
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta de indicador */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-lg font-medium text-gray-800 dark:text-white mb-4">
          Batería: {bateria}%
        </p>
        {/* porcentaje de batería */}
        {/* text-lg → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}
        {/* mb-4 → margen inferior */}

        <div className="w-full h-6 bg-gray-300 dark:bg-gray-700 rounded-full mb-4">
          {/* contenedor de barra de batería */}
          {/* w-full → ancho completo */}
          {/* h-6 → altura de 6 */}
          {/* bg-gray-300 → fondo claro */}
          {/* dark:bg-gray-700 → fondo oscuro */}
          {/* rounded-full → bordes redondeados */}
          {/* mb-4 → margen inferior */}

          <div
            className={`h-6 rounded-full ${colorBateria}`}
            style={{ width: `${bateria}%` }}
          ></div>
          {/* barra de carga */}
          {/* h-6 → misma altura que el contenedor */}
          {/* rounded-full → bordes redondeados */}
          {/* color según porcentaje */}
          {/* width → ancho proporcional al porcentaje */}
        </div>

        <div className="flex justify-center gap-4">
          {/* contenedor de botones */}
          {/* flex → layout flexible */}
          {/* justify-center → centra horizontalmente */}
          {/* gap-4 → espacio entre botones */}

          <button
            onClick={disminuir}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Disminuir
          </button>
          {/* botón para disminuir batería */}
          {/* onClick → ejecuta disminuir */}
          {/* px-4 py-2 → padding */}
          {/* bg-red-500 → fondo rojo */}
          {/* text-white → texto blanco */}
          {/* rounded-lg → bordes redondeados */}
          {/* hover:bg-red-600 → cambia color al pasar el mouse */}
          {/* transition-colors → animación suave */}

          <button
            onClick={aumentar}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            Aumentar
          </button>
          {/* botón para aumentar batería */}
          {/* mismo estilo que el botón anterior con colores verdes */}
        </div>
      </div>
    </div>
  );
}
// Fin del componente IndicadorBateria.tsx
