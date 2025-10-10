import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
🔹 useEffect → ejecuta código después del renderizado del componente, útil para cálculos o efectos secundarios.
*/

export default function ClimaLunar() {
  /*
  Componente funcional que muestra la fase lunar actual con animación.
  */

  const fases = [
    "🌑 Luna nueva",
    "🌒 Luna creciente",
    "🌓 Cuarto creciente",
    "🌔 Gibosa creciente",
    "🌕 Luna llena",
    "🌖 Gibosa menguante",
    "🌗 Cuarto menguante",
    "🌘 Luna menguante",
  ];
  /*
  Arreglo con las fases de la luna representadas con emoji y texto.
  */

  const [faseActual, setFaseActual] = useState(fases[0]);
  /*
  Estado que almacena la fase lunar mostrada.

  🔹 faseActual → fase actual visible (string: "emoji + nombre").
  🔹 setFaseActual → función para actualizar la fase.
  */

  const calcularFaseLunar = () => {
    /*
    Función que calcula la fase de la luna basada en la fecha actual.
    */
    const hoy = new Date();
    const dia = hoy.getDate();
    const mes = hoy.getMonth() + 1; // Enero = 0
    const año = hoy.getFullYear();

    // Fórmula simple de fase lunar aproximada
    const jd =
      Math.floor(365.25 * (año + 4716)) +
      Math.floor(30.6001 * (mes + 1)) +
      dia -
      1524.5;
    const diasDesdeNueva = jd - 2451550.1;
    const ciclo = 29.53058867;
    const fase = (diasDesdeNueva % ciclo) / ciclo;

    // Determina el índice de fase aproximado
    let indice = 0;
    if (fase < 0.0625 || fase >= 0.9375) indice = 0; // Luna nueva
    else if (fase < 0.1875) indice = 1; // Luna creciente
    else if (fase < 0.3125) indice = 2; // Cuarto creciente
    else if (fase < 0.4375) indice = 3; // Gibosa creciente
    else if (fase < 0.5625) indice = 4; // Luna llena
    else if (fase < 0.6875) indice = 5; // Gibosa menguante
    else if (fase < 0.8125) indice = 6; // Cuarto menguante
    else indice = 7; // Luna menguante

    setFaseActual(fases[indice]);
    // Actualiza el estado de la fase
  };

  useEffect(() => {
    /*
    Calcula la fase lunar al montar el componente.
    */
    calcularFaseLunar();
  }, []);
  // [] → efecto se ejecuta solo una vez al montar.

  // Desestructuramos emoji y nombre de la fase para evitar errores
  const [emoji, nombre] = faseActual.split(" ");

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal de la tarjeta */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Clima Lunar
      </h2>
      {/* Título de la tarjeta */}

      <div className="text-6xl mb-4 transition-transform duration-1000 ease-in-out">
        {emoji}
      </div>
      {/* Emoji de la fase lunar */}

      <p className="text-gray-700 dark:text-gray-300 font-medium">{nombre}</p>
      {/* Nombre de la fase lunar */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento               | Función                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| useState                | Guarda la fase lunar actual para renderizarla.                          |
| useEffect               | Calcula la fase lunar al montar el componente.                          |
| fases                   | Arreglo con emojis y nombres de fases lunares.                          |
| calcularFaseLunar       | Función que determina la fase según la fecha actual.                     |
| faseActual.split(" ")   | Separa emoji y nombre para mostrar de forma segura.                     |
| Tailwind                | Estiliza tarjeta, emoji y texto de forma responsiva y limpia.           |
| transition-transform    | Anima la transición del emoji cuando cambia la fase.                    |
*/
