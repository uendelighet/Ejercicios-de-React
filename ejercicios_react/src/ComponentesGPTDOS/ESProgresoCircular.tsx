import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

export default function ProgresoCircular() {
  /*
  Componente funcional que muestra un círculo de progreso animado.
  */

  const [porcentaje, setPorcentaje] = useState(0);
  /*
  Estado que guarda el porcentaje de progreso (0-100).

  🔹 porcentaje → valor actual del progreso.
  🔹 setPorcentaje → función para actualizarlo.
  */

  const aumentar = () => {
    /*
    Incrementa el progreso en 10% cada vez que se hace clic.
    Si llega a 100, se reinicia a 0.
    */
    setPorcentaje((prev) => (prev >= 100 ? 0 : prev + 10));
  };

  // Tamaño del círculo y radio
  const size = 120; // px
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (porcentaje / 100) * circumference;
  /*
  🔹 size → tamaño del SVG
  🔹 strokeWidth → grosor del borde del círculo
  🔹 radius → radio del círculo
  🔹 circumference → circunferencia completa
  🔹 offset → distancia del stroke-dashoffset según porcentaje
  */

  return (
    <div className="flex flex-col items-center mt-8">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Progreso Circular
      </h2>
      {/* Título del componente */}

      <svg width={size} height={size}>
        {/* SVG del círculo */}

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Círculo de fondo gris */}

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#3b82f6"
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
        {/* Círculo de progreso azul con animación */}

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="text-lg font-semibold fill-gray-800 dark:fill-white"
        >
          {porcentaje}%
        </text>
        {/* Texto que muestra porcentaje en el centro */}
      </svg>

      <button
        onClick={aumentar}
        className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Aumentar Progreso
      </button>
      {/* Botón para incrementar el progreso */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento              | Función                                                                 |
| -------------------- | ---------------------------------------------------------------------- |
| useState              | Guarda el porcentaje actual del progreso.                               |
| porcentaje / setPorcentaje | Valor y función para actualizarlo.                                    |
| SVG <circle>          | Representa el círculo de fondo y el círculo de progreso.                |
| strokeDasharray       | Define la longitud total del trazo del círculo.                         |
| strokeDashoffset      | Ajusta cuánto se muestra del círculo según porcentaje.                  |
| transition            | Hace que el progreso se llene suavemente al cambiar el porcentaje.      |
| Tailwind              | Estiliza texto, botón y disposición del componente de forma responsive. |
*/
