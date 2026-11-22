import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Sidebar from "./components/Menus/Navbar";
import Home from "./pages/Home";
import Pokedex from "./pages/Pokedex";
import Privacy from "./pages/Privacy";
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
    path: "/privacy",
    element: (
      <>
        <header><Sidebar /></header>
        <Privacy />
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