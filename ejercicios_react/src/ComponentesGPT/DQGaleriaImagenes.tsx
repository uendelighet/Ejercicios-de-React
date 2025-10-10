import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Imagen {
  id: number; // id → identificador único de la imagen
  url: string; // url → enlace de la imagen
  alt: string; // alt → texto alternativo de la imagen
}
// interface → define la estructura de datos
// Imagen → nombre de la interfaz

export default function GaleriaImagenes() {
  // export default → permite que este componente se importe fácilmente desde otros archivos
  // function → define un componente funcional
  // GaleriaImagenes → nombre del componente

  const imagenes: Imagen[] = [
    { id: 1, url: "https://placekitten.com/300/200", alt: "Gatito 1" },
    { id: 2, url: "https://placekitten.com/301/200", alt: "Gatito 2" },
    { id: 3, url: "https://placekitten.com/302/200", alt: "Gatito 3" },
    { id: 4, url: "https://placekitten.com/303/200", alt: "Gatito 4" },
    { id: 5, url: "https://placekitten.com/304/200", alt: "Gatito 5" },
  ];
  // arreglo de imágenes con id, url y texto alternativo

  const [imagenSeleccionada, setImagenSeleccionada] = useState<Imagen | null>(null);
  // useState → crea una variable de estado
  // <Imagen | null> → puede ser una Imagen o null
  // imagenSeleccionada → imagen que se muestra en el modal
  // setImagenSeleccionada → función para actualizar la imagen seleccionada
  // null → valor inicial (ninguna imagen seleccionada)

  const cerrarModal = () => setImagenSeleccionada(null);
  // función para cerrar el modal
  // simplemente establece imagenSeleccionada en null

  return (
    <div className="max-w-4xl mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-4xl → ancho máximo grande */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Galería de Imágenes
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* grid de imágenes */}
        {/* grid → layout tipo cuadrícula */}
        {/* grid-cols-2 → 2 columnas en móviles */}
        {/* md:grid-cols-3 → 3 columnas en pantallas medianas en adelante */}
        {/* gap-4 → espacio entre imágenes */}

        {imagenes.map((img) => (
          <img
            key={img.id}
            src={img.url}
            alt={img.alt}
            onClick={() => setImagenSeleccionada(img)}
            className="w-full h-40 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
          />
          // cada imagen
          // key → identificador único
          // src → URL de la imagen
          // alt → texto alternativo
          // onClick → muestra la imagen en el modal
          // w-full → ancho completo de la columna
          // h-40 → altura fija
          // object-cover → mantiene proporción y recorta si es necesario
          // rounded-lg → bordes redondeados
          // cursor-pointer → cambia el cursor al pasar el mouse
          // hover:scale-105 → efecto al pasar el mouse
          // transition-transform → animación suave al escalar
        ))}
      </div>

      {imagenSeleccionada && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={cerrarModal}
        >
          {/* fondo modal */}
          {/* fixed → posición fija */}
          {/* inset-0 → ocupa toda la pantalla */}
          {/* bg-black bg-opacity-70 → fondo negro semitransparente */}
          {/* flex items-center justify-center → centra contenido */}
          {/* z-50 → se muestra encima de otros elementos */}
          {/* onClick → cierra modal al hacer clic en el fondo */}

          <img
            src={imagenSeleccionada.url}
            alt={imagenSeleccionada.alt}
            className="max-w-full max-h-full rounded-lg shadow-lg"
            onClick={(e) => e.stopPropagation()}
          />
          {/* imagen en grande */}
          {/* max-w-full → ancho máximo */}
          {/* max-h-full → altura máxima */}
          {/* rounded-lg → bordes redondeados */}
          {/* shadow-lg → sombra grande */}
          {/* onClick → evita que el clic cierre el modal al hacer clic en la imagen */}
        </div>
      )}
    </div>
  );
}
// Fin del componente GaleriaImagenes.tsx
