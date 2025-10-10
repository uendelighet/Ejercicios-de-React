import { useState, useEffect } from "react";
// import → instrucción que trae funcionalidades externas.
// { useState, useEffect } → hooks de React para manejar estado y efectos.
// useState → crea y gestiona estados.
// useEffect → ejecuta código después del renderizado del componente.
// from "react" → indica que lo estamos importando desde la librería React.

export default function FraseDiaria() {
  // export default → permite que este componente se importe fácilmente desde otros archivos.
  // function → define un componente funcional.
  // FraseDiaria → nombre del componente.

  const frases: Record<string, string> = {
    lunes: "¡Lunes motivador! Comienza la semana con energía y enfoque.",
    martes: "Martes productivo: paso a paso lograrás tus metas.",
    miercoles: "Miércoles de equilibrio: encuentra tiempo para ti.",
    jueves: "Jueves de constancia: sigue avanzando sin prisa.",
    viernes: "Viernes relajado: disfruta lo que has logrado esta semana.",
    sabado: "Sábado creativo: dedica tiempo a tus pasiones.",
    domingo: "Domingo de descanso: recarga energía para la semana.",
  };
  // frases → objeto que mapea cada día de la semana a una frase.
  // Record<string, string> → TypeScript indica que cada clave es un string y su valor también es un string.

  const [frase, setFrase] = useState<string>("");
  // useState → crea una variable de estado.
  // <string> → indica que el estado será un texto.
  // frase → frase diaria actual.
  // setFrase → función que actualiza la frase.
  // "" → valor inicial vacío.

  useEffect(() => {
    // useEffect → ejecuta código después del renderizado del componente.
    const diasSemana = [
      "domingo",
      "lunes",
      "martes",
      "miercoles",
      "jueves",
      "viernes",
      "sabado",
    ];
    // arreglo con los nombres de los días de la semana en orden.
    
    const hoy = new Date();
    // obtiene la fecha actual.
    
    const diaActual = diasSemana[hoy.getDay()];
    // hoy.getDay() → devuelve un número de 0 (domingo) a 6 (sábado).
    // diaActual → nombre del día correspondiente.

    setFrase(frases[diaActual]);
    // setFrase → asigna la frase correspondiente al día actual.
  }, []);
  // [] → efecto se ejecuta solo una vez al montar el componente.

  return (
    <div className="max-w-md mx-auto mt-8">
      {/* contenedor principal */}
      {/* max-w-md → ancho máximo medio */}
      {/* mx-auto → centra horizontalmente */}
      {/* mt-8 → margen superior */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Frase Motivacional del Día
      </h2>
      {/* título principal */}
      {/* text-2xl → tamaño de fuente grande */}
      {/* font-semibold → grosor seminegrita */}
      {/* text-gray-800 → texto gris oscuro */}
      {/* dark:text-white → texto blanco en modo oscuro */}
      {/* mb-6 → margen inferior */}
      {/* text-center → centra el texto */}

      <div className="p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
        {/* tarjeta de frase */}
        {/* p-6 → padding interno */}
        {/* bg-white → fondo blanco */}
        {/* dark:bg-gray-800 → fondo oscuro en modo oscuro */}
        {/* border → borde general */}
        {/* border-gray-200 → borde claro */}
        {/* dark:border-gray-700 → borde oscuro en modo oscuro */}
        {/* rounded-2xl → esquinas redondeadas */}
        {/* shadow-md → sombra media */}
        {/* text-center → centra el contenido */}

        <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
          {frase}
        </p>
        {/* texto de la frase */}
        {/* text-lg → tamaño de fuente grande */}
        {/* font-medium → grosor medio */}
        {/* text-gray-700 → texto gris oscuro */}
        {/* dark:text-gray-300 → texto gris claro en modo oscuro */}
        {/* {frase} → muestra la frase correspondiente al día */}
      </div>
    </div>
  );
}
// Fin del componente FraseDiaria.tsx
