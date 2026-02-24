/* import { Flowbite } from "flowbite-react";
 */import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Ajusta estas rutas según dónde hayas movido los archivos
import Sidebar from "./components/Menus/Navbar";
import Home from "./pages/Home";
import Pokedex from "./pages/Pokedex";
import Error404 from "./pages/errors/Error404";
import ScrollTop from "./components/Functions/ScrollTop";
import CardDetail from "./components/PokemonCard/CardDetail";

function App() {
  return (

    <Router>
      <main className="min-h-screen w-full dark:bg-slate-900 bg-gray-100">
        <header>
          {/* Menus probablemente contiene tu Navbar lateral o superior */}
          <Sidebar />
        </header>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokedex" element={<Pokedex />} />
          <Route path="/pokemon/:id" element={<CardDetail />} />

          {/* Es mejor manejar el 404 con un path="*" para capturar cualquier ruta no definida */}
          <Route path="*" element={<Error404 />} />
        </Routes>
      </main>

      {/* Componente de utilidad para volver arriba */}
      <ScrollTop />
    </Router>

  );
}

export default App;