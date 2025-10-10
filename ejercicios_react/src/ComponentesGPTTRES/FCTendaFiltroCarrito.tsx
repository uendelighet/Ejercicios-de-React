import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Producto {
  id: number;          // Identificador único del producto
  nombre: string;      // Nombre del producto
  precio: number;      // Precio del producto
  categoria: string;   // Categoría del producto
}

export default function TiendaFiltroCarrito() {
  /*
  Componente funcional que muestra productos filtrables por categoría
  y permite agregarlos a un carrito de compras.
  */

  const productos: Producto[] = [
    { id: 1, nombre: "Café", precio: 5, categoria: "Bebida" },
    { id: 2, nombre: "Té", precio: 3, categoria: "Bebida" },
    { id: 3, nombre: "Sándwich", precio: 7, categoria: "Comida" },
    { id: 4, nombre: "Ensalada", precio: 6, categoria: "Comida" },
    { id: 5, nombre: "Pastel", precio: 4, categoria: "Postre" },
  ];
  /*
  Arreglo de productos disponibles en la tienda.
  */

  const categorias = ["Todos", "Bebida", "Comida", "Postre"];
  /*
  Categorías disponibles para el filtrado.
  */

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todos");
  /*
  Estado que almacena la categoría actualmente seleccionada.
  */

  const [carrito, setCarrito] = useState<Producto[]>([]);
  /*
  Estado que almacena los productos agregados al carrito.
  */

  const agregarAlCarrito = (producto: Producto) => {
    /*
    Función que agrega un producto al carrito.
    */
    setCarrito([...carrito, producto]);
  };

  const total = carrito.reduce((acc, p) => acc + p.precio, 0);
  /*
  Calcula el total de la compra sumando los precios de los productos en el carrito.
  */

  const productosFiltrados =
    categoriaSeleccionada === "Todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaSeleccionada);
  /*
  Filtra los productos según la categoría seleccionada.
  */

  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal de la tienda */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Tienda
      </h2>
      {/* Título */}

      <div className="flex gap-2 mb-6 justify-center">
        {/* Botones para seleccionar categoría */}
        {categorias.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategoriaSeleccionada(cat)}
            className={`px-4 py-2 rounded-lg transition ${
              categoriaSeleccionada === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* Grid de productos filtrados */}
        {productosFiltrados.map((p) => (
          <div
            key={p.id}
            className="p-4 bg-gray-100 dark:bg-gray-700 rounded-2xl shadow hover:scale-105 transform transition"
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {p.nombre}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-2">Precio: ${p.precio}</p>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Categoría: {p.categoria}</p>
            <button
              onClick={() => agregarAlCarrito(p)}
              className="w-full px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-200 dark:bg-gray-700 rounded-2xl shadow">
        {/* Carrito */}
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Carrito</h3>
        {carrito.length === 0 ? (
          <p className="text-gray-700 dark:text-gray-300">No hay productos agregados.</p>
        ) : (
          <ul className="space-y-1 mb-2">
            {carrito.map((item, index) => (
              <li key={index} className="text-gray-800 dark:text-white">
                {item.nombre} - ${item.precio}
              </li>
            ))}
          </ul>
        )}
        <p className="font-semibold text-gray-800 dark:text-white">Total: ${total}</p>
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                     | Función                                                                 |
| ---------------------------- | ---------------------------------------------------------------------- |
| useState                     | Maneja categoría seleccionada y productos del carrito.                  |
| productos                     | Lista de productos disponibles.                                         |
| categorias                    | Lista de categorías para filtrado.                                      |
| productosFiltrados            | Filtra los productos según la categoría seleccionada.                   |
| agregarAlCarrito()            | Función para añadir productos al carrito.                               |
| total                         | Calcula el total de la compra sumando precios de los productos.         |
| Tailwind                      | Estiliza tarjeta de productos, botones y carrito de forma limpia.       |
| hover:scale-105, transition   | Da animación suave al pasar sobre los productos.                        |
*/
