import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Imagen {
  id: number; // Identificador único
  src: string; // URL de la imagen
  titulo: string; // Título que se muestra al hacer hover
  descripcion: string; // Descripción adicional
}

export default function GaleriaHover() {
  /*
  Componente funcional que muestra una galería de imágenes.
  Al pasar el mouse por una tarjeta, se muestra información adicional con animación.
  */

  const imagenes: Imagen[] = [
    {
      id: 1,
      src: "https://placekitten.com/300/200",
      titulo: "Gatito 1",
      descripcion: "Este gatito es muy adorable.",
    },
    {
      id: 2,
      src: "https://placekitten.com/301/200",
      titulo: "Gatito 2",
      descripcion: "Le gusta jugar con la pelota.",
    },
    {
      id: 3,
      src: "https://placekitten.com/302/200",
      titulo: "Gatito 3",
      descripcion: "Siempre está durmiendo.",
    },
  ];
  /*
  Arreglo de objetos con la información de cada imagen.
  */

  const [hoverId, setHoverId] = useState<number | null>(null);
  /*
  Estado que guarda el id de la tarjeta que actualmente tiene el mouse encima.

  🔹 hoverId → id de la imagen en hover (null si ninguna).
  🔹 setHoverId → función para actualizarlo.
  */

  return (
    <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {/* Contenedor de la galería con grid responsive */}

      {imagenes.map((img) => (
        <div
          key={img.id}
          className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer group"
          onMouseEnter={() => setHoverId(img.id)}
          onMouseLeave={() => setHoverId(null)}
        >
          {/* Tarjeta de la imagen */}

          <img
            src={img.src}
            alt={img.titulo}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Imagen con efecto zoom al hacer hover */}

          <div
            className={`absolute inset-0 bg-black bg-opacity-60 text-white flex flex-col justify-center items-center text-center p-4 transition-opacity duration-500 ${
              hoverId === img.id ? "opacity-100" : "opacity-0"
            }`}
          >
            <h3 className="text-lg font-semibold">{img.titulo}</h3>
            <p className="text-sm mt-2">{img.descripcion}</p>
          </div>
          {/* Información que aparece al pasar el mouse */}
        </div>
      ))}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                     | Función                                                                 |
| ---------------------------- | ---------------------------------------------------------------------- |
| useState                      | Guarda el id de la imagen en hover.                                     |
| imagenes                      | Arreglo con la información de cada tarjeta.                              |
| hoverId / setHoverId           | Permite mostrar la info solo en la tarjeta con hover.                   |
| grid / gap                     | Organiza las tarjetas en una galería responsive con espacio entre ellas. |
| group-hover / transition       | Anima la aparición de la info y el zoom de la imagen al pasar el mouse. |
| absolute / inset-0 / bg-opacity | Posiciona y oscurece la capa de información sobre la imagen.            |
*/
