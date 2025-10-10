import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

export default function EditorImagen() {
  /*
  Componente funcional que permite subir una imagen y aplicar filtros en tiempo real.
  */

  const [imagen, setImagen] = useState<string | null>(null);
  /*
  Estado que almacena la URL de la imagen seleccionada.

  🔹 imagen → string con la URL local de la imagen.
  🔹 setImagen → función que actualiza la imagen.
  */

  const [filtro, setFiltro] = useState<string>("none");
  /*
  Estado que almacena el filtro CSS aplicado a la imagen.

  🔹 filtro → nombre del filtro seleccionado ("none", "grayscale", "sepia", "saturate").
  🔹 setFiltro → función que actualiza el filtro.
  */

  const manejarImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    /*
    Función que maneja la selección de la imagen desde el input.
    */
    const file = e.target.files?.[0];
    if (file) {
      setImagen(URL.createObjectURL(file));
    }
  };

  const aplicarFiltro = (nuevoFiltro: string) => {
    /*
    Función que aplica el filtro seleccionado.
    */
    setFiltro(nuevoFiltro);
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Mini Editor de Imágenes
      </h2>
      {/* Título */}

      <input
        type="file"
        accept="image/*"
        onChange={manejarImagen}
        className="mb-4"
      />
      {/* Input para subir imagen */}

      {imagen && (
        <>
          <div className="mb-4">
            <img
              src={imagen}
              alt="Preview"
              className="w-full rounded-2xl shadow-md"
              style={{ filter: filtro }}
            />
          </div>
          {/* Vista previa de la imagen con filtro aplicado */}

          <div className="flex justify-center gap-2 flex-wrap">
            <button
              onClick={() => aplicarFiltro("none")}
              className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded hover:bg-gray-400 transition"
            >
              Normal
            </button>
            <button
              onClick={() => aplicarFiltro("grayscale(100%)")}
              className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded hover:bg-gray-400 transition"
            >
              Blanco y Negro
            </button>
            <button
              onClick={() => aplicarFiltro("sepia(100%)")}
              className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded hover:bg-gray-400 transition"
            >
              Sepia
            </button>
            <button
              onClick={() => aplicarFiltro("saturate(200%)")}
              className="px-3 py-1 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded hover:bg-gray-400 transition"
            >
              Saturación
            </button>
          </div>
          {/* Botones para aplicar filtros */}
        </>
      )}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento       | Función                                                                 |
| -------------- | ----------------------------------------------------------------------- |
| useState        | Maneja la imagen cargada y el filtro aplicado.                          |
| manejarImagen() | Convierte la imagen seleccionada en una URL local para mostrarla.       |
| aplicarFiltro() | Cambia el filtro CSS aplicado a la imagen.                              |
| style={{filter}}| Aplica el filtro CSS directamente sobre la imagen.                      |
| Tailwind        | Estiliza contenedor, botones e imagen de forma rápida y responsiva.     |
*/
