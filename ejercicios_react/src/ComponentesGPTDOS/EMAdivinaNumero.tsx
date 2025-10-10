import { useState } from "react";
/*
Importa useState de React.

🔹 useState → permite que un componente recuerde valores entre renderizados.
*/

export default function AdivinaNumero() {
  /*
  Componente funcional que implementa el mini juego de adivinar un número.
  */

  const numeroSecreto = Math.floor(Math.random() * 100) + 1;
  /*
  Genera un número aleatorio entre 1 y 100 al montar el componente.
  */

  const [input, setInput] = useState("");
  /*
  Estado que guarda el valor ingresado por el usuario.
  */

  const [mensaje, setMensaje] = useState("Intenta adivinar el número entre 1 y 100");
  /*
  Estado que muestra la pista al usuario: si el número es mayor, menor o correcto.
  */

  const [intentos, setIntentos] = useState<number[]>([]);
  /*
  Estado que guarda un arreglo con todos los intentos realizados.
  */

  const manejarAdivinar = () => {
    /*
    Función que valida el número ingresado y actualiza mensajes e intentos.
    */
    const numero = parseInt(input);
    if (isNaN(numero)) {
      setMensaje("Ingresa un número válido");
      return;
    }

    setIntentos([...intentos, numero]);

    if (numero < numeroSecreto) {
      setMensaje("📈 El número es mayor");
    } else if (numero > numeroSecreto) {
      setMensaje("📉 El número es menor");
    } else {
      setMensaje(`🎉 ¡Correcto! Adivinaste el número en ${intentos.length + 1} intentos`);
    }

    setInput("");
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
        Adivina el Número
      </h2>
      {/* Título */}

      <p className="text-gray-700 dark:text-gray-300 mb-4">{mensaje}</p>
      {/* Mensaje de pistas */}

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="w-full mb-4 p-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-800 dark:text-white"
        placeholder="Ingresa un número"
      />
      {/* Input para adivinar */}

      <button
        onClick={manejarAdivinar}
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition"
      >
        Adivinar
      </button>
      {/* Botón para validar intento */}

      <div className="mt-4 text-left">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-2">Intentos:</h3>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
          {intentos.map((num, i) => (
            <li key={i}>{num}</li>
          ))}
        </ul>
      </div>
      {/* Lista de intentos realizados */}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento       | Función                                                                 |
| -------------- | ---------------------------------------------------------------------- |
| useState       | Maneja input, mensaje y lista de intentos.                              |
| numeroSecreto  | Número aleatorio que el jugador debe adivinar.                          |
| manejarAdivinar| Valida el intento y actualiza mensaje y lista de intentos.             |
| Tailwind       | Estiliza contenedor, botones, input y lista de forma limpia.           |
*/
