import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Contacto {
  nombre: string; // nombre → nombre del contacto
  telefono: string; // telefono → número de teléfono del contacto
}
// interface → define una estructura de datos (molde)
// Contacto → nombre de la interfaz

export default function ListaContactos() {
  // export default → permite que este componente se importe fácilmente desde otros archivos
  // function → define un componente funcional
  // ListaContactos → nombre del componente

  const [contactos] = useState<Contacto[]>([
    { nombre: "Ángel", telefono: "3001234567" },
    { nombre: "Carol", telefono: "3119876543" },
    { nombre: "Laura", telefono: "3123456789" },
    { nombre: "Pedro", telefono: "3012345678" },
  ]);
  // useState → crea una variable de estado
  // <Contacto[]> → indica que es un arreglo de Contacto
  // contactos → valor actual del estado
  // [] → valor inicial con algunos contactos
  // no se necesita setContactos porque no vamos a modificar la lista

  const [filtro, setFiltro] = useState<string>("");
  // useState → estado para el filtro de búsqueda
  // filtro → valor actual del filtro
  // setFiltro → función para actualizar el filtro
  // "" → valor inicial vacío

  const contactosFiltrados = contactos.filter((c) =>
    c.nombre.toLowerCase().includes(filtro.toLowerCase())
  );
  // contactosFiltrados → filtra la lista según el nombre
  // c.nombre.toLowerCase() → nombre en minúsculas
  // filtro.toLowerCase() → filtro en minúsculas
  // includes → verifica si el nombre contiene el texto del filtro

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Lista de Contactos
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <input
        type="text"
        placeholder="Filtrar por nombre"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        className="w-full px-4 py-2 mb-6 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
      />
      {/* input de filtro */}
      {/* type="text" → campo de texto */}
      {/* placeholder → texto guía */}
      {/* value → valor actual del input */}
      {/* onChange → actualiza el filtro */}
      {/* w-full → ancho completo */}
      {/* px-4 py-2 → padding interno */}
      {/* mb-6 → margen inferior */}
      {/* border → borde general */}
      {/* rounded-2xl → esquinas redondeadas */}
      {/* focus:outline-none → quita borde por defecto al enfocar */}
      {/* focus:ring-2 focus:ring-blue-500 → resalta input al enfocar */}
      {/* dark:bg-gray-800 → fondo oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}

      <div className="space-y-4">
        {/* contenedor de tarjetas de contacto */}
        {/* space-y-4 → separa verticalmente los elementos */}

        {contactosFiltrados.map((contacto, index) => (
          <div
            key={index}
            className="p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md"
          >
            {/* tarjeta de contacto */}
            {/* p-4 → padding interno */}
            {/* bg-white → fondo blanco */}
            {/* dark:bg-gray-800 → fondo oscuro */}
            {/* border → borde general */}
            {/* border-gray-200 → borde claro */}
            {/* dark:border-gray-700 → borde oscuro */}
            {/* rounded-2xl → esquinas redondeadas */}
            {/* shadow-md → sombra media */}

            <p className="text-lg font-semibold text-gray-800 dark:text-white">
              {contacto.nombre}
            </p>
            {/* nombre del contacto */}
            {/* text-lg → tamaño de fuente grande */}
            {/* font-semibold → grosor seminegrita */}
            {/* text-gray-800 → texto gris oscuro */}
            {/* dark:text-white → texto blanco en modo oscuro */}

            <p className="text-gray-600 dark:text-gray-300">{contacto.telefono}</p>
            {/* teléfono del contacto */}
            {/* text-gray-600 → texto gris medio */}
            {/* dark:text-gray-300 → texto gris claro */}
          </div>
        ))}
      </div>
    </div>
  );
}
// Fin del componente ListaContactos.tsx
