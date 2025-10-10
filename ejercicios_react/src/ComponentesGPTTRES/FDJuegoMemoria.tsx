import { useState, useEffect } from "react";
/*
Importa los hooks useState y useEffect desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
🔹 useEffect → ejecuta código después del renderizado del componente, útil para efectos secundarios.
*/

interface Carta {
  id: number;       // Identificador único de la carta
  valor: string;    // Valor de la carta (puede ser emoji o texto)
  volteada: boolean; // Indica si la carta está volteada
  emparejada: boolean; // Indica si la carta ya fue emparejada
}

export default function JuegoMemoria() {
  /*
  Componente funcional que muestra un juego de memoria con cartas volteables.
  */

  const valoresIniciales = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊"];
  /*
  Valores que aparecerán en las cartas. Cada valor se repite dos veces para emparejar.
  */

  const [cartas, setCartas] = useState<Carta[]>([]);
  /*
  Estado que almacena las cartas actuales en el tablero.
  */

  const [seleccionadas, setSeleccionadas] = useState<Carta[]>([]);
  /*
  Estado que almacena las cartas seleccionadas actualmente (máximo 2).
  */

  useEffect(() => {
    /*
    Inicializa el tablero al montar el componente.
    Duplica los valores y los mezcla aleatoriamente.
    */
    const duplicadas = [...valoresIniciales, ...valoresIniciales];
    const barajadas = duplicadas
      .map((valor, index) => ({ valor, id: index, volteada: false, emparejada: false }))
      .sort(() => Math.random() - 0.5);

    setCartas(barajadas);
  }, []);

  const voltearCarta = (carta: Carta) => {
    /*
    Función que maneja el volteo de una carta al hacer clic.
    */
    if (carta.volteada || carta.emparejada || seleccionadas.length === 2) return;

    const nuevasCartas = cartas.map((c) =>
      c.id === carta.id ? { ...c, volteada: true } : c
    );
    setCartas(nuevasCartas);
    setSeleccionadas([...seleccionadas, { ...carta, volteada: true }]);
  };

  useEffect(() => {
    /*
    Efecto que revisa si las cartas seleccionadas forman un par.
    */
    if (seleccionadas.length === 2) {
      const [primera, segunda] = seleccionadas;
      if (primera.valor === segunda.valor) {
        // Emparejadas correctamente
        setTimeout(() => {
          setCartas((prev) =>
            prev.map((c) =>
              c.valor === primera.valor ? { ...c, emparejada: true } : c
            )
          );
          setSeleccionadas([]);
        }, 500);
      } else {
        // No coinciden → voltearlas de nuevo
        setTimeout(() => {
          setCartas((prev) =>
            prev.map((c) =>
              c.id === primera.id || c.id === segunda.id
                ? { ...c, volteada: false }
                : c
            )
          );
          setSeleccionadas([]);
        }, 1000);
      }
    }
  }, [seleccionadas]);

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md text-center">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
        Juego de Memoria
      </h2>
      {/* Título */}

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {/* Grid de cartas */}
        {cartas.map((carta) => (
          <div
            key={carta.id}
            onClick={() => voltearCarta(carta)}
            className={`h-24 w-24 flex items-center justify-center rounded-2xl shadow cursor-pointer transition-transform duration-300 transform ${
              carta.volteada || carta.emparejada
                ? "bg-green-200 dark:bg-green-700 rotate-y-180"
                : "bg-gray-300 dark:bg-gray-600"
            }`}
          >
            <span
              className={`text-3xl transition-opacity duration-500 ${
                carta.volteada || carta.emparejada ? "opacity-100" : "opacity-0"
              }`}
            >
              {carta.valor}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                   | Función                                                                 |
| --------------------------- | ---------------------------------------------------------------------- |
| useState                     | Maneja cartas, cartas seleccionadas y su estado (volteada/emparejada). |
| useEffect                    | Inicializa el tablero y revisa pares seleccionados.                    |
| voltearCarta()               | Voltea una carta y la agrega a las seleccionadas.                      |
| seleccionadas                | Almacena temporalmente 1 o 2 cartas para compararlas.                  |
| cartas.map                   | Renderiza el tablero de cartas en un grid.                             |
| transition-transform         | Aplica animación al voltear las cartas.                                 |
| rotate-y-180 (CSS)           | Simula el efecto de volteo (puedes mejorar con tu propia animación).   |
| Tailwind                     | Estiliza tarjeta, grid y efectos hover/click de forma responsiva.      |
*/
