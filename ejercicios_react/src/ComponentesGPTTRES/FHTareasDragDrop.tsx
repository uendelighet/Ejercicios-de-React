import { useState } from "react";
/*
Importa useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Tarea {
  id: number;         // Identificador único
  titulo: string;     // Nombre de la tarea
  prioridad: "alta" | "media" | "baja"; // Prioridad de la tarea
  estado: "pendiente" | "enprogreso" | "completada"; // Columna donde se encuentra
}

export default function TareasDragDrop() {
  /*
  Componente funcional que muestra un tablero de tareas con drag & drop y colores por prioridad.
  */

  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, titulo: "Hacer reporte", prioridad: "alta", estado: "pendiente" },
    { id: 2, titulo: "Enviar email", prioridad: "media", estado: "pendiente" },
    { id: 3, titulo: "Revisar código", prioridad: "baja", estado: "enprogreso" },
    { id: 4, titulo: "Subir presentación", prioridad: "alta", estado: "completada" },
  ]);
  /*
  Estado con el listado de tareas inicial.
  */

  const [tareaArrastrada, setTareaArrastrada] = useState<Tarea | null>(null);
  /*
  Guarda la tarea que se está arrastrando actualmente.
  */

  const coloresPrioridad: Record<Tarea["prioridad"], string> = {
    alta: "bg-red-400",
    media: "bg-yellow-400",
    baja: "bg-green-400",
  };
  /*
  Diccionario para asignar colores según la prioridad.
  */

  const manejarDragStart = (tarea: Tarea) => {
    setTareaArrastrada(tarea);
  };

  const manejarDrop = (estadoDestino: Tarea["estado"]) => {
    if (tareaArrastrada) {
      setTareas((prev) =>
        prev.map((t) =>
          t.id === tareaArrastrada.id ? { ...t, estado: estadoDestino } : t
        )
      );
      setTareaArrastrada(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-8 grid grid-cols-3 gap-6">
      {/* Contenedor del tablero con 3 columnas */}

      {["pendiente", "enprogreso", "completada"].map((col) => (
        <div
          key={col}
          className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md min-h-[300px]"
          onDragOver={(e) => e.preventDefault()} // Permite drop
          onDrop={() => manejarDrop(col as Tarea["estado"])}
        >
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 capitalize">
            {col.replace("enprogreso", "En progreso")}
          </h3>

          {tareas
            .filter((t) => t.estado === col)
            .map((tarea) => (
              <div
                key={tarea.id}
                draggable
                onDragStart={() => manejarDragStart(tarea)}
                className={`mb-2 p-3 rounded-lg text-white cursor-grab ${coloresPrioridad[tarea.prioridad]} hover:scale-105 transition-transform`}
              >
                {tarea.titulo}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento               | Función                                                                 |
| --------------------- | ---------------------------------------------------------------------- |
| useState               | Maneja lista de tareas y tarea arrastrada.                              |
| Tarea                  | Interfaz que define id, titulo, prioridad y estado.                     |
| coloresPrioridad       | Asigna color visual a cada prioridad (alta, media, baja).              |
| draggable / onDragStart| Permite arrastrar tareas.                                              |
| onDragOver / onDrop    | Permite soltar tareas en otra columna y actualizar estado.             |
| Tailwind               | Estiliza columnas, tareas y animaciones de transición.                  |
*/
