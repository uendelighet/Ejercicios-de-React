import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function CitaAleatoria() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // CitaAleatoria → nombre del componente.

  const citas = [
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    "No sueñes tu vida, vive tu sueño.",
    "La creatividad es inteligencia divirtiéndose.",
    "No cuentes los días, haz que los días cuenten.",
    "Cree en ti y todo será posible.",
  ];
  // citas → arreglo con las posibles citas inspiradoras.

  const [cita, setCita] = useState<string>(
    citas[Math.floor(Math.random() * citas.length)]
  );
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto.
  // cita → valor actual del estado.
  // setCita → función que actualiza el estado.
  // valor inicial → una cita aleatoria del arreglo.

  const generarCita = () => {
    // función para generar una nueva cita aleatoria.
    const indice = Math.floor(Math.random() * citas.length);
    // Math.random() → genera un número aleatorio entre 0 y 1.
    // Math.floor() → redondea hacia abajo.
    // indice → número aleatorio entre 0 y la longitud del arreglo menos 1.
    setCita(citas[indice]);
    // setCita → actualiza el estado con la cita seleccionada aleatoriamente.
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Cita Inspiradora
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta de cita */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">
          "{cita}"
        </p>
        {/* cita inspiradora */}
        {/* text-lg → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-700 → texto gris oscuro */}
        {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
        {/* mb-4 → margen inferior */}
        {/* {cita} → muestra la cita actual */}

        <button
          onClick={generarCita}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          Nueva Cita
        </button>
        {/* botón para generar una nueva cita */}
        {/* onClick → ejecuta generarCita al hacer clic */}
        {/* px-4 py-2 → padding horizontal y vertical */}
        {/* bg-green-500 → fondo verde */}
        {/* text-white → texto blanco */}
        {/* rounded-lg → esquinas ligeramente redondeadas */}
        {/* hover:bg-green-600 → cambia de color al pasar el mouse */}
        {/* transition-colors → animación suave al cambiar color */}
      </div>
    </div>
  );
}
// Fin del componente CitaAleatoria.tsx
