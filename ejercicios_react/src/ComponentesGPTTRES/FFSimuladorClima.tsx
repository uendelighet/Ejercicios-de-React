import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
🔹 useEffect → ejecuta código después del renderizado del componente.
*/

interface ClimaData {
  temp: number;        // Temperatura en grados Celsius
  descripcion: string; // Descripción del clima ("clear", "rain", etc.)
}

export default function SimuladorClimaAPI() {
  /*
  Componente funcional que obtiene y muestra el clima usando una API.
  */

  const [clima, setClima] = useState<ClimaData | null>(null);
  /*
  Estado que almacena los datos de clima obtenidos.

  🔹 clima → objeto con temperatura y descripción.
  🔹 setClima → función para actualizar el clima.
  */

  const [ciudad, setCiudad] = useState<string>("Bogotá");
  /*
  Estado para la ciudad ingresada por el usuario.

  🔹 ciudad → nombre de la ciudad actual.
  🔹 setCiudad → función para actualizar la ciudad.
  */

  const [cargando, setCargando] = useState<boolean>(false);
  /*
  Estado que indica si se está obteniendo el clima.

  🔹 cargando → true mientras se hace la petición.
  🔹 setCargando → función para actualizarlo.
  */

  const obtenerClima = async () => {
    /*
    Función que consulta la API de OpenWeatherMap para obtener el clima.
    */
    setCargando(true);

    try {
      const apiKey = "TU_API_KEY_AQUI"; // Coloca tu API Key de OpenWeatherMap
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`
      );
      const data = await res.json();

      if (data.cod === 200) {
        setClima({
          temp: Math.round(data.main.temp),
          descripcion: data.weather[0].main.toLowerCase(), // ej: "clear", "rain"
        });
      } else {
        alert("Ciudad no encontrada");
      }
    } catch (error) {
      console.error("Error obteniendo clima:", error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    /*
    Al montar el componente, obtiene el clima de la ciudad por defecto.
    */
    obtenerClima();
  }, []);

  const iconoClima = () => {
    /*
    Retorna un emoji animado según el clima.
    */
    switch (clima?.descripcion) {
      case "clear":
        return "☀️"; // Sol
      case "clouds":
        return "☁️"; // Nubes
      case "rain":
      case "drizzle":
        return "🌧️"; // Lluvia
      case "snow":
        return "❄️"; // Nieve
      case "thunderstorm":
        return "⛈️"; // Tormenta
      default:
        return "🌈"; // Desconocido
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Simulador de Clima
      </h2>

      <div className="mb-4">
        <input
          type="text"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
          placeholder="Ingresa ciudad"
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded mb-2 w-full"
        />
        <button
          onClick={obtenerClima}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          {cargando ? "Cargando..." : "Obtener Clima"}
        </button>
      </div>

      {clima && (
        <div className="mt-6">
          <div className="text-6xl mb-4 animate-bounce">{iconoClima()}</div>
          <p className="text-gray-700 dark:text-gray-300 font-medium text-lg">
            {clima.temp}°C
          </p>
          <p className="text-gray-600 dark:text-gray-400 capitalize">
            {clima.descripcion}
          </p>
        </div>
      )}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento           | Función                                                              |
| ----------------- | ------------------------------------------------------------------- |
| useState           | Maneja ciudad, clima y estado de carga.                              |
| useEffect          | Obtiene clima al montar el componente.                               |
| fetch API          | Llama a OpenWeatherMap para obtener datos de clima.                  |
| iconoClima()       | Selecciona un emoji animado según el estado del clima.               |
| Tailwind           | Estiliza la tarjeta, botones e input de manera responsiva.           |
| animate-bounce      | Añade animación simple al emoji del clima.                          |
*/
