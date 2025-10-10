import { useState, useEffect } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState, useEffect } → hooks de React para manejar estado y efectos secundarios.
// useState → crea y gestiona estados.
// useEffect → ejecuta código después del renderizado del componente.
// from "react" → indica que lo estamos importando desde la librería React.

export default function RelojZona() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // RelojZona → nombre del componente.

  const zonas = ["America/Bogota", "Europe/London", "Asia/Tokyo", "America/New_York"];
  // arreglo de zonas horarias disponibles
  // cada string se usa en Intl.DateTimeFormat

  const [zonaSeleccionada, setZonaSeleccionada] = useState<string>(zonas[0]);
  // useState → estado para la zona horaria seleccionada
  // zonaSeleccionada → zona actual
  // setZonaSeleccionada → función para actualizar la zona
  // zonas[0] → valor inicial (primera zona)

  const [hora, setHora] = useState<string>("");
  // useState → estado para la hora actual
  // hora → valor de la hora en la zona seleccionada
  // setHora → función para actualizar la hora
  // "" → valor inicial vacío

  useEffect(() => {
    // useEffect → ejecuta código después del renderizado
    const actualizarHora = () => {
      const fecha = new Date();
      const opciones: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: zonaSeleccionada,
      };
      // opciones → formato de hora usando la zona seleccionada
      const horaFormateada = new Intl.DateTimeFormat("es-CO", opciones).format(fecha);
      setHora(horaFormateada);
    };

    actualizarHora();
    // actualiza la hora inmediatamente al montar o cambiar zona

    const intervalo = setInterval(actualizarHora, 1000);
    // actualiza la hora cada segundo

    return () => clearInterval(intervalo);
    // limpieza del intervalo al desmontar el componente
  }, [zonaSeleccionada]);
  // el efecto se vuelve a ejecutar cada vez que cambia zonaSeleccionada

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Reloj por Zona Horaria
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md space-y-4">
        {/* tarjeta del reloj */}
        {/* p-6 → padding */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* space-y-4 → espacio entre elementos verticales */}

        <select
          value={zonaSeleccionada}
          onChange={(e) => setZonaSeleccionada(e.target.value)}
          className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        >
          {zonas.map((zona) => (
            <option key={zona} value={zona}>
              {zona}
            </option>
          ))}
        </select>
        {/* dropdown para seleccionar zona horaria */}
        {/* value → zona actual */}
        {/* onChange → actualiza la zonaSeleccionada */}
        {/* w-full → ancho completo */}
        {/* px-4 py-2 → padding */}
        {/* border → borde */}
        {/* rounded-2xl → bordes redondeados */}
        {/* focus:outline-none → quita borde por defecto al enfocar */}
        {/* focus:ring-2 focus:ring-blue-500 → resalta al enfocar */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* dark:text-white → texto blanco */}

        <p className="text-center text-gray-800 dark:text-white text-xl font-medium">
          {hora}
        </p>
        {/* muestra la hora */}
        {/* text-center → centra el texto */}
        {/* text-gray-800 → texto gris oscuro */}
        {/* dark:text-white → texto blanco */}
        {/* text-xl → tamaño de fuente */}
        {/* font-medium → grosor medio */}
      </div>
    </div>
  );
}
// Fin del componente RelojZona.tsx
