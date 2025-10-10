import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React que permite manejar estados.
// from "react" → indica que lo estamos importando desde la librería React.

interface Producto {
  id: number; // id → número identificador único del producto.
  nombre: string; // nombre → texto que representa el nombre del producto.
  precio: number; // precio → número que indica el valor del producto.
}
// interface → define una estructura de datos (molde).
// Producto → nombre de la interfaz.
// Los dos puntos (:) → indican el tipo de cada propiedad (TypeScript).

export default function CarritoTotal() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // CarritoTotal → nombre del componente.

  const productos: Producto[] = [
    { id: 1, nombre: "Audífonos", precio: 120000 },
    { id: 2, nombre: "Mouse inalámbrico", precio: 85000 },
    { id: 3, nombre: "Teclado mecánico", precio: 240000 },
  ];
  // const → declara una constante (no cambia su referencia).
  // productos → nombre del arreglo que contiene los objetos Producto.
  // Producto[] → indica que es un arreglo del tipo Producto.
  // Cada objeto dentro del arreglo tiene las propiedades definidas en la interfaz (id, nombre, precio).

  const [carrito, setCarrito] = useState<Producto[]>([]);
  // useState → crea una variable de estado.
  // <Producto[]> → indica que el estado será un arreglo de productos.
  // carrito → valor actual del estado.
  // setCarrito → función que actualiza el valor del estado.
  // [] → valor inicial, el carrito empieza vacío.

  const agregarAlCarrito = (producto: Producto) => {
    // const → declara la función agregarAlCarrito.
    // producto → parámetro que representa el producto a agregar.
    // (producto: Producto) → el parámetro tiene tipo Producto.
    setCarrito([...carrito, producto]);
    // setCarrito → actualiza el estado.
    // [...] → crea una copia del arreglo actual.
    // carrito → el arreglo actual del estado.
    // producto → se agrega al final del nuevo arreglo.
  };

  const eliminarDelCarrito = (index: number) => {
    // const → declara la función eliminarDelCarrito.
    // index → parámetro que representa la posición del producto a eliminar.
    setCarrito(carrito.filter((_, i) => i !== index));
    // carrito.filter → crea un nuevo arreglo filtrando todos los productos excepto el indicado.
    // _ → ignoramos el valor del elemento, solo usamos el índice.
    // i !== index → excluye el producto con el índice igual al recibido.
  };

  const total = carrito.reduce((acc, producto) => acc + producto.precio, 0);
  // reduce → recorre todos los elementos del arreglo para calcular un acumulado.
  // acc → acumulador, empieza en 0.
  // producto → cada elemento del carrito.
  // acc + producto.precio → suma el precio de cada producto al acumulador.
  // total → variable que guarda el precio total del carrito.

  // return → indica lo que el componente mostrará visualmente (JSX).
  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* <div> → contenedor principal. */}
      {/* max-w-3xl → ancho máximo 3xl (Tailwind). */}
      {/* mx-auto → centra horizontalmente. */}
      {/* mt-8 → margen superior. */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Carrito de compras
      </h2>
      {/* <h2> → título principal. */}
      {/* text-2xl → tamaño de fuente grande. */}
      {/* font-semibold → grosor seminegrita. */}
      {/* text-gray-800 → texto gris oscuro. */}
      {/* dark:text-white → texto blanco en modo oscuro. */}
      {/* mb-6 → margen inferior. */}
      {/* text-center → centra el texto. */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
        {/* grid → usa un diseño de cuadrícula. */}
        {/* grid-cols-1 → 1 columna en pantallas pequeñas. */}
        {/* sm:grid-cols-2 → 2 columnas en pantallas medianas. */}
        {/* md:grid-cols-3 → 3 columnas en pantallas grandes. */}
        {/* gap-6 → separación entre columnas y filas. */}
        {/* mb-10 → margen inferior. */}

        {productos.map((p) => (
          // productos.map → recorre cada producto del arreglo.
          // p → variable temporal que representa cada producto.
          <div
            key={p.id}
            // key → identificador único para cada elemento (React lo necesita).
            className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center"
            // p-4 → padding interno.
            // bg-white → fondo blanco.
            // dark:bg-gray-800 → fondo oscuro en modo oscuro.
            // border → borde general.
            // border-gray-200 → borde claro.
            // dark:border-gray-700 → borde oscuro en modo oscuro.
            // rounded-2xl → esquinas redondeadas.
            // shadow-md → sombra media.
            // text-center → centra el texto.
          >
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-2">
              {p.nombre}
            </h3>
            {/* <h3> → nombre del producto. */}
            {/* text-lg → tamaño de fuente grande. */}
            {/* font-medium → grosor medio. */}
            {/* text-gray-800 → color gris oscuro. */}
            {/* dark:text-gray-100 → texto claro en modo oscuro. */}
            {/* mb-2 → margen inferior. */}
            {/* {p.nombre} → muestra el nombre del producto. */}

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              ${p.precio.toLocaleString()}
            </p>
            {/* <p> → párrafo con el precio del producto. */}
            {/* text-gray-600 → texto gris medio. */}
            {/* dark:text-gray-400 → texto gris claro en modo oscuro. */}
            {/* mb-4 → margen inferior. */}
            {/* ${...} → símbolo de pesos con formato. */}
            {/* p.precio → muestra el precio del producto. */}
            
            <button
              onClick={() => agregarAlCarrito(p)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              // onClick → evento que se ejecuta al hacer clic.
              // () => agregarAlCarrito(p) → llama la función con el producto actual.
              // className → estilos Tailwind para el botón.
            >
              Agregar al carrito
            </button>
            {/* Texto del botón. */}
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
        {/* p-4 → padding interno. */}
        {/* bg-gray-50 → fondo gris claro. */}
        {/* dark:bg-gray-900 → fondo muy oscuro en modo oscuro. */}
        {/* rounded-xl → esquinas redondeadas. */}
        {/* border → borde general. */}
        {/* border-gray-200 → borde claro. */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro. */}

        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
          🛒 Carrito ({carrito.length})
        </h3>
        {/* text-lg → fuente grande. */}
        {/* font-semibold → negrita media. */}
        {/* text-gray-800 → texto gris oscuro. */}
        {/* dark:text-white → texto blanco en modo oscuro. */}
        {/* {carrito.length} → muestra cuántos productos hay en el carrito. */}

        {carrito.length === 0 ? (
          // Operador ternario: si el carrito está vacío, muestra mensaje.
          <p className="text-gray-600 dark:text-gray-400">El carrito está vacío.</p>
        ) : (
          <ul className="text-gray-700 dark:text-gray-300 list-disc ml-5 mb-4">
            {/* <ul> → lista de productos. */}
            {/* list-disc → estilo con viñetas. */}
            {/* ml-5 → margen izquierdo. */}
            {/* mb-4 → margen inferior. */}
            {carrito.map((item, index) => (
              // carrito.map → recorre los productos del carrito.
              // item → cada producto agregado.
              // index → índice del elemento en el arreglo.
              <li key={index}>
                {item.nombre} — ${item.precio.toLocaleString()}
                <button
                  onClick={() => eliminarDelCarrito(index)}
                  className="text-red-500 hover:text-red-700 ml-4"
                  // onClick → evento que se ejecuta al hacer clic.
                  // () => eliminarDelCarrito(index) → elimina el producto del carrito.
                  // className → estilos Tailwind para el botón.
                >
                  Eliminar
                </button>
                {/* Texto del botón eliminar. */}
              </li>
            ))}
          </ul>
        )}

        <p className="text-gray-800 dark:text-gray-100 font-semibold">
          Total: ${total.toLocaleString()}
        </p>
        {/* <p> → muestra el total del carrito. */}
        {/* text-gray-800 → texto gris oscuro. */}
        {/* dark:text-gray-100 → texto blanco en modo oscuro. */}
        {/* font-semibold → texto en negrita media. */}
        {/* total.toLocaleString() → total con separadores de miles. */}
      </div>
    </div>
  );
}
// Fin del componente CarritoTotal.tsx
