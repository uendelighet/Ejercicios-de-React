import { useState } from "react";
/*
Importa el hook useState desde React.

useState → permite que un componente funcional tenga un “estado”.
El estado guarda información que puede cambiar durante la ejecución del componente.
Cuando ese estado cambia, React vuelve a renderizar el componente con el nuevo valor.
*/

export default function InputPreview() {
  /*
  Declara el componente funcional InputPreview y lo exporta como valor por defecto.

  export default → permite importar el componente fácilmente en App.tsx.
  No recibe props porque su función es interna: manejar el texto que el usuario escribe.
  */

  const [texto, setTexto] = useState("");
  /*
  Crea una variable de estado llamada "texto" y una función "setTexto" para actualizarla.

  useState("") → inicializa el valor del estado como una cadena vacía.
  texto → representa el contenido actual del input.
  setTexto → se usa para modificar ese valor cada vez que el usuario escribe.
  */

  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white">
      {/*
      Contenedor principal del card.
      🔹 Clases Tailwind:
      max-w-sm → ancho máximo pequeño.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas amplias.
      shadow-md → sombra suave.
      bg-white → fondo blanco.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-3">
        Escribe un comentario 💬
      </h2>
      {/* 
      Título del card.
      text-xl → tamaño grande.
      font-semibold → negrita media.
      text-gray-800 → gris oscuro.
      mb-3 → margen inferior para separar del input.
      */}

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe algo..."
        className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
      />
      {/*
      Input controlado por el estado “texto”.

      type="text" → define el tipo de campo.
      value={texto} → conecta el valor del input con el estado. (Controlado)
      onChange → cada vez que el usuario escribe, se ejecuta setTexto con el nuevo valor.
      placeholder → texto de ayuda mientras el input está vacío.

      🔹 Clases Tailwind:
      w-full → ancho completo del contenedor.
      border → agrega borde.
      p-2 → relleno interno.
      rounded-lg → esquinas redondeadas.
      focus:ring-2 → añade un borde de color al enfocar.
      focus:ring-blue-500 → color azul para el anillo de enfoque.
      outline-none → elimina el contorno por defecto.
      */}

      <p className="text-gray-600 mt-4">
        <span className="font-medium text-gray-800">Preview:</span> {texto}
      </p>
      {/*
      Muestra en tiempo real el texto que el usuario escribe.

      {texto} → contenido del estado, actualizado en cada pulsación.
      text-gray-600 → color gris medio.
      mt-4 → separación superior del input.
      span → etiqueta para resaltar la palabra “Preview”.
      */}
    </div>
  );
}
// Componente funcional que permite al usuario escribir en un input y ver el resultado en tiempo real debajo del campo.
// Utiliza un estado controlado mediante useState para mantener sincronizado el valor entre el input y la vista.

/*
| Elemento                  | Función                                                    |
| ------------------------- | ---------------------------------------------------------- |
| `useState("")`            | Crea un estado para guardar el texto actual.               |
| `setTexto`                | Actualiza el estado con lo que el usuario escribe.         |
| `value={texto}`           | Mantiene el input sincronizado con el estado.              |
| `onChange`                | Detecta cada cambio y actualiza el texto.                  |
| `{texto}`                 | Muestra el contenido en tiempo real.                       |
| `Tailwind`                | Define estilos visuales simples y limpios.                 |
*/
