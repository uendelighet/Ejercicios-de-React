import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React que permite manejar estados.
// from "react" → indica que lo estamos importando desde la librería React.

interface Tarea {
  id: number; // id → número identificador único de la tarea.
  texto: string; // texto → descripción de la tarea.
  completada: boolean; // completada → indica si la tarea está hecha (true) o pendiente (false).
}
// interface → define una estructura de datos (molde).
// Tarea → nombre de la interfaz.
// Los dos puntos (:) → indican el tipo de cada propiedad (TypeScript).

export default function ListaTareas() {
  const [tareas, setTareas] = useState<Tarea[]>([]);
  // useState → crea una variable de estado para las tareas.
  const [nuevoTexto, setNuevoTexto] = useState("");
  // useState → estado para manejar el input de nueva tarea.
  const [filtro, setFiltro] = useState<"Todas" | "Pendientes" | "Completadas">("Todas");
  // useState → estado para manejar el filtro activo.

  const agregarTarea = () => {
    if (nuevoTexto.trim() === "") return;

    const nuevaTarea: Tarea = {
      id: Date.now(),
      texto: nuevoTexto,
      completada: false,
    };

    setTareas([...tareas, nuevaTarea]);
    setNuevoTexto("");
  };

  const toggleCompletada = (id: number) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "Todas") return true;
    if (filtro === "Pendientes") return !t.completada;
    if (filtro === "Completadas") return t.completada;
    return true;
  });

  // return → indica lo que el componente mostrará visualmente (JSX).
  return (
    <div className="max-w-3xl mx-auto mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Lista de tareas
      </h2>

      <div className="flex mb-4">
        <input
          type="text"
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
          className="flex-1 p-2 rounded-l-lg border border-gray-300 dark:border-gray-700 focus:outline-none"
          placeholder="Agregar nueva tarea..."
        />
        <button
          onClick={agregarTarea}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-r-lg transition-colors"
        >
          Agregar
        </button>
      </div>

      <div className="flex justify-center mb-4 space-x-2">
        {(["Todas", "Pendientes", "Completadas"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`px-3 py-1 rounded-lg ${
              filtro === f
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            } transition-colors`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="space-y-2">
        {tareasFiltradas.map((t) => (
          <li
            key={t.id}
            onClick={() => toggleCompletada(t.id)}
            className={`flex items-center justify-between p-4 cursor-pointer transition-all
              ${t.completada ? "bg-green-100 dark:bg-green-700 line-through text-gray-400" : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"}
              border border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-md`}
            // onClick → al hacer clic, alterna completada.
            // cursor-pointer → muestra que es clickable.
            // transition-all → animación suave de hover y cambio de estado.
            // bg-green-100 / dark:bg-green-700 → fondo verde si completada.
            // line-through → tachado si completada.
            // hover:shadow-md → sombra al pasar el mouse.
          >
            {t.texto}
          </li>
        ))}
      </ul>
    </div>
  );
}
// Fin del componente ListaTareas.tsx con cuadros cliqueables
