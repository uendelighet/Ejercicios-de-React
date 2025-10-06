interface Props {
  nombre: string;
}
/*
Define una interfaz de TypeScript llamada Props.
En React con TypeScript, usamos interfaces para indicar qué datos (props) espera recibir un componente.
nombre es una propiedad obligatoria (string) que el componente necesita.
Si intentas usar <SaludoCard /> sin pasarle nombre, TypeScript marcará un error.*/

export default function SaludoCard({ nombre }: Props) {

  /*Define el componente React llamado SaludoCard.

export default → permite importarlo fácilmente desde otros archivos.

{ nombre }: Props → esto se llama desestructuración.
En lugar de escribir props.nombre, accedes directamente a nombre.
Y TypeScript valida que tenga el tipo correcto gracias a : Props.

*/ 
  return (
    <div className="max-w-sm mx-auto mt-6 p-6 border border-gray-200 rounded-2xl shadow-md text-center bg-white">

     { /*Devuelve el contenido que se va a mostrar en pantalla.
        El <div> es el contenedor principal del card.

        🔹 Clases de Tailwind:
        max-w-sm → ancho máximo pequeño.
        mx-auto → centra horizontalmente.
        mt-6 → margen superior.
        p-6 → padding interno.
        border border-gray-200 → borde gris suave.
        rounded-2xl → esquinas redondeadas.
        shadow-md → sombra moderada.
        text-center → texto centrado.
        bg-white → fondo blanco.
        */ }

      <h2 className="text-xl font-semibold text-gray-800">
        Hola {nombre}
      </h2>
      {/*Muestra el saludo personalizado.
      text-xl → tamaño de fuente grande.
      font-semibold → seminegrita.
      text-gray-800 → color gris oscuro.
      {nombre} → inserta el valor recibido como prop (por ejemplo “Coral”). */}
      
      <p className="text-gray-600 mt-2">
      Tallercito hecho con React, TypeScript y Tailwind CSS
      </p>
      {/*Muestra un texto descriptivo debajo del saludo.
      text-gray-600 → tono gris medio.
      mt-2 → separación vertical respecto al título. */}
    
    </div>
    );
    }
// Componente funcional que recibe una prop 'nombre' y muestra un saludo estilizado con Tailwind CSS.


/*| Elemento                  | Función                                       |
| ------------------------- | --------------------------------------------- |
| `interface Props`         | Define qué recibe el componente.              |
| `export default function` | Declara un componente exportable.             |
| `{ nombre }: Props`       | Recibe y tipa las props.                      |
| `return (...)`            | Devuelve el contenido que se renderiza.       |
| `Tailwind`                | Estiliza el diseño de forma rápida y modular. |
| `{nombre}`                | Inserta dinámicamente el nombre en el saludo. |*/
