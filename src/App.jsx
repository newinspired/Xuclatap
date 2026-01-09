import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home.jsx";
import History from "./pages/History.jsx";
import Library from "./pages/Library.jsx";
import Contact from "./pages/Contact.jsx";
import RecipePage from "./pages/RecipePage.jsx";

import Header from "./components/header.jsx";
import Footer from "./components/footer.jsx";

function App() {
  const [recipes, setRecipes] = useState([]);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/histoire" element={<History />} />
        <Route
          path="/bibliotheque"
          element={
            <Library
              recipes={recipes}
              setRecipes={setRecipes}
            />
          }
        />
        <Route path="/contact" element={<Contact />} />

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
