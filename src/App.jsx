/* import { Flowbite } from "flowbite-react";
 */
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// Ajusta estas rutas según dónde hayas movido los archivos
import Sidebar from "./components/Menus/Navbar";
import Home from "./pages/Home";
import Pokedex from "./pages/Pokedex";
import Error404 from "./pages/errors/Error404";
import ScrollTop from "./components/Functions/ScrollTop";
import CardDetail from "./components/PokemonDetail/CardDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <header><Sidebar /></header>
        <Home />
        <ScrollTop />
      </>
    ),
  },
  {
    path: "/pokedex",
    element: (
      <>
        <header><Sidebar /></header>
        <Pokedex />
        <ScrollTop />
      </>
    ),
  },
  {
    path: "/pokemon/:id",
    element: (
      <>
        <header><Sidebar /></header>
        <CardDetail />
        <ScrollTop />
      </>
    ),
  },
  {
    path: "*",
    element: <Error404 />,
  }
]);

function App() {
  // 2. Usamos RouterProvider en lugar de <Router>
  return <RouterProvider router={router} />;
}

export default App;