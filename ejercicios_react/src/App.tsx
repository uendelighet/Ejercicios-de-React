import { useState } from "react";

// Importa tus componentes fáciles
import SaludoCard from "./ComponentesFaciles/AASaludoCard";
import ContadorLikes from "./ComponentesFaciles/ABContadorLikes";
import InputPreview from "./ComponentesFaciles/ACInputPreview";
import GridMascotas from "./ComponentesFaciles/ADGridMascotas";
import TogglePerfil from "./ComponentesFaciles/AETogglePerfil";

// Importa tus componentes difíciles
import SistemaClaroscuro from "./ComponentesDificiles/BASistemaClaroscuro";
import SelectorCantidad from "./ComponentesDificiles/BBSelectorCantidad";
import SistemaComentarios from "./ComponentesDificiles/BCSistemaComentarios";
import DropdownCategorias from "./ComponentesDificiles/BDDropdownCategorias";
import TamañoTexto from "./ComponentesDificiles/BETamañoTexto";
import ListaProductos from "./ComponentesAdicionales/CCListaProductos";


//adicionales modo faciles
import IndicaEstado from "./ComponentesAdicionales/CAIndicaEstado";
import FormularioRegistro from "./ComponentesAdicionales/CBFormularioRegistro";
import RelojVivo from "./ComponentesAdicionales/CDRelojVivo";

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
          <option value="11: Adicional">11. Indica estado</option>
          <option value="12: Adicional">12. Formulario registro</option>
          <option value="13: Adicional">13. Lista productos</option>
          <option value="14: Adicional">14. Reloj vivo</option>
          <option value="15: Adicional">15. Indica estado</option>
          <option value="16: Adicional">16. Indica estado</option>
          <option value="17: Adicional">17. Indica estado</option>
          <option value="18: Adicional">18. Indica estado</option>
          <option value="19: Adicional">19. Indica estado</option>
          <option value="20: Adicional">20. Indica estado</option>
        </select>
      </div>

      {/* Render condicional */}
      <div className="w-full max-w-md">
        {ejercicio === "1" && <SaludoCard nombre="<3" />}
         {ejercicio === "2" && <ContadorLikes nombre="Coral" />}
         {ejercicio === "3" && <InputPreview />}
        {ejercicio === "4" && <GridMascotas />}
        {ejercicio === "5" && <TogglePerfil />}
        {ejercicio === "6" && <SistemaClaroscuro />}
        {ejercicio === "7" && <SelectorCantidad />}
        {ejercicio === "8" && <SistemaComentarios />}
        {ejercicio === "9" && <DropdownCategorias />}
        {ejercicio === "10" && <TamañoTexto />}
        {ejercicio === "11: Adicional" && <IndicaEstado />}
        {ejercicio === "12: Adicional" && <FormularioRegistro />}
         {ejercicio === "13: Adicional" && <ListaProductos />}
        {ejercicio === "14: Adicional" && <RelojVivo />}
      </div>
    </div>
  );
}
