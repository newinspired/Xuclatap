import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import { RECIPES } from "./data/recipes.js";

import Home from "./pages/home.jsx";
import History from "./pages/History.jsx";
import Vinaigriers from "./pages/vinaigriers.jsx";
import Library from "./pages/Library.jsx";
import Evenement from "./pages/Evenement.jsx";
import RecipePage from "./components/RecipePage.jsx";

import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";

function App() {

  const [recipes] = useState(RECIPES);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/histoire" element={<History />} />
        <Route path="/vinaigrier" element={<Vinaigriers />} />
        <Route
          path="/bibliotheque"
          element={<Library recipes={recipes} />}
        />
        <Route path="/evenement" element={<Evenement />} />
        <Route
          path="/recette/:id"
          element={<RecipePage recipes={recipes} />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;