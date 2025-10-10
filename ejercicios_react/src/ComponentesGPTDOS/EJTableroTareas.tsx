import { useState } from "react";
/*
Importa useState de React para manejar el estado del arreglo de tareas.
*/

interface Tarea {
  id: number; // id único de la tarea
  titulo: string; // texto de la tarea
}

export default function TableroTareas() {
  /*
  Componente funcional que muestra un mini tablero de tareas con drag & drop nativo.
  */

  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, titulo: "Estudiar React" },
    { id: 2, titulo: "Practicar batería" },
    { id: 3, titulo: "Hacer diseño de medios" },
    { id: 4, titulo: "Leer un artículo" },
  ]);
  /*
  Estado que guarda el orden actual de las tareas.
  */

  const [arrastrandoId, setArrastrandoId] = useState<number | null>(null);
  /*
  Estado temporal que guarda la tarea que se está arrastrando.
  */

  const handleDragStart = (id: number) => {
    setArrastrandoId(id);
  };
  /*
  Función que se ejecuta al comenzar a arrastrar.
  */

  const handleDrop = (id: number) => {
    if (arrastrandoId === null) return;

    const arrastradaIndex = tareas.findIndex((t) => t.id === arrastrandoId);
    const dropIndex = tareas.findIndex((t) => t.id === id);

    const nuevasTareas = [...tareas];
    const [tarea] = nuevasTareas.splice(arrastradaIndex, 1);
    nuevasTareas.splice(dropIndex, 0, tarea);

    setTareas(nuevasTareas);
    setArrastrandoId(null);
  };
  /*
  Función que se ejecuta al soltar la tarea sobre otra.
  Reordena el arreglo de tareas.
  */

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  /*
  Previene el comportamiento por defecto para permitir el drop.
  */

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Mini Tablero de Tareas
      </h2>

      <div className="space-y-3">
        {tareas.map((tarea) => (
          <div
            key={tarea.id}
            draggable
            onDragStart={() => handleDragStart(tarea.id)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(tarea.id)}
            className={`p-4 rounded-lg shadow-md text-gray-800 dark:text-white cursor-move ${
              arrastrandoId === tarea.id
                ? "bg-blue-200 dark:bg-blue-600"
                : "bg-gray-100 dark:bg-gray-700"
            } transition-colors`}
          >
            {tarea.titulo}
          </div>
        ))}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento           | Función                                                                 |
| ----------------- | ---------------------------------------------------------------------- |
| useState           | Maneja estado de tareas y cuál se está arrastrando.                     |
| draggable          | Permite arrastrar elementos nativamente en el navegador.              |
| onDragStart        | Inicia el arrastre y guarda la tarea actual.                           |
| onDragOver         | Previene el comportamiento por defecto para permitir drop.             |
| onDrop             | Actualiza el orden de tareas al soltar sobre otra.                     |
| Tailwind           | Estiliza tarjeta, tareas y colores al arrastrar de forma limpia.       |
| transition-colors  | Animación suave al cambiar colores mientras se arrastra.               |
*/
