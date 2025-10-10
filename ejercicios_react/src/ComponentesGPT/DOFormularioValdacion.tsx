import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function FormularioValidacion() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // FormularioValidacion → nombre del componente.

  const [nombre, setNombre] = useState<string>("");
  // useState → estado para el nombre
  // nombre → valor actual del campo nombre
  // setNombre → función para actualizar el nombre
  // "" → valor inicial vacío

  const [correo, setCorreo] = useState<string>("");
  // estado para el correo
  // mismo estilo que nombre

  const [mensaje, setMensaje] = useState<string>("");
  // estado para el mensaje
  // mismo estilo que nombre

  const [error, setError] = useState<string>("");
  // estado para mostrar errores de validación
  // error → texto del error actual
  // setError → función para actualizar el error
  // "" → valor inicial vacío

  const handleSubmit = (e: React.FormEvent) => {
    // función que maneja el envío del formulario
    e.preventDefault();
    // previene el comportamiento por defecto de recargar la página

    if (!nombre || !correo || !mensaje) {
      // valida que ninguno de los campos esté vacío
      setError("Por favor, completa todos los campos.");
      return;
    }

    setError("");
    // si pasa la validación, limpia el error
    alert(`Formulario enviado!\nNombre: ${nombre}\nCorreo: ${correo}\nMensaje: ${mensaje}`);
    // muestra una alerta simulando el envío
    setNombre("");
    setCorreo("");
    setMensaje("");
    // limpia los campos después del envío
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Formulario de Contacto
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <form
        onSubmit={handleSubmit}
        className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md space-y-4"
      >
        {/* formulario */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* space-y-4 → separa verticalmente los campos */}

        {error && <p className="text-red-500">{error}</p>}
        {/* muestra error si existe */}
        {/* text-red-500 → texto rojo */}

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
        {/* input de nombre */}
        {/* type="text" → campo de texto */}
        {/* placeholder → texto guía */}
        {/* value → valor actual */}
        {/* onChange → actualiza el estado */}
        {/* w-full → ancho completo */}
        {/* px-4 py-2 → padding */}
        {/* border → borde */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* focus:outline-none → quita borde por defecto al enfocar */}
        {/* focus:ring-2 focus:ring-blue-500 → resalta input al enfocar */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* dark:text-white → texto blanco */}

        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
        {/* input de correo */}
        {/* type="email" → campo para correo electrónico */}
        {/* resto igual que input de nombre */}

        <textarea
          placeholder="Mensaje"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
        {/* textarea para mensaje */}
        {/* placeholder → texto guía */}
        {/* value → valor actual */}
        {/* onChange → actualiza el estado */}
        {/* estilo igual que inputs anteriores */}

        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-2xl font-medium hover:bg-blue-600 transition-colors"
        >
          Enviar
        </button>
        {/* botón de envío */}
        {/* type="submit" → envía el formulario */}
        {/* w-full → ancho completo */}
        {/* px-4 py-2 → padding */}
        {/* bg-blue-500 → fondo azul */}
        {/* text-white → texto blanco */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* font-medium → grosor medio */}
        {/* hover:bg-blue-600 → cambio de color al pasar el mouse */}
        {/* transition-colors → animación suave */}
      </form>
    </div>
  );
}
// Fin del componente FormularioValidacion.tsx
