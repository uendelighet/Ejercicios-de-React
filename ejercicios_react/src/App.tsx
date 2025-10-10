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


//adicionales
import IndicaEstado from "./ComponentesAdicionales/CAIndicaEstado";
import FormularioRegistro from "./ComponentesAdicionales/CBFormularioRegistro";
import ListaProductos from "./ComponentesAdicionales/CCListaProductos";
import RelojVivo from "./ComponentesAdicionales/CDRelojVivo";
import BuscaUsuarios from "./ComponentesAdicionales/CEBuscadorUsuarios";
import ListaProductosCompleto from "./ComponentesAdicionales/CFListaProductosCompleto";
import FollowUnfollow from "./ComponentesAdicionales/CGFollowUnfollow";
import FeedPost from "./ComponentesAdicionales/CHFeedPost";
import CarritoTotal from "./ComponentesAdicionales/CICarritoTotal";
import ListaTareas from "./ComponentesAdicionales/CJListaTareas";

//adicionales con GPT
import ClimaLocal from "./ComponentesGPT/DAClimaLocal";
import ContadorRegresivo from "./ComponentesGPT/DBContadorRegresivo";
import ListaHobbies from "./ComponentesGPT/DCListaHobbies";
import CitaAleatoria from "./ComponentesGPT/DECitaAleatoria";
import TooglePassword from "./ComponentesGPT/DFTooglePassword";
import SelectorEmojis from "./ComponentesGPT/DGSelectorEmojis";
import CalculadoraSuma from "./ComponentesGPT/DHCalculadoraSuma";
import MascotaAdoptable from "./ComponentesGPT/DIMascotaAdoptable";
import IndicadorBateria from "./ComponentesGPT/DJIndicadorBateria";
import FraseDiaria from "./ComponentesGPT/DKFraseDiaria";
import ListaContactos from "./ComponentesGPT/DLListaContactos";
import ToggleNotificaciones from "./ComponentesGPT/DMToogleNotificaciones";
import SelectorColores from "./ComponentesGPT/DNSelectorColores";
import FormularioValidacion from "./ComponentesGPT/DOFormularioValdacion";
import ContadorCaracteres from "./ComponentesGPT/DPContadorCaracteres";
import GaleriaImagenes from "./ComponentesGPT/DQGaleriaImagenes";
import FavoritosLista from "./ComponentesGPT/DRFavoritosLista";
import RelojZona from "./ComponentesGPT/DSRelojZona";
import MiniQuiz from "./ComponentesGPT/DTMiniQuiz";
import PerfilEditable from "./ComponentesGPT/DUPerfilEditable";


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
          <option value="15: Adicional">15. Busca usuarios</option>
          <option value="16: Adicional">16. Lista productos completo</option>
          <option value="17: Adicional">17. Follow Unfollow</option>
          <option value="18: Adicional">18. Feed Post</option>
          <option value="19: Adicional">19. Carrito total</option>
          <option value="20: Adicional">20. Lista tareas</option>
          <option value="21: Adicional">21. Clima local</option>
          <option value="22: Adicional">22. Contador regresivo</option>
          <option value="23: Adicional">23. Lista hobbies</option>
          <option value="24: Adicional">24. Cita aleatoria</option>
          <option value="25: Adicional">25. Toogle Password</option>
          <option value="26: Adicional">26. Selector Emojis</option>
          <option value="27: Adicional">27. Calculadora Suma</option>
          <option value="28: Adicional">28. Mascota Adoptable</option>
          <option value="29: Adicional">29. Indicador Batería</option>
          <option value="30: Adicional">30. Frase Diaria</option>
          <option value="31: Adicional">31. Lista Contactos</option>
          <option value="32: Adicional">32. Toggle Notificaciones</option>
          <option value="33: Adicional">33. Selector Colores</option>
          <option value="34: Adicional">34. Formulario Validación</option>
          <option value="35: Adicional">35. Contador Caracteres</option>
          <option value="36: Adicional">36. Galería Imágenes</option>
          <option value="37: Adicional">37. Favoritos Lista</option>
          <option value="38: Adicional">38. Reloj por Zona Horaria</option>
          <option value="39: Adicional">39. Mini Quiz</option>
          <option value="40: Adicional">40. Perfil Editable</option>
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
        {ejercicio === "15: Adicional" && <BuscaUsuarios />}
        {ejercicio === "16: Adicional" && <ListaProductosCompleto />}
        {ejercicio === "17: Adicional" && <FollowUnfollow />}
        {ejercicio === "18: Adicional" && <FeedPost />}
        {ejercicio === "19: Adicional" && <CarritoTotal />}
        {ejercicio === "20: Adicional" && <ListaTareas />}
        {ejercicio === "21: Adicional" && <ClimaLocal />}
        {ejercicio === "22: Adicional" && <ContadorRegresivo inicio={10} />}
        {ejercicio === "23: Adicional" && <ListaHobbies />}
        {ejercicio === "24: Adicional" && <CitaAleatoria />}
        {ejercicio === "25: Adicional" && <TooglePassword />}
        {ejercicio === "26: Adicional" && <SelectorEmojis />}
        {ejercicio === "27: Adicional" && <CalculadoraSuma />}
        {ejercicio === "28: Adicional" && <MascotaAdoptable />}
        {ejercicio === "29: Adicional" && <IndicadorBateria />}
        {ejercicio === "30: Adicional" && <FraseDiaria />}
        {ejercicio === "31: Adicional" && <ListaContactos />}
        {ejercicio === "32: Adicional" && <ToggleNotificaciones />}
        {ejercicio === "33: Adicional" && <SelectorColores />}
        {ejercicio === "34: Adicional" && <FormularioValidacion />}
        {ejercicio === "35: Adicional" && <ContadorCaracteres />}
        {ejercicio === "36: Adicional" && <GaleriaImagenes />}
        {ejercicio === "37: Adicional" && <FavoritosLista />}
        {ejercicio === "38: Adicional" && <RelojZona />}
        {ejercicio === "39: Adicional" && <MiniQuiz />}
        {ejercicio === "40: Adicional" && <PerfilEditable />}
   
      </div>
    </div>
  );
}
