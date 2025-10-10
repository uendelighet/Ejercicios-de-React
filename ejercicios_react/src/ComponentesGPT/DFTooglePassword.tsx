import { useState } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState } → hook de React para manejar estado.
// from "react" → indica que lo estamos importando desde la librería React.

export default function TogglePassword() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // TogglePassword → nombre del componente.

  const [password, setPassword] = useState<string>("");
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto.
  // password → valor actual del estado del input.
  // setPassword → función que actualiza el estado.
  // "" → valor inicial vacío.

  const [mostrar, setMostrar] = useState<boolean>(false);
  // useState → crea una variable de estado.
  // <boolean> → indica que el estado será true/false.
  // mostrar → indica si la contraseña se muestra o se oculta.
  // setMostrar → función que actualiza el estado.
  // false → inicia ocultando la contraseña.

  const toggleMostrar = () => {
    // función para alternar mostrar/ocultar contraseña.
    setMostrar((prev) => !prev);
    // invierte el valor de mostrar.
  };

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Ingresar Contraseña
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="relative">
        {/* contenedor relativo para posicionar el botón dentro del input */}

        <input
          type={mostrar ? "text" : "password"}
          // type → determina si el input oculta o muestra la contraseña.
          // mostrar → si es true, se muestra; si es false, se oculta.
          value={password}
          // value → valor actual del input.
          onChange={(e) => setPassword(e.target.value)}
          // onChange → actualiza el estado al escribir.
          placeholder="Contraseña"
          className="w-full px-4 py-2 border rounded-2xl border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
        />
        {/* input de contraseña */}
        {/* w-full → ocupa todo el ancho */}
        {/* px-4 py-2 → padding horizontal y vertical */}
        {/* border → borde general */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* border-gray-300 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* focus:outline-none → quita borde por defecto al enfocar */}
        {/* focus:ring-2 focus:ring-blue-500 → resalta el input al enfocar */}
        {/* dark:bg-gray-800 → fondo oscuro */}
        {/* dark:text-white → texto blanco en modo oscuro */}

        <button
          type="button"
          onClick={toggleMostrar}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 dark:text-gray-300 font-medium"
        >
          {mostrar ? "Ocultar" : "Mostrar"}
        </button>
        {/* botón para alternar mostrar/ocultar */}
        {/* type="button" → evita que sea submit */}
        {/* onClick → ejecuta toggleMostrar al hacer clic */}
        {/* absolute right-3 top-1/2 transform -translate-y-1/2 → posiciona el botón dentro del input */}
        {/* text-gray-600 → texto gris oscuro */}
        {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
        {/* font-medium → grosor medio */}
      </div>
    </div>
  );
}
// Fin del componente TogglePassword.tsx
