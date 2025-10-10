import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React que permite manejar estados.
// from "react" → indica que lo estamos importando desde la librería React.

interface Producto {
  id: number; // id → número identificador único del producto.
  nombre: string; // nombre → texto que representa el nombre del producto.
  precio: number; // precio → número que representa el costo del producto.
  imagen: string; // imagen → URL de la imagen del producto.
}
// interface → define la estructura de cada producto.

export default function ListaProductosCompleto() {
  // export default → permite importar este componente fácilmente.
  // function → define un componente funcional.
  // ListaProductosCompleto → nombre del componente.

  const productos: Producto[] = [
    { id: 1, nombre: "Audífonos", precio: 120000, imagen: "https://via.placeholder.com/200" },
    { id: 2, nombre: "Mouse inalámbrico", precio: 85000, imagen: "https://via.placeholder.com/200" },
    { id: 3, nombre: "Teclado mecánico", precio: 240000, imagen: "https://via.placeholder.com/200" },
    { id: 4, nombre: 'Monitor 24"', precio: 750000, imagen: "https://via.placeholder.com/200" },
  ];
  // arreglo con productos de ejemplo (usa imágenes de prueba con tamaño uniforme)

  const [carrito, setCarrito] = useState<Producto[]>([]);
  // carrito → estado que almacena los productos agregados.

  const agregarAlCarrito = (producto: Producto) => setCarrito([...carrito, producto]);
  // agrega un producto al carrito.

  const eliminarDelCarrito = (index: number) =>
    setCarrito(carrito.filter((_, i) => i !== index));
  // elimina un producto del carrito según su índice.

  return (
    <div className="max-w-7xl mx-auto mt-16 px-6 pb-24 bg-gray-50 dark:bg-gray-900 min-h-screen rounded-3xl shadow-inner">
      {/* Contenedor principal */}
      {/* max-w-7xl → limita el ancho */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-16 → margen superior */}
      {/* px-6 pb-24 → padding interno */}
      {/* bg-gray-50 → fondo claro general */}
      {/* dark:bg-gray-900 → fondo oscuro en modo oscuro */}
      {/* min-h-screen → ocupa toda la pantalla */}
      {/* rounded-3xl → bordes redondeados suaves */}
      {/* shadow-inner → sombra interior para profundidad */}

      <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-16 text-center tracking-tight">
        Catálogo de productos
      </h2>
      {/* Título principal */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Grid responsivo */}
        {/* 1 columna en móviles, 2 en medianas, 4 en pantallas grandes */}
        {/* gap-10 → separación amplia entre tarjetas */}

        {productos.map((p) => (
          <div
            key={p.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col items-center p-6"
          >
            {/* Tarjeta del producto */}
            {/* bg-white / dark:bg-gray-800 → fondo */}
            {/* rounded-2xl → bordes redondeados */}
            {/* shadow-md → sombra suave */}
            {/* hover:shadow-2xl → sombra más grande al pasar el cursor */}
            {/* transition-all duration-300 → animación suave */}
            {/* flex flex-col items-center → centra contenido verticalmente */}
            {/* p-6 → padding interno */}

            <img
              src={p.imagen}
              alt={p.nombre}
              className="w-40 h-40 object-contain mb-6"
            />
            {/* Imagen del producto */}
            {/* w-40 h-40 → tamaño cuadrado equilibrado */}
            {/* object-contain → evita distorsión */}
            {/* mb-6 → separación inferior */}

            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 text-center mb-2 leading-snug">
              {p.nombre}
            </h3>
            {/* Nombre del producto */}
            {/* text-xl → tamaño mediano-grande */}
            {/* leading-snug → interlineado compacto */}
            {/* text-center → centrado */}
            {/* mb-2 → espacio inferior corto */}

            <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg font-medium">
              ${p.precio.toLocaleString()}
            </p>
            {/* Precio */}
            {/* text-lg → texto claro */}
            {/* mb-6 → espacio con el botón */}

            <button
              onClick={() => agregarAlCarrito(p)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition-transform transform hover:-translate-y-1 shadow-md w-full"
            >
              Comprar
            </button>
            {/* Botón */}
            {/* w-full → ancho completo */}
            {/* hover:-translate-y-1 → se eleva ligeramente */}
          </div>
        ))}
      </div>

      <div className="mt-20 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 shadow-inner">
        {/* Contenedor del carrito */}
        <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
          🛒 Carrito ({carrito.length})
        </h3>

        {carrito.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            El carrito está vacío.
          </p>
        ) : (
          <ul className="text-gray-700 dark:text-gray-300 space-y-3 text-lg">
            {carrito.map((item, index) => (
              <li key={index} className="flex items-center justify-between">
                <span>
                  {item.nombre} — ${item.precio.toLocaleString()}
                </span>
                <button
                  onClick={() => eliminarDelCarrito(index)}
                  className="text-red-500 hover:text-red-700 font-medium"
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
// Fin del componente ListaProductosCompleto.tsx
