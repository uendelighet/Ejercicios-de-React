import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

interface Usuario {
  nombre: string; // nombre → nombre del usuario
  correo: string; // correo → email del usuario
  descripcion: string; // descripcion → descripción breve del usuario
}
// interface → define la estructura de datos
// Usuario → nombre de la interfaz

export default function PerfilEditable() {
  // export default → permite que este componente se importe fácilmente desde otros archivos
  // function → define un componente funcional
  // PerfilEditable → nombre del componente

  const [usuario, setUsuario] = useState<Usuario>({
    nombre: "Coral Pérez",
    correo: "coral@example.com",
    descripcion: "Apasionada por la música y el diseño.",
  });
  // useState → crea un estado para el usuario
  // usuario → valor actual del estado
  // setUsuario → función para actualizar el estado
  // objeto inicial con datos de ejemplo

  const handleChange = (campo: keyof Usuario, valor: string) => {
    // función para actualizar un campo del usuario
    setUsuario((prev) => ({ ...prev, [campo]: valor }));
    // mantiene los valores anteriores y actualiza solo el campo indicado
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Perfil Editable
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md space-y-4">
        {/* tarjeta de perfil */}
        {/* p-6 → padding */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* space-y-4 → espacio entre elementos verticales */}

        <div>
          <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
            Nombre
          </label>
          {/* etiqueta Nombre */}
          <input
            type="text"
            value={usuario.nombre}
            onChange={(e) => handleChange("nombre", e.target.value)}
            className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {/* input nombre */}
          {/* type="text" → campo de texto */}
          {/* value → valor actual */}
          {/* onChange → actualiza el estado */}
          {/* w-full → ancho completo */}
          {/* px-4 py-2 → padding */}
          {/* border → borde */}
          {/* rounded-2xl → bordes redondeados */}
          {/* border-gray-300 → borde claro */}
          {/* dark:border-gray-700 → borde oscuro */}
          {/* focus:outline-none → quita borde por defecto al enfocar */}
          {/* focus:ring-2 focus:ring-blue-500 → resalta al enfocar */}
          {/* dark:bg-gray-700 → fondo oscuro */}
          {/* dark:text-white → texto blanco */}
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
            Correo
          </label>
          {/* etiqueta Correo */}
          <input
            type="email"
            value={usuario.correo}
            onChange={(e) => handleChange("correo", e.target.value)}
            className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
          />
          {/* input correo */}
        </div>

        <div>
          <label className="block text-gray-700 dark:text-gray-300 mb-1 font-medium">
            Descripción
          </label>
          {/* etiqueta Descripción */}
          <textarea
            value={usuario.descripcion}
            onChange={(e) => handleChange("descripcion", e.target.value)}
            className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            rows={3}
          />
          {/* textarea descripción */}
          {/* value → valor actual */}
          {/* onChange → actualiza el estado */}
          {/* rows={3} → altura del textarea */}
        </div>

        <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-2xl">
          <h3 className="text-gray-800 dark:text-white font-medium mb-2">Vista Previa:</h3>
          {/* sección de vista previa */}
          <p className="text-gray-800 dark:text-white"><strong>Nombre:</strong> {usuario.nombre}</p>
          <p className="text-gray-800 dark:text-white"><strong>Correo:</strong> {usuario.correo}</p>
          <p className="text-gray-800 dark:text-white"><strong>Descripción:</strong> {usuario.descripcion}</p>
        </div>
      </div>
    </div>
  );
}
// Fin del componente PerfilEditable.tsx
