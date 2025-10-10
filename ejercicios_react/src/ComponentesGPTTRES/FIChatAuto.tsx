import { useState } from "react";
/*
Importa useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Mensaje {
  id: number;          // Identificador único del mensaje
  texto: string;       // Contenido del mensaje
  remitente: "usuario" | "ia"; // Quién envía el mensaje
}

export default function ChatAuto() {
  /*
  Componente funcional que simula un chat con respuestas automáticas.
  */

  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  /*
  Estado que guarda el historial de mensajes.
  */

  const [input, setInput] = useState("");
  /*
  Estado que guarda el texto del input del usuario.
  */

  const respuestasIA = [
    "¡Hola! 😊",
    "Interesante… cuéntame más.",
    "¡Eso suena genial!",
    "No estoy seguro de entenderte completamente.",
    "😂 ¡Qué divertido!",
  ];
  /*
  Mensajes predefinidos de la IA que se enviarán automáticamente.
  */

  const enviarMensaje = () => {
    if (!input.trim()) return; // No enviar mensajes vacíos

    const nuevoMensaje: Mensaje = {
      id: Date.now(),
      texto: input,
      remitente: "usuario",
    };

    setMensajes((prev) => [...prev, nuevoMensaje]);
    setInput("");

    // Simular respuesta de IA después de 1.5 segundos
    setTimeout(() => {
      const respuesta: Mensaje = {
        id: Date.now() + 1,
        texto: respuestasIA[Math.floor(Math.random() * respuestasIA.length)],
        remitente: "ia",
      };
      setMensajes((prev) => [...prev, respuesta]);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal del chat */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4 text-center">
        Mini Chat IA
      </h2>

      <div className="h-64 overflow-y-auto mb-4 p-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900">
        {/* Contenedor de mensajes con scroll */}
        {mensajes.map((msg) => (
          <div
            key={msg.id}
            className={`mb-2 p-2 rounded-lg max-w-[80%] ${
              msg.remitente === "usuario"
                ? "bg-blue-400 text-white self-end ml-auto"
                : "bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-white"
            }`}
          >
            {msg.texto}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          onKeyDown={(e) => e.key === "Enter" && enviarMensaje()}
        />
        <button
          onClick={enviarMensaje}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento                | Función                                                                 |
| ----------------------- | ---------------------------------------------------------------------- |
| useState                 | Maneja historial de mensajes y texto del input.                         |
| Mensaje                  | Interfaz que define id, texto y remitente.                              |
| respuestasIA             | Arreglo de mensajes automáticos para simular la IA.                     |
| enviarMensaje            | Función que añade mensaje del usuario y simula la respuesta de IA.      |
| setTimeout               | Retarda la respuesta de la IA 1.5s para efecto realista.               |
| Tailwind                 | Estiliza contenedor, mensajes, input y botón de forma responsiva.       |
| overflow-y-auto          | Permite scroll en el contenedor de mensajes cuando hay muchos mensajes.|
*/
