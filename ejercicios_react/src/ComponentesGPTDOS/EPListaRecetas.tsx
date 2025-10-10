import { useState } from "react";
/*
Importa useState desde React.

🔹 useState → permite que un componente recuerde valores entre renderizados.
*/

interface Receta {
  id: number;          // Identificador único de la receta
  nombre: string;      // Nombre de la receta
  categoria: string;   // Categoría: "Desayuno", "Almuerzo", "Cena"
  descripcion: string; // Breve descripción
}

/*
Define la estructura de una receta usando TypeScript.
*/

export default function ListaRecetas() {
  /*
  Componente funcional que muestra recetas en tarjetas y permite filtrarlas por categoría.
  */

  const recetas: Receta[] = [
    { id: 1, nombre: "Panqueques", categoria: "Desayuno", descripcion: "Deliciosos panqueques con miel." },
    { id: 2, nombre: "Ensalada César", categoria: "Almuerzo", descripcion: "Clásica ensalada con pollo y aderezo César." },
    { id: 3, nombre: "Sopa de verduras", categoria: "Cena", descripcion: "Sopa ligera para terminar el día." },
    { id: 4, nombre: "Huevos revueltos", categoria: "Desayuno", descripcion: "Rápidos y nutritivos." },
    { id: 5, nombre: "Pasta al pesto", categoria: "Almuerzo", descripcion: "Pasta con salsa de albahaca y piñones." },
    { id: 6, nombre: "Tortilla de patatas", categoria: "Cena", descripcion: "Tortilla española clásica." },
  ];
  /*
  Lista de recetas a mostrar.
  */

  const [filtro, setFiltro] = useState("Todas");
  /*
  Estado que guarda la categoría seleccionada en el dropdown.
  🔹 "Todas" → muestra todas las recetas.
  */

  const recetasFiltradas = recetas.filter(receta => filtro === "Todas" || receta.categoria === filtro);
  /*
  Filtra las recetas según la categoría seleccionada.
  */

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Lista de Recetas
      </h2>
      {/* Título */}

      <div className="mb-6 text-center">
        <select
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white dark:bg-gray-700 dark:text-white"
        >
          <option value="Todas">Todas</option>
          <option value="Desayuno">Desayuno</option>
          <option value="Almuerzo">Almuerzo</option>
          <option value="Cena">Cena</option>
        </select>
      </div>
      {/* Dropdown para seleccionar categoría */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recetasFiltradas.map((receta) => (
          <div
            key={receta.id}
            className="p-4 bg-gray-100 dark:bg-gray-700 rounded-xl shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">{receta.nombre}</h3>
            <p className="text-gray-600 dark:text-gray-300">{receta.descripcion}</p>
            <span className="inline-block mt-2 px-2 py-1 text-xs font-medium text-white bg-blue-500 rounded-full">
              {receta.categoria}
            </span>
          </div>
        ))}
      </div>
      {/* Tarjetas de recetas */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento               | Función                                                                 |
| ---------------------- | ---------------------------------------------------------------------- |
| useState               | Guarda la categoría seleccionada para filtrar recetas.                 |
| recetas.filter         | Filtra las recetas según la categoría seleccionada.                    |
| Tailwind               | Estiliza tarjetas, dropdown y contenedor de forma limpia y responsiva. |
| grid-cols / gap-6      | Organiza las tarjetas en un grid con separación uniforme.              |
| dark:                  | Ajusta colores en modo oscuro automáticamente.                         |
*/
