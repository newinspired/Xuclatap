import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { RECIPES } from "../backend/data/recipes";


import Home from "./pages/home.jsx";
import History from "./pages/History.jsx";
import Vinaigriers from "./pages/vinaigriers.jsx";
import Library from "./pages/Library.jsx";
import Evenement from "./pages/Evenement.jsx";
import RecipePage from "./components/RecipePage.jsx";


import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";

function App() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const storedRecipes = localStorage.getItem("xuclatap_recipes");

    if (storedRecipes) {
      setRecipes(JSON.parse(storedRecipes));
    } else {
      setRecipes(RECIPES);
      localStorage.setItem(
        "xuclatap_recipes",
        JSON.stringify(RECIPES)
      );
    }
  }, []);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/histoire" element={<History />} />
        <Route path="/vinaigrier" element={<Vinaigriers />} />
        <Route
          path="/bibliotheque"
          element={
            <Library
              recipes={recipes}
              setRecipes={setRecipes}
            />
          }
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
