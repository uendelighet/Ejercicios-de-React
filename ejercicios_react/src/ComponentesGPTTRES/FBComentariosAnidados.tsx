import { useState } from "react";
/*
Importa el hook useState desde React.

🔹 useState → permite que un componente funcional recuerde valores entre renderizados.
*/

interface Comentario {
  id: number;                // Identificador único del comentario
  texto: string;             // Contenido del comentario
  respuestas: Comentario[];  // Array de respuestas anidadas
}

export default function ComentariosAnidados() {
  /*
  Componente funcional que permite agregar comentarios y responder de forma anidada.
  */

  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  /*
  Estado que almacena todos los comentarios con sus respuestas.

  🔹 comentarios → arreglo de comentarios.
  🔹 setComentarios → función para actualizar el estado.
  */

  const [nuevoComentario, setNuevoComentario] = useState("");
  /*
  Estado que almacena el texto del comentario que se está escribiendo.
  */

  const agregarComentario = () => {
    /*
    Función que agrega un nuevo comentario al arreglo principal.
    */
    if (nuevoComentario.trim() === "") return;
    const comentario: Comentario = {
      id: Date.now(),
      texto: nuevoComentario,
      respuestas: [],
    };
    setComentarios([...comentarios, comentario]);
    setNuevoComentario("");
  };

  const agregarRespuesta = (idPadre: number, texto: string) => {
    /*
    Función que agrega una respuesta a un comentario existente.
    */
    if (texto.trim() === "") return;

    const agregarRecursivo = (arr: Comentario[]): Comentario[] =>
      arr.map((c) =>
        c.id === idPadre
          ? { ...c, respuestas: [...c.respuestas, { id: Date.now(), texto, respuestas: [] }] }
          : { ...c, respuestas: agregarRecursivo(c.respuestas) }
      );

    setComentarios(agregarRecursivo(comentarios));
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md">
      {/* Contenedor principal */}

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6 text-center">
        Comentarios
      </h2>
      {/* Título */}

      <div className="flex gap-2 mb-4">
        {/* Input y botón para agregar comentario */}
        <input
          type="text"
          value={nuevoComentario}
          onChange={(e) => setNuevoComentario(e.target.value)}
          placeholder="Escribe un comentario..."
          className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={agregarComentario}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Comentar
        </button>
      </div>

      <div className="space-y-4">
        {comentarios.map((c) => (
          <ComentarioItem key={c.id} comentario={c} agregarRespuesta={agregarRespuesta} nivel={0} />
        ))}
      </div>
    </div>
  );
}

/* Componente recursivo para mostrar comentarios y respuestas */
interface ComentarioItemProps {
  comentario: Comentario;
  agregarRespuesta: (id: number, texto: string) => void;
  nivel: number;
}

function ComentarioItem({ comentario, agregarRespuesta, nivel }: ComentarioItemProps) {
  const [respuestaTexto, setRespuestaTexto] = useState("");

  return (
    <div className={`pl-${nivel * 6}`}>
      {/* pl → padding-left para diferenciar niveles */}
      <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <p className="text-gray-800 dark:text-gray-200">{comentario.texto}</p>
        <div className="flex gap-2 mt-2">
          <input
            type="text"
            value={respuestaTexto}
            onChange={(e) => setRespuestaTexto(e.target.value)}
            placeholder="Responder..."
            className="flex-1 px-2 py-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button
            onClick={() => {
              agregarRespuesta(comentario.id, respuestaTexto);
              setRespuestaTexto("");
            }}
            className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Responder
          </button>
        </div>
      </div>

      {comentario.respuestas.length > 0 && (
        <div className="mt-2 space-y-2">
          {comentario.respuestas.map((r) => (
            <ComentarioItem key={r.id} comentario={r} agregarRespuesta={agregarRespuesta} nivel={nivel + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

/*
Resumen de elementos importantes:

| Elemento              | Función                                                                 |
| --------------------- | ---------------------------------------------------------------------- |
| useState               | Maneja comentarios, respuestas y texto de input.                        |
| Comentario             | Interfaz que define la estructura de un comentario y sus respuestas.    |
| agregarComentario()    | Añade un comentario nuevo al estado principal.                          |
| agregarRespuesta()     | Añade una respuesta a un comentario de manera recursiva.                |
| ComentarioItem         | Componente recursivo que renderiza comentarios y sus respuestas.        |
| nivel                  | Indica la profundidad de la respuesta para sangrado visual.             |
| Tailwind               | Estiliza la tarjeta, inputs y botones de manera limpia y responsiva.    |
*/
