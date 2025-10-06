import { useState } from "react";

// Importa tus componentes fáciles
import SaludoCard from "./ComponentesFaciles/AASaludoCard";
import ContadorLikes from "./ComponentesFaciles/ABContadorLikes";
import InputPreview from "./ComponentesFaciles/ACInputPreview";
/*import GridMascotas from "./ComponentesFaciles/ADGridMascotas";
import TogglePerfil from "./ComponentesFaciles/AETogglePerfil";

//adicionales modo faciles


// Importa tus componentes difíciles
*/import SistemaClaroscuro from "./ComponentesDificiles/BASistemaClaroscuro";
/*import SelectorCantidad from "./ComponentesDificiles/BBSelectorCantidad";
import SistemaComentarios from "./ComponentesDificiles/BCSistemaComentarios";
import DropdownCategorias from "./ComponentesDificiles/BDDropdownCategorias";
import TamañoTexto from "./ComponentesDificiles/BETamañoTexto";

//adicionales modo dificiles
*/


export default function App() {
  const [ejercicio, setEjercicio] = useState("1");

  return (
    <div className="bg-red-200 min-h-screen flex flex-col items-center justify-start py-12 px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Menú de Ejercicios React
      </h1>

      {/* Selector */}
      <div className="mb-10 w-full max-w-md">
        <label
          htmlFor="selector"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Elige un ejercicio:
        </label>
        <select
          id="selector"
          value={ejercicio}
          onChange={(e) => setEjercicio(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="1">1. Saludo</option>
          <option value="2">2. Likes</option>
          <option value="3">3. Comentario Preview</option>
          <option value="4">4. Grid Mascotas</option>
          <option value="5">5. Toggle Perfil</option>
          <option value="6">6. Tema Claro/Oscuro</option>
          <option value="7">7. Selector Cantidad</option>
          <option value="8">8. Sistema Comentarios</option>
          <option value="9">9. Dropdown Categorías</option>
          <option value="10">10. Tamaño Texto</option>
        </select>
      </div>

      {/* Render condicional */}
      <div className="w-full max-w-md">
        {ejercicio === "1" && <SaludoCard nombre="<3" />}
         {ejercicio === "2" && <ContadorLikes nombre="Coral" />}
         {ejercicio === "3" && <InputPreview />}
        {/*ejercicio === "4" && <GridMascotas />}
        {ejercicio === "5" && <TogglePerfil />}
        {*/ejercicio === "6" && <SistemaClaroscuro />/*}
        {ejercicio === "7" && <SelectorCantidad />}
        {ejercicio === "8" && <SistemaComentarios />}
        {ejercicio === "9" && <DropdownCategorias />}
        {ejercicio === "10" && <TamañoTexto />}
        */}
      </div>
    </div>
  );
}
