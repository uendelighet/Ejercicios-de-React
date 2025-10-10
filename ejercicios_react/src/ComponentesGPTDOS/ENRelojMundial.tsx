import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

🔹 useState → permite almacenar y actualizar valores que cambian con el tiempo.
🔹 useEffect → permite ejecutar código después del renderizado, ideal para intervalos o actualizaciones periódicas.
*/

export default function RelojMundial() {
  /*
  Componente funcional que muestra la hora actual de varias ciudades en tiempo real.
  */

  const ciudades = [
    { nombre: "Bogotá", zona: "America/Bogota" },
    { nombre: "Nueva York", zona: "America/New_York" },
    { nombre: "Londres", zona: "Europe/London" },
    { nombre: "Tokio", zona: "Asia/Tokyo" },
    { nombre: "Sídney", zona: "Australia/Sydney" },
  ];
  /*
  Arreglo de ciudades con sus respectivas zonas horarias según IANA.
  */

  const [horaActual, setHoraActual] = useState(new Date());
  /*
  Estado que almacena la fecha y hora actual.
  */

  useEffect(() => {
    /*
    Actualiza la hora cada segundo.
    */
    const intervalo = setInterval(() => {
      setHoraActual(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
    // Limpia el intervalo al desmontar el componente
  }, []);

  const formatearHora = (zona: string) => {
    /*
    Función que devuelve la hora formateada según la zona horaria indicada.
    */
    return horaActual.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: zona,
    });
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Reloj Mundial
      </h2>
      {/* Título */}

      <div className="space-y-4">
        {ciudades.map((ciudad, i) => (
          <div
            key={i}
            className="flex justify-between items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
          >
            <span className="font-medium text-gray-800 dark:text-white">
              {ciudad.nombre}
            </span>
            <span className="font-mono text-gray-700 dark:text-gray-300">
              {formatearHora(ciudad.zona)}
            </span>
          </div>
        ))}
      </div>
      {/* Lista de relojes por ciudad */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento       | Función                                                                 |
| -------------- | ---------------------------------------------------------------------- |
| useState       | Guarda la fecha y hora actual.                                          |
| useEffect      | Actualiza la hora cada segundo.                                         |
| ciudades       | Arreglo con ciudades y sus zonas horarias.                              |
| formatearHora  | Devuelve la hora local de cada ciudad según su zona horaria.           |
| Tailwind       | Estiliza contenedor, tarjetas de ciudades y tipografía de forma limpia.|
| toLocaleTimeString | Formatea la fecha según zona horaria y estilo de 24h.               |
*/
