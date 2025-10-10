import { useState } from "react";
/*
Importa el hook useState desde la librería React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
Cada vez que ese valor cambia, React vuelve a renderizar el componente con la nueva información.
*/

export default function GeneradorMemes() {
  /*
  Declara un componente funcional llamado GeneradorMemes.

  export default → permite que este componente pueda importarse directamente desde otros archivos.
  No recibe props, ya que todo el comportamiento (generar meme) se maneja internamente.
  */

  const [textoSuperior, setTextoSuperior] = useState("");
  /*
  Estado para el texto superior del meme.

  🔹 textoSuperior → valor actual del texto superior.
  🔹 setTextoSuperior → función para actualizarlo.
  Valor inicial vacío "".
  */

  const [textoInferior, setTextoInferior] = useState("");
  /*
  Estado para el texto inferior del meme.

  🔹 textoInferior → valor actual del texto inferior.
  🔹 setTextoInferior → función para actualizarlo.
  Valor inicial vacío "".
  */

  const [imagenURL, setImagenURL] = useState(
    "https://i.imgflip.com/30b1gx.jpg"
  );
  /*
  Estado para la imagen de fondo del meme.

  🔹 imagenURL → URL de la imagen actual.
  🔹 setImagenURL → función para actualizar la imagen.
  Valor inicial con un meme predeterminado.
  */

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/*
      Contenedor principal de la tarjeta del generador de memes.

      🔹 max-w-md → ancho máximo mediano.
      🔹 mx-auto → centra horizontalmente.
      🔹 mt-8 → margen superior.
      🔹 p-6 → padding interno.
      🔹 bg-white → fondo blanco.
      🔹 dark:bg-gray-800 → fondo oscuro.
      🔹 border → borde general.
      🔹 border-gray-200 → borde gris claro.
      🔹 dark:border-gray-700 → borde oscuro en modo oscuro.
      🔹 rounded-2xl → esquinas redondeadas.
      🔹 shadow-md → sombra suave.
      */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Generador de Memes
      </h2>
      {/*
      Título principal.

      🔹 text-2xl → tamaño de fuente grande.
      🔹 font-semibold → grosor seminegrita.
      🔹 text-gray-800 → gris oscuro.
      🔹 dark:text-white → blanco en modo oscuro.
      🔹 mb-6 → margen inferior.
      🔹 text-center → centra el texto.
      */}

      <div className="flex flex-col gap-4 mb-6">
        {/*
        Contenedor de los inputs de texto e imagen.

        🔹 flex flex-col → disposición vertical.
        🔹 gap-4 → espacio entre los elementos.
        🔹 mb-6 → margen inferior.
        */}

        <input
          type="text"
          placeholder="Texto superior"
          value={textoSuperior}
          onChange={(e) => setTextoSuperior(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {/*
        Input para texto superior.

        🔹 placeholder → texto guía.
        🔹 value → estado actual.
        🔹 onChange → actualiza el estado al escribir.
        🔹 px-4 py-2 → padding.
        🔹 border → borde general.
        🔹 border-gray-300 → gris claro.
        🔹 dark:border-gray-600 → gris oscuro en modo oscuro.
        🔹 rounded-lg → esquinas redondeadas.
        🔹 focus:outline-none → quita borde por defecto al enfocar.
        🔹 focus:ring-2 focus:ring-blue-500 → borde azul al enfocar.
        🔹 dark:bg-gray-700 → fondo oscuro.
        🔹 dark:text-white → texto blanco en modo oscuro.
        */}

        <input
          type="text"
          placeholder="Texto inferior"
          value={textoInferior}
          onChange={(e) => setTextoInferior(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {/*
        Input para texto inferior.
        🔹 Igual que el input superior, pero para el texto inferior del meme.
        */}

        <input
          type="text"
          placeholder="URL de la imagen"
          value={imagenURL}
          onChange={(e) => setImagenURL(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
        />
        {/*
        Input para cambiar la imagen de fondo del meme.

        🔹 value → URL actual.
        🔹 onChange → actualiza la URL al escribir.
        */}
      </div>

      <div className="relative w-full h-64 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden flex items-center justify-center">
        {/*
        Contenedor del meme.

        🔹 relative → necesario para posicionar el texto encima de la imagen.
        🔹 w-full h-64 → ancho completo y altura fija.
        🔹 bg-gray-100 → fondo gris claro por si la imagen no carga.
        🔹 dark:bg-gray-700 → fondo oscuro en modo oscuro.
        🔹 rounded-lg → esquinas redondeadas.
        🔹 overflow-hidden → recorta contenido que se salga.
        🔹 flex items-center justify-center → centra la imagen.
        */}

        <img
          src={imagenURL}
          alt="Meme"
          className="absolute w-full h-full object-cover"
        />
        {/*
        Imagen de fondo del meme.

        🔹 absolute → se posiciona encima del contenedor relativo.
        🔹 w-full h-full → ocupa todo el contenedor.
        🔹 object-cover → cubre el área sin deformar.
        */}

        <p className="absolute top-2 left-1/2 transform -translate-x-1/2 text-white text-2xl font-bold text-center drop-shadow-lg px-2">
          {textoSuperior}
        </p>
        {/*
        Texto superior del meme.

        🔹 absolute → posiciona sobre la imagen.
        🔹 top-2 → margen superior.
        🔹 left-1/2 transform -translate-x-1/2 → centra horizontalmente.
        🔹 text-white → color blanco.
        🔹 text-2xl → tamaño grande.
        🔹 font-bold → negrita.
        🔹 text-center → centra el texto.
        🔹 drop-shadow-lg → sombra para resaltar sobre la imagen.
        🔹 px-2 → padding horizontal para que no se corte en bordes.
        */}

        <p className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-white text-2xl font-bold text-center drop-shadow-lg px-2">
          {textoInferior}
        </p>
        {/*
        Texto inferior del meme.

        🔹 Igual que el texto superior, pero posicionado abajo.
        */}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento             | Función                                                        |
| ------------------- | -------------------------------------------------------------- |
| useState             | Crea y gestiona los estados de texto superior, inferior e imagen. |
| textoSuperior / textoInferior | Valores de los textos del meme.                       |
| imagenURL            | URL de la imagen de fondo.                                      |
| onChange             | Actualiza el estado al escribir en los inputs.                |
| Tailwind             | Estiliza inputs, botones y contenedor de manera rápida.       |
| absolute / relative  | Permite superponer texto sobre la imagen.                      |
| drop-shadow-lg       | Da sombra al texto para mayor visibilidad.                     |
*/
