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

//adicionales con GPT DOS
import ClimaAnimado from "./ComponentesGPTDOS/EAClimaAnimado";
import GeneradorMemes from "./ComponentesGPTDOS/EBGeneradorMemes";
import ContadorPasos from "./ComponentesGPTDOS/ECContadorPasos";
import PokemonAleatorio from "./ComponentesGPTDOS/EEPokemonAleatorio";
import RuedaColores from "./ComponentesGPTDOS/EFRuedaColores";
import DiarioGratitud from "./ComponentesGPTDOS/EGDiarioGratitud";
import ClimaLunar from "./ComponentesGPTDOS/EHClimaLunar";
import AnimalRandom from "./ComponentesGPTDOS/EIAnimalRandom";
import TableroTareas from "./ComponentesGPTDOS/EJTableroTareas";
import CajaSorpresa from "./ComponentesGPTDOS/EKCajaSorpresa";
import CarruselImagenes from "./ComponentesGPTDOS/ELCarruselImagenes";
import AdivinaNumero from "./ComponentesGPTDOS/EMAdivinaNumero";
import RelojMundial from "./ComponentesGPTDOS/ENRelojMundial";
import LikeAnimado from "./ComponentesGPTDOS/EOLikeAnimado";
import ListaRecetas from "./ComponentesGPTDOS/EPListaRecetas";
import QuizTemporizado from "./ComponentesGPTDOS/EQQuizTemporizado";
import NotasAdhesivas from "./ComponentesGPTDOS/ERNotasAdhesivas";
import ProgresoCircular from "./ComponentesGPTDOS/ESProgresoCircular";
import SimuladorMoneda from "./ComponentesGPTDOS/ETSimuladorMoneda";
import GaleriaHover from "./ComponentesGPTDOS/EUGaleriaHover";

//adicionales con GPT TRES
import FeedReaccion from "./ComponentesGPTTRES/FAFeedReaccion";
import ComentariosAnidados from "./ComponentesGPTTRES/FBComentariosAnidados";
import TiendaFiltroCarrito from "./ComponentesGPTTRES/FCTendaFiltroCarrito";
import JuegoMemoria from "./ComponentesGPTTRES/FDJuegoMemoria";
import EditorImagen from "./ComponentesGPTTRES/FEEditorImagenes";
import SimuladorClimaAPI from "./ComponentesGPTTRES/FFSimuladorClima";
import PerfilAnimado from "./ComponentesGPTTRES/FGPerfilAnimado";
import TareasDragDrop from "./ComponentesGPTTRES/FHTareasDragDrop";
import ChatAuto from "./ComponentesGPTTRES/FIChatAuto";
import SimuladorVotacion from "./ComponentesGPTTRES/FJSimuladorVotacion";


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
          <option value="41: Adicional">41. Clima Animado</option>
          <option value="42: Adicional">42. Generador Memes</option>
          <option value="43: Adicional">43. Contador Pasos</option>
          <option value="44: Adicional">44. Pokémon Aleatorio</option>
          <option value="45: Adicional">45. Rueda Colores</option>
          <option value="46: Adicional">46. Diario Gratitud</option>
          <option value="47: Adicional">47. Clima Lunar</option>
          <option value="48: Adicional">48. Animal Random</option>
          <option value="49: Adicional">49. Tablero Tareas</option>
          <option value="50: Adicional">50. Caja Sorpresa</option>
          <option value="51: Adicional">51. Carrusel Imágenes</option>
          <option value="52: Adicional">52. Adivina Número</option>
          <option value="53: Adicional">53. Reloj Mundial</option>
          <option value="54: Adicional">54. Like Animado</option>
          <option value="55: Adicional">55. Lista Recetas</option>
          <option value="56: Adicional">56. Quiz Temporizado</option>
          <option value="57: Adicional">57. Notas Adhesivas</option>
          <option value="58: Adicional">58. Progreso Circular</option>
          <option value="59: Adicional">59. Simulador Moneda</option>
          <option value="60: Adicional">60. Galería Hover</option>
          <option value="61: Adicional">61. Feed Reacción</option>
          <option value="62: Adicional">62. Comentarios Anidados</option>
          <option value="63: Adicional">63. Tienda Filtro Carrito</option>
          <option value="64: Adicional">64. Juego Memoria</option>
          <option value="65: Adicional">65. Editor Imagen</option>
          <option value="66: Adicional">66. Simulador Clima API</option>
          <option value="67: Adicional">67. Perfil Animado</option>
          <option value="68: Adicional">68. Tareas Drag & Drop</option>
          <option value="69: Adicional">69. Chat Auto</option>
          <option value="70: Adicional">70. Simulador Votación</option>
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
        {ejercicio === "41: Adicional" && <ClimaAnimado />}
        {ejercicio === "42: Adicional" && <GeneradorMemes />}
        {ejercicio === "43: Adicional" && <ContadorPasos />}
        {ejercicio === "44: Adicional" && <PokemonAleatorio />}
        {ejercicio === "45: Adicional" && <RuedaColores />}
        {ejercicio === "46: Adicional" && <DiarioGratitud />}
        {ejercicio === "47: Adicional" && <ClimaLunar />}
        {ejercicio === "48: Adicional" && <AnimalRandom />}
        {ejercicio === "49: Adicional" && <TableroTareas />}
        {ejercicio === "50: Adicional" && <CajaSorpresa />}
        {ejercicio === "51: Adicional" && <CarruselImagenes />}
        {ejercicio === "52: Adicional" && <AdivinaNumero />}
        {ejercicio === "53: Adicional" && <RelojMundial />}
        {ejercicio === "54: Adicional" && <LikeAnimado />}
        {ejercicio === "55: Adicional" && <ListaRecetas />}
        {ejercicio === "56: Adicional" && <QuizTemporizado />}
        {ejercicio === "57: Adicional" && <NotasAdhesivas />}
        {ejercicio === "58: Adicional" && <ProgresoCircular />}
        {ejercicio === "59: Adicional" && <SimuladorMoneda />}
        {ejercicio === "60: Adicional" && <GaleriaHover />}
        {ejercicio === "61: Adicional" && <FeedReaccion />}
        {ejercicio === "62: Adicional" && <ComentariosAnidados />}
        {ejercicio === "63: Adicional" && <TiendaFiltroCarrito />}
        {ejercicio === "64: Adicional" && <JuegoMemoria />}
        {ejercicio === "65: Adicional" && <EditorImagen />}
        {ejercicio === "66: Adicional" && <SimuladorClimaAPI />}
        {ejercicio === "67: Adicional" && <PerfilAnimado />}
        {ejercicio === "68: Adicional" && <TareasDragDrop />}
        {ejercicio === "69: Adicional" && <ChatAuto />}
        {ejercicio === "70: Adicional" && <SimuladorVotacion />}
   
      </div>
    </div>
  );
}
