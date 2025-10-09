import { useEffect, useState } from "react"; 
// import → palabra clave para traer módulos externos.
// { useEffect, useState } → se importan dos hooks desde React.
// from "react" → indica que provienen del paquete principal de React.

export default function RelojVivo() { 
// export default → permite que este componente se exporte por defecto.
// function RelojVivo() → define un componente funcional llamado RelojVivo.

  const [hora, setHora] = useState(new Date());
  // const → declara una constante.
  // [hora, setHora] → desestructura el estado en dos partes:
  // hora → valor actual del estado.
  // setHora → función que actualiza ese valor.
  // useState(new Date()) → inicializa el estado con la fecha/hora actual.

  useEffect(() => { 
  // useEffect → hook que ejecuta código después de que el componente se renderiza.
  // () => { ... } → función que contiene el efecto a ejecutar.

    const intervalo = setInterval(() => { 
    // const → declara una constante local.
    // intervalo → nombre de la variable donde se guarda el temporizador.
    // setInterval → función que ejecuta código repetidamente cada cierto tiempo.
    // () => { setHora(new Date()); } → función que actualiza la hora cada vez.
    // 1000 → intervalo de 1000 milisegundos (1 segundo).

      setHora(new Date()); 
      // Llama a setHora para actualizar la hora con el valor actual.
    }, 1000); 

    return () => clearInterval(intervalo);
    // return → define una función de limpieza.
    // () => clearInterval(intervalo) → detiene el intervalo cuando el componente se desmonta.
  }, []); 
  // [] → lista de dependencias vacía, significa que el efecto se ejecuta solo una vez.

  const horaFormateada = hora.toLocaleTimeString(); 
  // const → define una constante.
  // horaFormateada → nombre que almacenará la hora en formato legible.
  // hora.toLocaleTimeString() → convierte la hora actual a una cadena con formato local (hh:mm:ss).

  return ( 
  // return → indica qué debe renderizar React en pantalla.
    <div className="max-w-sm mx-auto mt-10 p-6 text-center bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
    {/*
    <div> → contenedor principal del componente.
    className → aplica clases de Tailwind CSS.
    max-w-sm → ancho máximo pequeño.
    mx-auto → centra horizontalmente.
    mt-10 → margen superior.
    p-6 → padding interno.
    text-center → centra el texto.
    bg-white → fondo blanco en modo claro.
    dark:bg-gray-800 → fondo gris oscuro en modo oscuro.
    rounded-2xl → esquinas redondeadas grandes.
    shadow-md → sombra media.
    border → agrega borde.
    border-gray-200 / dark:border-gray-700 → color del borde según el tema.
    */}
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
      {/* <h2> → título del card.
      text-xl → tamaño de texto grande.
      font-semibold → texto semi-negrita.
      text-gray-800 → texto gris oscuro.
      dark:text-white → texto blanco en modo oscuro.
      mb-2 → margen inferior pequeño.
      */}
        🕒 Reloj en vivo
        {/* Texto visible en pantalla junto con el emoji del reloj. */}
      </h2>

      <p className="text-3xl font-mono text-blue-600 dark:text-blue-400">
      {/* <p> → párrafo para mostrar la hora.
      text-3xl → texto grande.
      font-mono → tipografía monoespaciada (de estilo digital).
      text-blue-600 → azul brillante en modo claro.
      dark:text-blue-400 → azul más suave en modo oscuro.
      */}
        {horaFormateada}
        {/* Inserta dinámicamente la hora formateada actual. */}
      </p>

      <p className="text-gray-600 dark:text-gray-300 mt-2">
      {/* Segundo párrafo.
      text-gray-600 → texto gris medio.
      dark:text-gray-300 → gris claro en modo oscuro.
      mt-2 → margen superior pequeño. */}
        Se actualiza automáticamente cada segundo
        {/* Texto informativo para el usuario. */}
      </p>
    </div> 
    // Cierra el div principal.
  ); 
  // Cierra el bloque return.
} 
// Cierra la función del componente.

