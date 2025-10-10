import { useState } from "react";
/*
Importa useState desde React para manejar estados dentro del componente.
*/

interface Nota {
  id: number;    // Identificador único
  texto: string; // Contenido de la nota
}

/*
Define la estructura de cada nota adhesiva.
*/

export default function NotasAdhesivas() {
  /*
  Componente que permite crear, editar y eliminar notas tipo post-it.
  */

  const [notas, setNotas] = useState<Nota[]>([]);
  /*
  Estado que guarda todas las notas del tablero.
  */

  const [nuevoTexto, setNuevoTexto] = useState("");
  /*
  Estado que almacena el texto de la nueva nota antes de agregarla.
  */

  const agregarNota = () => {
    /*
    Crea una nueva nota y la agrega al arreglo de notas.
    */
    if (!nuevoTexto.trim()) return; // No permite notas vacías

    const nueva: Nota = {
      id: Date.now(),
      texto: nuevoTexto,
    };

    setNotas([...notas, nueva]);
    setNuevoTexto(""); // limpia input
  };

  const actualizarNota = (id: number, texto: string) => {
    /*
    Actualiza el contenido de una nota existente.
    */
    setNotas(notas.map((n) => (n.id === id ? { ...n, texto } : n)));
  };

  const eliminarNota = (id: number) => {
    /*
    Elimina una nota del tablero.
    */
    setNotas(notas.filter((n) => n.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-2xl shadow-md">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
        Tablero de Notas Adhesivas
      </h2>

      <div className="flex mb-6 gap-2 justify-center">
        <input
          type="text"
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
          placeholder="Escribe tu nota..."
          className="px-3 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        {/* Input para nueva nota */}

        <button
          onClick={agregarNota}
          className="px-4 py-2 bg-yellow-400 text-white font-semibold rounded-lg hover:bg-yellow-500 transition"
        >
          Agregar
        </button>
        {/* Botón para agregar nota */}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* Contenedor de notas en grid */}

        {notas.map((nota) => (
          <div
            key={nota.id}
            className="relative p-3 bg-yellow-300 dark:bg-yellow-500 rounded-lg shadow-md"
          >
            {/* Nota individual */}

            <textarea
              value={nota.texto}
              onChange={(e) => actualizarNota(nota.id, e.target.value)}
              className="w-full bg-transparent resize-none outline-none text-sm text-gray-800 dark:text-gray-900"
            />
            {/* Área editable */}

            <button
              onClick={() => eliminarNota(nota.id)}
              className="absolute top-1 right-2 text-red-600 font-bold hover:text-red-800"
            >
              ×
            </button>
            {/* Botón para eliminar la nota */}
          </div>
        ))}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento       | Función                                                       |
| -------------- | ------------------------------------------------------------- |
| useState       | Maneja estado de notas y nuevo texto a agregar.              |
| notas          | Arreglo de notas existentes.                                  |
| nuevoTexto     | Texto de la nueva nota antes de agregarla.                   |
| agregarNota    | Agrega una nueva nota al tablero.                             |
| actualizarNota | Permite editar el contenido de la nota.                       |
| eliminarNota   | Permite borrar la nota del tablero.                            |
| grid / gap     | Organiza las notas de forma ordenada y estable.              |
| Tailwind       | Estiliza tablero, notas y botones de forma responsive.       |
*/
