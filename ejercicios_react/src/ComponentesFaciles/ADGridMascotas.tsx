interface Mascota {
  nombre: string;
  tipo: string;
}
/*
Define una interfaz llamada Mascota.
Sirve para indicar qué propiedades tendrá cada objeto de mascota.

nombre → nombre de la mascota (por ejemplo “Luna”).
tipo → tipo de animal (por ejemplo “Gato” o “Perro”).
*/

export default function GridMascotas() {
  /*
  Declara el componente funcional GridMascotas y lo exporta como valor por defecto.

  export default → permite importarlo fácilmente en App.tsx.
  No recibe props, porque las mascotas se definen directamente dentro del componente.
  */

  const mascotas: Mascota[] = [
    { nombre: "Luna", tipo: "Gato" },
    { nombre: "Rocky", tipo: "Perro" },
    { nombre: "Nemo", tipo: "Pez" },
    { nombre: "Kiwi", tipo: "Loro" },
    { nombre: "Coco", tipo: "Hámster" },
  ];
  /*
  Crea una lista (array) de objetos que representan las mascotas.

  Cada elemento del array cumple con la interfaz Mascota:
  { nombre: "...", tipo: "..." }
  */

  return (
    <div className="max-w-3xl mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md bg-white">
      {/* 
      Contenedor principal del card.
      🔹 Clases Tailwind:
      max-w-3xl → ancho máximo más amplio que el de las cards anteriores.
      mx-auto → centra horizontalmente.
      mt-6 → margen superior.
      p-6 → relleno interno.
      border border-gray-200 → borde gris claro.
      rounded-2xl → esquinas redondeadas amplias.
      shadow-md → sombra suave.
      bg-white → fondo blanco.
      */}

      <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
        Mis Mascotas 🐾
      </h2>
      {/* 
      Título del card.
      text-xl → tamaño grande.
      font-semibold → negrita media.
      text-gray-800 → gris oscuro.
      mb-4 → separación inferior.
      text-center → centra el título.
      */}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {/* 
        Contenedor de la cuadrícula (grid) que organiza las tarjetas de mascotas.

        🔹 Clases Tailwind:
        grid → define un layout de cuadrícula.
        grid-cols-2 → 2 columnas por defecto.
        sm:grid-cols-3 → 3 columnas en pantallas pequeñas.
        md:grid-cols-4 → 4 columnas en pantallas medianas o grandes.
        gap-4 → espacio entre tarjetas.
        */}

        {mascotas.map((m, index) => (
          <div
            key={index}
            className="p-4 border rounded-xl shadow-sm bg-gray-50 text-center hover:shadow-md transition-shadow"
          >
            {/* 
            Cada tarjeta de mascota.
            🔹 Clases Tailwind:
            p-4 → relleno interno.
            border → borde delgado.
            rounded-xl → esquinas redondeadas.
            shadow-sm → sombra ligera.
            bg-gray-50 → fondo gris muy claro.
            text-center → centra el contenido.
            hover:shadow-md → sombra más fuerte al pasar el mouse.
            transition-shadow → transición suave en el hover.
            */}

            <h3 className="text-lg font-semibold text-gray-800">{m.nombre}</h3>
            {/* Muestra el nombre de la mascota en negrita y tamaño medio. */}

            <p className="text-gray-600">{m.tipo}</p>
            {/* Muestra el tipo de animal en color gris medio. */}
          </div>
        ))}
      </div>
    </div>
  );
}
// Componente funcional que muestra una cuadrícula de mascotas con su nombre y tipo.
// Usa Tailwind para definir la estructura responsive y los estilos visuales.

/*
| Elemento                   | Función                                                       |
| -------------------------- | ------------------------------------------------------------- |
| `interface Mascota`        | Define la forma de los objetos del array.                     |
| `mascotas: Mascota[]`      | Lista de mascotas con nombre y tipo.                          |
| `map()`                    | Recorre el array y genera una tarjeta por cada mascota.       |
| `grid grid-cols-2 ...`     | Organiza las tarjetas en una cuadrícula responsive.           |
| `Tailwind`                 | Define bordes, sombras y espaciado de forma sencilla.         |
| `hover:shadow-md`          | Añade una animación suave al pasar el cursor.                 |
*/
