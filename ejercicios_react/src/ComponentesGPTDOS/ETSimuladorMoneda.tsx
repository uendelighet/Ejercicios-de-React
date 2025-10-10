import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

export default function SimuladorMoneda() {
  /*
  Componente funcional que simula la compra y venta de una moneda virtual.
  */

  const [balance, setBalance] = useState(1000);
  /*
  Estado que guarda el balance en moneda local.

  🔹 balance → cantidad disponible del usuario.
  🔹 setBalance → función para actualizar el balance.
  */

  const [monedas, setMonedas] = useState(0);
  /*
  Estado que guarda la cantidad de monedas virtuales que posee el usuario.

  🔹 monedas → cantidad de monedas.
  🔹 setMonedas → función para actualizar la cantidad.
  */

  const [precio, setPrecio] = useState(10);
  /*
  Estado que guarda el precio actual de la moneda virtual.

  🔹 precio → valor por unidad de la moneda.
  🔹 setPrecio → función para actualizar el precio.
  */

  const fluctuacion = () => {
    /*
    Simula una fluctuación aleatoria del precio de la moneda.
    Cambia el precio entre -10% y +10%.
    */
    const cambio = 1 + (Math.random() * 0.2 - 0.1); // valor entre 0.9 y 1.1
    const nuevoPrecio = Math.max(1, Math.round(precio * cambio * 100) / 100); // mínimo 1
    setPrecio(nuevoPrecio);
  };

  const comprar = () => {
    /*
    Función para “comprar” una moneda al precio actual.
    Reduce balance y aumenta monedas si hay suficiente dinero.
    */
    if (balance >= precio) {
      setBalance((prev) => Math.round((prev - precio) * 100) / 100);
      setMonedas((prev) => prev + 1);
      fluctuacion();
    } else {
      alert("No tienes suficiente balance para comprar.");
    }
  };

  const vender = () => {
    /*
    Función para “vender” una moneda al precio actual.
    Reduce monedas y aumenta balance si se tiene al menos 1 moneda.
    */
    if (monedas > 0) {
      setBalance((prev) => Math.round((prev + precio) * 100) / 100);
      setMonedas((prev) => prev - 1);
      fluctuacion();
    } else {
      alert("No tienes monedas para vender.");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Simulador de Moneda Virtual
      </h2>
      {/* Título */}

      <p className="text-gray-700 dark:text-gray-300 mb-2">
        Precio actual: <span className="font-semibold">${precio}</span>
      </p>
      {/* Precio de la moneda */}

      <p className="text-gray-700 dark:text-gray-300 mb-2">
        Balance: <span className="font-semibold">${balance}</span>
      </p>
      {/* Balance disponible */}

      <p className="text-gray-700 dark:text-gray-300 mb-6">
        Monedas: <span className="font-semibold">{monedas}</span>
      </p>
      {/* Cantidad de monedas */}

      <div className="flex justify-center gap-4">
        <button
          onClick={comprar}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Comprar
        </button>
        {/* Botón para comprar */}

        <button
          onClick={vender}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Vender
        </button>
        {/* Botón para vender */}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento      | Función                                                                 |
| ------------- | ---------------------------------------------------------------------- |
| useState      | Guarda balance, cantidad de monedas y precio actual.                   |
| balance       | Dinero disponible del usuario.                                          |
| monedas       | Cantidad de monedas que posee el usuario.                               |
| precio        | Valor por unidad de la moneda virtual.                                  |
| fluctuacion() | Cambia el precio aleatoriamente entre -10% y +10% cada operación.       |
| comprar()     | Reduce balance y aumenta monedas si hay suficiente dinero.             |
| vender()      | Reduce monedas y aumenta balance si hay monedas disponibles.           |
| Tailwind      | Estiliza la tarjeta y los botones de forma responsive y visualmente clara. |
*/
