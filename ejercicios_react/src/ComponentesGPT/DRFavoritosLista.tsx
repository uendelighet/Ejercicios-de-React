import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Elemento {
  id: number; // id → identificador único del elemento
  nombre: string; // nombre → nombre del elemento
  favorito: boolean; // favorito → indica si está marcado como favorito
}
// interface → define la estructura de datos
// Elemento → nombre de la interfaz

export default function FavoritosLista() {
  // export default → permite que este componente se importe fácilmente desde otros archivos
  // function → define un componente funcional
  // FavoritosLista → nombre del componente

  const [elementos, setElementos] = useState<Elemento[]>([
    { id: 1, nombre: "Elemento 1", favorito: false },
    { id: 2, nombre: "Elemento 2", favorito: true },
    { id: 3, nombre: "Elemento 3", favorito: false },
    { id: 4, nombre: "Elemento 4", favorito: false },
  ]);
  // useState → crea una variable de estado
  // <Elemento[]> → arreglo de elementos
  // elementos → valor actual del estado
  // setElementos → función para actualizar el estado
  // arreglo inicial con algunos elementos y estado favorito

  const toggleFavorito = (id: number) => {
    // función para alternar favorito
    setElementos((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, favorito: !el.favorito } : el
      )
    );
    // recorre todos los elementos
    // si el id coincide, cambia favorito al valor opuesto
    // sino mantiene el elemento igual
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Lista de Favoritos
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <ul className="space-y-4">
        {/* lista de elementos */}
        {/* space-y-4 → separa verticalmente los elementos */}

        {elementos.map((el) => (
          <li
            key={el.id}
            className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md"
          >
            {/* cada elemento */}
            {/* flex → layout flexible */}
            {/* items-center → centra verticalmente */}
            {/* justify-between → separa nombre y corazón */}
            {/* p-4 → padding */}
            {/* bg-white → fondo blanco */}
            {/* dark:bg-gray-800 → fondo oscuro */}
            {/* border → borde */}
            {/* border-gray-200 → borde claro */}
            {/* dark:border-gray-700 → borde oscuro */}
            {/* rounded-2xl → bordes redondeados */}
            {/* shadow-md → sombra media */}

            <span className="text-gray-800 dark:text-white font-medium">
              {el.nombre}
            </span>
            {/* nombre del elemento */}
            {/* text-gray-800 → texto gris oscuro */}
            {/* dark:text-white → texto blanco */}
            {/* font-medium → grosor medio */}

            <button
              onClick={() => toggleFavorito(el.id)}
              className="text-2xl focus:outline-none"
            >
              {el.favorito ? "❤️" : "🤍"}
            </button>
            {/* botón de corazón */}
            {/* onClick → alterna el estado favorito */}
            {/* text-2xl → tamaño del icono */}
            {/* focus:outline-none → quita borde de enfoque */}
            {/* muestra corazón lleno si es favorito y vacío si no */}
          </li>
        ))}
      </ul>
    </div>
  );
}
// Fin del componente FavoritosLista.tsx
