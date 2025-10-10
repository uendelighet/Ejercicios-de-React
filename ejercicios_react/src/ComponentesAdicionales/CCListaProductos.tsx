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

export default function ListaProductos() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // ListaProductos → nombre del componente.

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
    // setCarrito → actualiza el estado.
    // carrito.filter → crea un nuevo arreglo filtrando todos los productos excepto el que tiene el índice indicado.
    setCarrito(carrito.filter((_, i) => i !== index));
  };

  // return → indica lo que el componente mostrará visualmente (JSX).
  return (
    <div className="max-w-3xl mx-auto mt-8">
      {/* <div> → contenedor principal. */}
      {/* className → atributo de React equivalente a "class" en HTML. */}
      {/* max-w-3xl → ancho máximo de 3xl (Tailwind). */}
      {/* mx-auto → centra horizontalmente. */}
      {/* mt-8 → margen superior. */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Lista de productos
      </h2>
      {/* <h2> → título principal. */}
      {/* text-2xl → tamaño de texto grande. */}
      {/* font-semibold → texto seminegrita. */}
      {/* text-gray-800 → color gris oscuro. */}
      {/* dark:text-white → texto blanco en modo oscuro. */}
      {/* mb-6 → margen inferior. */}
      {/* text-center → centra el texto. */}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {/* grid → usa un diseño de cuadrícula. */}
        {/* grid-cols-1 → 1 columna en pantallas pequeñas. */}
        {/* sm:grid-cols-2 → 2 columnas en pantallas medianas. */}
        {/* md:grid-cols-3 → 3 columnas en pantallas grandes. */}
        {/* gap-6 → separación entre columnas y filas. */}

        {productos.map((p) => (
          // productos.map → recorre cada elemento del arreglo “productos”.
          // (p) → variable temporal que representa cada producto.
          // () => (...) → función flecha que devuelve el contenido para cada producto.

          <div
            key={p.id}
            // key → identificador único para cada elemento (React lo necesita para diferenciar).
            className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center"
            // p-4 → padding interno.
            // bg-white → fondo blanco.
            // dark:bg-gray-800 → fondo oscuro en modo oscuro.
            // border → borde.
            // border-gray-200 → color del borde claro.
            // dark:border-gray-700 → color de borde oscuro en modo oscuro.
            // rounded-2xl → esquinas redondeadas.
            // shadow-md → sombra media.
            // text-center → texto centrado.
          >
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-2">
              {p.nombre}
            </h3>
            {/* <h3> → título del producto. */}
            {/* text-lg → tamaño de fuente grande. */}
            {/* font-medium → grosor medio. */}
            {/* text-gray-800 → color gris oscuro. */}
            {/* dark:text-gray-100 → texto claro en modo oscuro. */}
            {/* {p.nombre} → muestra el nombre del producto actual. */}

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              ${p.precio.toLocaleString()}
            </p>
            {/* <p> → párrafo que muestra el precio. */}
            {/* text-gray-600 → texto gris medio. */}
            {/* dark:text-gray-400 → texto gris claro en modo oscuro. */}
            {/* mb-4 → margen inferior. */}
            {/* ${...} → símbolo de pesos. */}
            {/* p.precio → accede al precio del producto. */}
            {/* toLocaleString() → da formato con separadores de miles. */}

            <button
              onClick={() => agregarAlCarrito(p)}
              // onClick → evento que se ejecuta al hacer clic.
              // () => agregarAlCarrito(p) → llama la función con el producto actual.
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
              // bg-blue-500 → color azul base.
              // hover:bg-blue-600 → azul más oscuro al pasar el mouse.
              // text-white → texto blanco.
              // px-4 py-2 → relleno horizontal y vertical.
              // rounded-lg → esquinas redondeadas.
              // transition-colors → animación suave al cambiar color.
            >
              Agregar al carrito
            </button>
            {/* Texto del botón. */}
          </div>
        ))}
      </div>

      <div className="mt-10 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
        {/* mt-10 → margen superior grande. */}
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
          // Operador ternario (condición): si carrito está vacío, muestra el mensaje de abajo.
          <p className="text-gray-600 dark:text-gray-400">
            El carrito está vacío.
          </p>
        ) : (
          // Si no está vacío, muestra la lista de productos agregados.
          <ul className="text-gray-700 dark:text-gray-300 list-disc ml-5">
            {/* <ul> → lista con viñetas. */}
            {/* list-disc → estilo con puntos. */}
            {/* ml-5 → margen izquierdo. */}

            {carrito.map((item, index) => (
              // carrito.map → recorre los productos dentro del carrito.
              // item → representa cada producto agregado.
              // index → número de posición dentro del arreglo.

              <li key={index} className="flex justify-between items-center mb-1">
                {/* Muestra el nombre y precio del producto */}
                <span>
                  {item.nombre} — ${item.precio.toLocaleString()}
                </span>

                {/* Botón para eliminar el producto del carrito */}
                <button
                  onClick={() => eliminarDelCarrito(index)}
                  className="text-red-500 hover:text-red-700 ml-4"
                  // onClick → evento que se ejecuta al hacer clic.
                  // () => eliminarDelCarrito(index) → llama la función con el índice del producto.
                  // className → estilos Tailwind para el botón.
                >
                  Eliminar
                </button>
              </li>
              // <li> → elemento de lista.
              // key={index} → identificador único basado en la posición.
              // {item.nombre} → nombre del producto.
              // — ${...} → muestra el precio.
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
// Fin del componente ListaProductos.
